export default function StudyToolCard({ item, symbol, selected, onSelect }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`grid cursor-pointer gap-1 rounded-xl border p-4 text-left transition-colors hover:border-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 ${selected ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500' : 'border-slate-200 bg-white'}`}
    >
      <span aria-hidden="true" className={`mb-1 grid size-8 place-items-center rounded-lg text-xl ${selected ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
        {symbol}
      </span>
      <strong className="text-sm font-semibold">{item.label}</strong>
      <span className="text-xs leading-relaxed text-slate-600">{item.description}</span>
    </button>
  );
}
