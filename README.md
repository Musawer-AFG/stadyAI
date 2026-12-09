# StudyAI — University React Project

A small study assistant built with React, Vite, Tailwind CSS v4, and the real Ollama REST API. It summarizes lecture notes, explains topics, and generates practice questions. No database, registration, cloud API key, or separate custom backend is required.

## Run on Windows

1. Install Node.js 22 LTS (or a newer supported LTS) from https://nodejs.org/.
2. Install Ollama from https://ollama.com/download/windows and open it.
3. Open PowerShell and download the lightweight AI model (roughly 806 MB, plus Ollama itself):

   ```powershell
   ollama pull gemma3:1b
   ```

4. Extract the StudyAI ZIP. Open the extracted StudyAI folder in VS Code. Open its terminal (the folder containing package.json) and run:

   ```powershell
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (normally http://127.0.0.1:5173). Click **Try example**, choose a study tool and generate an answer.

Internet is needed for the initial installations and model download. After setup, the model runs locally and can work offline. Inference speed depends on your computer. Keep Ollama open during the demonstration.

## How the API works

React collects the user input and uses `fetch()` in `src/ai.js` to send a POST request to `/api/generate`. Vite forwards the request to Ollama at `http://127.0.0.1:11434/api/generate`. Ollama runs the Gemma 3 1B model and returns JSON. React reads the `response` property and displays the generated answer.

Request example (PowerShell):

```powershell
$body = @{ model = 'gemma3:1b'; prompt = 'Explain a primary key in one sentence.'; stream = $false } | ConvertTo-Json
Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/generate' -Method Post -ContentType 'application/json' -Body $body
```

## Files

- `src/App.jsx` — top-level layout only
- `src/pages/StudyPage.jsx` — assembles the study workspace
- `src/components/` — Header, Intro, ToolSelector, StudyToolCard, StudyInput, AIResult and Footer
- `src/hooks/useStudyAI.js` — React state, form submission, loading, errors, example, reset and clipboard logic
- `src/ai.js` — prompts, HTTP request, input validation and errors
- `src/index.css` — Tailwind CSS import; responsive styling is in JSX utility classes
- `@tailwindcss/vite` — Tailwind v4 integration; no separate Tailwind config is required
- `vite.config.js` — local API proxy
- `tests/ai.test.js` — tests of the API client with mock responses

## Useful commands

`npm test` runs the API client tests (mocked network calls). `npm run build` makes a production bundle. `npm run preview` serves that bundle locally with the same API proxy. The static bundle alone is not enough for online deployment: a reachable AI service and appropriate server-side proxy would be needed. This version is designed for local presentation.

## Troubleshooting

- If the API cannot be reached, start the Ollama Windows application. You can also run `ollama serve` if it is not already running. A port-in-use message usually means an instance is already running.
- If the model is missing, run `ollama pull gemma3:1b` and `ollama list`.
- The first answer may take longer as the model loads. Use shorter input on a slower computer.
- If PowerShell blocks npm.ps1, use `npm.cmd install` and `npm.cmd run dev`, or use Command Prompt.
- AI output can be inaccurate; verify against course materials. The small model is chosen for accessibility, not maximum accuracy.

## Presentation summary

StudyAI demonstrates React components, useState, event handling, asynchronous JavaScript, HTTP POST, JSON, loading and error states, and generative AI integration. Its objective is to make study material easier to understand without requiring a paid API key.

References: https://docs.ollama.com/api/generate, https://ollama.com/library/gemma3 and https://tailwindcss.com/docs/installation/using-vite
"# stadyAI" 
