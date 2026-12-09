function ResultPlaceholder({ loading }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 py-7 text-center text-slate-600">
      {loading ? (
        <span aria-hidden="true" className="mb-4 size-8 animate-spin rounded-full border-[3px] border-indigo-100 border-t-indigo-600 motion-reduce:animate-none" />
      ) : (
        <span aria-hidden="true" className="mb-4 grid size-14 place-items-center rounded-2xl bg-indigo-50 text-3xl text-indigo-600">✳</span>
      )}
      <strong className="text-sm text-slate-700">{loading ? 'AI is working' : 'Your result will appear here'}</strong>
      <p className="mt-1.5 max-w-[250px] text-sm">
        {loading ? 'The first request may take longer while the model loads.' : 'Choose a tool, enter some text, and generate your answer.'}
      </p>
    </div>
  );
}

export default function AIResult({ answer, loading, error, copied, onCopy }) {
  return (
    <section aria-busy={loading} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex min-h-6 items-center justify-between gap-2">
        <h2 className="text-sm font-bold">3. AI result</h2>
        {answer && (
          <button type="button" onClick={onCopy} className="cursor-pointer text-xs font-semibold text-indigo-700 hover:underline">
            {copied ? 'Copied!' : 'Copy text'}
          </button>
        )}
      </div>
      <div aria-live="polite" className="flex min-h-[252px] flex-1 flex-col rounded-xl border border-slate-200 bg-slate-50">
        {loading || !answer ? <ResultPlaceholder loading={loading} /> : (
          <div className="p-4 text-sm leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">{answer}</div>
        )}
      </div>
      {error && <div role="alert" className="mt-2.5 rounded-lg bg-red-50 p-3 text-sm text-red-800 [overflow-wrap:anywhere]">{error}</div>}
      <p className="mt-3 text-xs text-slate-500">AI can make mistakes. Check important information against your course material.</p>
    </section>
  );
}
