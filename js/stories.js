/*
 * STORIES: the opening letter, the picture, the weekly steps and the closing line.
 *
 * The first story whose "when" matches is used. Within it, the wording adapts to the answers.
 * "is" works as described in guidance.js.
 *
 *   title    the headline, also on the front of the PDF
 *   insight  the last paragraph of the letter, after "what you told us" and "how it feels"
 *   carry    the words where the two squares overlap
 *   points   preferred points from guidance.js, by id
 *   steps    a month of steps, each using the one before.
 *            lighter = a smaller version, offered to owners who are tired or have put this off
 *   keep     "If you remember one thing"
 *
 * SAFE TO EDIT: any text inside quotes. Never write about a question that was skipped.
 */
(function (root) {
  const OR = (root.OwnerReadiness = root.OwnerReadiness || {});

  const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);
  const list = (items) => items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
  const firstMatch = (pairs) => { const hit = pairs.find(([matches]) => matches); return hit ? hit[1] : ""; };

  /* ---------- What you told us: the first paragraph ---------- */
  const PRIDE = {
    ground: "building something from the ground up", customers: "the trust you’ve earned from your customers", people: "the people and team you’ve built",
    quality: "the quality of your products or services", jobs: "creating jobs and opportunities for others", provide: "providing financial security for yourself or your family",
    community: "contributing to your community", hard: "overcoming challenges and difficult years", innovate: "bringing new ideas to life",
    independence: "the independence and freedom it has given you", expertise: "the knowledge and expertise you’ve developed", lasting: "building something that can last beyond you",
  };
  const FEELINGS = { content: "content", curious: "curious", tired: "tired", pulled: "pulled in more than one direction", worried: "worried about getting it wrong" };
  const FUTURES = {
    keep: "carrying on as you are", stepback: "stepping back from the day-to-day", family: "passing it to family",
    employees: "passing it to employees", external: "passing it to someone outside",
  };

  function prideSentence(is) {
    const items = Object.keys(PRIDE).filter((id) => is.pride(id)).map((id) => PRIDE[id]);
    const named = firstMatch([
      [items.length > 4, `You’re proud of a lot here, including ${list(items.slice(0, 3))}.`],
      [items.length > 2, `You’re proud of ${list(items)}.`],
      [items.length === 2, `You’re proud of ${items[0]}, and of ${items[1]}.`],
      [items.length === 1, `You’re proud of ${items[0]}.`],
      [is.pride("unsure"), "You said it’s hard to name what you’re proud of right now, and that’s a fair answer."],
    ]);
    // The owner's own words are only ever quoted. Nothing is concluded from them.
    const own = is.prideInOwnWords;
    const quote = own ? `“${own}”${/[.!?…]$/.test(own) ? "" : "."}` : "";
    return [named, quote && (named ? "You added, in your own words: " : "Asked what you’re most proud of, you said: ") + quote].filter(Boolean).join(" ");
  }
  function futureSentence(is) {
    const unsure = is.wants("unsure");
    if (is.routes.length === 0) return unsure ? "You’re not sure yet what you’d like to happen next." : "";
    if (is.routes.length > 1) {
      const names = is.routes.map((id) => FUTURES[id]);
      return (names.length === 2 ? `You can picture both ${list(names)}.` : `You can picture more than one future: ${list(names)}.`) +
        (unsure ? " You also said you’re not sure yet." : "");
    }
    const wish = {
      keep: "You’d like to carry on much as you are.",
      stepback: "You’d like to step back from the day-to-day and stay the owner.",
      family: "You’d like someone in the family to carry the business on.",
      employees: is.solo ? "You’d like to pass the business to an employee one day." : "You’d like to pass the business to the people who work in it.",
      external: "You’d like to pass the business to someone outside it.",
    }[is.routes[0]];
    return wish + (unsure ? " Beyond that, you’re not sure, and you said so." : "");
  }
  function feelingSentence(is) {
    const items = Object.keys(FEELINGS).filter((id) => is.feels(id)).map((id) => FEELINGS[id]);
    const putOff = is.feels("putoff");
    if (items.length) return `When you think about the future, you feel ${list(items)}${putOff ? ", and you’ve been putting it off" : ""}.`;
    if (putOff) return "You’ve been putting off thinking about the future.";
    return is.feels("unsure") ? "You’re not sure how you feel about the future." : "";
  }

  /* ---------- How it feels: the second paragraph. One feeling at most, never a diagnosis. ---------- */
  function feelingParagraph(is) {
    return firstMatch([
      [is.feels("tired") && is.wants("unsure"), "It might help to treat this as two questions. One is “How do I get some room to breathe?” The other is “What do I want for this business?” When you’re worn out they can feel like the same question. The first is easier to answer, and you may see the second differently once you have."],
      [is.feels("tired") && is.routes.length === 1 && is.wants("keep"), "Being tired doesn’t have to mean you want something different. It may mean the way the business runs needs to give you more back."],
      [is.feels("tired") && is.wants("stepback") && is.routes.length === 1, "Wanting some of your time back is reason enough. You don’t need a bigger plan before you start."],
      [is.feels("tired") && is.routes.length > 0, "Tiredness can make a decision feel more urgent than it is. Getting a little room first can help you choose something, and not only stop something."],
      [is.feels("pulled") && is.wants("family") && is.routes.length === 1, (is.values("legacy") ? "That may be because you’re holding two hopes at once. You’d like what you’ve built to last." : "That may be because you’re holding two hopes at once. You’d like the business to go on.") + " You may also want the people you care about to be free to choose. Neither has to give way, but it can help to talk about them separately."],
      [is.feels("worried"), "Worry often shows up around things that matter. Nothing below is a commitment, and each step is small enough to undo."],
      [is.feels("pulled"), "You don’t have to settle that today. It can help to ask what each direction would protect, before asking which one is right."],
      [is.feels("tired"), "That’s worth taking seriously on its own, before any plan for the business."],
      [is.feels("putoff"), "That’s understandable. It’s a big question with no deadline. So the first step here is small, and it doesn’t ask you to decide anything."],
    ]);
  }

  /* ---------- Today, in one clause, built only from Questions 2 and 3 ---------- */
  function today(is) {
    const runs = firstMatch([
      [is.solo, "you work alone"], [is.away("stop"), "the business would largely stop without you"], [is.away("struggle"), "the business would struggle without you"],
      [is.away("mostly"), "the business mostly runs without you"], [is.away("runs"), "the business would run well without you"],
      [is.away("unsure"), "you’re not sure how a month without you would go"],
    ]);
    const records = firstMatch([
      [is.records("head"), "much of what you know is in your head"], [is.records("scattered"), "what others would need is spread across different places"],
      [is.records("onlyme"), "you’re the only one who knows where things are"], [is.records("shared"), "others know where to look"],
      [is.records("unsure"), "you’re not sure what others could find"],
    ]);
    if (!runs || !records) return runs || records;
    const good = is.records("shared");
    if (is.steady) return runs + (good ? ", and " : ", but ") + records;
    if (is.away("unsure") && is.records("unsure")) return "you’re not sure how a month without you would go, or what others could find";
    return runs + (good ? ", but " : ", and ") + records;
  }
  const Today = (is) => cap(today(is));
  const weak = (is) => is.dependent || is.solo || is.gaps || is.records("onlyme");
  const hasToday = (is) => today(is) !== "";

  /* ---------- Steps used by more than one story ---------- */
  const listWhatWaits = {
    title: "Keep a list of what waits for you",
    text: "For five working days, note each question or decision that comes to you. Just notice. You don’t have to fix anything this week.",
    time: "Two minutes a day", sign: "you can see which ones come up most.",
    lighter: "do it for one day.",
  };
  const giveOneAway = (is) => ({
    title: "Give one of them away",
    text: "Choose the easiest item on the list and tell one person it’s theirs for the next two weeks." +
      (is.gaps ? " Talk through how you’d decide it while they take notes, including the “it depends” parts." : " Agree that you’ll talk about it afterward, not during."),
    time: "20 to 30 minutes", sign: "it was decided without coming back to you.",
  });
  const twoWeeksAhead = (is, title) => ({
    title, text: "Describe two ordinary weeks three years from now: one where little has changed, one where a lot has. Underline what you’d look forward to in each.",
    time: "30 minutes", sign: "one appeals to you more, or you know what’s missing from both.",
  });
  const halfDayAway = (is) => ({
    title: is.feels("tired") ? "Use the time you’ve freed to rest" : "Be out of reach for half a day",
    text: is.feels("tired")
      ? "Take one half-day completely off. Don’t use it to plan. See what reached you anyway, and add it to the list."
      : "Tell people you’ll be unavailable except for a true emergency. Afterward, add whatever got stuck to your list.",
    time: "Half a day", sign: is.feels("tired") ? "you didn’t check in." : "you know what still needs you, and it’s shorter than you expected, or clearer.",
  });
  const soloCover = [
    { title: "Write one page: “If I’m unavailable”", text: "List current customers, what’s due this month, who to call, where the records are, and what can wait. Say where passwords are kept, but don’t write them down.", time: "45 minutes", sign: "it fits on one page.", lighter: "write down three customers and who should call them." },
    { title: "Show it to one person you trust", text: "Walk them through the page, then ask them to find two things while you say nothing. Fix whatever slowed them down.", time: "30 minutes", sign: "they found both without your help." },
    { title: "Let them answer one real customer question", text: "Choose an ordinary one and let them use only the page. Agree beforehand what they can say on your behalf.", time: "15 minutes", sign: "the customer got what they needed." },
    { title: "Take a day off with your cover in place", text: "A real one, with your phone away. If the page held up, put the next day off in the calendar.", time: "One day, for you", sign: "nobody needed you, or you know exactly why they did." },
  ];

  /* ---------- The stories ---------- */
  const one = (is, route) => is.routes.length === 1 && is.wants(route);

  const stories = [
    /* --- More than one future --- */
    {
      id: "several", when: (is) => is.routes.length > 1,
      title: "You can picture more than one future. You don’t have to pick one yet",
      insight: (is) => "The useful work now is finding out what each would ask of you, and of the other people involved." +
        (weak(is) ? ` One thing helps whichever way you go. ${Today(is)}, and easing that is useful under every plan.`
          : is.steady ? ` ${Today(is)}, so you have time to look properly.` : ""),
      carry: "What matters to you, whichever way you go",
      points: ["family-and-employees", "external-and-internal", "keep-and-later", "pulled-protecting", "successor-solo", "successor-dependent", "stepback-solo", "stepback-dependent"],
      steps: (is) => [
        { title: "Choose two things you’d want to protect", text: is.namedValueCount > 2
            ? "You named several things that matter. Write each on a slip of paper and remove one at a time until two are left."
            : "Finish this sentence twice: “Whatever happens, I want to protect…” Be specific enough that someone else would understand.",
          time: "15 minutes", sign: is.namedValueCount > 2 ? "you know which was hardest to give up." : "someone else would know what you mean.", lighter: "choose just one." },
        { title: "Hold each future up against them", text: "Draw a small grid with your possible futures across the top and your two priorities down the side. Mark each box yes, no or don’t know.", time: "20 minutes", sign: "you have at least one “don’t know”." },
        { title: "Find out one of the “don’t knows”", text: "Pick the one that would change your thinking most. It’s usually one conversation or one number. Ask, and don’t announce anything.", time: "30 minutes", sign: "a “don’t know” became a yes or a no." },
        { title: "Look at the grid again", text: "Update it with what you’ve learned. If one future has faded, let it go. If not, choose the next question and a date to look again.", time: "15 minutes", sign: "the picture is simpler than it was, or you know why it isn’t." },
      ],
      keep: "Find out one thing you don’t know. Then look again.",
    },

    /* --- Family --- */
    {
      id: "family", when: (is) => one(is, "family"),
      title: "You’re hoping to hand on more than a business",
      insight: (is) => weak(is)
        ? `There’s a practical side too. ${Today(is)}. So right now it’s hard for anyone in your family to see what they’d be saying yes or no to. Showing them may need to come before asking them.`
        : is.steady
          ? `${Today(is)}. That helps, because whoever follows you wouldn’t have to hold everything together alone. It leaves the more personal question: whether someone in the family would want this, and would feel free to say no.`
          : "Before anyone can give a real answer, they need to see what the work involves. Showing them may need to come before asking them.",
      carry: "How you do things, and why",
      points: ["know-how-handed-on", "yes-today", "show-first"],
      steps: (is) => [
        { title: "Record one decision you make by instinct", text: `Choose something ${is.pride("hard") ? "the difficult years" : "experience has"} taught you. Talk it through into your phone as if explaining it to someone new, including the “it depends” parts.`, time: "20 minutes", sign: "someone else could follow your reasoning.", lighter: "just write down which decision you’d choose." },
        { title: "Do that task with someone in the family", text: "Use last week’s recording as the starting point. Let them try it. Notice what they ask about, and don’t bring up the future yet.", time: "An hour, on an ordinary day", sign: "they asked something you hadn’t thought to explain." },
        { title: "Ask one open question", text: "Now they’ve seen some of it, try: “What part, if any, would you like this business to play in your life?” Say that nothing is decided and that no is a fine answer.", time: "30 minutes, away from work", sign: "you learned something you hadn’t assumed." },
        is.solo
          ? { title: "Decide what their answer changes", text: "If they were curious, choose the next task to do together. If not, thank them for being honest, and show the same recording to a peer who could cover for you.", time: "20 minutes", sign: "there’s a next step, whatever they said." }
          : { title: "Hand over one decision, to anyone", text: "Use what you learned about explaining your thinking. Pick one low-risk decision and let a relative or an employee own it for two weeks.", time: "30 minutes to set up", sign: "it was made twice without you." },
      ],
      keep: "Show them the real thing. Then let them answer freely.",
    },

    /* --- Employees --- */
    {
      id: "employees-solo", when: (is) => one(is, "employees") && is.solo,
      title: "The person who carries this on may be someone you haven’t met yet",
      insight: "Today it’s just you. So this has a first stage of its own: finding out whether the business can support a second person, and whether you’d enjoy working with one. You can learn a good deal about both from a few hours of paid help.",
      carry: "Your standards, taught to someone new",
      points: ["employees-solo", "slow-part-done", "double-gap"],
      steps: () => [
        { title: "List last week’s work", text: "Write down what filled your week. Mark each item “only me” or “someone else could learn this”.", time: "20 minutes", sign: "at least one item isn’t “only me”.", lighter: "do it for one day’s work." },
        { title: "Get a price for one of them", text: "Choose something another person could do in about three hours. Ask what it would cost to have it done.", time: "30 minutes", sign: "you have a real figure." },
        { title: "Explain it to someone once", text: "Pay for the three hours if you can, or walk a friend through the task. Notice how it feels to teach it.", time: "Three hours", sign: "you know what was hard to explain." },
        { title: "Ask whether you’d do it again", text: "Look at the cost, the result and how you felt. Then decide: more help, different help, or none for now.", time: "15 minutes", sign: "you’ve chosen one of the three." },
      ],
      keep: "Try working with someone before you plan around them.",
    },
    {
      id: "employees", when: (is) => one(is, "employees"),
      title: "You’d like the people who do the work to carry it on",
      insight: (is) => weak(is)
        ? `${Today(is)}. The people who work for you may not see the parts you carry alone: the lender, the margins, the difficult supplier. Those are often the real distance between a good employee and a future owner, and you can share them a little at a time.`
        : is.steady
          ? `${Today(is)}. That suggests people there already carry real responsibility. What you may not know yet is whether any of them want ownership, which is different from being good at the job.`
          : "Being good at the job and wanting to own a business are different things. You can find out more about the second without promising anything.",
      carry: "Know-how that more than one person holds",
      points: ["successor-dependent", "successor-security", "employees-knowledge", "permission", "only-me"],
      steps: () => [
        { title: "Ask one employee what they’d like to learn", text: "In a normal catch-up, ask which part of the business they’d like to understand better. Don’t mention ownership yet.", time: "15 minutes", sign: "their answer told you something new.", lighter: "just decide who you’d ask." },
        { title: "Show them that part", text: "Let them see how you handle it, including what makes it difficult. Leave out anything confidential about other people.", time: "An hour", sign: "they asked a question an owner would ask." },
        { title: "Let them own one decision in it", text: "Choose something low-risk. It’s theirs for two weeks, and you’ll talk about it afterward, not during.", time: "20 minutes to set up", sign: "it was made without coming back to you." },
        { title: "Write down what is and isn’t decided", text: "Two short lists, for yourself. They’ll help you be honest if someone asks where this is heading.", time: "20 minutes", sign: "you could say both lists out loud." },
      ],
      keep: "Share what you carry, before you talk about who owns it.",
    },

    /* --- Someone outside --- */
    {
      id: "external", when: (is) => one(is, "external"),
      title: "Someone new could carry this on. You can decide what you’d want to stay the same",
      insight: (is) => weak(is)
        ? `${Today(is)}. Someone from outside would have only what’s written down and what you have time to explain. Easing that helps you now, and gives you more say later about when you’d go, how, or whether you do at all.`
        : is.steady
          ? `${Today(is)}. That gives you time to be particular. Before any conversation, it helps to know what you’d insist on and what you’d only prefer.`
          : "Before any conversation, it helps to know what you’d insist on and what you’d only prefer. You have the most influence over that now, while nothing has started.",
      carry: "The things you’d insist on keeping",
      points: ["external-employees-value", "external-legacy", "successor-solo", "successor-dependent", "external-knowledge"],
      steps: (is) => [
        { title: "Write a private “must be true” list", text: "Finish this sentence up to five times: “I’d only be comfortable passing it on if…” Mark each one “must” or “would like”. You don’t need to show anyone.", time: "30 minutes", sign: "you have one clear “must”.", lighter: "finish the sentence once." },
        { title: "Look at what rests on you", text: "Take your first “must”. Write down which parts of it depend on you personally, and which would hold without you.", time: "20 minutes", sign: "you can name one part you’d like others to be able to hold." },
        { title: "Make that part easier to pick up", text: is.solo ? "Write it down in half a page, then ask someone you trust to read it back to you." : "Write it down in half a page, or share it with one person in the business, without explaining why if you’re not ready.", time: "45 minutes", sign: "someone else could now explain it." },
        { title: "Read your list again", text: "Does it still sound right? It may show you what to ask an accountant or attorney first. It may also show that this route isn’t for you.", time: "20 minutes", sign: "you have one question for a professional, or one good reason to wait." },
      ],
      keep: "Know what you’d insist on before anyone asks.",
    },

    /* --- Stepping back --- */
    {
      id: "stepback-solo", when: (is) => one(is, "stepback") && is.solo,
      title: "You’d like some of your time back, without giving up what you’ve made",
      insight: (is) => "Stepping back means something particular when there’s nobody to hand things to. It may be less about delegating, and more about deciding what the business could do less of, do differently, or do without you." +
        (is.gaps ? " Each gets easier as more of what you know is written down." : ""),
      carry: "The work you enjoy most, and less of the rest",
      points: ["stepback-solo", "slow-part-done", "cover-gives-time", "double-gap"],
      steps: () => [
        { title: "Mark up last week", text: "List what you did last week. Mark each item “keep”, “let go” or “not sure”.", time: "20 minutes", sign: "you have at least one “let go”.", lighter: "write down the one task you’d miss least." },
        { title: "Let go of one thing for two weeks", text: "Take the easiest “let go”. Stop it, do a simpler version, or pay someone else to do it.", time: "30 minutes to set up", sign: "you haven’t picked it back up." },
        { title: "Protect the time it gave you", text: "Block it in your calendar and use it for something that isn’t work. Write down whatever breaks into it.", time: "A few hours", sign: "you kept at least half of it." },
        { title: "Count what it cost, and what it gave", text: "Look at the money, the customers and how you felt. Keep the change, adjust it, or try the next “let go”.", time: "15 minutes", sign: "you’d make the same trade again, or you know why not." },
      ],
      keep: "Do a little less, on purpose, and see what happens.",
    },
    {
      id: "stepback", when: (is) => one(is, "stepback"),
      title: (is) => firstMatch([
        [is.feels("tired") && is.wants("unsure"), "You don’t have to settle the big question while you’re tired"],
        [is.dependent, "You’d like some distance, and the business isn’t used to it yet"],
        [is.steady, "The business may be ready for you to step back a little"],
        [true, "You’d like to stay the owner, and have some of your time back"],
      ]),
      insight: (is) => firstMatch([
        [is.dependent, `${Today(is)}. That gap rarely closes with one big plan. It tends to close one decision at a time, starting with something small that stops needing you.`],
        [is.away("mostly"), `You may have more room than it feels like. By your account, ${today(is)}. Some decisions still wait for you, and that short list may be most of what stands between you and a proper break.`],
        [is.away("runs"), `By your account, ${today(is)}. So what keeps you in the day-to-day may be habit, enjoyment, or a few duties nobody has officially taken over. Those are easier to change.`],
        [hasToday(is), `${Today(is)}. A good first move is to find out what still needs you, because it may be less than you think, or simply different.`],
        [true, "A good first move is to find out what still needs you. It may be less than you think, or simply different."],
      ]),
      carry: "People who are trusted to decide",
      points: ["holds-for-a-while", "permission", "stepback-dependent", "trust-says-a-lot", "stepback-involved", "stepback-freedom"],
      steps: (is) => [
        listWhatWaits, giveOneAway(is), halfDayAway(is),
        is.wants("unsure") ? twoWeeksAhead(is, "Then ask the bigger question again")
          : { title: "Decide what you’d keep", text: "Go back to your list. Mark what you’d want to stay yours even with more time off, and what you’d hand over next. Tell one person where the line is.", time: "30 minutes", sign: "someone else can say which parts are yours." },
      ],
      keep: (is) => is.feels("tired") && is.wants("unsure") ? "Rest first. Then ask the question again." : "Hand over a decision, not only a task.",
    },

    /* --- Carrying on --- */
    {
      id: "keep-solo", when: (is) => one(is, "keep") && is.solo,
      title: (is) => !is.feels("tired", "pulled", "worried") && (is.feels("content") || is.pride("independence"))
        ? "You’ve made a working life that suits you. This is about protecting it" : "You want to carry on. One person who could cover would make that safer",
      insight: (is) => (is.topic("emergency") ? "You did say emergencies are on your mind, and your other answers show why. " : "") +
        `${Today(is)}. If you were ill for a few weeks, ${is.pride("customers") || is.values("customers") ? "the customers who trust you" : "your customers"} might simply hear nothing. The fix is smaller than it sounds. You don’t need staff, or a grand plan. You need one person who knows where to look and what to say.`,
      carry: "Your way of working, with someone who can cover",
      points: ["independence", "slow-part-done", "cover-gives-time", "keep-growth-dependent", "keep-solo"],
      steps: () => soloCover,
      keep: "One person, one page, and a day off to prove it works.",
    },
    {
      id: "keep-dependent", when: (is) => one(is, "keep") && (is.dependent || is.gaps || is.records("onlyme")),
      title: "Staying is a good plan. It shouldn’t depend on you never having a bad month",
      insight: (is) => is.dependent
        ? `Carrying on is a complete plan. The part to look after is this: ${today(is)}. That makes every month depend on you being well and available, which nobody can promise. Easing that isn’t a step toward leaving. It’s what makes staying safer.`
        : `Carrying on is a complete plan. There’s one thing to look after: ${today(is)}. Everyday work may be covered, while the unusual week still depends on you.`,
      carry: "What works today, without it all resting on you",
      points: ["keep-growth-dependent", "keep-dependent", "tired-needed", "double-gap", "employees-value-dependent", "keep-freedom"],
      steps: (is) => [
        listWhatWaits, giveOneAway(is), halfDayAway(is),
        { title: is.values("growth") ? "Decide what the freed time is for" : "Set a yearly date with yourself", text: is.values("growth")
            ? "Ask what would break first if you had 20% more work next month. Spend the time you’ve freed on that one thing."
            : "Put an hour in the calendar for the same week each year. Write three questions for it now, starting with “Am I still enjoying this?”",
          time: is.values("growth") ? "An hour" : "15 minutes", sign: is.values("growth") ? "one limit is a little further away." : "it’s in the calendar." },
      ],
      keep: "Make staying safer, one decision at a time.",
    },
    {
      id: "keep", when: (is) => one(is, "keep"),
      title: (is) => is.steady ? "You have room to carry on, on your own terms" : "Carrying on is a plan, too",
      insight: (is) => is.steady
        ? `By your account, ${today(is)}. So carrying on looks like something you’re choosing, not something the business is forcing on you. The work now is to keep it that way, and to spend your time on the parts you enjoy most.`
        : `Nothing in your answers says you need to change direction. ${hasToday(is) ? Today(is) + ". That’s something you can find out cheaply, and it’s worth knowing before a bad month tests it for you." : "What’s left is making sure it stays your choice, and not only a habit."}`,
      carry: "A business you’re in by choice",
      points: ["holds-for-a-while", "content-choice", "tired-steady", "keep-freedom", "proud-people", "permission"],
      steps: (is) => is.steady ? [
        { title: "Test your backup with something unusual", text: "Ask the people who’d be in charge to talk through one awkward situation, such as a key supplier failing or a bank query, while you only listen.", time: "30 minutes", sign: "they reached a sensible plan, or you found the thing only you knew.", lighter: "just choose the situation." },
        { title: "Fix the one gap it showed", text: "Write down or explain the missing piece. If there wasn’t one, tell them so. It’s good to hear.", time: "30 minutes", sign: "you’d expect a better answer next time." },
        { title: "Spend half a day on the part you enjoy", text: is.values("growth") ? "Use it to look at one thing that limits growth. Change that thing only." : "Choose the work you’d do even if nobody asked. Let someone else handle the rest that morning.", time: "Half a day", sign: "you’d like to do it again next month." },
        { title: "Set a yearly date with yourself", text: "Put an hour in the calendar for the same week each year. Write three questions for it now, starting with “Am I still enjoying this?”", time: "15 minutes", sign: "it’s in the calendar." },
      ] : [
        { title: "Notice what you enjoy, and what you don’t", text: "At the end of each day this week, write one thing you’d like more of and one you’d like less of.", time: "Two minutes a day", sign: "one item appears three times.", lighter: "do it for one day." },
        { title: "Change one small thing", text: "Take the item that came up most and do a little more, or less, of it for a week.", time: "20 minutes to set up", sign: "the week felt different." },
        { title: "Set a yearly date with yourself", text: "Put an hour in the calendar for the same week each year. Write three questions for it now, using what you noticed.", time: "15 minutes", sign: "it’s in the calendar." },
      ],
      keep: "Keep choosing it, and check once a year that you still would.",
    },

    /* --- Not sure yet --- */
    {
      id: "unsure-practical", when: (is) => is.wants("unsure") && weak(is),
      title: (is) => is.feels("tired") ? "You don’t have to settle the big question while you’re tired" : "You don’t need the answer yet to make things easier",
      insight: (is) => `You don’t need to know what’s next to make progress. ${Today(is)}. Easing that is worthwhile whichever way you go, and it may make the bigger question easier to think about.`,
      carry: "What you know, where others can find it",
      points: ["tired-needed", "putoff-smaller", "away-unsure", "unsure-values", "all-open", "double-gap", "only-me"],
      steps: (is) => is.solo ? soloCover.slice(0, 3).concat(twoWeeksAhead(is, "Then ask the bigger question"))
        : [listWhatWaits, giveOneAway(is), halfDayAway(is), twoWeeksAhead(is, "Then ask the bigger question")],
      keep: (is) => is.feels("tired") ? "Rest first. Then ask the question again." : "Make this month easier. Then ask the question again.",
    },
    {
      id: "unsure", when: (is) => is.wants("unsure"),
      title: (is) => is.feels("tired") ? "You don’t have to settle the big question while you’re tired" : is.steady ? "You don’t know yet, and nothing here is hurrying you" : "Not knowing yet is a fair place to start",
      insight: (is) => is.steady
        ? `By your account, ${today(is)}. So the question can wait while you think. The aim for now isn’t a decision. It’s a clearer view of what a good outcome would look like to you.`
        : "The aim for now isn’t a decision. It’s a clearer view of what a good outcome would look like to you.",
      carry: "What matters to you, whichever way you go",
      points: ["holds-for-a-while", "trust-says-a-lot", "unsure-values", "all-open", "worried-undo", "putoff-smaller"],
      steps: (is) => [
        { title: "Notice what you’d keep", text: "At the end of each day this week, write one thing you’d like more of and one you’d like less of.", time: "Two minutes a day", sign: "one item appears three times.", lighter: "do it for one day." },
        { ...twoWeeksAhead(is, "Describe two weeks, three years from now"), text: "Use what you noticed. Describe one ordinary week where little has changed, and one where a lot has. Underline what you’d look forward to in each." },
        { title: "Talk with someone who has no stake in it", text: "Choose another owner or a friend who knows you well. Show them what you underlined and ask what they notice.", time: "An hour, over coffee", sign: "they said something you hadn’t seen." },
        { title: "Set a date to look again", text: "Pick a day in the next six months. Write one question for it, based on what you heard.", time: "10 minutes", sign: "it’s in the calendar, and you can stop thinking about it until then." },
      ],
      keep: "Learn one thing at a time. The answer can take as long as it needs.",
    },

    /* --- Question 1 skipped, but the present was described --- */
    {
      id: "today", when: (is) => hasToday(is),
      title: (is) => is.steady && !weak(is) ? "You’ve described a business with some strength to build on" : "Whatever comes next, today can be a little easier",
      insight: (is) => is.steady && !weak(is)
        ? `By your account, ${today(is)}. That’s worth keeping up, whatever you want for the future.`
        : is.records("shared") && !weak(is)
          ? `${Today(is)}. That’s a useful base, whatever you want for the future.`
          : `${Today(is)}. Making the business easier for someone else to pick up is useful now, whatever you want for the future.`,
      carry: "What you know, where others can find it",
      points: ["holds-for-a-while", "permission", "tired-needed", "tired-steady", "double-gap"],
      steps: (is) => is.solo ? soloCover.slice(0, 3) : [
        { title: "Run a ten-minute “can you find it?” test", text: "Ask someone you trust to locate three things: an insurance policy, a key contract and an important supplier’s number. Say nothing while they look.", time: "10 minutes", sign: "you know what slowed them down.", lighter: "choose the three things." },
        { title: "Fix what slowed them down", text: "Write down where those things live, plus a few others someone might need. Don’t reorganize anything yet.", time: "30 minutes", sign: "it fits on one page." },
        { title: "Take one planned day out of reach", text: "Leave the page with one person. Afterward, ask what they got stuck on and add it.", time: "One day", sign: "the page got longer, and the list of questions got shorter." },
      ],
      keep: "Let one trusted person see how it works.",
    },

    /* --- Only what matters, pride, feelings or topics --- */
    {
      id: "beginning", when: (is) => is.anything,
      title: "You’ve made a start",
      insight: (is) => is.namedValueCount
        ? `You told us what matters to you: ${list(is.namedValues.map((id) => ({ employees: "your employees", security: "financial security", legacy: "the name and what you’ve built", customers: "your customers and community", family: "your family", freedom: "more time and freedom", involved: "staying involved", growth: "seeing the business grow" }[id])))}. That’s worth writing down before any discussion of options, because it’s how you’ll recognize a good one.`
        : is.values("unsure") ? "You’re still working out what matters most, and an ordinary week holds good clues."
          : "There isn’t much to connect yet, so we haven’t guessed at the rest. Answering another question or two may bring more out.",
      carry: "", points: [],
      steps: (is) => is.namedValueCount
        ? [{ title: "Turn what matters into something you could see", text: "Choose the one that matters most and finish the sentence: “I’d know this was going well if…” Use something another person could notice.", time: "15 minutes", sign: "someone else would understand exactly what you mean." }]
        : is.values("unsure") ? [{ title: "Keep a one-week “more of, less of” list", text: "At the end of each day, write one thing you’d like more of and one you’d like less of.", time: "Two minutes a day", sign: "one item appears three times.", lighter: "do it for one day." }] : [],
      keep: "",
    },
  ];

  /* The letter: what you told us, how it feels, and what that suggests. */
  function letter(story, is) {
    const contentToStay = is.routes.length === 1 && is.wants("keep") && !is.wants("unsure") && !is.feels("tired", "pulled", "worried", "putoff");
    const told = [prideSentence(is), futureSentence(is), feelingSentence(is), contentToStay && is.feels("content") ? "Nothing in your answers suggests you should want something else." : ""].filter(Boolean).join(" ");
    const insight = typeof story.insight === "function" ? story.insight(is) : story.insight;
    return [told, feelingParagraph(is), insight].filter(Boolean);
  }

  OR.stories = { all: stories, letter };
})(globalThis);
