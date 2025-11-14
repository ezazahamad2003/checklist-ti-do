import { RetroEntry } from './types';

// This is where you'll add new articles by coding them directly
export const articles: RetroEntry[] = [
  {
    id: 'evals-nov-14-2025',
    weekLabel: 'Week 3 - Nov 14',
    createdAt: '2025-11-14T10:31:00.000Z',
    title: 'LLM Evals Overview',
    content: `<h1 class="text-3xl font-bold mb-4 mt-6 text-gray-100">⭐ LLM Evals (Simple Explanation)</h1>

<p class="mb-4 text-gray-300">LLM evals are just a way to check how good an AI's answers are.</p>
<p class="mb-4 text-gray-300">Think of it like grading a student's homework — but for an AI.</p>

<h2 class="text-2xl font-bold mb-3 mt-6 text-gray-100">🟠 1. What Are We Scoring?</h2>

<img src="/day1/Screenshot 2025-11-14 101721.png" alt="Scoring criteria" class="rounded-lg shadow-md my-4" style="max-width: 70%; height: auto; display: block; margin-left: auto; margin-right: auto;" />

<p class="mb-4 text-gray-300">When an AI gives an answer, we check:</p>

<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2"><strong class="text-gray-100">Correctness</strong> → Is the answer right?</li>
  <li class="mb-2"><strong class="text-gray-100">Clarity</strong> → Is it easy to understand?</li>
  <li class="mb-2"><strong class="text-gray-100">Usefulness</strong> → Does it actually help?</li>
  <li class="mb-2"><strong class="text-gray-100">Creativity</strong> → Is it thoughtful or generic?</li>
</ul>

<p class="mb-4 text-gray-300">These 4 things help us define what a "good answer" means for Scopic.</p>

<h2 class="text-2xl font-bold mb-3 mt-6 text-gray-100">🟠 2. Two Ways to Evaluate</h2>

<img src="/day1/Screenshot 2025-11-14 101749.png" alt="Two ways to evaluate" class="rounded-lg shadow-md my-4" style="max-width: 70%; height: auto; display: block; margin-left: auto; margin-right: auto;" />

<p class="mb-4 text-gray-300">There are two categories of evaluations:</p>

<h3 class="text-xl font-bold mb-2 mt-4 text-gray-100">✔️ Manual Evals</h3>
<p class="mb-4 text-gray-300">Humans look at answers and score them.</p>
<p class="mb-4 text-gray-300">Great for small tests, important decisions, or legal-quality checks.</p>

<h3 class="text-xl font-bold mb-2 mt-4 text-gray-100">⚙️ Automated Evals</h3>
<p class="mb-4 text-gray-300">AI or scripts score the responses automatically.</p>
<p class="mb-4 text-gray-300">Great for:</p>
<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2">comparing prompts</li>
  <li class="mb-2">testing new model settings</li>
  <li class="mb-2">running lots of tests quickly</li>
</ul>

<p class="mb-4 text-gray-300"><strong class="text-gray-100">Tools we can use:</strong></p>
<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2">OpenAI Evals</li>
  <li class="mb-2">LangChain Evals</li>
  <li class="mb-2">TrueLens</li>
</ul>

<p class="mb-4 text-gray-300"><strong class="text-gray-100">Scoring Styles:</strong></p>
<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2">0–5 score</li>
  <li class="mb-2">Yes / No</li>
  <li class="mb-2">"Panel of AIs" voting</li>
</ul>

<h2 class="text-2xl font-bold mb-3 mt-6 text-gray-100">🟠 3. How an Evaluation Actually Works</h2>

<img src="/day1/Screenshot 2025-11-14 102330.png" alt="Evaluation process" class="rounded-lg shadow-md my-4" style="max-width: 70%; height: auto; display: block; margin-left: auto; margin-right: auto;" />

<p class="mb-4 text-gray-300">Every evaluation has 4 parts:</p>

<h3 class="text-xl font-bold mb-2 mt-4 text-gray-100">(1) Dataset</h3>
<p class="mb-4 text-gray-300">These are our test examples — like sample questions or sample document requests.</p>

<h3 class="text-xl font-bold mb-2 mt-4 text-gray-100">(2) Evaluator</h3>
<p class="mb-4 text-gray-300">This is who grades the answer:</p>
<p class="mb-4 text-gray-300">A human, or another AI, or a scoring script.</p>

<h3 class="text-xl font-bold mb-2 mt-4 text-gray-100">(3) Task</h3>
<p class="mb-4 text-gray-300">This is the job we are testing — for example:</p>
<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2">"Generate a Mutual NDA"</li>
  <li class="mb-2">"Summarize this email chain"</li>
  <li class="mb-2">"Explain this clause clearly"</li>
</ul>

<h3 class="text-xl font-bold mb-2 mt-4 text-gray-100">(4) Interpretation</h3>
<p class="mb-4 text-gray-300">This is how we read the results:</p>
<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2">Did the new prompt do better than the older one?</li>
  <li class="mb-2">Did it reduce hallucinations?</li>
  <li class="mb-2">Are responses more consistent?</li>
</ul>

<h2 class="text-2xl font-bold mb-3 mt-6 text-gray-100">🟠 Why Evals Matter for Scopic</h2>

<p class="mb-4 text-gray-300">Evals help us:</p>
<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2">choose better prompts</li>
  <li class="mb-2">avoid hallucinations</li>
  <li class="mb-2">improve accuracy in legal documents</li>
  <li class="mb-2">make RAG or template-based generation more reliable</li>
  <li class="mb-2">move from "it works sometimes" → "it works every time"</li>
</ul>

<p class="mb-4 text-gray-300">Instead of guessing, we measure.</p>
<p class="mb-4 text-gray-300">And once we measure, we can improve fast.</p>

<h2 class="text-2xl font-bold mb-3 mt-8 text-gray-100">🟠 Legal Co-Pilot vs Legal Agent (Simple Overview)</h2>

<h3 class="text-xl font-bold mb-2 mt-4 text-gray-100">Legal Co-Pilot</h3>
<p class="mb-4 text-gray-300">A legal co-pilot is like a smart assistant that helps a lawyer work faster.</p>
<p class="mb-4 text-gray-300">It can draft clauses, summarize documents, explain terms, and suggest edits — but the lawyer is always in control.</p>

<p class="mb-4 text-gray-300">Examples that already exist today:</p>
<p class="mb-4 text-gray-300">Harvey • Lexis+ AI • CoCounsel • Spellbook</p>
<p class="mb-4 text-gray-300">These tools sit next to the lawyer and make drafting + reviewing easier.</p>

<h3 class="text-xl font-bold mb-2 mt-6 text-gray-100">Legal Agent</h3>
<p class="mb-4 text-gray-300">A legal agent is more like an intern that can take actions, not just answer questions.</p>
<p class="mb-4 text-gray-300">Instead of drafting only when asked, it can:</p>

<ul class="ml-4 mb-4 text-gray-300">
  <li class="mb-2">monitor emails or a document system,</li>
  <li class="mb-2">find relevant files,</li>
  <li class="mb-2">extract key info,</li>
  <li class="mb-2">prepare first drafts automatically,</li>
  <li class="mb-2">and follow multi-step workflows.</li>
</ul>

<p class="mb-4 text-gray-300">This requires more autonomy and tool-use than a co-pilot.</p>

<h3 class="text-xl font-bold mb-2 mt-6 text-gray-100">Where the industry is now</h3>
<p class="mb-4 text-gray-300">Legal co-pilots already exist and are widely used today.</p>
<p class="mb-4 text-gray-300">Legal agents are emerging, but it's still early — and we don’t yet know exactly how workflows, regulations, and law-firm adoption will evolve.</p>`,
  },
  {
    id: 'week-2-nov-7',
    weekLabel: 'Week 2 - Nov 7',
    createdAt: '2025-11-07T00:00:00.000Z',
    title: 'Second Week Check-in',
    content: `Another week, another retro!

📊 Progress made:
- Completed major project milestone
- Improved team collaboration
- Learned new development techniques

🔄 Areas to focus:
- Better time management
- More thorough code reviews
- Documentation improvements

Remember: continuous improvement is key!`,
  },
  {
    id: 'week-1-nov-1',
    weekLabel: 'Week 1 - Nov 1',
    createdAt: '2025-11-01T00:00:00.000Z',
    title: 'First Weekly Retro',
    content: `Welcome to your weekly retrospective!

This is a sample entry to get you started. Use this space to reflect on your week:

✅ What went well?
❌ What could be improved?
💡 Key learnings
🎯 Goals for next week

Feel free to edit or replace these articles by modifying the lib/articles.ts file!`,
  },
];
