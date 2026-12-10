import { Peer, DataConnection } from 'peerjs';

export interface PeerSyncMessage {
  type:
    | 'JOIN'
    | 'ROSTER_UPDATE'
    | 'GAME_STARTED'
    | 'GAME_RESET'
    | 'PING'
    | 'PONG'
    | 'LIVE_REACTION'
    | 'STATE_SYNC'
    | 'VOTE_CAST'
    | 'TIMER_SYNC';
  playerName?: string;
  players?: any[];
  gameType?: string;
  payload?: any;
}

class PeerRoomManager {
  private peer: Peer | null = null;
  private connections: DataConnection[] = [];
  private hostConn: DataConnection | null = null;
  private heartbeatInterval: ReturnType<typeof setInterval> | null = null;

  // Initialize Host Node
  public initHost(
    roomCode: string,
    onPlayerJoined: (playerName: string) => void,
    onClientMessage?: (msg: PeerSyncMessage) => void
  ) {
    this.cleanup();
    const peerId = `sufra-host-${roomCode.toLowerCase().replace(/[^a-z0-9]/g, '')}`;

    try {
      this.peer = new Peer(peerId, { debug: 1 });

      this.peer.on('open', (id) => {
        console.log('[PeerSync] Host initialized with ID:', id);
        this.startHeartbeat();
      });

      this.peer.on('connection', (conn) => {
        this.connections.push(conn);
        console.log('[PeerSync] New connection from player:', conn.peer);

        conn.on('data', (data: any) => {
          const msg = data as PeerSyncMessage;
          if (msg.type === 'PING') {
            conn.send({ type: 'PONG' });
          } else if (msg.type === 'JOIN' && msg.playerName) {
            onPlayerJoined(msg.playerName);
          } else if (onClientMessage) {
            onClientMessage(msg);
          }
        });

        conn.on('close', () => {
          this.connections = this.connections.filter((c) => c !== conn);
        });
      });

      this.peer.on('error', (err) => {
        console.warn('[PeerSync] Host peer warning/error:', err);
      });
    } catch (e) {
      console.error('[PeerSync] Failed to init host peer', e);
    }
  }

  private startHeartbeat() {
    if (this.heartbeatInterval) clearInterval(this.heartbeatInterval);
    this.heartbeatInterval = setInterval(() => {
      this.broadcastToPlayers({ type: 'PING' });
    }, 5000);
  }

  // Broadcast Roster or Game State from Host to all connected Joiners
  public broadcastToPlayers(msg: PeerSyncMessage) {
    this.connections.forEach((conn) => {
      if (conn.open) {
        conn.send(msg);
      }
    });
  }

  // Send a message (e.g. VOTE_CAST, LIVE_REACTION) from Joiner phone to Host
  public sendToHost(msg: PeerSyncMessage): boolean {
    if (this.hostConn && this.hostConn.open) {
      this.hostConn.send(msg);
      return true;
    }
    return false;
  }

  // Joiner connects to Host
  public joinHostRoom(
    roomCode: string,
    playerName: string,
    onMessage: (msg: PeerSyncMessage) => void,
    onConnected?: () => void
  ) {
    this.cleanup();
    const hostPeerId = `sufra-host-${roomCode.toLowerCase().replace(/[^a-z0-9]/g, '')}`;

    const connectToHost = () => {
      try {
        if (!this.peer || this.peer.destroyed) {
          this.peer = new Peer({ debug: 1 });
        }

        const setupConn = () => {
          if (!this.peer) return;
          const conn = this.peer.connect(hostPeerId, { reliable: true });
          this.hostConn = conn;

          conn.on('open', () => {
            console.log('[PeerSync] Connected to Host:', hostPeerId);
            conn.send({ type: 'JOIN', playerName });
            if (onConnected) onConnected();
          });

          conn.on('data', (data: any) => {
            const msg = data as PeerSyncMessage;
            if (msg.type === 'PING') {
              conn.send({ type: 'PONG' });
              return;
            }
            onMessage(msg);
          });

          conn.on('close', () => {
            console.log('[PeerSync] Connection to host closed. Attempting reconnect in 3s...');
            setTimeout(() => {
              if (this.peer && !this.peer.destroyed) {
                setupConn();
              }
            }, 3000);
          });

          conn.on('error', (err) => {
            console.warn('[PeerSync] Joiner conn error:', err);
          });
        };

        if (this.peer.open) {
          setupConn();
        } else {
          this.peer.on('open', setupConn);
        }
      } catch (e) {
        console.error('[PeerSync] Failed to join host room', e);
      }
    };

    connectToHost();
  }

  public cleanup() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
    if (this.hostConn) {
      this.hostConn.close();
      this.hostConn = null;
    }
    this.connections.forEach((c) => c.close());
    this.connections = [];
    if (this.peer) {
      this.peer.destroy();
      this.peer = null;
    }
  }
}

export const peerRoom = new PeerRoomManager();
