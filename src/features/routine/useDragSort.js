import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const EDGE = 110; // px desde el borde en los que la página se desplaza sola
const SPEED = 9;

// Puesto que le toca al arrastrado: adelanta a una fila cuando su borde pasa del
// centro de ella. Con el borde, vale aunque las filas tengan alturas distintas.
const getPlace = (rows, from, top, bottom) => rows.filter((row, i) => (
  i < from ? row.middle <= top : i > from && row.middle < bottom
)).length;

// Ordenar una lista arrastrando. ids: los de la lista. onStart: al empezar.
// onMove(id, puesto): al soltar en otro sitio. Los elementos no cambian de orden
// hasta soltar: mientras, solo se desplazan a la vista.
export function useDragSort({ ids, onStart, onMove }) {
  const listRef = useRef(null);
  const active = useRef(null); // datos del arrastre en marcha
  const [drag, setDrag] = useState(null); // { from, to, offset, height }

  useEffect(() => () => cancelAnimationFrame(active.current?.frame), []);

  function update() {
    const { rows, from, startY, pointerY } = active.current;
    const { top, bottom } = rows[from];
    const [min, max] = [rows[0].top - top, rows.at(-1).bottom - bottom];
    const offset = Math.max(min, Math.min(max, pointerY + window.scrollY - startY));
    active.current.to = getPlace(rows, from, top + offset, bottom + offset);
    active.current.canScroll = { up: offset > min, down: offset < max };
    setDrag({ from, to: active.current.to, offset, height: bottom - top });
  }

  function autoScroll() {
    if (!active.current) return;
    const { pointerY, canScroll } = active.current;
    const step = pointerY < EDGE && canScroll.up ? -SPEED
      : pointerY > window.innerHeight - EDGE && canScroll.down ? SPEED : 0;
    if (step) {
      window.scrollBy(0, step);
      update();
    }
    active.current.frame = requestAnimationFrame(autoScroll);
  }

  function start(e, from) {
    if (active.current || e.button !== 0) return;
    const handle = e.currentTarget;
    // Al cerrarse el que estaba abierto, la fila no debe moverse bajo el dedo.
    const before = handle.getBoundingClientRect().top;
    flushSync(onStart);
    window.scrollBy(0, handle.getBoundingClientRect().top - before);

    handle.setPointerCapture(e.pointerId);
    const rows = [...listRef.current.children].map(row => {
      const { top, bottom } = row.getBoundingClientRect();
      return { top: top + window.scrollY, bottom: bottom + window.scrollY, middle: (top + bottom) / 2 + window.scrollY };
    });
    active.current = { id: ids[from], from, rows, pointerId: e.pointerId, pointerY: e.clientY, startY: e.clientY + window.scrollY };
    update();
    autoScroll();
  }

  function move(e) {
    if (active.current?.pointerId !== e.pointerId) return;
    active.current.pointerY = e.clientY;
    update();
  }

  function end(e, isDrop) {
    if (active.current?.pointerId !== e.pointerId) return;
    const { id, from, to, frame } = active.current;
    cancelAnimationFrame(frame);
    active.current = null;
    setDrag(null);
    if (isDrop && to !== from) onMove(id, to);
  }

  function handleKey(e, from) {
    const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    if (ids[from + step]) onMove(ids[from], from + step);
  }

  return {
    listRef,
    isDragging: (i) => drag?.from === i,
    getStyle(i) {
      if (!drag) return undefined;
      const { from, to, offset, height } = drag;
      if (i === from) return { transform: `translateY(${offset}px)` };
      const shift = i > from && i <= to ? -height : i < from && i >= to ? height : 0;
      return { transform: `translateY(${shift}px)`, transition: 'transform 0.15s' };
    },
    getHandleProps: (i) => ({
      onPointerDown: (e) => start(e, i),
      onPointerMove: move,
      onPointerUp: (e) => end(e, true),
      onPointerCancel: (e) => end(e, false),
      onKeyDown: (e) => handleKey(e, i),
      onContextMenu: (e) => e.preventDefault(),
    }),
  };
}
