import { useTranslation } from "react-i18next";
import { Plus, Minus, RotateCcw, Hand } from "lucide-react";

export default function MapControls({ zoom, minZoom = 1, maxZoom = 3, canReset = zoom !== minZoom, onZoomIn, onZoomOut, onReset, mobile = false, panEnabled = false, onTogglePan }) {
  const { t } = useTranslation();
  const key = "networkPage.interactive.controls";
  const buttonClass = "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-dark/85 text-white transition-colors hover:border-accent hover:bg-accent hover:text-dark disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-dark/85 disabled:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:h-10 sm:w-10";
  const buttons = [
    { icon: Plus, label: "zoomIn", action: onZoomIn, disabled: zoom >= maxZoom },
    { icon: Minus, label: "zoomOut", action: onZoomOut, disabled: zoom <= minZoom },
    { icon: RotateCcw, label: "reset", action: onReset, disabled: !canReset },
  ];
  return (
    <div role="group" aria-label={t(`${key}.label`)} className={mobile ? "flex flex-wrap items-center justify-center gap-2 py-3" : "absolute right-4 top-4 z-20 flex flex-col items-center gap-1.5"}>
      {buttons.map(({ icon: Icon, label, action, disabled }) => (
        <button key={label} type="button" className={buttonClass} onClick={action} disabled={disabled} aria-label={t(`${key}.${label}`)} title={t(`${key}.${label}`)}><Icon size={19} strokeWidth={1.7} /></button>
      ))}
      {mobile && <button type="button" onClick={onTogglePan} disabled={zoom <= minZoom} aria-pressed={panEnabled && zoom > minZoom} aria-label={t(`${key}.togglePan`)} title={t(`${key}.togglePan`)} className={`${buttonClass} ${panEnabled && zoom > minZoom ? "!bg-accent !text-dark" : ""}`}><Hand size={19} strokeWidth={1.7} /></button>}
      <span className="px-1 text-xs font-medium tabular-nums text-white/60">{Math.round(zoom * 100)}%</span>
    </div>
  );
}
