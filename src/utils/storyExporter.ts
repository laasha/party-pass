/**
 * High-definition 1080x1920 HTML5 Canvas exporter for Instagram/TikTok Story Cards.
 * Creates a crisp 9:16 vertical PNG image with winner stats, game badge, and QR branding.
 */

export interface StoryExporterData {
  gameTitle: string;
  winnerName: string;
  scoreText: string;
  gameBadge: string;
  tagline: string;
}

export function generateStoryCanvas(data: StoryExporterData): HTMLCanvasElement {
  const width = 1080;
  const height = 1920;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  // Background Dark Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#020617');
  bgGrad.addColorStop(0.3, '#1e1b4b');
  bgGrad.addColorStop(0.7, '#311042');
  bgGrad.addColorStop(1, '#020617');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Decorative Ambient Radial Light Rings
  const glow = ctx.createRadialGradient(width / 2, height / 2 - 100, 50, width / 2, height / 2 - 100, 450);
  glow.addColorStop(0, 'rgba(236, 72, 153, 0.25)');
  glow.addColorStop(0.5, 'rgba(168, 85, 247, 0.15)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(width / 2, height / 2 - 100, 450, 0, Math.PI * 2);
  ctx.fill();

  // Outer Border Frame
  ctx.strokeStyle = 'rgba(244, 114, 182, 0.4)';
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.roundRect(40, 40, width - 80, height - 80, 48);
  ctx.stroke();

  // Top Branding Pill
  ctx.fillStyle = 'rgba(30, 27, 75, 0.9)';
  ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(width / 2 - 220, 120, 440, 70, 35);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fef08a';
  ctx.font = '900 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✨ PARTY PASS GEORGIA ✨', width / 2, 156);

  // Game Title
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 64px sans-serif';
  ctx.fillText(data.gameTitle.toUpperCase(), width / 2, 280);

  // Badge Tag
  ctx.fillStyle = 'rgba(239, 68, 68, 0.2)';
  ctx.strokeStyle = '#f43f5e';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(width / 2 - 180, 340, 360, 56, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fecdd3';
  ctx.font = '800 26px sans-serif';
  ctx.fillText(data.gameBadge, width / 2, 368);

  // Winner Central Card Box
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(140, 460, width - 280, 780, 56);
  ctx.fill();
  ctx.stroke();

  // Crown Icon Circle
  const trophyGrad = ctx.createLinearGradient(width / 2 - 90, 540, width / 2 + 90, 720);
  trophyGrad.addColorStop(0, '#fbbf24');
  trophyGrad.addColorStop(1, '#f97316');
  ctx.fillStyle = trophyGrad;
  ctx.beginPath();
  ctx.arc(width / 2, 630, 90, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 96px sans-serif';
  ctx.fillText('👑', width / 2, 640);

  // Winner Title
  ctx.fillStyle = '#94a3b8';
  ctx.font = '700 32px sans-serif';
  ctx.fillText('საღამოს გამარჯვებული', width / 2, 780);

  // Winner Name
  ctx.fillStyle = '#fef08a';
  ctx.font = '900 72px sans-serif';
  ctx.fillText(data.winnerName, width / 2, 870);

  // Score Badge
  ctx.fillStyle = 'rgba(251, 191, 36, 0.15)';
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(width / 2 - 200, 950, 400, 80, 40);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 38px sans-serif';
  ctx.fillText(data.scoreText, width / 2, 990);

  // Tagline Meme Quote
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'italic 700 36px sans-serif';
  ctx.fillText(`"${data.tagline}"`, width / 2, 1140);

  // Footer CTA Box with QR site link
  ctx.fillStyle = 'rgba(30, 41, 59, 0.9)';
  ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(140, 1320, width - 280, 440, 40);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f472b6';
  ctx.font = '900 36px sans-serif';
  ctx.fillText('ითამაშე უფასოდ ბრაუზერში! 🚀', width / 2, 1400);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 52px sans-serif';
  ctx.fillText('SUFRA.FUN', width / 2, 1480);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 28px sans-serif';
  ctx.fillText('არანაირი აპლიკაციის გადმოწერა • Instant PWA Play', width / 2, 1550);

  // Watermark
  ctx.fillStyle = '#64748b';
  ctx.font = '700 24px sans-serif';
  ctx.fillText('www.sufra.fun • partypass.app', width / 2, 1660);

  return canvas;
}

/**
 * Instant 1-Click Download of Story Card Image
 */
export function downloadStoryCard(data: StoryExporterData, fileName: string = 'sufra-fun-story.png'): void {
  const canvas = generateStoryCanvas(data);
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * Mobile Web Share API Integration for direct Instagram/TikTok Story share
 */
export async function shareStoryCard(data: StoryExporterData): Promise<boolean> {
  const canvas = generateStoryCanvas(data);
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        resolve(false);
        return;
      }

      const file = new File([blob], 'sufra-fun-story.png', { type: 'image/png' });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: 'PartyPass / Sufra.fun Story Card',
            text: `${data.winnerName} - ${data.scoreText} | ითამაშე sufra.fun-ზე! 🚀`,
            files: [file],
          });
          resolve(true);
        } catch {
          resolve(false);
        }
      } else {
        // Fallback: download directly
        downloadStoryCard(data);
        resolve(true);
      }
    }, 'image/png');
  });
}
