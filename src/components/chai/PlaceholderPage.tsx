type Props = {
  title: string;
  description?: string;
};

const defaultBody =
  "This is placeholder content for the Chai Reader prototype. Use the sidebar and top navigation to explore other screens. In a production app, this area would load lists, filters, reader settings, or marketing copy from your CMS or API.";

export function PlaceholderPage({ title, description = defaultBody }: Props) {
  return (
    <div className="flex-1 bg-white">
      <div className="mx-auto max-w-2xl px-6 py-10 lg:max-w-3xl lg:px-12 lg:py-14">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#2563eb]">Chai Reader</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900">{title}</h1>
        <p className="mt-6 text-base leading-relaxed text-zinc-600">{description}</p>
        <ul className="mt-8 list-disc space-y-2 pl-5 text-sm text-zinc-600">
          <li>Browse saved titles and continue where you left off.</li>
          <li>Switch categories to discover curated collections.</li>
          <li>Open any book to see details, reviews, and recommendations.</li>
        </ul>
      </div>
    </div>
  );
}
