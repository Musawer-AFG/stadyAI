import Intro from '../components/Intro.jsx';
import ToolSelector from '../components/ToolSelector.jsx';
import StudyInput from '../components/StudyInput.jsx';
import AIResult from '../components/AIResult.jsx';
import useStudyAI from '../hooks/useStudyAI.js';

export default function StudyPage() {
  const study = useStudyAI();

  return (
    <>
      <Intro />
      <form onSubmit={study.handleSubmit}>
        <ToolSelector task={study.task} onSelect={study.changeTask} loading={study.loading} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <StudyInput
            text={study.text}
            task={study.task}
            loading={study.loading}
            onChange={study.changeText}
            onExample={study.loadExample}
            onClear={study.reset}
          />
          <AIResult
            answer={study.answer}
            loading={study.loading}
            error={study.error}
            copied={study.copied}
            onCopy={study.copyAnswer}
          />
        </div>
      </form>
    </>
  );
}
