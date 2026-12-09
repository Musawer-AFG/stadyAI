import { MAX_LENGTH, tasks } from '../ai.js';

export default function StudyInput({ text, task, loading, onChange, onExample, onClear }) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex min-h-6 items-center justify-between gap-2">
        <label htmlFor="notes" className="text-sm font-bold">2. Your study material</label>
        <button type="button" disabled={loading} onClick={onExample} className="cursor-pointer text-xs font-semibold whitespace-nowrap text-indigo-700 hover:underline disabled:cursor-not-allowed disabled:opacity-60">
          Try example
        </button>
      </div>
      <textarea
        id="notes"
        value={text}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Paste your lecture notes or type a topic you want to understand..."
        maxLength={MAX_LENGTH}
        disabled={loading}
        required
        className="block min-h-[220px] w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed placeholder:text-slate-400 focus:border-indigo-500 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-300 disabled:opacity-60"
      />
      <div className="mt-2.5 mb-4 flex items-center justify-between text-xs text-slate-500">
        <button type="button" onClick={onClear} disabled={loading} className="cursor-pointer font-semibold hover:underline disabled:cursor-not-allowed disabled:opacity-60">Clear</button>
        <span>{text.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()}</span>
      </div>
      <button type="submit" disabled={loading || !text.trim()} className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-60">
        {loading ? 'Generating…' : `${tasks[task].label} with AI`}
        {!loading && <span aria-hidden="true">→</span>}
      </button>
    </section>
  );
}
