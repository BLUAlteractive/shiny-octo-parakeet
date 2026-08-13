/**
 * Canvas renderer for a MAIN CHARACTER collectible card.
 *
 * The canvas is the single source of truth: what you see in the preview is
 * exactly the file that downloads, so there is only ever one layout to keep
 * honest. 750x1050 is a 2.5x3.5in trading card at 300dpi.
 */
(function (global) {
  'use strict';

  const W = 750;
  const H = 1050;

  const DISPLAY = "'Arial Black', 'Helvetica Neue', Impact, sans-serif";
  const BODY = "'Helvetica Neue', Arial, sans-serif";

  /* ── small canvas helpers ─────────────────────────────────────────── */

  function roundRect(ctx, x, y, w, h, r) {
    if (ctx.roundRect) {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  /** Canvas has no letter-spacing everywhere yet, so space it by hand. */
  function tracked(ctx, text, x, y, spacing, align) {
    const chars = text.split('');
    let width = 0;
    chars.forEach(function (c) { width += ctx.measureText(c).width + spacing; });
    width -= spacing;

    let cursor = x;
    if (align === 'center') cursor = x - width / 2;
    if (align === 'right') cursor = x - width;

    chars.forEach(function (c) {
      ctx.fillText(c, cursor, y);
      cursor += ctx.measureText(c).width + spacing;
    });
    return width;
  }

  /** Shrink until it fits — long names should never blow out the card. */
  function fitFont(ctx, text, maxWidth, startSize, weight, family) {
    let size = startSize;
    do {
      ctx.font = weight + ' ' + size + 'px ' + family;
      size -= 2;
    } while (ctx.measureText(text).width > maxWidth && size > 24);
    return size + 2;
  }

  function wrap(ctx, text, maxWidth, maxLines) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';

    words.forEach(function (word) {
      const next = line ? line + ' ' + word : word;
      if (ctx.measureText(next).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);

    return lines.slice(0, maxLines);
  }

  /* ── card parts ───────────────────────────────────────────────────── */

  function paintBackground(ctx, u) {
    const bg = ctx.createLinearGradient(0, 0, W * 0.4, H);
    bg.addColorStop(0, u.wash);
    bg.addColorStop(0.55, u.ink);
    bg.addColorStop(1, '#05040a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W / 2, 400, 40, W / 2, 400, 520);
    glow.addColorStop(0, u.accent + '3a');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
  }

  function paintFrame(ctx, u) {
    ctx.save();
    ctx.strokeStyle = u.accent;
    ctx.lineWidth = 5;
    roundRect(ctx, 22, 22, W - 44, H - 44, 30);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.5;
    roundRect(ctx, 36, 36, W - 72, H - 72, 22);
    ctx.stroke();
    ctx.restore();
  }

  function paintPhoto(ctx, image, u) {
    const x = 62, y = 132, w = W - 124, h = 556, r = 18;

    ctx.save();
    roundRect(ctx, x, y, w, h, r);
    ctx.clip();

    if (image) {
      const scale = Math.max(w / image.width, h / image.height);
      const dw = image.width * scale;
      const dh = image.height * scale;
      ctx.drawImage(image, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);

      // Tint it toward the universe so every card reads as one family —
      // held back to 0.6 so real skin tones survive the wash.
      ctx.globalCompositeOperation = 'soft-light';
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = u.wash;
      ctx.fillRect(x, y, w, h);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(x, y, w, h);

      // Placeholder silhouette so the empty state still looks like a card.
      ctx.fillStyle = u.accent + '55';
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h * 0.42, 92, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w / 2, y + h * 1.02, 168, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.62)';
      ctx.font = '600 24px ' + BODY;
      ctx.textAlign = 'center';
      ctx.fillText('YOUR PHOTO HERE', x + w / 2, y + h - 44);
      ctx.textAlign = 'left';
    }

    // Bottom fade, so the name below always has contrast to sit on.
    const fade = ctx.createLinearGradient(0, y + h - 190, 0, y + h);
    fade.addColorStop(0, 'transparent');
    fade.addColorStop(1, u.ink);
    ctx.fillStyle = fade;
    ctx.fillRect(x, y + h - 190, w, 190);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, w, h, r);
    ctx.stroke();
  }

  function paintHeader(ctx, u) {
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 22px ' + DISPLAY;
    tracked(ctx, 'MAIN CHARACTER', 64, 88, 3.4, 'left');

    ctx.fillStyle = u.accent;
    ctx.font = '700 18px ' + BODY;
    tracked(ctx, u.label.toUpperCase(), W - 64, 88, 2.6, 'right');

    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(64, 106);
    ctx.lineTo(W - 64, 106);
    ctx.stroke();
  }

  function paintIdentity(ctx, state, u) {
    const name = (state.name || 'YOUR NAME').toUpperCase();
    const title = (state.title || u.defaultTitle).toUpperCase();
    const power = state.power || 'Signature move goes here.';

    const size = fitFont(ctx, name, W - 128, 92, '900', DISPLAY);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 ' + size + 'px ' + DISPLAY;
    ctx.fillText(name, 64, 782);

    ctx.fillStyle = u.accent;
    ctx.font = '700 22px ' + BODY;
    tracked(ctx, title, 64, 822, 2.2, 'left');

    ctx.strokeStyle = u.accent + '66';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64, 848);
    ctx.lineTo(W - 64, 848);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '400 25px ' + BODY;
    wrap(ctx, power, W - 128, 2).forEach(function (line, i) {
      ctx.fillText(line, 64, 890 + i * 34);
    });
  }

  function paintFooter(ctx, u) {
    const y = 952;

    ctx.fillStyle = u.accent;
    roundRect(ctx, 64, y, 132, 46, 23);
    ctx.fill();

    ctx.fillStyle = u.paper;
    ctx.font = '900 21px ' + DISPLAY;
    tracked(ctx, '1 OF 1', 130, y + 31, 1.6, 'center');

    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.font = '600 15px ' + BODY;
    tracked(ctx, u.series, 214, y + 30, 1.8, 'left');

    // Barcode: decorative, but it is what makes it read as a real product.
    let bx = W - 64;
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 26; i++) {
      const bw = (i % 3 === 0) ? 4 : 2;
      bx -= bw + 3;
      ctx.fillRect(bx, y + 6, bw, 34);
    }
  }

  function paintSheen(ctx) {
    const sheen = ctx.createLinearGradient(0, H, W, 0);
    sheen.addColorStop(0, 'transparent');
    sheen.addColorStop(0.44, 'rgba(255,255,255,0.05)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.13)');
    sheen.addColorStop(0.56, 'rgba(255,255,255,0.05)');
    sheen.addColorStop(1, 'transparent');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, W, H);
  }

  /* ── entry point ──────────────────────────────────────────────────── */

  function render(canvas, state) {
    const ctx = canvas.getContext('2d');
    const u = state.universe;

    ctx.clearRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';

    paintBackground(ctx, u);
    paintPhoto(ctx, state.image, u);
    paintHeader(ctx, u);
    paintIdentity(ctx, state, u);
    paintFooter(ctx, u);
    paintSheen(ctx);
    paintFrame(ctx, u);
  }

  global.MCCard = { render: render, WIDTH: W, HEIGHT: H };

})(window);
