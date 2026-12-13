export function SectionHeading({
  eyebrow,
  title,
  center = false,
}: {
  eyebrow: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-8 flex flex-col gap-2 ${center ? "items-center text-center" : ""}`}>
      <span className="text-xs font-medium uppercase tracking-widest text-neutral-500">
        {eyebrow}
      </span>
      <h2 className="text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
