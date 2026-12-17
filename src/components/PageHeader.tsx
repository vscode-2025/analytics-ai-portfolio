import { translate, type Language } from "../i18n";

export function PageHeader({
  index,
  title,
  description,
  language,
}: {
  index: string;
  title: string;
  description: string;
  language: Language;
}) {
  return (
    <header className="border-b border-black/10 pb-10 dark:border-white/10">
      <p className="eyebrow">
        {index} / {translate("Portfolio system", language)}
      </p>
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.8fr] lg:items-end">
        <h1 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
          {translate(title, language)}
        </h1>
        <p className="max-w-xl text-base leading-7 text-black/55 dark:text-white/55">
          {translate(description, language)}
        </p>
      </div>
    </header>
  );
}
