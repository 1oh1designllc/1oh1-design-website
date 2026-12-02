import React, { useEffect, useState } from 'react';

/**
 * TEMPORARY DIAGNOSTIC. Preview builds only — App.jsx renders it behind
 * import.meta.env.VITE_PREVIEW, so it can never reach the real site. Delete
 * this file and its import once the sideways-drag bug on iOS is closed.
 *
 * I cannot run Safari in this environment and Chromium measures the page as
 * clean, so this asks the device itself. The decisive reading is which of the
 * two numbers moves while a finger drags the page sideways:
 *
 *   scrollX moves   -> the document really is wider than the screen, and
 *                      "widest things" below names what is sticking out.
 *   vv.left moves   -> the page is zoomed and the visual viewport is being
 *                      panned. Nothing is overflowing; scale will be above 1.
 */
const OverflowProbe = () => {
  const [open, setOpen] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    let maxScrollX = 0;
    let maxVvLeft = 0;

    const read = () => {
      const de = document.documentElement;
      const vv = window.visualViewport;
      maxScrollX = Math.max(maxScrollX, Math.round(window.scrollX));
      if (vv) maxVvLeft = Math.max(maxVvLeft, Math.round(vv.offsetLeft));

      const vw = de.clientWidth;
      const wide = [];
      document.querySelectorAll('body *').forEach((el) => {
        if (el.closest('[data-probe]')) return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) return;
        const past = Math.round(Math.max(r.right - vw, -r.left));
        if (past > 1) {
          wide.push({
            past,
            tag: el.tagName.toLowerCase(),
            cls: (el.className?.baseVal ?? el.className ?? '').toString().slice(0, 34)
          });
        }
      });
      wide.sort((a, b) => b.past - a.past);

      setData({
        vw,
        scrollW: de.scrollWidth,
        docOver: de.scrollWidth - vw,
        scrollX: Math.round(window.scrollX),
        maxScrollX,
        scale: vv ? Math.round(vv.scale * 100) / 100 : '—',
        vvLeft: vv ? Math.round(vv.offsetLeft) : '—',
        maxVvLeft,
        wide: wide.slice(0, 4)
      });
    };

    read();
    const timer = setInterval(read, 250);
    window.addEventListener('scroll', read, { passive: true });
    window.visualViewport?.addEventListener('scroll', read);
    window.visualViewport?.addEventListener('resize', read);
    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', read);
      window.visualViewport?.removeEventListener('scroll', read);
      window.visualViewport?.removeEventListener('resize', read);
    };
  }, []);

  if (!data) return null;

  if (!open) {
    return (
      <button
        data-probe=""
        type="button"
        onClick={() => setOpen(true)}
        style={{
          position: 'fixed', left: 8, bottom: 8, zIndex: 9999,
          font: '600 12px/1 ui-monospace, monospace', padding: '8px 10px',
          background: '#000', color: '#0f0', border: 0
        }}
      >
        probe
      </button>
    );
  }

  const row = { display: 'flex', justifyContent: 'space-between', gap: 10 };
  const bad = (v) => ({ color: v > 0 ? '#ff5f5f' : '#5fff8f' });

  return (
    <div
      data-probe=""
      style={{
        position: 'fixed', left: 8, right: 8, bottom: 8, zIndex: 9999,
        background: 'rgba(0,0,0,.92)', color: '#eee', padding: 12,
        font: '500 12px/1.45 ui-monospace, SFMono-Regular, Menlo, monospace',
        maxHeight: '45vh', overflowY: 'auto'
      }}
    >
      <div style={{ ...row, marginBottom: 6 }}>
        <strong style={{ color: '#fff' }}>overflow probe</strong>
        <button
          type="button"
          onClick={() => setOpen(false)}
          style={{ background: 'transparent', color: '#eee', border: '1px solid #666', padding: '0 8px' }}
        >
          hide
        </button>
      </div>
      <div style={row}><span>viewport</span><span>{data.vw}</span></div>
      <div style={row}><span>document width</span><span style={bad(data.docOver)}>{data.scrollW} ({data.docOver > 0 ? '+' : ''}{data.docOver})</span></div>
      <div style={row}><span>scrollX now / max</span><span style={bad(data.maxScrollX)}>{data.scrollX} / {data.maxScrollX}</span></div>
      <div style={row}><span>zoom scale</span><span>{data.scale}</span></div>
      <div style={row}><span>vv.left now / max</span><span>{data.vvLeft} / {data.maxVvLeft}</span></div>
      <div style={{ marginTop: 8, color: '#aaa' }}>widest things:</div>
      {data.wide.length === 0 && <div style={{ color: '#5fff8f' }}>nothing past the edge</div>}
      {data.wide.map((w, i) => (
        <div key={i} style={{ color: '#ffd166' }}>
          +{w.past}px &lt;{w.tag}&gt; {w.cls}
        </div>
      ))}
    </div>
  );
};

export default OverflowProbe;
