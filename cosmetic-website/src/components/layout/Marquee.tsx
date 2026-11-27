/**
 * Scrolling text tab. Pure CSS, so it works in server and client components.
 * Hover pauses it; reduced-motion users get a static line (see globals.css).
 */
export default function Marquee({
  messages,
  className = "",
}: {
  messages: string[];
  className?: string;
}) {
  if (messages.length === 0) return null;

  // Repeat the messages until one group is wider than a large screen.
  const totalChars = messages.reduce((n, m) => n + m.length, 0);
  const repeats = Math.max(2, Math.ceil(240 / Math.max(totalChars, 1)));
  const group = Array.from({ length: repeats }, () => messages).flat();
  // Roughly constant speed whatever the text length.
  const duration = Math.max(25, Math.round(((totalChars * repeats * 8) + group.length * 64) / 55));

  const renderGroup = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {group.map((m, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          <span className="px-8">{m}</span>
          <span className="text-gold-line" aria-hidden>
            ◆
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee overflow-hidden ${className}`}
      role="region"
      aria-label="Announcements"
    >
      <div
        className="marquee-track"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}
