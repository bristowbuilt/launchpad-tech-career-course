const curriculum = [
  { week: 1, day: 1, time: '50 min', title: 'Set up your builder’s desk', teaser: 'Install the few tools you will use all month.', outcome: 'A working editor, terminal, GitHub account, and course folder.', learn: ['What a code editor, terminal, repository, and browser each do.', 'The terminal commands: pwd, ls, cd, mkdir, and clear.'], build: ['Install VS Code, Git, Node.js LTS, and Python 3.', 'Create a GitHub account and a folder named career-course.', 'In the terminal, create a file named notes.txt and open it in VS Code.'], check: 'Say out loud: “My editor changes files; Git records their history; GitHub stores a remote copy.”', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup' },
  { week: 1, day: 2, time: '50 min', title: 'Build the structure with HTML', teaser: 'Use the language that gives a web page meaning.', outcome: 'A one-page career profile with real structure.', learn: ['HTML is the content and meaning of a page—not its visual design.', 'Headings, paragraphs, lists, links, images, and semantic sections.'], build: ['Create index.html in a new project folder.', 'Write a page with an introduction, strengths, goals, and links.', 'Open it in a browser and change one thing without using a tutorial.'], check: 'You can identify the h1, section, ul, li, and a elements in your page.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content' },
  { week: 1, day: 3, time: '50 min', title: 'Make it readable with CSS', teaser: 'Style the page without changing its content.', outcome: 'A profile page with intentional typography, spacing, and color.', learn: ['CSS selectors, properties, values, and the box model.', 'Why margin and padding create different kinds of space.'], build: ['Create styles.css and connect it to index.html.', 'Choose one background, one text color, and one accent color.', 'Add spacing and a readable maximum width.'], check: 'Explain the difference between padding and margin using one element on your page.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics' },
  { week: 1, day: 4, time: '55 min', title: 'Lay out a page for a phone', teaser: 'Make a useful interface fit the screen in your hand.', outcome: 'A responsive two-section page that works at small widths.', learn: ['Flexbox lets a parent arrange its children.', 'Responsive design means adapting to the available space.'], build: ['Use flexbox to place two cards side by side on a large screen.', 'Add one media query so the cards stack on a phone.', 'Use your browser’s device toolbar to test it.'], check: 'Resize the page and confirm nothing requires horizontal scrolling.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox' },
  { week: 1, day: 5, time: '45 min', title: 'Save your work with Git', teaser: 'Treat your project like professional software from the start.', outcome: 'Your first repository is published to GitHub.', learn: ['A commit is a saved checkpoint with a message.', 'A repository is the project plus its history.'], build: ['Run git init, git status, git add, and git commit.', 'Create a GitHub repository and push your project.', 'Write a two-sentence README.'], check: 'Make a small CSS change, then commit it with a specific message.', resource: 'https://skills.github.com/' },
  { week: 1, day: 6, time: '3 hr', title: 'Build your first mini-project', teaser: 'Use what you know without copying a walkthrough.', outcome: 'A finished career-transition landing page.', learn: ['A project is a sequence of small decisions, not a test of memory.', 'Professional pages make their purpose obvious in the first screen.'], build: ['Rebuild your career page from a blank file.', 'Include a headline, a goal, three strengths, and one clear contact action.', 'Test it on your phone and make two improvements.'], check: 'Share the GitHub link with one person and ask whether the page’s purpose is clear in ten seconds.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website' },
  { week: 1, day: 7, time: '90 min', title: 'Week 1 review and cleanup', teaser: 'Turn a pile of new words into a working mental model.', outcome: 'A cleaned-up project and a plain-English technical glossary.', learn: ['How HTML, CSS, Git, GitHub, browser, and terminal work together.'], build: ['Write a README section titled “What I learned.”', 'Add definitions for HTML, CSS, repository, commit, and responsive design.', 'Fix one visual issue you noticed during the week.'], check: 'Explain your project to a nontechnical friend in under 60 seconds.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards' },
  { week: 2, day: 8, time: '50 min', title: 'Give the page a brain with JavaScript', teaser: 'Start making decisions instead of showing only static content.', outcome: 'A tiny application-readiness calculator.', learn: ['Variables hold values. Booleans are true/false. Conditionals choose a path.'], build: ['Create app.js and connect it to your page.', 'Write a score calculator using numbers and if/else.', 'Show the result on the page.'], check: 'Change one input value and predict the result before refreshing.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables' },
  { week: 2, day: 9, time: '50 min', title: 'Organize information with arrays and objects', teaser: 'Model a job application the way software models real-world things.', outcome: 'Sample application data stored in JavaScript.', learn: ['Arrays are ordered lists. Objects group named details about one thing.'], build: ['Create three application objects with company, role, status, and nextStep.', 'Put them inside an applications array.', 'Use console.log to inspect the data.'], check: 'Add a fourth application without changing any existing data.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays' },
  { week: 2, day: 10, time: '55 min', title: 'Meet the DOM', teaser: 'Learn how JavaScript changes what a person sees.', outcome: 'Your sample applications appear as cards on the page.', learn: ['The DOM is the browser’s representation of your HTML.', 'querySelector finds an element; createElement makes a new one.'], build: ['Add an empty section for application cards.', 'Use JavaScript to turn each sample application into a card.', 'Show the company, role, and status.'], check: 'Change one object in the array and watch the card update after refresh.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting' },
  { week: 2, day: 11, time: '55 min', title: 'Capture input with forms', teaser: 'Let a person add information to the app.', outcome: 'A form that adds a new application card.', learn: ['Form inputs provide values. Submit events need to be handled.', 'A function is a reusable named set of instructions.'], build: ['Add inputs for company, role, status, and next action.', 'Write a submit handler that adds a new object to the array.', 'Clear the form after a successful submission.'], check: 'Add one application entirely through the form—without editing the code.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms' },
  { week: 2, day: 12, time: '45 min', title: 'Debug like a builder', teaser: 'Errors are information, not evidence you are bad at this.', outcome: 'A repeatable way to diagnose small problems.', learn: ['The browser console reports JavaScript errors.', 'A good debugging loop: reproduce, isolate, inspect, change, retest.'], build: ['Open DevTools and find the Console tab.', 'Introduce a typo, read the error, and fix it.', 'Add console.log statements to see a value before and after a form submission.'], check: 'Write down the exact error message from one intentional mistake and what it meant.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Debugging_JavaScript' },
  { week: 2, day: 13, time: '3 hr', title: 'Start the Job Search Command Center', teaser: 'Turn your learning into something you would actually use.', outcome: 'A working first version of the month-long project.', learn: ['A minimum viable product solves one clear problem before adding polish.'], build: ['Create a fresh repository named job-search-command-center.', 'Build the form and card list from scratch.', 'Add at least five sample applications and make the layout phone-friendly.'], check: 'Use your tracker to record one real job you might apply to.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events' },
  { week: 2, day: 14, time: '90 min', title: 'Week 2 review: explain the flow', teaser: 'A technical generalist needs to describe how data moves.', outcome: 'A diagram and clear explanation of your app.', learn: ['Input → JavaScript → data array → DOM → visible card.'], build: ['Draw that five-step flow on paper or in a notes app.', 'Add a “How it works” section to your README.', 'Commit and push every unfinished change.'], check: 'Describe what happens after a person presses Add Application.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/What_is_JavaScript' },
  { week: 3, day: 15, time: '50 min', title: 'Make browser data persist', teaser: 'A tracker is only useful if it remembers what you added.', outcome: 'Applications survive a browser refresh.', learn: ['localStorage saves strings in the browser.', 'JSON.stringify saves objects; JSON.parse restores them.'], build: ['Save your applications array to localStorage after changes.', 'Load saved applications when the page opens.', 'Keep sample data only if there is no saved data yet.'], check: 'Add an application, refresh the page, and verify it is still there.', resource: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage' },
  { week: 3, day: 16, time: '50 min', title: 'Make a useful filter', teaser: 'Information gets useful when a person can find what matters.', outcome: 'Status filters for your application list.', learn: ['A filter turns one array into a smaller array that meets a condition.'], build: ['Add buttons for All, Interested, Applied, Interviewing, and Rejected.', 'Show only matching cards when a button is selected.', 'Visually mark the selected filter.'], check: 'Switch filters with ten sample applications and confirm the counts look right.', resource: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter' },
  { week: 3, day: 17, time: '60 min', title: 'Edit and delete safely', teaser: 'Users need control over the data they enter.', outcome: 'Edit and delete actions for each card.', learn: ['Every card needs a reliable way to identify its underlying data.', 'Destructive actions should be deliberate and easy to understand.'], build: ['Add a unique id when creating each application.', 'Add a Delete button with a confirm prompt.', 'Add an Edit button that lets you update the next step.'], check: 'Edit one item, refresh, and verify the saved value is correct.', resource: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find' },
  { week: 3, day: 18, time: '55 min', title: 'Read data from an API', teaser: 'Most business software talks to other software this way.', outcome: 'A page that makes a real network request.', learn: ['An API is a defined way for programs to exchange data.', 'Fetch requests data; JSON is a common response format.'], build: ['Use fetch to request data from https://jsonplaceholder.typicode.com/todos/1.', 'Log the returned object to the console.', 'Show the title from that response in a small “API practice” panel.'], check: 'Find the URL, HTTP method, and JSON response in your browser Network tab.', resource: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
  { week: 3, day: 19, time: '45 min', title: 'Handle empty and error states', teaser: 'Good software tells people what is happening.', outcome: 'A friendlier tracker when data is missing or a request fails.', learn: ['An empty state guides the next action.', 'try/catch lets you handle a failed asynchronous request.'], build: ['Show a helpful message if no applications match a filter.', 'Add a loading message before your API request completes.', 'Add an error message if the request fails.'], check: 'Temporarily change the API URL so it fails; confirm your app responds clearly.', resource: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch' },
  { week: 3, day: 20, time: '3 hr', title: 'Ship version one', teaser: 'Make the project usable before you add more features.', outcome: 'A live app you can show someone.', learn: ['Deployment means making your project available on the web.', 'A quality check is part of finishing, not an optional extra.'], build: ['Check every button, form field, filter, and saved item on your phone.', 'Deploy with GitHub Pages.', 'Add the live link, screenshots, and features list to your README.'], check: 'Send the live link to someone and ask them to add one fake application.', resource: 'https://docs.github.com/en/pages/quickstart' },
  { week: 3, day: 21, time: '90 min', title: 'Week 3 review: tell the product story', teaser: 'Good technical work becomes more valuable when you can explain it.', outcome: 'A one-minute project explanation.', learn: ['Problem, user, solution, technology, outcome is a strong explanation order.'], build: ['Write a five-sentence explanation using that order.', 'Record a practice audio note explaining the app.', 'List three improvements you would make with another week.'], check: 'Explain why localStorage was the right first storage choice for this project.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction' },
  { week: 4, day: 22, time: '55 min', title: 'Automate with Python', teaser: 'Use code to reduce repetitive work.', outcome: 'A Python program that prints a useful summary.', learn: ['Python uses variables, lists, loops, and functions like JavaScript, with different syntax.'], build: ['Create summary.py.', 'Make a list of sample application dictionaries.', 'Write a function that prints company and status for each one.'], check: 'Change the data, run the script again, and identify which part made it flexible.', resource: 'https://docs.python.org/3/tutorial/introduction.html' },
  { week: 4, day: 23, time: '60 min', title: 'Work with CSV data', teaser: 'Many business systems still exchange information this way.', outcome: 'A script that summarizes a CSV export.', learn: ['CSV is a spreadsheet-friendly text format.', 'Python’s csv module reads rows into a program.'], build: ['Create applications.csv with company, role, and status columns.', 'Read it with Python’s csv.DictReader.', 'Print a count of applications in each status.'], check: 'Add one new CSV row and rerun the script without changing any Python.', resource: 'https://docs.python.org/3/library/csv.html' },
  { week: 4, day: 24, time: '55 min', title: 'Ask a database a question with SQL', teaser: 'SQL is the language behind a huge amount of business software.', outcome: 'Five practical database queries.', learn: ['SELECT reads data. WHERE narrows it. ORDER BY sorts it. COUNT measures it.'], build: ['Use an online SQL practice environment or SQLite.', 'Write a SELECT query for all applied jobs.', 'Write queries using WHERE, ORDER BY, COUNT, and GROUP BY.'], check: 'Explain the difference between a database table and a JavaScript array.', resource: 'https://www.sqlite.org/lang_select.html' },
  { week: 4, day: 25, time: '55 min', title: 'Inspect an API with Postman', teaser: 'Learn to test software connections without writing much code.', outcome: 'A saved request and readable API response.', learn: ['Endpoints are URLs; methods describe intent; headers carry extra context.', 'GET retrieves data; POST usually creates it.'], build: ['Install or open Postman web.', 'Send a GET request to https://jsonplaceholder.typicode.com/users/1.', 'Identify the status code, response headers, and JSON body.'], check: 'Write one sentence explaining what an endpoint is to a nontechnical person.', resource: 'https://learning.postman.com/docs/getting-started/quick-start/' },
  { week: 4, day: 26, time: '45 min', title: 'Learn the vocabulary of integrations', teaser: 'Technical customer-facing roles often revolve around these concepts.', outcome: 'A simple integration brief.', learn: ['Authentication proves who is making a request.', 'Parameters, headers, request bodies, and responses are parts of an API conversation.'], build: ['Write an “integration brief” for connecting a job board to your tracker.', 'Name the data you would request, store, and display.', 'Mark what could go wrong and what a user should see.'], check: 'Define API, JSON, endpoint, authentication, and status code without looking them up.', resource: 'https://developer.mozilla.org/en-US/docs/Glossary/API' },
  { week: 4, day: 27, time: '3 hr', title: 'Polish your portfolio project', teaser: 'Small details signal care and make a demo easier.', outcome: 'A project you are comfortable sharing.', learn: ['Accessibility and clear labels improve every interface.', 'A README makes your work legible to a hiring manager.'], build: ['Add labels to form inputs and descriptive button text.', 'Check color contrast and phone layout.', 'Rewrite your README with problem, features, technical choices, setup, and live link.'], check: 'Ask someone to use the app with no instructions. Write down where they hesitate.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML' },
  { week: 4, day: 28, time: '90 min', title: 'Practice the demo', teaser: 'Talking through your work is a technical skill.', outcome: 'A clear outline for a three-minute walkthrough.', learn: ['The best demo is a guided story, not a feature dump.'], build: ['Write this outline: problem, user, live walkthrough, technical choice, next improvement.', 'Practice it twice without reading the script.', 'Trim anything that does not support the story.'], check: 'Can you show localStorage, filtering, and the API panel in under three minutes?', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction' },
  { week: 4, day: 29, time: '90 min', title: 'Record and publish your proof', teaser: 'Finish with something a future employer can actually see.', outcome: 'A 3-minute project video linked from GitHub.', learn: ['A portfolio piece proves ability better than a course-completion badge.'], build: ['Record your screen and voice while demoing the app.', 'Upload the video somewhere you control or link it privately.', 'Add the video link and screenshots to the README.'], check: 'Watch the recording once: does it explain the problem before showing the code?', resource: 'https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository' },
  { week: 4, day: 30, time: '2 hr', title: 'Close the month and choose your next build', teaser: 'You now have a foundation. Keep momentum by choosing one clear next step.', outcome: 'A next-month plan and a finished portfolio package.', learn: ['Progress comes from completed work plus deliberate reflection.'], build: ['Review your deliverables: live app, GitHub repo, Python script, SQL queries, video.', 'Write what felt energizing, confusing, and worth learning next.', 'Choose one 30-day focus: deeper JavaScript, React, Python automation, or cloud/API projects.'], check: 'Write a two-sentence résumé bullet describing your Job Search Command Center.', resource: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Soft_skills' }
];

const stateKey = 'launchpad-completed-days';
const getCompleted = () => new Set(JSON.parse(localStorage.getItem(stateKey) || '[]'));
let completed = getCompleted();
let selectedWeek = 1;
let deferredPrompt;

const byId = (id) => document.getElementById(id);
const escapeHTML = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;' }[character]));

function getNextLesson() {
  return curriculum.find((lesson) => !completed.has(lesson.day)) || curriculum[curriculum.length - 1];
}

function updateProgress() {
  const number = completed.size;
  const percent = Math.round((number / curriculum.length) * 100);
  byId('completedCount').textContent = number;
  byId('progressPercent').textContent = `${percent}%`;
  byId('progressRing').style.setProperty('--progress', `${percent}%`);
  byId('progressRing').setAttribute('aria-label', `${percent} percent complete`);
  byId('streakText').textContent = number === 30 ? '· Course complete' : number ? '· Keep the streak moving' : '· Start with Day 1';
}

function toggleComplete(day) {
  if (completed.has(day)) completed.delete(day); else completed.add(day);
  localStorage.setItem(stateKey, JSON.stringify([...completed].sort((a, b) => a - b)));
  updateProgress();
  renderToday();
  renderLessons();
  if (byId('lessonDialog').open) openLesson(day);
}

function renderToday() {
  const lesson = getNextLesson();
  const done = completed.has(lesson.day);
  byId('todayWeek').textContent = `Week ${lesson.week}`;
  byId('todayCard').innerHTML = `
    <div class="today-meta">Day ${lesson.day} · ${lesson.time}</div>
    <h3>${escapeHTML(lesson.title)}</h3>
    <p>${escapeHTML(lesson.teaser)}</p>
    <div class="today-actions">
      <button class="complete-button" type="button" id="todayComplete">${done ? 'Mark incomplete' : 'Mark complete'}</button>
      <button class="detail-link" type="button" id="todayDetails">View lesson</button>
    </div>`;
  byId('todayComplete').addEventListener('click', () => toggleComplete(lesson.day));
  byId('todayDetails').addEventListener('click', () => openLesson(lesson.day));
}

function renderTabs() {
  const tabs = [1, 2, 3, 4].map((week) => {
    const lessons = curriculum.filter((lesson) => lesson.week === week);
    const done = lessons.filter((lesson) => completed.has(lesson.day)).length;
    return `<button class="week-tab" role="tab" aria-selected="${week === selectedWeek}" data-week="${week}" type="button">Week ${week} · ${done}/${lessons.length}</button>`;
  }).join('');
  byId('weekTabs').innerHTML = tabs;
  byId('weekTabs').querySelectorAll('button').forEach((button) => button.addEventListener('click', () => {
    selectedWeek = Number(button.dataset.week);
    renderTabs();
    renderLessons();
  }));
}

function renderLessons() {
  renderTabs();
  const template = byId('lessonTemplate');
  const list = byId('lessonList');
  list.replaceChildren();
  curriculum.filter((lesson) => lesson.week === selectedWeek).forEach((lesson) => {
    const node = template.content.cloneNode(true);
    const row = node.querySelector('.lesson-row');
    if (completed.has(lesson.day)) row.classList.add('done');
    node.querySelector('.lesson-summary small').textContent = `Day ${lesson.day} · ${lesson.time}`;
    node.querySelector('.lesson-summary strong').textContent = lesson.title;
    node.querySelector('.lesson-summary em').textContent = lesson.teaser;
    node.querySelector('.lesson-open').addEventListener('click', () => openLesson(lesson.day));
    list.append(node);
  });
}

function openLesson(day) {
  const lesson = curriculum.find((item) => item.day === day);
  const done = completed.has(day);
  byId('dialogContent').innerHTML = `
    <div class="dialog-day">Week ${lesson.week} · Day ${lesson.day} · ${lesson.time}</div>
    <h2 class="dialog-title">${escapeHTML(lesson.title)}</h2>
    <p class="dialog-intro">${escapeHTML(lesson.teaser)}</p>
    <section class="lesson-block"><h3>By the end</h3><p>${escapeHTML(lesson.outcome)}</p></section>
    <section class="lesson-block"><h3>Learn</h3><ul>${lesson.learn.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul></section>
    <section class="lesson-block"><h3>Build</h3><ul>${lesson.build.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul></section>
    <section class="lesson-block"><h3>Quick check</h3><p>${escapeHTML(lesson.check)}</p><a class="lesson-resource" href="${lesson.resource}" target="_blank" rel="noreferrer">Open today’s lesson resource ↗</a></section>
    <button class="complete-button dialog-complete" id="dialogComplete" type="button">${done ? 'Mark incomplete' : 'Mark complete'}</button>`;
  byId('dialogComplete').addEventListener('click', () => toggleComplete(day));
  if (!byId('lessonDialog').open) byId('lessonDialog').showModal();
}

function setupInstall() {
  const installButton = byId('installButton');
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installButton.hidden = false;
  });
  installButton.addEventListener('click', async () => {
    if (!deferredPrompt) return byId('installDialog').showModal();
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = undefined;
    installButton.hidden = true;
  });
  byId('openInstallHelp').addEventListener('click', () => byId('installDialog').showModal());
  byId('closeInstallDialog').addEventListener('click', () => byId('installDialog').close());
  window.addEventListener('appinstalled', () => { installButton.hidden = true; });
}

byId('closeDialog').addEventListener('click', () => byId('lessonDialog').close());
renderToday();
renderLessons();
updateProgress();
setupInstall();

if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js'));
