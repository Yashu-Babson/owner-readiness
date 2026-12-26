/*
 * QUESTIONS: the wording of the two opening questions, the five main questions and their answers.
 *
 * Safe to edit: any text inside quotes after title, help, label or short.
 * Please don't change an "id": the guidance rules look answers up by id.
 *
 *   label = what the owner sees when choosing
 *   short = how we refer back to that answer in the results
 *   opening: true = asked before the five numbered questions. These shape the letter's tone and
 *             content, but never decide which pathways appear.
 */
(function (root) {
  const OR = (root.OwnerReadiness = root.OwnerReadiness || {});

  OR.questions = [
    {
      id: "pride",
      type: "multiple",
      opening: true,
      eyebrow: "Looking back",
      title: "When you look back on your business journey, what are you most proud of?",
      help: "Success means different things to different people. Choose anything that resonates with you.",
      options: [
        { id: "ground", label: "Building something from the ground up", short: "Building it from the ground up" },
        { id: "customers", label: "The trust I’ve earned from my customers", short: "My customers’ trust" },
        { id: "people", label: "The people and team we’ve built", short: "The people and team we’ve built" },
        { id: "quality", label: "The quality of our products or services", short: "The quality of what we offer" },
        { id: "jobs", label: "Creating jobs and opportunities for others", short: "Creating jobs and opportunities" },
        { id: "provide", label: "Providing financial security for myself or my family", short: "Providing financial security" },
        { id: "community", label: "Contributing to my community", short: "Contributing to my community" },
        { id: "hard", label: "Overcoming challenges and difficult years", short: "Overcoming difficult years" },
        { id: "innovate", label: "Innovating and bringing new ideas to life", short: "Bringing new ideas to life" },
        { id: "independence", label: "The independence and freedom it has given me", short: "Independence and freedom" },
        { id: "expertise", label: "The knowledge and expertise I’ve developed", short: "My knowledge and expertise" },
        { id: "lasting", label: "Building something that can last beyond me", short: "Something that can last beyond me" },
        { id: "unsure", label: "It’s hard to say right now", short: "Hard to say what I’m proud of" },
        {
          id: "other", label: "Something else, in my own words", short: "Something else, in my own words",
          // Ticking this option reveals an optional text field. The words are kept in answers.prideOther.
          field: {
            key: "prideOther",
            label: "What would you add? (optional)",
            help: "We’ll quote this back to you exactly. This tool can’t interpret it, so please don’t include names or anything confidential.",
            maxLength: 200,
          },
        },
      ],
    },
    {
      id: "feeling",
      type: "multiple",
      opening: true,
      eyebrow: "Right now",
      title: "When you think about the future of the business, how does it feel?",
      help: "Mixed feelings are welcome. Choose any.",
      options: [
        { id: "content", label: "Content, no hurry", short: "Content, no hurry" },
        { id: "curious", label: "Curious", short: "Curious" },
        { id: "tired", label: "Tired", short: "Tired" },
        { id: "pulled", label: "Pulled in more than one direction", short: "Pulled in more than one direction" },
        { id: "worried", label: "Worried about getting it wrong", short: "Worried about getting it wrong" },
        { id: "putoff", label: "I’ve been putting it off", short: "I’ve been putting it off" },
        { id: "unsure", label: "Not sure", short: "Not sure how it feels" },
      ],
    },
    {
      id: "next",
      type: "multiple",
      eyebrow: "What you want",
      title: "What would you like for your business over the next few years?",
      help: "Choose as many as you like. It’s normal to be weighing more than one.",
      options: [
        { id: "keep", label: "Keep running it much as I do now", short: "Keep running it" },
        { id: "stepback", label: "Stay the owner, but step back from the day-to-day", short: "Step back from the day-to-day" },
        { id: "family", label: "Pass it to someone in my family", short: "Pass it to family" },
        { id: "employees", label: "Pass it to one or more employees", short: "Pass it to employees" },
        { id: "external", label: "Pass it to someone outside the business", short: "Pass it to someone outside" },
        { id: "unsure", label: "I’m not sure yet", short: "Not sure yet what’s next" },
      ],
    },
    {
      id: "away",
      type: "single",
      eyebrow: "How it runs",
      title: "If you were unexpectedly away for a month, what would happen?",
      help: "Choose the closest answer.",
      options: [
        { id: "runs", label: "It would run well without me", short: "It would run well without me" },
        { id: "mostly", label: "Mostly fine, but some decisions would wait for me", short: "Some decisions would wait" },
        { id: "struggle", label: "It would struggle", short: "It would struggle without me" },
        { id: "stop", label: "It would largely stop", short: "It would largely stop without me" },
        { id: "solo", label: "It’s just me. I am the business", short: "It’s just me" },
        { id: "unsure", label: "I’m not sure", short: "Not sure how a month away would go" },
      ],
    },
    {
      id: "records",
      type: "single",
      eyebrow: "What’s written down",
      title: "If someone you trust stepped in tomorrow, how easily could they find what they need?",
      help: "Think of records, contracts, passwords, key contacts and how things get done.",
      options: [
        { id: "shared", label: "It’s organized, and others know where to look", short: "Organized, and others know where" },
        { id: "onlyme", label: "It’s organized, but only I know where", short: "Organized, but only I know where" },
        { id: "scattered", label: "It’s spread across different places", short: "Spread across different places" },
        { id: "head", label: "It’s mostly in my head", short: "Mostly in my head" },
        { id: "unsure", label: "I’m not sure", short: "Not sure what others could find" },
      ],
    },
    {
      id: "values",
      type: "multiple",
      eyebrow: "What matters",
      title: "What matters most to you in whatever comes next?",
      help: "Choose as many as you like. “Still working this out” can sit alongside other answers.",
      options: [
        { id: "employees", label: "Looking after my employees", short: "My employees" },
        { id: "security", label: "Financial security", short: "Financial security" },
        { id: "legacy", label: "The name and what we’ve built", short: "What we’ve built" },
        { id: "customers", label: "Our customers and community", short: "Customers and community" },
        { id: "family", label: "My family", short: "My family" },
        { id: "freedom", label: "More time and freedom", short: "More time and freedom" },
        { id: "involved", label: "Staying involved in some way", short: "Staying involved" },
        { id: "growth", label: "Seeing the business grow", short: "Seeing it grow" },
        { id: "unsure", label: "I’m still working this out", short: "Still working out what matters" },
      ],
    },
    {
      id: "topics",
      type: "multiple",
      eyebrow: "Anything else",
      title: "Is there anything else on your mind?",
      help: "Everything here is optional. The topics you choose help shape your suggestions.",
      options: [
        { id: "family", label: "Talking with my family", short: "Talking with my family" },
        { id: "team", label: "Talking with my team", short: "Talking with my team" },
        { id: "emergency", label: "Being ready for an emergency", short: "Being ready for an emergency" },
        { id: "money", label: "Money and retirement", short: "Money and retirement" },
        { id: "worth", label: "What the business is worth", short: "What the business is worth" },
        { id: "tax", label: "Taxes and legal questions", short: "Taxes and legal questions" },
        { id: "me", label: "What I would do next", short: "What I would do next" },
        { id: "start", label: "Not knowing where to start", short: "Not knowing where to start" },
      ],
      note: {
        label: "In your own words",
        help: "Please don’t include names, figures or anything confidential. We’ll quote this back to you, but this tool can’t interpret it.",
        maxLength: 1000,
      },
    },
  ];

  /*
   * LINKING SENTENCES, shown above a question to connect it with the previous answer.
   * The first match is used. If the previous question was skipped, nothing is shown.
   * "is" works as described in guidance.js.
   */
  OR.links = {
    feeling: [
      { when: (is) => is.pride("people"), text: "The people who work with you clearly matter. Keep them in mind as you look ahead." },
      { when: (is) => is.pride("provide"), text: "Providing that security is no small thing. Keep it in mind as you look ahead." },
      { when: (is) => is.pride("hard"), text: "Getting through difficult years takes something. Keep that in mind as you look ahead." },
      { when: (is) => is.pride("ground", "customers", "quality", "jobs", "community", "innovate", "independence", "expertise", "lasting"), text: "That’s worth being proud of. Keep it in mind as you look ahead." },
      { when: (is) => is.pride("other"), text: "Thank you. Keep that in mind as you look ahead." },
      { when: (is) => is.pride("unsure"), text: "That’s a fair answer. Here’s one about today instead." },
    ],
    next: [
      { when: (is) => is.feels("tired"), text: "Thank you for saying so. Nothing you choose here commits you to anything." },
      { when: (is) => is.feels("worried"), text: "There’s no wrong answer here, and nothing you choose commits you to anything." },
      { when: (is) => is.feels("pulled"), text: "You don’t have to pick a side. Choose every direction that’s on your mind." },
      { when: (is) => is.feels("putoff"), text: "You’re looking at it now. This doesn’t have to be a decision, only what’s on your mind." },
      { when: (is) => is.feels("content"), text: "Good to hear. Carrying on as you are is a complete answer here." },
      { when: (is) => is.feels("curious", "unsure"), text: "Then treat this as looking around. Nothing you choose commits you to anything." },
    ],
    away: [
      { when: (is) => is.routes.length > 1, text: "You can picture more than one future. This next question is about today, which matters for all of them." },
      { when: (is) => is.wants("family"), text: "You’d like to pass it to family. This next question is about what they’d be stepping into." },
      { when: (is) => is.wants("employees"), text: "You’d like to pass it to employees. This next question is about how much rests on you today." },
      { when: (is) => is.wants("external"), text: "You’d like to pass it to someone outside. This next question is about what they’d be stepping into." },
      { when: (is) => is.wants("stepback"), text: "You’d like to step back. This next question is about what still needs you." },
      { when: (is) => is.wants("keep"), text: "You’d like to carry on. This next question is about the times when you can’t." },
      { when: (is) => is.wants("unsure"), text: "Not being sure is fine. This next question is only about today." },
    ],
    records: [
      { when: (is) => is.solo, text: "It’s just you. So what could someone else find, if they had to help?" },
      { when: (is) => is.dependent, text: "A lot rests on you. This one is about what others could pick up." },
      { when: (is) => is.steady, text: "The business can manage a while without you. This one is about how." },
      { when: (is) => is.away("unsure"), text: "Many things only become clear when you test them. Here’s a more concrete one." },
    ],
    values: [
      { when: (is) => is.records("shared", "onlyme", "scattered", "head", "unsure"), text: "That’s the practical side. Now back to you." },
    ],
    topics: [
      { when: (is) => is.values(...is.namedValues), text: "Thank you. We’ll keep what matters to you in view." },
      { when: (is) => is.values("unsure"), text: "Still working it out is a fair place to be. One last question." },
    ],
  };

  /* A fresh, empty set of answers. Empty always means "not answered". */
  OR.emptyAnswers = function () {
    return { pride: [], feeling: [], next: [], away: null, records: null, values: [], topics: [], note: "", prideOther: "" };
  };
})(globalThis);
