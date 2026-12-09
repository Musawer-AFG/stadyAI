import test from 'node:test';
import assert from 'node:assert/strict';
import { generateAnswer, MODEL, tasks, MAX_LENGTH } from '../src/ai.js';

for (const task of Object.keys(tasks)) {
  test(`${task} sends the correct HTTP request and reads the model response`, async () => {
    const fakeFetch = async (url, options) => {
      assert.equal(url, '/api/generate');
      assert.equal(options.method, 'POST');
      const body = JSON.parse(options.body);
      assert.equal(body.model, MODEL);
      assert.equal(body.stream, false);
      assert.ok(body.prompt.includes(tasks[task].instruction));
      assert.ok(body.prompt.includes('React is a library.'));
      return { ok: true, json: async () => ({ response: ' Test response. ' }) };
    };
    assert.equal(await generateAnswer('React is a library.', task, fakeFetch), 'Test response.');
  });
}
const unusedFetch = () => { throw new Error('Should not call fetch'); };
test('rejects empty input', async () => assert.rejects(generateAnswer('  ', 'quiz', unusedFetch), /Enter some/));
test('rejects oversized input', async () => assert.rejects(generateAnswer('x'.repeat(MAX_LENGTH + 1), 'quiz', unusedFetch), /no more than/));
test('rejects unknown task', async () => assert.rejects(generateAnswer('notes', 'unknown', unusedFetch), /valid study tool/));
test('reports missing model', async () => assert.rejects(generateAnswer('notes', 'quiz', async () => ({ ok: false, status: 404 })), /ollama pull/));
test('reports unavailable API', async () => assert.rejects(generateAnswer('notes', 'quiz', async () => { throw new Error('network'); }), /Cannot reach/));
test('reports empty output', async () => assert.rejects(generateAnswer('notes', 'quiz', async () => ({ ok: true, json: async () => ({ response: ' ' }) })), /no text/));
