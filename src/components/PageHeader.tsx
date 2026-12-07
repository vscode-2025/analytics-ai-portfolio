export function PageHeader({
  index,
  title,
  description,
}: {
  index: string;
  title: string;
  description: string;
}) {
  return (
    <header className="border-b border-black/10 pb-10 dark:border-white/10">
      <p className="eyebrow">{index} / Portfolio system</p>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">{title}</h1>
        <p className="max-w-xl text-base leading-7 text-black/55 dark:text-white/55">
          {description}
        </p>
      </div>
    </header>
  );
}
