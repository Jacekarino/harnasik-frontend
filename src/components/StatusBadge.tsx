import type { IssueStatus } from '../types/api'

const STATUS_CONFIG: Record<
  IssueStatus,
  { label: string; className: string }
> = {
  reported: {
    label: 'Zgłoszone',
    className: 'bg-red-100 text-red-800 border-red-200',
  },
  accepted: {
    label: 'Przyjęte',
    className: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  forwarded: {
    label: 'Przekazane do realizacji',
    className: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  },
  in_progress: {
    label: 'W realizacji',
    className: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  resolved: {
    label: 'Rozwiązane',
    className: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  rejected: {
    label: 'Odrzucone',
    className: 'bg-slate-200 text-slate-700 border-slate-300',
  },
}

export function StatusBadge({ status }: { status: IssueStatus }) {
  const config = STATUS_CONFIG[status]
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  )
}
