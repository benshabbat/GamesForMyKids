import { FISH_RADIUS, LABEL_FONT_PX, type Fish } from './wordFishingEngine';

export function drawFishingScene(ctx: CanvasRenderingContext2D, fishes: Fish[], W: number, H: number) {
  const ocean = ctx.createLinearGradient(0, 0, 0, H);
  ocean.addColorStop(0, '#0c4a6e'); ocean.addColorStop(0.5, '#0369a1'); ocean.addColorStop(1, '#075985');
  ctx.fillStyle = ocean; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  for (let i = 0; i < 20; i++) {
    const bx = ((i * 97 + 50) % W); const by = ((i * 83 + 30) % H);
    ctx.beginPath(); ctx.arc(bx, by, 3 + (i % 4), 0, Math.PI * 2); ctx.fill();
  }

  ctx.fillStyle = '#92400e'; ctx.fillRect(0, H - 18, W, 18);
  ctx.fillStyle = '#a16207'; ctx.fillRect(0, H - 22, W, 8);

  for (const fish of fishes) {
    ctx.save(); ctx.translate(fish.x, fish.y); ctx.rotate(Math.sin(fish.wobble) * 0.15);
    const fishColor = fish.disabled ? '#64748b' : fish.color;
    ctx.globalAlpha = fish.disabled ? 0.45 : 1;
    ctx.shadowColor = fishColor; ctx.shadowBlur = fish.disabled ? 0 : 15;
    ctx.beginPath(); ctx.ellipse(0, 0, FISH_RADIUS, FISH_RADIUS * 0.7, 0, 0, Math.PI * 2);
    ctx.fillStyle = fishColor; ctx.fill(); ctx.shadowBlur = 0;
    const tailX = fish.vx > 0 ? -FISH_RADIUS - 12 : FISH_RADIUS + 12;
    ctx.beginPath();
    ctx.moveTo(tailX, 0);
    ctx.lineTo(tailX + (fish.vx > 0 ? -14 : 14), -14);
    ctx.lineTo(tailX + (fish.vx > 0 ? -14 : 14), 14);
    ctx.closePath(); ctx.fillStyle = fishColor; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, FISH_RADIUS, FISH_RADIUS * 0.7, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.font = `${24}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(fish.emoji, 0, -6);
    ctx.font = `bold ${LABEL_FONT_PX}px Arial, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(3,32,64,0.85)'; ctx.lineJoin = 'round';
    ctx.strokeText(fish.label, 0, FISH_RADIUS * 0.7 + 4);
    ctx.fillStyle = '#fff';
    ctx.fillText(fish.label, 0, FISH_RADIUS * 0.7 + 4);
    ctx.restore();
  }
}
