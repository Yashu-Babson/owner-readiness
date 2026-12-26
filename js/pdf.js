/*
 * PDF: draws the engine's result as a document worth keeping, entirely in the browser.
 *
 * The length follows the content: a few answers give a page or two, fuller answers more.
 * Each block is measured before it is drawn, so a point or a step is never split across pages.
 *
 * The embedded Inter font covers English and other Latin alphabets. Anything else (emoji,
 * many other alphabets) is replaced with [?], and app.js warns the owner first.
 */
(function (root) {
  const OR = (root.OwnerReadiness = root.OwnerReadiness || {});
  const FILE_NAME = "continuum-owner-reflection.pdf";

  const canPrint = (ch) => {
    if (ch === "\n" || ch === "\t") return true;
    const codes = Array.from(ch, (c) => c.codePointAt(0));
    return codes.length === 1 && OR.pdfFont.covers.some(([from, to]) => codes[0] >= from && codes[0] <= to);
  };
  function characters(text) {
    const tidy = String(text).normalize("NFC").replace(/\r\n?/g, "\n");
    return root.Intl && Intl.Segmenter
      ? Array.from(new Intl.Segmenter().segment(tidy), (part) => part.segment)
      : Array.from(tidy);
  }
  const hasUnsupported = (text) => characters(text).some((ch) => !canPrint(ch));
  const printable = (text) => characters(text).map((ch) => (canPrint(ch) ? ch : "[?]")).join("").replace(/\t/g, "    ");

  const NAVY = [26, 42, 62], INK = [31, 44, 61], BLUE = [29, 79, 134], GREY = [91, 102, 117], AMBER = [217, 130, 43],
    AMBER_INK = [125, 74, 18], PEACH = [249, 231, 212], LINE = [214, 220, 228], WHITE = [255, 255, 255];

  /* Text styles: size, colour, bold, and space after. */
  const STYLE = {
    title: { size: 26, bold: true, color: NAVY, leading: 1.18, after: 6 },
    section: { size: 17, bold: true, color: NAVY, leading: 1.25, after: 7 },
    heading: { size: 11.5, bold: true, color: NAVY, leading: 1.35, after: 3 },
    letter: { size: 11.5, color: INK, leading: 1.58, after: 9 },
    body: { size: 10, color: INK, leading: 1.5, after: 4 },
    ask: { size: 10, bold: true, color: BLUE, leading: 1.45, after: 4 },
    cell: { size: 8.5, color: GREY, leading: 1.45, after: 0 },
    cellAnswer: { size: 8.5, color: NAVY, leading: 1.45, after: 0 },
    small: { size: 8.5, color: GREY, leading: 1.45, after: 3 },
  };

  function build(result) {
    const doc = new root.jspdf.jsPDF({ unit: "pt", format: "letter" });
    ["normal", "bold"].forEach((weight) => {
      doc.addFileToVFS(`Inter-${weight}.ttf`, OR.pdfFont[weight]);
      doc.addFont(`Inter-${weight}.ttf`, "Inter", weight);
    });
    const margin = 60, width = doc.internal.pageSize.getWidth(), height = doc.internal.pageSize.getHeight();
    const inner = width - margin * 2, top = 60, bottom = height - 62;
    let y = top;

    const use = (style) => {
      doc.setFont("Inter", style.bold ? "bold" : "normal");
      doc.setFontSize(style.size);
      doc.setTextColor(...style.color);
    };
    /* A block is a list of [style name, text]. Lay it out first, then draw it in one piece. */
    function layout(block, space) {
      const lines = [];
      block.filter(Boolean).forEach(([name, text]) => {
        const style = STYLE[name];
        use(style);
        const wrapped = doc.splitTextToSize(printable(text), space);
        wrapped.forEach((line, i) => lines.push({ line, style, step: style.size * style.leading, gap: i === wrapped.length - 1 ? style.after : 0 }));
      });
      return { lines, height: lines.reduce((sum, l) => sum + l.step + l.gap, 0) };
    }
    const newPage = () => { doc.addPage(); y = top; };
    const room = (needed) => { if (y + needed > bottom && y > top) newPage(); };
    function draw(laid, x, onLine) {
      laid.lines.forEach((l) => {
        if (y + l.step > bottom) newPage(); // only for text longer than a whole page
        use(l.style);
        doc.text(l.line, x, y + l.style.size);
        if (onLine) onLine(y, l.step + l.gap);
        y += l.step + l.gap;
      });
    }
    function put(block, { indent = 0, after = 0, extra = 0, onLine } = {}) {
      const laid = layout(block, inner - indent);
      if (laid.height <= bottom - top) room(laid.height + extra);
      draw(laid, margin + indent, onLine);
      y += after;
    }
    const rule = () => { doc.setDrawColor(...LINE); doc.setLineWidth(0.7); doc.line(margin, y, width - margin, y); };
    /* A section heading always stays with the first block that follows it. */
    function section(title, note, firstBlock, indent = 0) {
      if (y > top) y += 22;
      const head = [["section", title], note && ["small", note]];
      room(layout(head, inner).height + (firstBlock ? layout(firstBlock, inner - indent).height : 0) + 16);
      put(head, { after: 4 });
    }

    /* ----- Cover band: the past in grey, the future in colour ----- */
    // Narrow the title until its lines are about the same length, without adding a line.
    const titleAt = (space) => layout([["title", result.title]], space);
    let titleSpace = inner;
    while (titleSpace > 220 && titleAt(titleSpace - 12).lines.length === titleAt(inner).lines.length) titleSpace -= 12;
    const titleLines = titleAt(titleSpace);
    const band = 150 + titleLines.height + (result.steps.length > 1 ? 52 : 0);
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const strips = 153;
    for (let i = 0; i < strips; i++) {
      const t = i / (strips - 1);
      doc.setFillColor(...(t < 0.58 ? mix([223, 226, 230], WHITE, t / 0.58) : mix(WHITE, [252, 236, 211], (t - 0.58) / 0.42)));
      doc.rect((width / strips) * i, 0, width / strips + 1, band, "F");
    }
    doc.setLineWidth(1.7);
    doc.setDrawColor(...NAVY); doc.roundedRect(margin, 44, 14, 14, 2.6, 2.6, "S");
    doc.setDrawColor(...AMBER); doc.roundedRect(margin + 6, 48, 14, 14, 2.6, 2.6, "S");
    use({ size: 15, bold: true, color: NAVY });
    doc.text("Continuum", margin + 29, 58);
    y = 104;
    draw(titleLines, margin);
    put([["body", "A private reflection on your business and what could come next"]]);
    if (result.steps.length > 1) {
      const lineY = band - 30;
      doc.setDrawColor(...GREY); doc.setLineWidth(0.6);
      doc.line(margin, lineY, margin + 300, lineY); doc.line(margin + 330, lineY, width - margin, lineY);
      use(STYLE.small);
      doc.text("This belongs to", margin, lineY + 12); doc.text("Date", margin + 330, lineY + 12);
    }
    y = band + 28;

    /* ----- The letter and the picture ----- */
    result.letter.forEach((text) => put([["letter", text]]));
    if (result.picture) drawPicture(result.picture);

    function drawPicture(picture) {
      const left = inner * 0.37, middle = inner * 0.26, right = inner - left - middle, pad = 14, shift = 20;
      const title = { size: 8.5, bold: true, color: BLUE }, item = { size: 10, bold: false, color: INK }, carry = { size: 11.5, bold: true, color: NAVY };
      const wrap = (style, lines, space) => { use(style); return lines.map((line) => doc.splitTextToSize(line, space)); };
      const past = wrap(item, picture.past, left - pad * 2), future = wrap(item, picture.future, right - pad * 2), over = wrap(carry, [picture.carry], middle - pad * 1.5)[0];
      const tall = (items) => items.reduce((sum, lines) => sum + lines.length * 14 + 5, 0);
      const box = Math.max(tall(past), tall(future), over.length * 16) + 56;
      y += 10;
      room(box + shift + 6);
      const x1 = margin, x2 = margin + left, x3 = x2 + middle;
      doc.setFillColor(...PEACH); doc.rect(x2, y + shift, middle, box - shift, "F");
      doc.setLineWidth(1.8);
      doc.setDrawColor(...NAVY); doc.roundedRect(x1, y, left + middle, box, 5, 5, "S");
      doc.setDrawColor(...AMBER); doc.roundedRect(x2, y + shift, middle + right, box, 5, 5, "S");
      const column = (style, name, items, x, from) => {
        use({ ...title, color: style }); doc.text(name, x, from);
        use(item);
        let at = from + 20;
        items.forEach((lines) => { lines.forEach((line) => { doc.text(line, x, at); at += 14; }); at += 5; });
      };
      column(BLUE, "The story so far", past, x1 + pad, y + 24);
      column(AMBER_INK, "What you hope for", future, x3 + pad, y + shift + 24);
      use({ ...title, color: AMBER_INK }); doc.text("What could carry over", x2 + middle / 2, y + shift + 24, { align: "center" });
      use(carry); over.forEach((line, i) => doc.text(line, x2 + middle / 2, y + shift + 46 + i * 16, { align: "center" }));
      y += box + shift + 4;
    }
    const from = (list) => ["small", "From your answers: " + list.map((item) => item.text).join(" · ")];

    /* ----- How the answers connect ----- */
    if (result.points.length) {
      const blocks = result.points.map((p) => [["heading", p.title], ["body", p.text], from(p.because)]);
      section("How your answers connect", "", blocks[0], 16);
      blocks.forEach((block) => put(block, {
        indent: 16, after: 9,
        onLine: (at, h) => { doc.setDrawColor(...AMBER); doc.setLineWidth(2); doc.line(margin + 1, at, margin + 1, at + h); },
      }));
    }

    /* ----- Pathways ----- */
    if (result.pathways.length) {
      const blocks = result.pathways.map((p) => [["heading", p.title], ["body", p.text], ["ask", p.question], ["small", `Who could help: ${p.who}.`],
        p.regional && ["small", `${p.regional.label}: ${p.regional.text}`], from(p.because)]);
      section("Pathways to explore", result.pathwayNote, blocks[0]);
      blocks.forEach((block) => { room(layout(block, inner).height + 12); rule(); y += 10; put(block, { after: 8 }); });
    }

    /* ----- The month, kept on one page so it can be pinned up ----- */
    const steps = result.steps.length ? result.steps : result.generalExercise ? [result.generalExercise] : [];
    if (steps.length) {
      const many = steps.length > 1;
      const blocks = steps.map((s) => [["heading", (many ? `Week ${s.week}. ` : "") + s.title], ["body", s.text],
        s.lighter && ["body", "If that’s too much this week, " + s.lighter], ["small", `${s.time}. You’ll know it helped when ${s.sign}`]]);
      const total = blocks.reduce((sum, block) => sum + layout(block, inner - 26).height + 18, 64);
      if (y + 22 + total > bottom && total < bottom - top) newPage();
      section(many ? "One month, one thing leading to the next" : result.generalExercise ? "One general exercise" : "One thing to try",
        many ? "Each step uses the one before. Stop whenever you’ve learned enough." : "", blocks[0], 26);
      blocks.forEach((block) => {
        room(layout(block, inner - 26).height + 14);
        rule(); y += 10;
        doc.setDrawColor(...NAVY); doc.setLineWidth(1.1); doc.roundedRect(margin + 1, y + 1.5, 11, 11, 2, 2, "S");
        put(block, { indent: 26, after: 6 });
      });
    }
    if (result.topics.length) {
      const blocks = result.topics.map((t) => [["heading", t.title], ["body", t.text]]);
      section("Also on your mind", "", blocks[0]);
      blocks.forEach((block) => put(block, { after: 5 }));
    }
    if (result.keep) {
      const big = { size: 15, bold: true, color: WHITE };
      use(big);
      const lines = doc.splitTextToSize(result.keep, inner - 44), h = 46 + lines.length * 20;
      y += 14; room(h);
      doc.setFillColor(...NAVY); doc.roundedRect(margin, y, inner, h, 8, 8, "F");
      use({ size: 8.5, color: [205, 214, 226] }); doc.text("If you remember one thing", margin + 22, y + 22);
      use(big); lines.forEach((line, i) => doc.text(line, margin + 22, y + 43 + i * 20));
      y += h + 4;
    }

    /* ----- The owner's own words, space to write, and their answers ----- */
    if (result.note) {
      const words = [["letter", "“" + result.note + "”"]];
      section("In your words", "", layout(words, inner).height < 300 ? words : null);
      put(words); put([["small", result.noteCaption]]);
    }
    // The answers are a compact table, on the same page as the space to write when both fit.
    const questionWidth = inner * 0.56, answerX = margin + questionWidth + 16;
    const rows = result.summary.map((q) => {
      const question = layout([["cell", (q.number ? q.number + ". " : "") + q.title]], questionWidth);
      const answer = layout([["cellAnswer", q.answers.length ? q.answers.join("; ") : "Not answered"]], inner - questionWidth - 16);
      return { question, answer, height: Math.max(question.height, answer.height) + 9 };
    });
    const answersHeight = rows.reduce((sum, row) => sum + row.height, 0) + 72;
    // With very few answers there is nothing much to come back to, so the report stays at one page.
    if (result.steps.length > 1) {
      const together = y + 22 + 160 + answersHeight <= bottom;
      const pageBarelyUsed = y < height * 0.45; // then write here, and let the answers follow
      if (!together && !pageBarelyUsed) newPage();
      const roomy = y === top || (!together && pageBarelyUsed);
      if (y > top) y += 22;
      put([["section", "A note to yourself"], ["body", "What do you want to remember about how this feels today?"]]);
      doc.setDrawColor(...GREY); doc.setLineWidth(0.5);
      for (let i = 0; i < (roomy ? 7 : 3); i++) { y += 26; doc.line(margin, y, width - margin, y); }
      y += 24; use(STYLE.body); doc.text("I’ll read this again on", margin, y); doc.line(margin + 118, y + 1, margin + 290, y + 1);
      y += 10;
    }
    if (y > top) y += 22;
    room(answersHeight);
    put([["section", "Your answers"]], { after: 2 });
    rows.forEach((row) => {
      room(row.height);
      rule(); y += 5;
      const start = y;
      draw(row.question, margin);
      y = start; draw(row.answer, answerX);
      y = start + row.height - 5;
    });
    y += 8;
    put([["small", result.disclaimer]]);

    const pages = doc.getNumberOfPages();
    for (let n = 1; n <= pages; n++) {
      doc.setPage(n);
      use({ size: 8, color: GREY });
      doc.text("Continuum · Owner reflection (prototype)", margin, height - 32);
      if (pages > 1) doc.text(`Page ${n} of ${pages}`, width - margin, height - 32, { align: "right" });
    }
    doc.setProperties({ title: "Your owner reflection", creator: "Continuum prototype" });
    return doc;
  }

  OR.pdf = { build, hasUnsupported, download: (result) => build(result).save(FILE_NAME) };
})(globalThis);
