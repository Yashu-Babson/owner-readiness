/*
 * GUIDANCE: the points, pathways and topic notes owners read, and the rule for when each appears.
 * The letter, the picture and the weekly steps live in stories.js.
 * Nothing here is specific to one country. US notes live in guidance-us.js.
 *
 * HOW TO READ A RULE
 *   when:  (is) => is.wants("family") && is.records("head", "scattered")
 *          means: Question 1 includes "family" AND Question 3 is "head" or "scattered".
 *   cites: { next: ["family"], records: true }
 *          the answers shown under "From your answers". true = whatever they chose.
 *
 * WHAT "is" CAN ASK
 *   is.pride(...)    opening: proud of     is.feels(...)   opening: how it feels
 *   is.wants(...)    Question 1            is.values(...)  Question 4
 *   is.away(...)     Question 2            is.topic(...)   Question 5 topics
 *   is.records(...)  Question 3
 *   is.solo          the owner said "It's just me"
 *   is.dependent     the business would struggle or stop
 *   is.gaps          knowledge is scattered or in the owner's head
 *   is.steady        it would run well, or mostly fine
 *   is.successor     they chose family, employees or someone outside
 *   is.routes        the futures they chose in Question 1, leaving out "not sure"
 *   A skipped question is false for all of these. Never write a rule about something missing.
 *
 * SAFE TO EDIT: any text inside quotes.
 */
