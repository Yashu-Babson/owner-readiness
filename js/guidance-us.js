/*
 * US-ONLY NOTES, kept apart from the universal guidance in guidance.js.
 *
 * Each note is attached to a pathway by its id. To serve another country, make a copy of
 * this file with different notes and load that one in index.html instead.
 * These notes should be reviewed by a US attorney and CPA before any public launch.
 */
(function (root) {
  const OR = (root.OwnerReadiness = root.OwnerReadiness || {});

  OR.regionalNotes = {
    region: "United States",
    label: "In the US",
    pathways: {
      keep: "If you have co-owners, an operating agreement or buy-sell agreement may say what happens if one of you can’t work. An attorney can tell you whether yours does.",
      stepback: "Changing your pay, role or share of ownership can affect your taxes, and the answer depends on how the business is set up (for example, an LLC or an S corporation). Ask a CPA before you change it.",
      family: "Giving or selling ownership to family can have federal gift and estate tax consequences, and some states add their own. A CPA and an estate attorney are the usual starting points.",
      employees: "Routes range from a sale to one or two employees, to a worker cooperative, to an employee stock ownership plan (ESOP). ESOPs carry setup and yearly costs that often make them impractical for very small businesses.",
      external: "A transfer can be structured in different ways, such as an asset sale or a stock sale, with different tax results. A CPA and an attorney can explain these before you talk with anyone else.",
      explore: "SCORE mentors and Small Business Development Centers (SBDCs) offer free business advising across the country. You don’t need to be planning a change to talk with them.",
      ready: "A durable power of attorney can let someone you choose act for you, but banks and business documents often need their own authorization. Rules vary by state, so check with an attorney.",
    },
  };
})(globalThis);
