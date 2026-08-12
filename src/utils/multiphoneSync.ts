// Real-time Multi-Phone Sync Protocol via BroadcastChannel & Storage Sync
export interface SyncEvent {
  type: 'PLAYER_JOINED' | 'GAME_STARTED' | 'ROLE_REVEALED' | 'GAME_RESET';
  roomCode: string;
  playerName?: string;
  gameType?: string;
  payload?: any;
  timestamp: number;
}

const CHANNEL_NAME = 'sufra_multi_phone_sync';

let broadcastChannel: BroadcastChannel | null = null;
if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  broadcastChannel = new BroadcastChannel(CHANNEL_NAME);
}

export const sendSyncEvent = (event: Omit<SyncEvent, 'timestamp'>) => {
  const fullEvent: SyncEvent = { ...event, timestamp: Date.now() };
  
  if (broadcastChannel) {
    broadcastChannel.postMessage(fullEvent);
  }

  try {
    localStorage.setItem('sufra_last_sync_event', JSON.stringify(fullEvent));
  } catch (e) {
    // storage fallback
  }
};

export const subscribeToSyncEvents = (onEvent: (event: SyncEvent) => void) => {
  if (broadcastChannel) {
    broadcastChannel.onmessage = (msg) => {
      if (msg.data) onEvent(msg.data);
    };
  }

  const handleStorage = (e: StorageEvent) => {
    if (e.key === 'sufra_last_sync_event' && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        onEvent(parsed);
      } catch {
        // parse error
      }
    }
  };

  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener('storage', handleStorage);
  };
};
