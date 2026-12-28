export function SectionHeading({
  eyebrow,
  title,
  titleMuted,
  center = false,
}: {
  eyebrow: string;
  title: string;
  titleMuted?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-8 flex flex-col gap-2 ${center ? "items-center text-center" : ""}`}>
      <span className="text-sm font-medium text-blue-600">{eyebrow}</span>
      <h2 className="text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-950 sm:text-5xl">
        {title}
        {titleMuted && <span className="text-neutral-400"> {titleMuted}</span>}
      </h2>
    </div>
  );
}
