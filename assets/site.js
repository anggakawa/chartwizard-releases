/* Chartwizard site behaviour: header, reveals, the illustrated chart, the tour, copy buttons and the guide TOC.
   Everything degrades to visible content without JavaScript, and prefers-reduced-motion turns movement off. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  /* Header and scroll progress ---------------------------------------------- */
  const header = $('[data-header]');
  const progress = $('[data-scroll-progress]');
  let ticking = false;

  function updateScroll() {
    ticking = false;
    const top = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) header.classList.toggle('is-scrolled', top > 10);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? clamp((top / max) * 100, 0, 100) : 0;
      progress.style.width = pct.toFixed(2) + '%';
    }
  }

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScroll);
  }, { passive: true });
  updateScroll();

  /* Reveal on scroll -------------------------------------------------------- */
  const revealItems = $$('[data-reveal]');
  if (revealItems.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(el => el.classList.add('is-visible'));
    } else {
      const watcher = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          watcher.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

      revealItems.forEach((el) => {
        const siblings = Array.from(el.parentElement?.children ?? []).filter(n => n.hasAttribute('data-reveal'));
        const index = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = `${Math.min(index, 5) * 60}ms`;
        watcher.observe(el);
      });
    }
  }

  /* Mobile menu ------------------------------------------------------------- */
  $$('.mobile-menu').forEach((menu) => {
    $$('a', menu).forEach(link => link.addEventListener('click', () => { menu.open = false; }));
    document.addEventListener('click', (e) => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    });
  });

  /* Copy buttons ------------------------------------------------------------ */
  $$('[data-copy-target]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = $(button.getAttribute('data-copy-target'));
      if (!target) return;
      const original = button.textContent;
      try {
        await navigator.clipboard.writeText(target.textContent || '');
        button.textContent = '✓';
      } catch {
        // Keep the label: a failed clipboard write should never look like a disabled button.
      }
      window.setTimeout(() => { button.textContent = original; }, 1600);
    });
  });

  /* Product tour ------------------------------------------------------------ */
  $$('[data-tour]').forEach((tour) => {
    const tabs = $$('.tour-tab', tour);
    const panels = $$('.tour-panel', tour);
    if (tabs.length === 0 || tabs.length !== panels.length) return;

    tour.classList.add('tour-ready');

    function select(index, focus) {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        tab.classList.toggle('is-active', on);
        panels[i].classList.toggle('is-active', on);
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i, false));
      tab.addEventListener('keydown', (event) => {
        let step = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') step = 1;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') step = -1;
        if (event.key === 'Home') step = -i;
        if (event.key === 'End') step = tabs.length - 1 - i;
        if (step === null) return;
        event.preventDefault();
        select((i + step + tabs.length) % tabs.length, true);
      });
    });

    select(0, false);
  });

  /* Guide table of contents ------------------------------------------------ */
  const toc = $('[data-doc-toc]');
  const tocNav = $('[data-doc-toc-nav]');
  const docBody = $('.doc-body');
  if (toc && tocNav && docBody) {
    const headings = $$('.doc-body h2, .doc-body h3', document);
    if (headings.length < 2) {
      toc.hidden = true;
    } else {
      headings.forEach((heading, i) => {
        if (!heading.id) {
          heading.id = (heading.textContent || `section-${i + 1}`)
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
        }
        const link = document.createElement('a');
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent || '';
        if (heading.tagName === 'H3') link.style.paddingLeft = '0.8rem';
        tocNav.appendChild(link);
      });

      if ('IntersectionObserver' in window) {
        const links = new Map($$('a', tocNav).map(a => [a.getAttribute('href').slice(1), a]));
        const current = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach(a => a.classList.remove('is-current'));
            links.get(entry.target.id)?.classList.add('is-current');
          });
        }, { rootMargin: '-20% 0px -65% 0px' });
        headings.forEach(h => current.observe(h));
      }
    }
  }

  /* The illustrated hero chart --------------------------------------------- */
  function seeded(seed) {
    let state = seed >>> 0;
    return () => {
      state ^= state << 13; state >>>= 0;
      state ^= state >> 17;
      state ^= state << 5; state >>>= 0;
      return state / 0x100000000;
    };
  }

  function makeCandles(count, seed, base) {
    const random = seeded(seed);
    const candles = [];
    let close = base;
    for (let i = 0; i < count; i++) {
      const part = i / (count - 1);
      let target;
      if (i < 28) {
        target = base * (1 + 0.04 * Math.sin(part * Math.PI * 4) + 0.006 * i / 28);
      } else if (i < 46) {
        target = base * (1.03 - 0.24 * ((i - 28) / 18));
      } else if (i < 58) {
        target = base * (0.79 + 0.16 * ((i - 46) / 12));
      } else if (i < 70) {
        target = base * (0.95 - 0.14 * ((i - 58) / 12));
      } else if (i < 80) {
        target = base * (0.81 + 0.32 * ((i - 70) / 10));
      } else {
        target = base * (1.13 + 0.015 * ((i - 80) / Math.max(1, count - 81)));
      }
      const noise = (random() - 0.5) * 0.018;
      close = target * (1 + noise);
      const open = candles.length ? candles[candles.length - 1].close : close * (1 - 0.006);
      const high = Math.max(open, close) * (1 + 0.004 + random() * 0.008);
      const low = Math.min(open, close) * (1 - 0.003 - random() * 0.006);
      const volume = 0.25 + random() * 0.75;
      candles.push({ open, high, low, close, volume });
    }
    const factor = 3550 / candles[candles.length - 1].close;
    for (const candle of candles) {
      candle.open *= factor;
      candle.high *= factor;
      candle.low *= factor;
      candle.close *= factor;
    }
    return candles;
  }

  function setupCanvas(canvas) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    if (canvas.width !== width * ratio || canvas.height !== height * ratio) {
      canvas.width = width * ratio;
      canvas.height = height * ratio;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx, width, height };
  }

  function drawHeroChart(canvas, time) {
    const { ctx, width, height } = setupCanvas(canvas);
    const candles = canvas._candles || (canvas._candles = makeCandles(96, 0x51f15e, 3000));
    const start = canvas._start || (canvas._start = performance.now());
    const elapsed = reduceMotion ? 1200 : time - start;
    const intro = clamp(elapsed / 1100, 0, 1);
    const shown = Math.ceil(candles.length * intro);
    const pad = { top: 18, right: 50, bottom: 20, left: 10 };
    const volumeH = Math.max(34, height * 0.17);
    const plotH = height - pad.top - pad.bottom - volumeH - 14;
    const plotW = width - pad.left - pad.right;
    const step = plotW / candles.length;

    let min = Infinity;
    let max = -Infinity;
    for (const c of candles) {
      if (c.low < min) min = c.low;
      if (c.high > max) max = c.high;
    }
    const range = Math.max(1, max - min);
    const y = (price) => pad.top + ((max - price) / range) * plotH;
    const x = (i) => pad.left + step * (i + 0.5);

    ctx.clearRect(0, 0, width, height);

    // Horizontal grid and right-hand prices.
    ctx.font = '9px ui-monospace, "Cascadia Mono", Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 4; i++) {
      const gy = pad.top + (plotH / 4) * i;
      ctx.strokeStyle = 'rgba(244, 246, 235, 0.055)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, gy + 0.5);
      ctx.lineTo(pad.left + plotW, gy + 0.5);
      ctx.stroke();
      const price = max - (range / 4) * i;
      ctx.fillStyle = 'rgba(244, 246, 235, 0.34)';
      ctx.fillText(Math.round(price).toLocaleString('en-US'), pad.left + plotW + 8, gy);
    }

    // Vertical grid.
    for (let i = 0; i < candles.length; i += 12) {
      const gx = pad.left + step * i;
      ctx.strokeStyle = 'rgba(244, 246, 235, 0.035)';
      ctx.beginPath();
      ctx.moveTo(gx + 0.5, pad.top);
      ctx.lineTo(gx + 0.5, pad.top + plotH);
      ctx.stroke();
    }

    // Volume.
    const volTop = pad.top + plotH + 14;
    for (let i = 0; i < shown; i++) {
      const c = candles[i];
      const vh = Math.max(2, c.volume * volumeH);
      ctx.fillStyle = c.close >= c.open ? 'rgba(185, 244, 107, 0.2)' : 'rgba(217, 93, 70, 0.18)';
      ctx.fillRect(x(i) - step * 0.26, volTop + volumeH - vh, Math.max(1.5, step * 0.52), vh);
    }

    // Candles.
    for (let i = 0; i < shown; i++) {
      const c = candles[i];
      const up = c.close >= c.open;
      const color = up ? '#b9f46b' : '#e16b55';
      const cx = x(i);
      const bodyTop = y(Math.max(c.open, c.close));
      const bodyBottom = y(Math.min(c.open, c.close));
      const bodyW = Math.max(1.5, step * 0.54);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, y(c.high));
      ctx.lineTo(cx, y(c.low));
      ctx.stroke();
      ctx.globalAlpha = up ? 0.85 : 0.8;
      ctx.fillRect(cx - bodyW / 2, bodyTop, bodyW, Math.max(1, bodyBottom - bodyTop));
      ctx.globalAlpha = 1;
    }

    // A soft moving average.
    if (shown > 8) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(125, 227, 195, 0.72)';
      ctx.lineWidth = 1.4;
      let started = false;
      for (let i = 0; i < shown; i++) {
        const from = Math.max(0, i - 7);
        let sum = 0;
        for (let j = from; j <= i; j++) sum += candles[j].close;
        const avg = sum / (i - from + 1);
        if (!started) { ctx.moveTo(x(i), y(avg)); started = true; } else ctx.lineTo(x(i), y(avg));
      }
      ctx.stroke();
    }

    // The pattern: two lows, a neckline and a target, drawn once the candles are in.
    if (intro > 0.88) {
      const p1 = 44;
      const neck = 57;
      const p2 = 69;
      const low1 = candles[p1].low;
      const neckPrice = candles[neck].high;
      const low2 = candles[p2].low;
      const target = neckPrice + (neckPrice - low2) * 1.25;
      const invalidation = low2 * 0.985;
      ctx.globalAlpha = clamp((intro - 0.88) / 0.12, 0, 1);

      // Neckline.
      ctx.setLineDash([5, 6]);
      ctx.strokeStyle = 'rgba(185, 244, 107, 0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x(p1), y(neckPrice));
      ctx.lineTo(x(candles.length - 1), y(neckPrice));
      ctx.stroke();

      // Target and invalidation.
      ctx.strokeStyle = 'rgba(185, 244, 107, 0.28)';
      ctx.beginPath();
      ctx.moveTo(x(p1), y(target));
      ctx.lineTo(x(candles.length - 1), y(target));
      ctx.stroke();
      ctx.setLineDash([2, 5]);
      ctx.strokeStyle = 'rgba(225, 107, 85, 0.4)';
      ctx.beginPath();
      ctx.moveTo(x(p1), y(invalidation));
      ctx.lineTo(x(candles.length - 1), y(invalidation));
      ctx.stroke();
      ctx.setLineDash([]);

      // Pattern trace.
      ctx.strokeStyle = 'rgba(185, 244, 107, 0.9)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x(p1), y(low1));
      ctx.lineTo(x(neck), y(neckPrice));
      ctx.lineTo(x(p2), y(low2));
      ctx.stroke();

      // Points.
      [[p1, low1], [neck, neckPrice], [p2, low2]].forEach(([idx, price]) => {
        ctx.beginPath();
        ctx.arc(x(idx), y(price), 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#0a0f0c';
        ctx.fill();
        ctx.strokeStyle = '#b9f46b';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      ctx.globalAlpha = 1;
    }

    // Last price tag, pulsing gently after the entrance.
    if (shown === candles.length) {
      const last = candles[candles.length - 1];
      const ly = y(last.close);
      const pulse = reduceMotion ? 0 : (Math.sin(time / 600) + 1) / 2;
      ctx.strokeStyle = `rgba(185, 244, 107, ${0.28 + pulse * 0.35})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(pad.left, ly + 0.5);
      ctx.lineTo(pad.left + plotW, ly + 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(pad.left + plotW, ly, 3 + pulse * 2, 0, Math.PI * 2);
      ctx.fillStyle = '#b9f46b';
      ctx.globalAlpha = 0.7 + pulse * 0.3;
      ctx.fill();
      ctx.globalAlpha = 1;

      const text = Math.round(last.close).toLocaleString('en-US');
      ctx.font = '9px ui-monospace, "Cascadia Mono", Consolas, monospace';
      const tagW = ctx.measureText(text).width + 12;
      const tagX = pad.left + plotW + 2;
      const tagY = ly - 9;
      ctx.fillStyle = '#b9f46b';
      if (typeof ctx.roundRect === 'function') {
        ctx.beginPath();
        ctx.roundRect(tagX, tagY, tagW, 18, 4);
        ctx.fill();
      } else {
        ctx.fillRect(tagX, tagY, tagW, 18);
      }
      ctx.fillStyle = '#0a0f0c';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, tagX + 6, ly + 0.5);
    }

    // A scan line sweeping the live chart.
    if (!reduceMotion && intro >= 1) {
      const sweep = ((time - start - 1100) / 6200) % 1;
      if (sweep > 0) {
        const sx = pad.left + sweep * plotW;
        const gradient = ctx.createLinearGradient(sx - 70, 0, sx + 10, 0);
        gradient.addColorStop(0, 'rgba(185, 244, 107, 0)');
        gradient.addColorStop(0.85, 'rgba(185, 244, 107, 0.09)');
        gradient.addColorStop(1, 'rgba(185, 244, 107, 0.28)');
        ctx.fillStyle = gradient;
        ctx.fillRect(sx - 70, pad.top, 80, plotH + volumeH + 14);
        ctx.strokeStyle = 'rgba(185, 244, 107, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sx + 0.5, pad.top);
        ctx.lineTo(sx + 0.5, pad.top + plotH + volumeH + 14);
        ctx.stroke();
      }
    }
  }

  const heroCanvas = $('[data-hero-chart]');
  if (heroCanvas) {
    let visible = true;
    let frame = 0;
    const render = (time) => {
      if (!visible) { frame = 0; return; }
      drawHeroChart(heroCanvas, time);
      if (!reduceMotion) frame = window.requestAnimationFrame(render);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !frame) frame = window.requestAnimationFrame(render);
        if (!visible && frame) { window.cancelAnimationFrame(frame); frame = 0; }
      }, { threshold: 0.05 }).observe(heroCanvas);
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (frame) { window.cancelAnimationFrame(frame); frame = 0; }
      } else if (visible && !frame) {
        frame = window.requestAnimationFrame(render);
      }
    });
    if (reduceMotion) drawHeroChart(heroCanvas, performance.now());
    else frame = window.requestAnimationFrame(render);

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (reduceMotion) drawHeroChart(heroCanvas, performance.now());
      }, 120);
    });
  }

  /* The candlestick band in the closer ------------------------------------- */
  const bandCanvas = $('[data-band-chart]');
  if (bandCanvas) {
    const random = seeded(0x2a9f31);
    const candles = [];
    let last = 100;
    for (let i = 0; i < 72; i++) {
      const drift = 0.0008 + 0.0018 * Math.sin(i / 9);
      const close = Math.max(40, last * (1 + drift + (random() - 0.5) * 0.024));
      const open = last;
      candles.push({
        open, close,
        high: Math.max(open, close) * (1 + 0.004 + random() * 0.012),
        low: Math.min(open, close) * (1 - 0.004 - random() * 0.012),
      });
      last = close;
    }

    let visible = true;
    let frame = 0;
    const renderBand = (time) => {
      if (!visible) { frame = 0; return; }
      const { ctx, width, height } = setupCanvas(bandCanvas);
      ctx.clearRect(0, 0, width, height);
      let min = Infinity;
      let max = -Infinity;
      for (const c of candles) { if (c.low < min) min = c.low; if (c.high > max) max = c.high; }
      const range = max - min;
      const y = p => 24 + ((max - p) / range) * (height - 48);
      const step = width / (candles.length - 3);
      const offset = reduceMotion ? 0 : -((time / 85) % step);
      const x = i => i * step + offset;
      for (let i = 0; i < candles.length; i++) {
        const c = candles[i];
        const cx = x(i);
        if (cx < -step || cx > width + step) continue;
        const up = c.close >= c.open;
        ctx.strokeStyle = up ? 'rgba(185, 244, 107, 0.46)' : 'rgba(225, 107, 85, 0.4)';
        ctx.fillStyle = up ? 'rgba(185, 244, 107, 0.28)' : 'rgba(225, 107, 85, 0.24)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, y(c.high));
        ctx.lineTo(cx, y(c.low));
        ctx.stroke();
        const top = y(Math.max(c.open, c.close));
        const bottom = y(Math.min(c.open, c.close));
        ctx.fillRect(cx - step * 0.22, top, Math.max(1.5, step * 0.44), Math.max(1, bottom - top));
      }
      if (!reduceMotion) frame = window.requestAnimationFrame(renderBand);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !frame) frame = window.requestAnimationFrame(renderBand);
        if (!visible && frame) { window.cancelAnimationFrame(frame); frame = 0; }
      }, { threshold: 0.02 }).observe(bandCanvas);
    }
    if (reduceMotion) renderBand(performance.now());
    else frame = window.requestAnimationFrame(renderBand);
  }

  /* Hero pointer parallax --------------------------------------------------- */
  const heroVisual = $('.hero-visual');
  if (heroVisual && canHover && !reduceMotion) {
    const cards = $$('.float-card', heroVisual);
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animating = false;
    const animate = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      cards.forEach((card, i) => {
        const depth = i === 0 ? 10 : -8;
        card.style.translate = `${currentX * depth}px ${currentY * depth}px`;
      });
      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
        window.requestAnimationFrame(animate);
      } else {
        animating = false;
      }
    };
    heroVisual.addEventListener('pointermove', (event) => {
      const rect = heroVisual.getBoundingClientRect();
      targetX = clamp((event.clientX - rect.left) / rect.width - 0.5, -0.5, 0.5);
      targetY = clamp((event.clientY - rect.top) / rect.height - 0.5, -0.5, 0.5);
      if (!animating) { animating = true; window.requestAnimationFrame(animate); }
    });
    heroVisual.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      if (!animating) { animating = true; window.requestAnimationFrame(animate); }
    });
  }

  /* Visit and download counts ----------------------------------------------- */
  // Cookieless counts sent to GoatCounter's /count endpoint with its documented pixel parameters (the same requests its
  // count.js makes), so no third-party script runs here. The layout names the endpoint only when _config.yml has a
  // GoatCounter code and the page is not a checkout page. Local builds and automated browsers never count.
  const counter = $('meta[name="goatcounter"]')?.content;
  const localHost = location.protocol === 'file:' ||
    /^(localhost|127\.|0\.0\.0\.0|\[::1\]|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);
  if (counter && !localHost && !navigator.webdriver) {
    const send = (params) => {
      const url = counter + '?' + new URLSearchParams({ ...params, rnd: Math.random().toString(36).slice(2) });
      if (!(navigator.sendBeacon && navigator.sendBeacon(url))) new Image().src = url;
    };
    // The path only: a query string can carry campaign tags or anything else someone pasted into a link.
    send({
      p: location.pathname,
      t: document.title,
      r: document.referrer,
      s: [screen.width, screen.height, window.devicePixelRatio || 1].join(','),
    });
    // A click on a download button is an event named after the platform; its title says which button and language.
    $$('[data-track]').forEach((link) => link.addEventListener('click', () => {
      const from = link.dataset.trackFrom || 'link';
      send({ p: link.dataset.track, t: from + ' (' + document.documentElement.lang + ')', e: 'true' });
    }));
  }
})();