(function (root) {
  const OR = (root.OwnerReadiness = root.OwnerReadiness || {});

  const SUCCESSORS = ["family", "employees", "external"];
  const ROUTES = ["keep", "stepback"].concat(SUCCESSORS);

  /* ---------------------------------------------------------------- *
   * 1. POINTS, shown under "How your answers connect". At most three.
   * Each story (stories.js) lists the points it prefers; the rest fill any space, in this order.
   * theme: only one point per theme is shown, so they don't repeat each other.
   * ---------------------------------------------------------------- */
  const points = [
    /* --- Written for one story --- */
    {
      id: "know-how-handed-on", theme: "knowledge",
      when: (is) => is.wants("family") && is.gaps,
      title: "What you know is part of what you’d hand on",
      text: (is) => (is.pride("hard") ? "Getting through difficult years" : "Running a business") + " teaches judgment: which customer to trust, when to hold a price, what to cut first. That can matter as much as the equipment, and at the moment it would leave with you.",
      cites: { pride: ["hard"], next: ["family"], records: true },
    },
    {
      id: "yes-today", theme: "dependence",
      when: (is) => is.wants("family") && (is.dependent || is.solo),
      title: "A “yes” today wouldn’t tell you much",
      text: "A relative could agree out of love, or decline out of worry, without knowing what the work involves. While the business leans on you this heavily, they may be picturing your job as it is now, not the one it could become.",
      cites: { next: ["family"], away: true, topics: ["family"] },
    },
    {
      id: "show-first", theme: "values",
      when: (is) => is.wants("family") && (is.feels("pulled", "worried") || is.values("family", "legacy") || is.topic("family")),
      title: "Showing may be kinder than asking",
      text: "Working on something real together puts no one on the spot. They learn what you do, you see what interests them, and an honest “not for me” becomes easier to say and to hear. Whatever the answer, the know-how you’ve shared stays useful.",
      cites: { next: ["family"], feeling: ["pulled", "worried"], values: ["family", "legacy"], topics: ["family"] },
    },
    {
      id: "independence", theme: "dependence",
      when: (is) => is.solo && is.wants("keep") && (is.pride("independence") || is.values("freedom")),
      title: "The independence you value has one weak point",
      text: "Working alone gives you control over how things are done. It also means a bad month for you is a bad month for every customer. That isn’t a reason to change how you work. It’s a reason to have a backup.",
      cites: { pride: ["independence"], next: ["keep"], away: true, topics: ["emergency"] },
    },
    {
      id: "slow-part-done", theme: "knowledge",
      when: (is) => is.solo && is.records("onlyme"),
      title: "You’ve already done the slow part",
      text: "Getting organized is usually the long part, and you’ve done it. What’s missing is a second person who knows where things are, and that can start with one conversation.",
      cites: { away: true, records: true },
    },
    {
      id: "cover-gives-time", theme: "values",
      when: (is) => is.solo && (is.values("freedom") || is.feels("tired")),
      title: "Cover for a bad week can also give you a good one",
      text: (is) => (is.values("freedom") ? "You’d like more time and freedom. " : "You’re tired, and working alone makes a real break hard to take. ") + "The person who could tell your customers you’re ill could also tell them you’re away until Monday. One arrangement can answer both the worry and the wish.",
      cites: { away: true, values: ["freedom", "customers"], feeling: ["tired"], topics: ["emergency"] },
    },
    {
      id: "holds-for-a-while", theme: "knowledge",
      when: (is) => is.steady && is.records("shared"),
      title: "You’ve built something that can hold for a while",
      text: (is) => "People can find what they need, and most things carry on when you’re away. " + (is.successor || is.wants("stepback", "unsure")
        ? "That doesn’t tell you what to do next. It does mean you can take the question slowly."
        : "That gives you room to choose, including choosing to change nothing. It can fade quietly as people and systems change, so it’s worth checking now and then."),
      cites: { away: true, records: true },
    },
    {
      id: "permission", theme: "dependence",
      when: (is) => is.away("mostly") && is.records("shared"),
      title: "What’s missing is probably permission, not information",
      text: "If people know where everything is and some decisions still wait, they may not be sure they’re allowed to make them. More instructions won’t help much. Saying “this one is yours” might.",
      cites: { next: ["stepback"], away: true, records: true },
    },
    {
      id: "trust-says-a-lot", theme: "team",
      when: (is) => !is.solo && (is.away("mostly") || is.dependent) && (is.values("employees") || is.pride("people")) && (is.wants("stepback", "unsure") || is.topic("team")),
      title: "Letting go of a decision could be good for them, too",
      text: (is) => "You care about the people who work with you" + (is.topic("team") ? ", and talking with them is on your mind" : "") + ". Trusting someone with a real decision says a lot by itself, and you can do it honestly without having the bigger answer.",
      cites: { pride: ["people"], away: true, values: ["employees"], topics: ["team"] },
    },

    /* --- Pride and feelings, connected with something practical --- */
    {
      id: "tired-needed", theme: "personal",
      when: (is) => is.feels("tired") && (is.dependent || is.solo),
      title: "Being needed this much may be part of the tiredness",
      text: (is) => is.solo
        ? "When everything is yours to do, there’s no day that’s fully off. One arrangement that lets you be unreachable for a day may help more than a longer holiday spent answering messages."
        : "When a business relies on one person, that person rarely gets a day that’s fully off. Moving even one decision away from you may help more than a longer holiday spent answering messages.",
      cites: { feeling: ["tired"], away: true },
    },
    {
      id: "tired-steady", theme: "personal",
      when: (is) => is.feels("tired") && is.steady,
      title: "Being tired and being needed may not be the same thing",
      text: "By your account the business copes fairly well without you, and you’re still tired. Part of the load may be carrying the worry, not doing the work. A few days truly out of reach would help you tell which it is.",
      cites: { feeling: ["tired"], away: true },
    },
    {
      id: "worried-undo", theme: "personal",
      when: (is) => is.feels("worried") && is.wants(...ROUTES, "unsure"),
      title: "Most of what helps now can be undone",
      text: "You’re worried about getting it wrong. A conversation, a trial or a two-week handover can all be reversed. Save the careful thinking for the few things that can’t, such as making a promise or signing an agreement.",
      cites: { feeling: ["worried"], next: true },
    },
    {
      id: "putoff-smaller", theme: "personal",
      when: (is) => is.feels("putoff") && is.wants(...ROUTES, "unsure"),
      title: "A smaller question is harder to put off",
      text: "Questions about the future are easy to leave, because nothing forces them. It can help to swap “What should happen to the business?” for something you could find out this week.",
      cites: { feeling: ["putoff"], next: true },
    },
    {
      id: "pulled-protecting", theme: "personal",
      when: (is) => is.feels("pulled") && (is.routes.length > 1 || (is.routes.length && is.wants("unsure"))),
      title: "Each direction may be protecting something",
      text: "You feel pulled, and you named more than one possibility. Try asking what each one would protect: income, people, time, a name. Sometimes two directions turn out to be after the same thing.",
      cites: { feeling: ["pulled"], next: true },
    },
    {
      id: "proud-loyalty", theme: "personal",
      when: (is) => is.pride("customers") && (is.dependent || is.solo) && !is.values("customers", "legacy"),
      title: "The trust you’ve earned may be trust in you",
      text: "Your customers’ trust matters to you, and much of the business rests on you. Some of that trust may be in you personally. It’s worth knowing whose, because those customers would most need a familiar second face.",
      cites: { pride: ["customers"], away: true },
    },
    {
      id: "proud-quality", theme: "personal",
      when: (is) => is.pride("quality") && is.gaps,
      title: "Others can’t match a standard they can’t see",
      text: "You’re proud of the quality of the work, and much of how it’s done isn’t easy for anyone else to find. Describing what “good” looks like for one job would protect the thing you’re proud of.",
      cites: { pride: ["quality"], records: true },
    },
    {
      id: "proud-people", theme: "personal",
      when: (is) => is.pride("people") && is.steady,
      title: "The people you’re proud of are already carrying a good part of this",
      text: "You expect the business to manage without you for a while, and that is mostly down to them. They may not know you see it that way. Telling them costs nothing and commits you to nothing.",
      cites: { pride: ["people"], away: true },
    },
    {
      id: "proud-lasting", theme: "personal",
      when: (is) => is.pride("lasting") && (is.dependent || is.solo || is.gaps),
      title: "What lasts is what someone else can carry",
      text: "You’re proud of building something that can last beyond you, and at the moment a good part of it rests with you. Each thing another person can do, find or explain makes it more likely to last, whatever you decide.",
      cites: { pride: ["lasting"], away: ["struggle", "stop", "solo"], records: ["scattered", "head"] },
    },
    {
      id: "proud-expertise", theme: "personal",
      when: (is) => is.pride("expertise") && is.gaps,
      title: "Your expertise is hard for anyone else to reach",
      text: "You’re proud of the knowledge you’ve developed, and much of it isn’t easy for others to find. You don’t need to write it all down. Explaining the reasoning behind one decision is often more useful than a long list of instructions.",
      cites: { pride: ["expertise"], records: true },
    },
    {
      id: "proud-jobs", theme: "personal",
      when: (is) => is.pride("jobs") && is.dependent,
      title: "The jobs you’ve created lean on you, too",
      text: "You’re proud of creating opportunities for others, and the business would find it hard to manage without you. Giving someone a real decision to own does two things at once: it’s an opportunity for them, and it makes the business sturdier for everyone.",
      cites: { pride: ["jobs"], away: true },
    },
    {
      id: "proud-ideas", theme: "personal",
      when: (is) => is.pride("innovate") && (is.dependent || is.solo),
      title: "New ideas need room, and the day-to-day takes it",
      text: "You’re proud of bringing new ideas to life, and the everyday running of the business relies on you. If ideas have had less of your time lately, that may be why. Handing off one routine task could give some of it back.",
      cites: { pride: ["innovate"], away: true },
    },
    {
      id: "proud-ground", theme: "personal",
      when: (is) => is.pride("ground") && is.wants("stepback", ...SUCCESSORS),
      title: "Handing over something you built yourself can feel different",
      text: "You built this from the ground up, and you’re thinking about a smaller role for yourself. Others will do some things their own way. It can help to decide ahead of time which parts you’d be glad to see change, and which you’d want to explain first.",
      cites: { pride: ["ground"], next: ["stepback", ...SUCCESSORS] },
    },
    {
      id: "proud-security", theme: "personal",
      when: (is) => is.pride("provide") && is.wants("stepback", ...SUCCESSORS),
      title: "Know what the business pays for today",
      text: "You’re proud of the financial security the business has provided, and you’re considering a change in your role. List what it covers now, including the things that are easy to forget, such as insurance or a vehicle. Then you’ll know what any change would need to replace.",
      cites: { pride: ["provide"], next: ["stepback", ...SUCCESSORS] },
    },
    {
      id: "proud-community", theme: "personal",
      when: (is) => is.pride("community") && (is.wants("stepback", ...SUCCESSORS) || is.values("customers", "legacy")),
      title: "Say what the community part actually is",
      text: "You’re proud of contributing to your community. That often lives in small habits, such as whom you hire, sponsor or help out. Naming two or three of them makes it easier for the business to keep doing them, whoever is in charge that day.",
      cites: { pride: ["community"], next: ["stepback", ...SUCCESSORS], values: ["customers", "legacy"] },
    },
    {
      id: "content-choice", theme: "personal",
      when: (is) => is.feels("content") && is.wants("keep"),
      title: "Being content is worth protecting on purpose",
      text: "You’re content and you’d like to carry on. The usual threat to that isn’t a wrong decision. It’s a surprise. A little preparation keeps a good situation from being changed for you.",
      cites: { feeling: ["content"], next: ["keep"] },
    },

    /* --- General points, by theme --- */
    /* --- How much depends on the owner --- */
    {
      id: "employees-solo", theme: "dependence",
      when: (is) => is.wants("employees") && is.solo,
      title: "Your successor may be someone you haven’t hired yet",
      text: "You’d like to pass the business to an employee, and today it’s just you. That makes this a longer path with a first stage of its own: finding out whether the business can support a second person, and whether you’d enjoy working with one.",
      why: "The first decision here is about hiring, not succession, and it can be tested with a few hours of paid help.",
      cites: { next: ["employees"], away: true },
    },
    {
      id: "stepback-solo", theme: "dependence",
      when: (is) => is.wants("stepback") && is.solo,
      title: "You want to step back, and there’s no one to step back to",
      text: "The usual advice is to delegate, which doesn’t help when you work alone. Your realistic levers are different: offer less, serve fewer customers better, buy in help for one task, or agree on cover with someone in the same trade.",
      why: "Each of these changes your income and your week in a different way, so it’s worth trying one before planning around it.",
      cites: { next: ["stepback"], away: true },
    },
    {
      id: "stepback-dependent", theme: "dependence",
      when: (is) => is.wants("stepback") && is.dependent,
      title: "You’d like more distance, but the business still runs through you",
      text: "Being needed this much often has less to do with how capable people are than with who is allowed to decide. If every exception comes to you, handing over tasks won’t change much. Handing over a decision will.",
      why: "Your goal and your current setup pull in opposite directions, so the setup is the part to work on first.",
      cites: { next: ["stepback"], away: true },
    },
    {
      id: "successor-solo", theme: "dependence",
      when: (is) => is.wants("family", "external") && is.solo,
      title: "What you’d be passing on is mostly you",
      text: "When one person is the business, customers are often loyal to that person. Anyone taking over would need time beside you to earn that trust, along with a clear picture of how you work. A gradual handover may matter more than a finished set of files.",
      why: "It affects timing: a business built on relationships usually needs a longer overlap.",
      cites: { next: ["family", "external"], away: true },
    },
    {
      id: "successor-dependent", theme: "dependence",
      when: (is) => is.successor && is.dependent,
      title: "Your successor would inherit your job as well as your business",
      text: "If the business struggles without you, whoever comes next steps into everything you personally hold together. That is a lot to ask on day one. Spreading some of it across other people now makes the role one that a person could reasonably take on.",
      why: "It widens the choice of who could realistically take over, and it makes your own weeks easier in the meantime.",
      cites: { next: SUCCESSORS, away: true },
    },
    {
      id: "keep-growth-dependent", theme: "dependence",
      when: (is) => is.wants("keep") && is.values("growth") && (is.dependent || is.solo),
      title: "Growth would land on your desk",
      text: "You want to keep running the business and see it grow, and it already leans heavily on you. More customers would probably mean more of your hours before it meant anything else. The limit may be your time, not demand.",
      why: "Freeing up some of your capacity first makes growth something you can enjoy, not just absorb.",
      cites: { next: ["keep"], away: true, values: ["growth"] },
    },
    {
      id: "keep-solo", theme: "dependence",
      when: (is) => is.wants("keep") && is.solo,
      title: "Working alone suits you. Having no cover is the exposed part",
      text: "You’d like to keep going as you are, and that doesn’t require building a team. It does mean an illness or family emergency would reach your customers right away. Cover can be modest: one person who knows whom to call and what to say.",
      why: "It protects the way of working you’ve chosen without changing it.",
      cites: { next: ["keep"], away: true },
    },
    {
      id: "keep-dependent", theme: "dependence",
      when: (is) => is.wants("keep") && is.dependent,
      title: "You plan to stay, and the business is counting on it",
      text: "Carrying on is a perfectly good plan. The weak point is that it relies on you being available every month, which nobody can promise. Reducing that reliance isn’t a step toward leaving. It’s what makes staying safer.",
      why: "The most likely disruption here is an unplanned absence, not a planned exit.",
      cites: { next: ["keep"], away: true },
    },
    {
      id: "stepback-steady", theme: "dependence",
      when: (is) => is.wants("stepback") && is.steady,
      title: "The business may be readier for this than your calendar is",
      text: "You want to step back, and you expect the business would largely cope. So what keeps you in the day-to-day may be habit, enjoyment, or a few decisions nobody has officially taken over. Those are easier to change than a business that can’t manage.",
      why: "You can test this soon and cheaply, by being deliberately unavailable for a short time.",
      cites: { next: ["stepback"], away: true },
    },
    {
      id: "away-unsure", theme: "dependence",
      when: (is) => is.away("unsure") && is.records("shared", "onlyme", "scattered", "head", "unsure"),
      title: "You can find out how much the business needs you",
      text: (is) => is.records("shared")
        ? "Others know where things are, yet you’re not sure how a month without you would go. The missing piece may be authority: people can find the answer but may not know whether they’re allowed to act on it."
        : "You’re not sure how the business would manage without you, and what others could find is part of that uncertainty. A single planned day away would tell you more than an afternoon of thinking about it.",
      why: "This is one of the few big unknowns you can test in a day, at low risk.",
      cites: { away: true, records: true },
    },

    /* --- Records and knowledge --- */
    {
      id: "solo-organized", theme: "knowledge",
      when: (is) => is.solo && is.records("shared", "onlyme"),
      title: "Good records are the nearest thing you have to a team",
      text: (is) => is.records("shared")
        ? "You work alone, but someone else already knows where to look. That is most of what a backup needs. What may still be missing is permission: who may speak to customers, pay a bill or pause work on your behalf."
        : "You’ve done the hard part by being organized. But because you work alone, being the only one who knows where things are cancels out much of the benefit in an emergency. One trusted person changes that.",
      why: "You’re a short conversation away from having real cover, not a long project.",
      cites: { away: true, records: true },
    },
    {
      id: "external-knowledge", theme: "knowledge",
      when: (is) => is.wants("external") && is.gaps,
      title: "A newcomer would have only the paper trail",
      text: "Family and employees can fill gaps from memory. Someone from outside can’t. What isn’t written down would either stay with you or have to be explained while you’re both busy with everything else.",
      why: "Writing things down helps you now, and gives you more say over how long you’d need to stay involved later.",
      cites: { next: ["external"], records: true },
    },
    {
      id: "employees-knowledge", theme: "knowledge",
      when: (is) => is.wants("employees") && is.gaps && !is.solo,
      title: "Your team probably knows more, and less, than you think",
      text: "Employees see how the work gets done. They often don’t see the parts you handle alone: the lender, the insurance, the margins, the difficult supplier. Those hidden parts are the real distance between a good employee and a future owner.",
      why: "Sharing them gradually lets both sides find out if ownership is a good fit before anyone commits.",
      cites: { next: ["employees"], records: true },
    },
    {
      id: "double-gap", theme: "knowledge",
      when: (is) => (is.dependent || is.solo) && is.gaps,
      title: "Two gaps that make each other worse",
      text: (is) => is.solo
        ? "You’re the only one doing the work, and the knowledge of how to do it isn’t in one place. Either is manageable alone. Together they mean that if you were unreachable, even a willing friend might not know where to begin."
        : "The business relies on you being there, and what you know isn’t easy for others to find. Either is manageable alone. Together they mean that in your absence people would lack both the go-ahead and the information.",
      why: "Improving either one eases the other, so a small first step goes further than usual.",
      cites: { away: true, records: true },
    },
    {
      id: "steady-gaps", theme: "knowledge",
      when: (is) => is.steady && is.gaps,
      title: "The everyday is covered. The unusual may not be",
      text: "You expect the business would mostly run without you, yet much of what you know isn’t easy to find. Both can be true: routine work carries on, while rare events such as a renewal, a dispute or a bank query still depend on your memory.",
      why: "These are the gaps that stay hidden until the week they matter.",
      cites: { away: true, records: true },
    },
    {
      id: "dependent-shared", theme: "knowledge",
      when: (is) => is.dependent && is.records("shared"),
      title: "People can find the answers. They may be waiting for permission",
      text: "Your information is organized and others can reach it, yet the business would still struggle without you. That suggests the missing piece isn’t documentation. It may be authority, confidence, or a relationship only you hold.",
      why: "It tells you where not to spend time: more manuals are unlikely to help.",
      cites: { away: true, records: true },
    },
    {
      id: "only-me", theme: "knowledge",
      when: (is) => is.records("onlyme") && (is.steady || is.dependent),
      title: "You’re one conversation away from closing a gap",
      text: (is) => is.dependent
        ? "Your records are in order, but you’re the only one who can find them, in a business that already relies on you heavily. The organizing is done. What’s left is letting one trusted person in."
        : "Your records are in order and the business mostly copes without you. The one weak link is that nobody else knows where things are. That takes minutes to fix, not months.",
      why: "Few improvements offer this much protection for this little effort.",
      cites: { away: true, records: true },
    },
    {
      id: "records-unsure", theme: "knowledge",
      when: (is) => is.records("unsure") && is.away("runs", "mostly", "struggle", "stop", "solo"),
      title: "What others could find is worth a quick test",
      text: (is) => is.steady
        ? "You expect the business to cope without you, but you’re not sure what people could find. It’s worth checking that your confidence rests on something others can reach, and not on your being a phone call away."
        : "You know the business leans on you. What’s unclear is how much help your records would be if you couldn’t be reached. Asking someone to find three things would tell you quickly.",
      why: "It replaces a guess with a fact in about ten minutes.",
      cites: { away: true, records: true },
    },

    /* --- Several futures at once --- */
    {
      id: "family-and-employees", theme: "routes",
      when: (is) => is.wants("family") && is.wants("employees") && !is.solo,
      title: "Family and employees may each be waiting for a signal",
      text: "Both routes are open in your mind, and the two groups may be guessing. A long-serving employee may assume a relative will take over. A relative may feel expected to. Neither may say so to you.",
      why: "Learning what each person wants could settle a good part of this, before any discussion of terms.",
      cites: { next: ["family", "employees"] },
    },
    {
      id: "external-and-internal", theme: "routes",
      when: (is) => is.wants("external") && is.wants("family", "employees"),
      title: "Your options run on different clocks",
      text: "Someone you already know can grow into the role over years, at a pace you set. A person from outside usually needs more ready on paper and a clearer handover date. Keeping both open is reasonable, as long as one doesn’t quietly close because of time.",
      why: "The slower option needs an early start, even if you never use it.",
      cites: { next: SUCCESSORS },
    },
    {
      id: "keep-and-later", theme: "routes",
      when: (is) => is.wants("keep") && is.successor,
      title: "Staying now and passing it on later can be one plan",
      text: "You chose both carrying on and an eventual handover. These only conflict if they’re meant for the same moment. Put in order, the years you continue become the time in which someone else learns the business.",
      why: "Putting even a rough number of years between the two makes each easier to plan.",
      cites: { next: ["keep"].concat(SUCCESSORS) },
    },

    /* --- Values set against the route --- */
    {
      id: "external-employees-value", theme: "values",
      when: (is) => is.wants("external") && is.values("employees") && !is.solo,
      title: "What you want for your people needs saying early",
      text: "Passing the business to someone outside and looking after your employees can go together. But intentions are easy to lose once other details take over. It helps to know in advance which things you’d insist on and which you’d only prefer.",
      why: "You have the most influence over this before any conversation begins.",
      cites: { next: ["external"], values: ["employees"] },
    },
    {
      id: "external-legacy", theme: "values",
      when: (is) => is.wants("external") && is.values("legacy", "customers"),
      title: "Someone new will change things. Which ones would you mind?",
      text: "You care about what the business stands for, and a new owner will make it their own in some ways. “Protect what we’ve built” is hard for anyone to act on. “Keep the name” or “keep serving the neighborhood” is much clearer.",
      why: "Knowing what you’d mind helps you judge fit, and may show that this route isn’t for you.",
      cites: { next: ["external"], values: ["legacy", "customers"] },
    },
    {
      id: "successor-security", theme: "values",
      when: (is) => is.wants("family", "employees") && is.values("security"),
      title: "The people you’d choose may not be able to pay you quickly",
      text: "Family members and employees rarely have the money to buy a business outright, so they often pay over time out of its earnings. Your financial security would then depend on the business doing well after you’ve let go of the controls.",
      why: "Knowing how much you need, and by when, tells you how much of that risk you could accept.",
      cites: { next: ["family", "employees"], values: ["security"] },
    },
    {
      id: "stepback-involved", theme: "values",
      when: (is) => is.wants("stepback") && is.values("involved") && !is.solo,
      title: "Stepping back and staying involved need a dividing line",
      text: "You want less of the day-to-day and still want a place in the business. That works well when everyone knows which parts are yours. Without a line, people tend to keep checking with you, and you end up half in and fully responsible.",
      why: "Choosing what you’ll keep is often easier than choosing what you’ll give up.",
      cites: { next: ["stepback"], values: ["involved"] },
    },
    {
      id: "keep-freedom", theme: "values",
      when: (is) => is.wants("keep") && is.values("freedom"),
      title: "“Much as I do now” and “more freedom” are pulling apart",
      text: "You’d like to carry on as you are, and you’d also like more time. Something small probably has to give. That needn’t be your ownership or your role. It might be one customer, one evening, or one task you’ve never enjoyed.",
      why: "Naming the exact time you want back turns a wish into something you can test this month.",
      cites: { next: ["keep"], values: ["freedom"] },
    },
    {
      id: "employees-value-dependent", theme: "values",
      when: (is) => is.values("employees") && is.dependent,
      title: "The people you want to look after carry the risk of your absence",
      text: "Your employees matter to you, and they’d be the first to feel it if you were suddenly unavailable. Sharing decisions and information with them now isn’t only good for the business. It’s a direct way of looking after them.",
      why: "It connects something you care about with something you can act on this month.",
      cites: { values: ["employees"], away: true },
    },
    {
      id: "customers-dependent", theme: "values",
      when: (is) => is.values("customers", "legacy") && (is.dependent || is.solo),
      title: "What customers rely on may be you",
      text: "You care about your customers and what you’ve built, and today much of that rests on you personally. The parts of your approach that others could recognize and repeat are the parts most likely to last.",
      why: "Writing down what makes your service yours is a way to protect it, whoever delivers it.",
      cites: { values: ["customers", "legacy"], away: true },
    },
    {
      id: "stepback-freedom", theme: "values",
      when: (is) => is.wants("stepback") && is.values("freedom"),
      title: "The time you want back can tell you what to hand over",
      text: "“Stepping back” is vague enough to put off for years. “Fridays off” isn’t. If you begin with the time you want and work backward to what fills it now, the first thing to let go of usually becomes obvious.",
      why: "It gives you a starting point based on your life, not on an organization chart.",
      cites: { next: ["stepback"], values: ["freedom"] },
    },

    /* --- Uncertainty --- */
    {
      id: "unsure-leaning", theme: "direction",
      when: (is) => is.wants("unsure") && is.wants("keep", "stepback", "family", "employees", "external"),
      title: "You have ideas, and you’re leaving the door open",
      text: "You named at least one possibility and also said you’re not sure. That’s useful information. The next question isn’t “which one?” but “what would I need to learn to feel surer?” Often it’s one conversation or one number.",
      why: "A specific unknown can be looked into. A general doubt tends to just sit there.",
      cites: { next: true },
    },
    {
      id: "unsure-values", theme: "direction",
      when: (is) => is.wants("unsure") && is.values(...is.namedValues),
      title: "You don’t have a route, but you do have a way to judge one",
      text: "You’re not sure what comes next, yet you could say what matters. That’s a sound order to do things in. Any future you consider, including carrying on as you are, can be held up against those priorities.",
      why: "It lets you rule things out calmly, without having to find the perfect answer first.",
      cites: { next: ["unsure"], values: ["employees", "security", "legacy", "customers", "family", "freedom", "involved", "growth"] },
    },
    {
      id: "all-open", theme: "direction",
      when: (is) => is.wants("unsure") && is.values("unsure"),
      title: "Both the route and the priorities are open",
      text: "It’s hard to choose a direction before you know what you’d want from it, so there’s no need to try. Start by noticing: which parts of the week you look forward to, and which you’d gladly never do again.",
      why: "Everyday reactions are often a better guide at this stage than a list of options.",
      cites: { next: ["unsure"], values: ["unsure"] },
    },

    /* --- Topics from Question 5 --- */
    {
      id: "emergency-fit", theme: "emergency",
      when: (is) => is.topic("emergency") && (is.dependent || is.solo || is.gaps || is.records("onlyme")),
      title: "Your concern about emergencies matches what you described",
      text: "Being ready for the unexpected is on your mind, and your other answers show where the exposure is. You don’t need a full continuity plan to improve it. Someone who knows where to look and whom to call covers a lot of ground.",
      why: "You’ve already located the problem, which is usually the slow part.",
      cites: { topics: ["emergency"], away: ["struggle", "stop", "solo"], records: ["onlyme", "scattered", "head"] },
    },
    {
      id: "money-order", theme: "money",
      when: (is) => is.topic("money", "worth") && is.values("security"),
      title: "Begin with what you need, then look at the business",
      text: "Financial security matters to you, and money questions are on your mind. It’s tempting to start with what the business might be worth. What you’d need to live on is easier to work out, stays useful whatever you decide, and puts any other figure in context.",
      why: "A valuation can’t tell you whether an amount is enough. Your own number can.",
      cites: { topics: ["money", "worth"], values: ["security"] },
    },
    {
      id: "team-timing", theme: "team",
      when: (is) => is.topic("team") && !is.solo && (is.successor || is.wants("unsure", "stepback") || is.values("employees")),
      title: "Your team may already be wondering",
      text: "Talking with your team is on your mind while parts of the picture are unsettled. Saying too much too early can worry people, but silence can too. You can be honest about what isn’t decided without announcing anything.",
      why: "A calm sentence prepared in advance is better than an improvised one on a busy day.",
      cites: { topics: ["team"], next: ["stepback", "family", "employees", "external", "unsure"], values: ["employees"] },
    },
    {
      id: "life-after", theme: "life",
      when: (is) => is.topic("me") && (is.wants("stepback", "family", "employees", "external") || is.values("freedom", "involved")),
      title: "What you’re going toward matters as much as what you’re leaving",
      text: "You’re wondering what you would do next, alongside thinking about a different role or more time. Owners can plan the business side carefully and leave this part blank. Hesitation about the business is sometimes really about this.",
      why: "Trying out a small piece of that life now makes the larger decision less abstract.",
      cites: { topics: ["me"], next: ["stepback", "family", "employees", "external"], values: ["freedom", "involved"] },
    },
    {
      id: "tax-early", theme: "tax",
      when: (is) => is.topic("tax") && (is.successor || is.wants("stepback")),
      title: "Tax and legal advice is most useful before you’ve decided",
      text: "The changes you’re considering can be arranged in several ways, and some arrangements take time to set up. An early conversation is for understanding what to avoid. It doesn’t commit you to anything.",
      why: "Going in with a few written questions keeps that conversation short and focused.",
      cites: { topics: ["tax"], next: ["stepback", "family", "employees", "external"] },
    },
  ];

  /* ---------------------------------------------------------------- *
   * 2. PATHWAYS, in the order of Question 1. The order is not a ranking.
   * Pride and feelings must never decide whether a pathway appears.
   * Family, employees and outside must only ever depend on Question 1.
   * ---------------------------------------------------------------- */
  const pathways = [
    {
      id: "keep", when: (is) => is.wants("keep"), cites: { next: ["keep"] },
      title: "Continuing as the owner",
      text: "Carrying on doesn’t need an end date. An hour once a year to ask whether you still enjoy it keeps it a choice, not a habit.",
      question: "What would have to change for you to stop enjoying this?",
      who: "another owner you respect, or your accountant",
    },
    {
      id: "stepback", when: (is) => is.wants("stepback"), cites: { next: ["stepback"] },
      title: "Stepping back while staying the owner",
      text: (is) => is.solo
        ? "You can reshape the work around the time you want to give it: offer less, buy in help, or share work with a peer. Each affects your income differently, so try one before planning around it."
        : "This can happen in stages, and you can reverse most of them. If someone takes on more, their pay or title may need to change as well.",
      question: "If you had one day a week back, which day would it be?",
      who: (is) => is.solo ? "a peer in your trade, and your accountant on what you can afford" : "the person most likely to take on more, and your accountant",
    },
    {
      id: "family", when: (is) => is.wants("family"), cites: { next: ["family"] },
      title: "Passing it to family",
      text: "Running the business and owning it are separate roles, and one can come long before the other. If some relatives are involved and others aren’t, fair may not mean equal.",
      question: "If they said no, would you want to know now?",
      who: "the relatives concerned, an accountant and an estate attorney",
    },
    {
      id: "employees", when: (is) => is.wants("employees"), cites: { next: ["employees"] },
      title: "Passing it to employees",
      text: (is) => is.solo
        ? "This path starts with bringing in someone who could grow into the role over several years. Talk about learning first, and avoid promising ownership early."
        : "Being excellent at the job and wanting to own the business are different things. Employees usually need time to pay, and an early hint can sound like a promise, so be clear about what isn’t decided.",
      question: (is) => is.solo ? "What would you want a second person to be better at than you?" : "Who already acts like an owner when you’re not in the room?",
      who: "an accountant and an attorney, plus an employee-ownership adviser if a wider group is involved",
    },
    {
      id: "external", when: (is) => is.wants("external"), cites: { next: ["external"] },
      title: "Passing it to someone outside",
      text: (is) => is.solo
        ? "Some customers would stay with the business, and some are really staying with you. You’d probably be asked to help for a while, so think about how long you’d be willing to."
        : "You’d probably be asked to stay on for a while, so think about how long you’d be willing to. Decide, too, who inside the business should know you’re considering this, and when.",
      question: "What kind of person would you be glad to see running it five years from now?",
      who: "your own accountant and attorney first, so you understand your position before talking with others",
    },
    {
      id: "explore", when: (is) => is.wants("unsure"), cites: { next: ["unsure"] },
      title: "Exploring before deciding",
      text: "Carrying on as you are is a real option, not a failure to decide. A date to look again stops “not yet” from becoming “never got to it”.",
      question: "What do you miss doing, in the business or outside it?",
      who: "someone who knows you well and has no stake in the answer",
    },
    {
      id: "ready", when: (is) => is.dependent || is.solo || is.gaps || is.records("onlyme") || is.topic("emergency"),
      cites: { away: ["struggle", "stop", "solo"], records: ["onlyme", "scattered", "head"], topics: ["emergency"] },
      title: "Being ready for the unexpected",
      text: (is) => is.solo
        ? "Cover can be mutual. Someone else in your trade may need the same from you, which makes it an easier thing to ask."
        : "Whatever comes next, it helps if the business can manage a few weeks without you. A short document people use is better than a long one nobody opens.",
      question: (is) => is.solo ? "Which customers would need to hear from someone within a day?" : "Who would get the first phone call, and would they know what to do?",
      who: (is) => is.solo ? "one trusted person, your bank and your insurance agent" : "a trusted colleague, your bank and your insurance agent",
    },
  ];

  /* ---------------------------------------------------------------- *
   * 3. TOPIC NOTES: one short suggestion for each topic chosen in Question 5.
   * ---------------------------------------------------------------- */
  const topicNotes = [
    { id: "family", when: (is) => !is.wants("family"), text: "Ask one person: “Is there anything about the business you’d want to know if I were ill?” Answer that one question, and leave the rest for another day." },
    { id: "team", text: (is) => is.solo
      ? "If you work with helpers or contractors, prepare one honest sentence in case they ask about your plans. “Nothing is decided” is enough, if it’s true."
      : "Prepare one honest sentence in case someone asks. For example: “Nothing is decided, and you’ll hear it from me first.” Only say it if it’s true." },
    { id: "emergency", text: "Ask your bank: “If I couldn’t act for a month, who could make payments, and what would you need from them?”" },
    { id: "money", text: "Add up what your household spends in a typical month and multiply by twelve. That rough figure is yours to keep, and it puts every other number in context." },
    { id: "worth", text: "Make two columns, “depends on me” and “doesn’t”, and sort your customers, skills, contracts and equipment. What’s in the second column is what would hold its value without you, and it also shows how sturdy the business is today." },
    { id: "tax", text: "Write three questions for a professional, starting with: “What should I avoid doing before we’ve talked?” Ask what a first conversation would cost." },
    { id: "me", text: "Choose one thing you’ve said you’d do “when there’s time”, and do it for an afternoon this month. It’s easier to find out by trying than by thinking." },
    { id: "start", text: (is) => (is.hasSteps ? "Start with Week 1 and ignore the rest for now. " : "Pick one small thing from this page. ") + "Tell one person what you’ll do and by which day." },
  ];

  /* Offered only when nothing was answered. Labelled as general, not personal. */
  const generalExercise = {
    title: "Try the “two-week question”",
    text: "This one is for any owner. Ask yourself: if I couldn’t work for two weeks starting tomorrow, what is the first thing that would go wrong? Write it down, with the name of someone who could help.",
    time: "10 minutes",
    sign: "one person knows about that one thing.",
  };

  OR.guidance = {
    points, pathways, topicNotes, generalExercise,
    disclaimer: "This reflection is for your own thinking. It isn’t legal, tax or financial advice, and it doesn’t recommend for or against selling your business.",
    emptyTitle: "There isn’t enough here to reflect on yet",
    emptyMessage: "You skipped the questions, and that’s fine. We haven’t guessed anything from it. You can go back whenever you like, or try the general exercise below.",
    pathwayNote: "Shown because of answers you gave. The order isn’t a ranking, and none is a recommendation.",
    noteCaption: "Quoted as you wrote it. This tool can’t interpret free text, so it hasn’t changed your suggestions.",
  };
})(globalThis);
