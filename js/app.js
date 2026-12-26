/*
 * APP: the screens. Shows the introduction, the questions and the results.
 *
 * Answers live only in the "state" object below, in this tab's memory. Nothing is written
 * to cookies or browser storage, and nothing is sent anywhere.
 */
(function (root) {
  const OR = root.OwnerReadiness;
  const main = document.getElementById("main");
  const LAST = OR.questions.length;      // screens: 0 = introduction, then the questions, then the results
  const RESULTS = LAST + 1;

  const state = { screen: 0, answers: OR.emptyAnswers(), seenResults: false };

  /* Small helper to create page elements. Text is always added as plain text, never as HTML. */
  function h(tag, props, ...children) {
    const node = document.createElement(tag);
    Object.entries(props || {}).forEach(([key, value]) => {
      if (value === false || value == null) return;
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (key === "class") node.className = value;
      else node.setAttribute(key, value === true ? "" : value);
    });
    children.flat().forEach((child) => { if (child || child === 0) node.append(child); });
    return node;
  }
  const button = (text, onclick, kind = "primary", extra = {}) =>
    h("button", { type: "button", class: "button " + kind, onclick, ...extra }, text);

  const hasAnswers = () => OR.engine.describe(state.answers).anything || Boolean((state.answers.note + state.answers.prideOther).trim());

  const MAIN = OR.questions.filter((question) => !question.opening);
  const placeOf = (question) => (question.opening ? question.eyebrow : `Question ${MAIN.indexOf(question) + 1} of ${MAIN.length} · ${question.eyebrow}`);

  /* ---------- Moving between screens ---------- */
  function go(screen) {
    history.pushState({ screen }, "");   // only the screen number, so the browser's Back button works
    show(screen);
  }
  function show(screen, firstLoad) {
    state.screen = screen;
    if (screen === RESULTS) state.seenResults = true;
    const view = screen === 0 ? introScreen() : screen === RESULTS ? resultsScreen() : questionScreen(screen);
    main.replaceChildren(view);
    const heading = main.querySelector("h1");
    document.title = heading.textContent + " · Continuum";
    heading.tabIndex = -1;
    if (!firstLoad) heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  window.addEventListener("popstate", (event) => show(event.state ? event.state.screen : 0));
  window.addEventListener("beforeunload", (event) => { if (hasAnswers()) event.preventDefault(); });

  function startOver() {
    if (!window.confirm("Clear all your answers and start again?")) return;
    state.answers = OR.emptyAnswers();
    state.seenResults = false;
    go(0);
  }

  /* ---------- Introduction ---------- */
  function introScreen() {
    const point = (title, text) => h("li", {}, h("strong", {}, title), h("span", {}, text));
    return h("div", { class: "welcome" }, h("div", { class: "wrap intro" },
      h("p", { class: "eyebrow" }, "Owner Readiness Assessment"),
      h("h1", {}, "What’s next for your business?"),
      h("p", { class: "lede" }, "Whether you plan to keep running your business, gradually step back, pass it on, or simply prepare for an uncertain future, this assessment is designed to help you explore your options on your own terms."),
      h("h2", { class: "takeaway-title" }, "What you’ll take away"),
      h("ul", { class: "takeaways" },
        h("li", {}, "A clearer perspective on your personal priorities and business circumstances."),
        h("li", {}, "Thoughtful, personalized guidance without pressure to make a decision."),
        h("li", {}, "A personal reflection report with practical next steps.")),
      h("div", { class: "actions" }, button(hasAnswers() ? "Continue my assessment" : "Begin my assessment", () => go(1))),
      h("p", { class: "quiet" }, "About six minutes. You can skip any question."),
      h("ul", { class: "points" },
        point("No sign-up", "You’ll see your whole reflection without giving an email address."),
        point("No score", "We won’t grade you or tell you whether to sell."),
        point("Private", "Your answers stay in this tab. Nobody else receives them, including buyers and brokers.")),
      h("p", { class: "callout" }, h("strong", {}, "This is a prototype. "), "Please use made-up answers and leave out real names, figures and confidential details.")));
  }

  /* ---------- Questions ---------- */
  function questionScreen(number) {
    const question = OR.questions[number - 1];
    const answers = state.answers;
    // One sentence connecting this question with the previous answer, if there was one.
    const is = OR.engine.describe(answers);
    const link = (OR.links[question.id] || []).find((rule) => rule.when(is));
    const multiple = question.type === "multiple";
    const isChosen = (id) => (multiple ? answers[question.id].includes(id) : answers[question.id] === id);
    const answered = () => (multiple ? answers[question.id].length > 0 : Boolean(answers[question.id])) ||
      Boolean(question.note && answers.note.trim());

    const nextButton = button("", () => go(number + 1));
    const clearButton = button("Clear this answer", () => {
      answers[question.id] = multiple ? [] : null;
      if (question.note) answers.note = "";
      question.options.forEach((option) => { if (option.field) answers[option.field.key] = ""; });
      show(number);
    }, "text");
    function refresh() {
      const last = number === LAST;
      nextButton.textContent = last ? "See my reflection" : answered() ? "Continue" : "Skip this question";
      nextButton.className = "button " + (answered() || last ? "primary" : "secondary");
      clearButton.hidden = !answered();
      extras.forEach((extra) => { extra.view.hidden = !isChosen(extra.id); });
    }

    // An option can reveal its own optional text field. Unticking hides the field but keeps the words.
    const extras = question.options.filter((option) => option.field).map(({ id, field }) => {
      const count = h("span", { class: "quiet" });
      const input = h("input", {
        type: "text", id: field.key, maxlength: field.maxLength, "aria-describedby": field.key + "-help", autocomplete: "off",
        oninput: () => { answers[field.key] = input.value; updateCount(); },
      });
      input.value = answers[field.key];
      const updateCount = () => { count.textContent = `${input.value.length} of ${field.maxLength} characters`; };
      updateCount();
      return { id, view: h("div", { class: "extra-field" }, h("label", { for: field.key }, field.label), h("p", { id: field.key + "-help", class: "quiet" }, field.help), input, count) };
    });

    const options = question.options.map((option) => {
      const input = h("input", {
        type: multiple ? "checkbox" : "radio", name: question.id, value: option.id,
        onchange: () => {
          // Each box is independent: ticking "not sure" never changes any other answer.
          if (!multiple) answers[question.id] = option.id;
          else if (input.checked) answers[question.id] = answers[question.id].concat(option.id);
          else answers[question.id] = answers[question.id].filter((id) => id !== option.id);
          refresh();
        },
      });
      input.checked = isChosen(option.id);
      return h("label", { class: "option" }, input, h("span", {}, option.label));
    });

    let note = null;
    if (question.note) {
      const count = h("span", { class: "quiet" });
      const area = h("textarea", {
        id: "note", rows: 4, maxlength: question.note.maxLength, "aria-describedby": "note-help", autocomplete: "off",
        oninput: () => { answers.note = area.value; updateCount(); refresh(); },
      });
      area.value = answers.note;
      const updateCount = () => { count.textContent = `${area.value.length} of ${question.note.maxLength} characters`; };
      updateCount();
      note = h("div", { class: "note-field" },
        h("label", { for: "note" }, question.note.label),
        h("p", { id: "note-help", class: "quiet" }, question.note.help), area, count);
    }

    refresh();
    return h("div", { class: "wrap question" },
      h("div", { class: "progress" },
        h("p", { class: "eyebrow" }, placeOf(question)),
        h("div", { class: "progress-track", "aria-hidden": "true" }, OR.questions.map((q, i) => h("span", { class: i < number ? "done" : "" })))),
      link && h("p", { class: "link", id: "question-link" }, link.text),
      h("h1", { id: "question-title", "aria-describedby": link ? "question-link" : null }, question.title),
      h("p", { id: "question-help", class: "help" }, question.help),
      h("div", { class: !question.opening ? "options" : question.options.length > 8 ? "options pairs" : "options chips", role: multiple ? "group" : "radiogroup", "aria-labelledby": "question-title", "aria-describedby": "question-help" }, options),
      extras.map((extra) => extra.view),
      note,
      h("div", { class: "actions" },
        button("Back", () => go(number - 1), "secondary"), nextButton,
        state.seenResults && number !== LAST && button("Return to my reflection", () => go(RESULTS), "secondary"),
        clearButton));
  }

  /* ---------- Results ---------- */
  const fromAnswers = (list) => h("p", { class: "from" }, "From your answers: " + list.map((item) => item.text).join(" · "));
  const section = (id, title, ...content) =>
    h("section", { class: "result-section", "aria-labelledby": id }, h("h2", { id }, title), ...content);

  /* The two overlapping squares of the Continuum logo, filled with the owner's own answers. */
  function pictureView(picture) {
    const side = (name, title, lines) => h("div", { class: "side " + name }, h("p", { class: "side-title" }, title), h("ul", {}, lines.map((line) => h("li", {}, line))));
    return h("div", { class: "picture" },
      h("span", { class: "square past-square", "aria-hidden": "true" }), h("span", { class: "square future-square", "aria-hidden": "true" }),
      side("past", "The story so far", picture.past),
      h("div", { class: "side carry" }, h("p", { class: "side-title" }, "What could carry over"), h("p", { class: "carry-text" }, picture.carry)),
      side("future", "What you hope for", picture.future));
  }

  const stepDetails = (step) => [
    h("p", {}, step.text),
    step.lighter && h("p", { class: "lighter" }, "If that’s too much this week, " + step.lighter),
    h("p", { class: "from" }, `${step.time}. You’ll know it helped when ${step.sign}`),
  ];

  function resultsScreen() {
    const result = OR.engine.buildReflection(state.answers);
    const status = h("p", { class: "status", role: "status" });
    const warn = OR.pdf.hasUnsupported(result.note + result.prideInOwnWords);
    const download = () => {
      try {
        OR.pdf.download(result);
        status.textContent = "Your PDF has been created. Check your downloads folder.";
      } catch (error) {
        console.error(error);
        status.textContent = "The PDF couldn’t be created in this browser. You can use your browser’s Print option and choose “Save as PDF”.";
      }
    };
    const showQuestion = (id) => go(OR.questions.findIndex((question) => question.id === id) + 1);

    return h("div", { class: "wrap results" },
      h("p", { class: "eyebrow" }, "Your reflection"),
      h("h1", {}, result.title),
      h("div", { class: "letter" }, result.letter.map((text) => h("p", {}, text))),
      result.picture && pictureView(result.picture),
      h("div", { class: "actions" }, button("Download as PDF", download), button("Change my answers", () => go(1), "secondary")),
      warn && h("p", { class: "callout" }, "Some characters you typed, such as emoji or letters from other alphabets, can’t be shown in the PDF. They’ll appear there as [?]. They’re still shown correctly on this page."),
      status,

      result.points.length > 0 && section("connect", "How your answers connect",
        h("ol", { class: "chain" }, result.points.map((point) => h("li", { class: "point" }, h("h3", {}, point.title), h("p", {}, point.text), fromAnswers(point.because))))),

      result.pathways.length > 0 && section("pathways", "Pathways to explore",
        h("p", { class: "section-note" }, result.pathwayNote),
        h("ul", { class: "paths" }, result.pathways.map((path) => h("li", { class: "pathway" },
          h("h3", {}, path.title), h("p", {}, path.text), h("p", { class: "ask" }, path.question),
          h("p", { class: "from" }, `Who could help: ${path.who}.`),
          path.regional && h("p", { class: "from" }, `${path.regional.label}: ${path.regional.text}`),
          fromAnswers(path.because))))),

      result.steps.length > 1 && section("month", "One month, one thing leading to the next",
        h("p", { class: "section-note" }, "Each step uses the one before. Stop whenever you’ve learned enough."),
        h("ol", { class: "weeks" }, result.steps.map((step) => h("li", { class: "step" },
          h("p", { class: "week" }, `Week ${step.week}`), h("div", {}, h("h3", {}, step.title), stepDetails(step)))))),
      result.steps.length === 1 && section("month", "One thing to try", h("div", { class: "step" }, h("h3", {}, result.steps[0].title), stepDetails(result.steps[0]))),
      result.generalExercise && section("month", "One general exercise", h("div", { class: "step" }, h("h3", {}, result.generalExercise.title), stepDetails(result.generalExercise))),

      result.topics.length > 0 && section("topics", "Also on your mind",
        h("ul", { class: "topics" }, result.topics.map((topic) => h("li", { class: "topic" }, h("h3", {}, topic.title), h("p", {}, topic.text))))),

      result.keep && h("div", { class: "keep" }, h("p", {}, "If you remember one thing"), h("p", {}, result.keep)),

      result.note && section("words", "In your words",
        h("blockquote", {}, "“" + result.note + "”"), h("p", { class: "quiet" }, result.noteCaption)),

      section("answers", "Your answers",
        h("ul", { class: "answers" }, result.summary.map((q) => h("li", {},
          h("div", {}, h("strong", {}, (q.number ? q.number + ". " : "") + q.title), h("p", {}, q.answers.length ? q.answers.join("; ") : "Not answered")),
          button("Change", () => showQuestion(q.id), "text", { "aria-label": `Change your answer to: ${q.title}` }))))),
      h("p", { class: "disclaimer" }, result.disclaimer),

      section("optional", "Only if you’d like",
        h("p", { class: "section-note" }, "You already have everything. These two options are separate, and choosing one doesn’t sign you up for the other."),
        h("div", { class: "cards two" },
          simulatedForm({
            id: "email", title: "Email me a copy",
            intro: "We’d send this reflection to you once.",
            consent: "Yes, email me this reflection once. This doesn’t sign me up for anything else.",
            submit: "Simulate sending",
            done: "Simulated. In a live version, your reflection would now be on its way. No email was sent and the address has been cleared.",
          }),
          simulatedForm({
            id: "follow", title: "Ask for a conversation",
            intro: "A no-obligation talk about your questions, with the Continuum team only. Your answers wouldn’t be attached.",
            consent: "Yes, the Continuum team may contact me at this address about this request. My details won’t be shared with buyers or brokers.",
            submit: "Simulate request",
            done: "Simulated. In a live version, the Continuum team would receive this request. Nothing was sent and the address has been cleared.",
          }))),
      h("div", { class: "actions end" }, button("Start over and clear my answers", startOver, "secondary")));
  }

  /* A pretend form. It checks what was typed, shows a confirmation and forgets the address. */
  function simulatedForm({ id, title, intro, consent, submit, done }) {
    const message = h("p", { class: "status", role: "status" });
    const email = h("input", { type: "email", id: id + "-address", autocomplete: "off", placeholder: "owner@example.com", "aria-describedby": id + "-help" });
    const box = h("input", { type: "checkbox", id: id + "-consent" });
    const fail = (text, field) => { message.className = "status error"; message.textContent = text; field.setAttribute("aria-invalid", "true"); field.focus(); };
    return h("form", {
      class: "card form", novalidate: true, "aria-labelledby": id + "-title",
      onsubmit: (event) => {
        event.preventDefault();
        [email, box].forEach((field) => field.removeAttribute("aria-invalid"));
        if (!/^[^\s@]+@example\.com$/i.test(email.value.trim()))
          return fail("This is a prototype, so please use a made-up address ending in @example.com.", email);
        if (!box.checked) return fail("Please tick the box if you’d like this.", box);
        email.value = "";
        box.checked = false;
        message.className = "status";
        message.textContent = done;
      },
    },
      h("p", { class: "badge" }, "Simulated"), h("h3", { id: id + "-title" }, title), h("p", {}, intro),
      h("label", { for: id + "-address" }, "Email address"), email,
      h("p", { id: id + "-help", class: "quiet" }, "Use a made-up address ending in @example.com."),
      h("label", { class: "consent" }, box, h("span", {}, consent)),
      h("button", { type: "submit", class: "button secondary" }, submit), message);
  }

  history.replaceState({ screen: 0 }, "");
  show(0, true);
})(globalThis);
