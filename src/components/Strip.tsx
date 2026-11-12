import { useI18n } from "../i18n";

export function Strip() {
  const { t } = useI18n();
  const items = [...t.strip, ...t.strip, ...t.strip];
  return (
    <div className="strip" data-theme="dark" aria-label={t.strip.join(", ")}>
      <div className="strip-track" aria-hidden="true">
        {items.map((s, i) => (
          <span key={i}>{s}<i /></span>
        ))}
      </div>
    </div>
  );
}
