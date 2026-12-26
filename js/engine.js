/*
 * ENGINE: turns a set of answers into one result object.
 *
 * It knows nothing about the screen or the PDF. Both of those draw the same result,
 * which is why they always say the same thing.
 *
 *   OwnerReadiness.engine.buildReflection(answers) -> result
 */
(function (root) {
  const OR = (root.OwnerReadiness = root.OwnerReadiness || {});
  const MAX_POINTS = 3;
  const MAX_PICTURE_LINES = 4;
  const ROUTES = ["keep", "stepback", "family", "employees", "external"];

  const asList = (value) => (Array.isArray(value) ? value : value ? [value] : []);

  /* The "is" helper that every rule uses. Every check is false for a skipped question. */
  function describe(answers) {
    const chosen = (key) => asList(answers[key]);
    const check = (key) => (...ids) => ids.some((id) => chosen(key).includes(id));
    const wants = check("next");
    const away = check("away");
    const records = check("records");
    const namedValues = chosen("values").filter((id) => id !== "unsure");
    const successorCount = ["family", "employees", "external"].filter((id) => wants(id)).length;
    return {
      wants, away, records,
      pride: check("pride"),
      // Only for quoting back. No rule may draw a conclusion from it.
      prideInOwnWords: check("pride")("other") ? (answers.prideOther || "").trim() : "",
      feels: check("feeling"),
      values: check("values"),
      topic: check("topics"),
      solo: away("solo"),
      dependent: away("struggle", "stop"),
      steady: away("runs", "mostly"),
      gaps: records("scattered", "head"),
      routes: ROUTES.filter((id) => wants(id)),
      successor: successorCount > 0,
      successorCount,
      namedValues,
      namedValueCount: namedValues.length,
      anything: OR.questions.some((question) => chosen(question.id).length > 0),
    };
  }

  /* The owner's own answers that led to a piece of guidance, in question order. */
  function citedAnswers(cites, answers) {
    return OR.questions.flatMap((question) => {
      const wanted = cites[question.id];
      if (!wanted) return [];
      return question.options
        .filter((option) => asList(answers[question.id]).includes(option.id) && (wanted === true || wanted.includes(option.id)))
        .map((option) => ({ question: question.id, text: option.short }));
    });
  }

  const textOf = (value, is) => (typeof value === "function" ? value(is) : value);

  /* The story's preferred points first, then others. One per theme, so they don't repeat. */
  function pickPoints(story, is, answers) {
    const all = OR.guidance.points;
    const preferred = story.points.map((id) => all.find((rule) => rule.id === id));
    const picked = [];
    for (const rule of new Set(preferred.concat(all))) {
      if (picked.length === MAX_POINTS) break;
      if (picked.some((other) => other.theme === rule.theme) || !rule.when(is)) continue;
      const because = citedAnswers(rule.cites, answers);
      if (because.length < 2) continue; // a point has to connect at least two answers
      picked.push({
        id: rule.id,
        theme: rule.theme,
        title: textOf(rule.title, is),
        text: [textOf(rule.text, is), textOf(rule.why, is)].filter(Boolean).join(" "),
        because,
      });
    }
    return picked;
  }

  function pickPathways(is, answers) {
    const regional = OR.regionalNotes;
    return OR.guidance.pathways.filter((rule) => rule.when(is)).map((rule) => ({
      id: rule.id,
      title: textOf(rule.title, is),
      text: textOf(rule.text, is),
      question: textOf(rule.question, is),
      who: textOf(rule.who, is),
      because: citedAnswers(rule.cites, answers),
      regional: regional && regional.pathways[rule.id] ? { label: regional.label, text: regional.pathways[rule.id] } : null,
    }));
  }

  function pickSteps(story, is) {
    const needsLighter = is.feels("tired", "putoff");
    return textOf(story.steps, is).map((step, index) => ({
      week: index + 1,
      title: step.title,
      text: step.text,
      time: step.time,
      sign: step.sign,
      lighter: index === 0 && needsLighter && step.lighter ? step.lighter : "",
    }));
  }

  function pickTopics(is) {
    const labels = OR.questions.find((question) => question.id === "topics").options;
    return OR.guidance.topicNotes
      .filter((note) => is.topic(note.id) && (!note.when || note.when(is)))
      .map((note) => ({ id: note.id, title: labels.find((option) => option.id === note.id).label, text: textOf(note.text, is) }));
  }

  /* The two overlapping squares. Drawn only when there is something true to put on both sides. */
  function buildPicture(story, is, answers) {
    const short = (key) => OR.questions.find((q) => q.id === key).options
      .filter((o) => asList(answers[key]).includes(o.id) && !["unsure", "other"].includes(o.id)).map((o) => o.short);
    const limit = (lines) => lines.length > MAX_PICTURE_LINES
      ? lines.slice(0, MAX_PICTURE_LINES - 1).concat(`and ${lines.length - MAX_PICTURE_LINES + 1} more`) : lines;
    const past = short("pride");
    if (is.away("runs")) past.push("It runs well without me");
    if (is.records("shared")) past.push("Others know where things are");
    const wishes = short("next");
    const future = wishes.concat(short("values"));
    if (is.wants("unsure")) future.push(future.length ? "The rest, still open" : "Still open");
    if (!story.carry || !past.length || !future.length) return null;
    return { past: limit(past), future: limit(future), carry: story.carry };
  }

  function buildReflection(answers) {
    const is = describe(answers);
    let number = 0;
    const summary = OR.questions.map((question) => ({
      id: question.id,
      number: question.opening ? null : ++number,
      title: question.title,
      answers: question.options
        .filter((option) => asList(answers[question.id]).includes(option.id))
        .map((option) => {
          const words = option.field && (answers[option.field.key] || "").trim();
          return words ? `${option.label}: “${words}”` : option.label;
        }),
    }));
    const guidance = OR.guidance;
    const shared = {
      note: (answers.note || "").trim(),
      prideInOwnWords: is.prideInOwnWords,
      noteCaption: guidance.noteCaption,
      pathwayNote: guidance.pathwayNote,
      summary,
      disclaimer: guidance.disclaimer,
    };
    if (!is.anything) {
      return { ...shared, empty: true, story: null, title: guidance.emptyTitle, letter: [guidance.emptyMessage],
        picture: null, points: [], pathways: [], steps: [], topics: [], keep: "", generalExercise: guidance.generalExercise };
    }
    const story = OR.stories.all.find((rule) => rule.when(is));
    const steps = pickSteps(story, is);
    is.hasSteps = steps.length > 1;
    return {
      ...shared,
      empty: false,
      story: story.id,
      title: textOf(story.title, is),
      letter: OR.stories.letter(story, is),
      picture: buildPicture(story, is, answers),
      points: pickPoints(story, is, answers),
      pathways: pickPathways(is, answers),
      steps,
      topics: pickTopics(is),
      keep: textOf(story.keep, is),
      generalExercise: null,
    };
  }

  OR.engine = { buildReflection, describe };
})(globalThis);
