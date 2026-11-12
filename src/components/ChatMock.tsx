import { useI18n } from "../i18n";
import { Img } from "./Img";

export function ChatMock() {
  const { t } = useI18n();
  const c = t.chat;
  return (
    <div className="phone-stage" aria-hidden="true">
      <div className="hero-photo" data-speed="0.82">
        <Img name="hero-mulher-amarelo" alt="" sizes="(max-width: 960px) 60vw, 26vw" eager />
      </div>
      <div className="phone" data-speed="1.06">
        <div className="phone-head">
          <span className="avatar">{c.name.slice(0, 1)}</span>
          <div>
            <strong>{c.name}</strong>
            <small>{c.status}</small>
          </div>
        </div>
        <div className="phone-body">
          {c.messages.map((m, i) => (
            <p key={i} className={`bubble ${m.from}`} style={{ animationDelay: `${1.6 + i * 0.9}s` }}>{m.text}</p>
          ))}
        </div>
      </div>
      <div className="float-card fc-1" data-speed="1.18">
        <span className="dot" />
        <div>
          <strong>{c.card.title}</strong>
          <small>{c.card.when}</small>
        </div>
      </div>
      <div className="float-card fc-2" data-speed="1.25">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 22a2 2 0 002-2h-4a2 2 0 002 2zm6-6V11a6 6 0 10-12 0v5l-2 2v1h16v-1l-2-2z" fill="currentColor" /></svg>
        <div>
          <strong>{c.reminderTag}</strong>
          <small>{c.card.reminder}</small>
        </div>
      </div>
    </div>
  );
}
