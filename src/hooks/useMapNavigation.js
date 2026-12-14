import { useRef, useState } from "react";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function useMapNavigation({ width, height, focusPoint, viewportWidth = width, viewportHeight = height, initialZoom = 1, maxZoom = 3 }) {
  const minZoom = 1;
  const baseScale = Math.min(viewportWidth / width, viewportHeight / height);
  const svgRef = useRef(null);
  const dragRef = useRef(null);
  const draggedRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  function constrain({ zoom, x, y }) {
    const scale = zoom * baseScale;
    const dx = viewportWidth - width * scale;
    const dy = viewportHeight - height * scale;
    return { zoom, x: dx >= 0 ? dx / 2 : clamp(x, dx, 0), y: dy >= 0 ? dy / 2 : clamp(y, dy, 0) };
  }

  function initialView() {
    const scale = initialZoom * baseScale;
    const [fx, fy] = initialZoom > 1 && focusPoint ? focusPoint : [width / 2, height / 2];
    return constrain({ zoom: initialZoom, x: viewportWidth / 2 - fx * scale, y: viewportHeight / 2 - fy * scale });
  }

  const [view, setView] = useState(initialView);
  const defaultView = initialView();
  const canReset = view.zoom !== defaultView.zoom || Math.abs(view.x - defaultView.x) > 0.1 || Math.abs(view.y - defaultView.y) > 0.1;

  function changeZoom(amount) {
    setView(current => {
      const zoom = clamp(current.zoom + amount, minZoom, maxZoom);
      const ratio = zoom / current.zoom;
      const fx = current.zoom === 1 && focusPoint ? current.x + focusPoint[0] * baseScale : viewportWidth / 2;
      const fy = current.zoom === 1 && focusPoint ? current.y + focusPoint[1] * baseScale : viewportHeight / 2;
      return constrain({ zoom, x: fx - (fx - current.x) * ratio, y: fy - (fy - current.y) * ratio });
    });
  }

  function resetView() {
    dragRef.current = null;
    draggedRef.current = false;
    setIsDragging(false);
    setView(initialView());
  }

  function getPoint(event) {
    const svg = svgRef.current;
    const matrix = svg?.getScreenCTM();
    if (!matrix) return null;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(matrix.inverse());
  }

  function onPointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    draggedRef.current = false;
    if (view.zoom <= minZoom || event.target.closest('[role="button"]')) return;
    const point = getPoint(event);
    if (!point) return;
    dragRef.current = { id: event.pointerId, point, view };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const point = getPoint(event);
    if (!point) return;
    const dx = point.x - drag.point.x;
    const dy = point.y - drag.point.y;
    if (Math.hypot(dx, dy) > 3) draggedRef.current = true;
    if (draggedRef.current) setView(constrain({ ...drag.view, x: drag.view.x + dx, y: drag.view.y + dy }));
  }

  function onPointerEnd(event) {
    if (dragRef.current?.id !== event.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  function consumeDrag() {
    const result = draggedRef.current;
    draggedRef.current = false;
    return result;
  }

  return {
    svgRef, zoom: view.zoom, minZoom, maxZoom, canReset,
    transform: `translate(${view.x} ${view.y}) scale(${view.zoom * baseScale})`,
    isDragging, isZoomed: view.zoom > minZoom,
    zoomIn: () => changeZoom(0.5), zoomOut: () => changeZoom(-0.5), resetView, consumeDrag,
    pointerHandlers: { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onLostPointerCapture: () => { dragRef.current = null; setIsDragging(false); } },
  };
}
