interface PlaceholderPageProps {
  title: string
  description: string
  sprint: string
}

export function PlaceholderPage({
  title,
  description,
  sprint,
}: PlaceholderPageProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
        {sprint}
      </span>
      <h1 className="mt-3 text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-600">{description}</p>
    </div>
  )
}
