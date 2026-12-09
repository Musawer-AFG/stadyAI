import { useState } from 'react';
import { generateAnswer } from '../ai.js';

const example = 'A relational database stores information in tables made up of rows and columns. A primary key uniquely identifies each row. A foreign key creates a relationship between two tables. SQL is used to retrieve, insert, update and delete data. Database normalization reduces duplication and improves data consistency.';

export default function useStudyAI() {
  const [text, setText] = useState('');
  const [task, setTask] = useState('summarize');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  function clearResult() {
    setAnswer('');
    setError('');
    setCopied(false);
  }

  function changeText(value) {
    setText(value);
    clearResult();
  }

  function changeTask(value) {
    setTask(value);
    clearResult();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading || !text.trim()) return;
    setLoading(true);
    clearResult();
    try {
      setAnswer(await generateAnswer(text, task));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function copyAnswer() {
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setError('');
    } catch {
      setError('Could not copy automatically. Select and copy the answer manually.');
    }
  }

  return {
    text, task, answer, loading, error, copied,
    changeText, changeTask, handleSubmit, copyAnswer,
    loadExample: () => changeText(example),
    reset: () => changeText(''),
  };
}
