import { tasks } from '../ai.js';
import StudyToolCard from './StudyToolCard.jsx';

const symbols = { summarize: '≡', explain: '?', quiz: '✓' };

export default function ToolSelector({ task, onSelect, loading }) {
  return (
    <fieldset disabled={loading} className="mb-6 min-w-0">
      <legend className="mb-3 text-sm font-bold">1. Choose a study tool</legend>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {Object.entries(tasks).map(([key, item]) => (
          <StudyToolCard
            key={key}
            item={item}
            symbol={symbols[key]}
            selected={task === key}
            onSelect={() => onSelect(key)}
          />
        ))}
      </div>
    </fieldset>
  );
}
