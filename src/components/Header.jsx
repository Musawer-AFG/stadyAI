import { MODEL } from '../ai.js';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-[70px] max-w-[1080px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white">✳</span>
          <span>Study<span className="text-indigo-600">AI</span></span>
        </div>
        <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[10px] whitespace-nowrap text-slate-600 sm:text-xs">
          <span aria-hidden="true" className="size-2 rounded-full bg-indigo-600" />
          {MODEL} · Local AI
        </span>
      </div>
    </header>
  );
}
