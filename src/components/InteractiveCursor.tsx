'use client';

import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, select, label, [data-interactive="true"], .catalis-card.cursor-pointer';
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea';

export function InteractiveCursor() {
  const layerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layer = layerRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!layer || !ring || !dot) return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let rafId = 0;
    let visible = false;
    let pressing = false;
    let hoverMode: 'default' | 'interactive' | 'text' = 'default';

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringScale = 1;
    let currentRingScale = 1;

    const spawnRipple = (x: number, y: number, kind: 'touch' | 'click') => {
      // Cap concurrent ripple nodes for smooth multi-touch performance.
      while (layer.querySelectorAll('.iqra-ripple-node').length >= 6) {
        layer.querySelector('.iqra-ripple-node')?.remove();
      }

      const node = document.createElement('div');
      node.className = `iqra-ripple-node ${kind === 'touch' ? 'iqra-ripple-touch' : 'iqra-ripple-click'}`;
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;

      const glow = document.createElement('span');
      glow.className = 'iqra-ripple-glow';
      const wave = document.createElement('span');
      wave.className = 'iqra-ripple-ring';

      node.appendChild(glow);
      node.appendChild(wave);

      layer.appendChild(node);
      const cleanup = () => node.remove();
      wave.addEventListener('animationend', cleanup, { once: true });
      window.setTimeout(cleanup, 750);
    };

    const syncAppearance = () => {
      if (pressing) {
        ringScale = hoverMode === 'interactive' ? 1.12 : 0.78;
      } else if (hoverMode === 'interactive') {
        ringScale = 1.45;
      } else if (hoverMode === 'text') {
        ringScale = 0.68;
      } else {
        ringScale = 1;
      }

      ring.dataset.mode = hoverMode;
      ring.dataset.pressing = pressing ? 'true' : 'false';
      dot.dataset.mode = hoverMode;
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      dotX += (targetX - dotX) * 0.45;
      dotY += (targetY - dotY) * 0.45;
      currentRingScale += (ringScale - currentRingScale) * 0.22;

      ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${currentRingScale.toFixed(3)})`;
      dot.style.transform = `translate3d(${dotX - 4}px, ${dotY - 4}px, 0) scale(${hoverMode === 'interactive' ? 0.7 : 1})`;

      const settled =
        Math.abs(targetX - ringX) < 0.15 &&
        Math.abs(targetY - ringY) < 0.15 &&
        Math.abs(targetX - dotX) < 0.15 &&
        Math.abs(targetY - dotY) < 0.15 &&
        Math.abs(ringScale - currentRingScale) < 0.01;

      if (!settled && visible) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId && isFinePointer) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isFinePointer || e.pointerType !== 'mouse') return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        dotX = targetX;
        dotY = targetY;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const nextMode: 'default' | 'interactive' | 'text' = target?.closest(TEXT_INPUT_SELECTOR)
        ? 'text'
        : target?.closest(INTERACTIVE_SELECTOR)
          ? 'interactive'
          : 'default';

      if (nextMode !== hoverMode) {
        hoverMode = nextMode;
        syncAppearance();
      }

      scheduleTick();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        spawnRipple(e.clientX, e.clientY, 'touch');
        return;
      }

      if (isFinePointer && e.pointerType === 'mouse' && e.button === 0) {
        pressing = true;
        syncAppearance();
        scheduleTick();
        spawnRipple(e.clientX, e.clientY, 'click');
      }
    };

    const handlePointerUp = () => {
      if (!pressing) return;
      pressing = false;
      syncAppearance();
      scheduleTick();
    };

    const handlePointerLeave = () => {
      if (!visible) return;
      visible = false;
      pressing = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <div ref={ringRef} className="iqra-cursor-ring" style={{ opacity: 0 }} />
      <div ref={dotRef} className="iqra-cursor-dot" style={{ opacity: 0 }} />
    </div>
  );
}
