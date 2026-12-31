(() => {
  const byId = id => document.getElementById(id);
  const fail = message => { byId("status").textContent = message; };
  const params = new URLSearchParams(location.search);
  const course = courses.find(row => row[1] === params.get("course"));
  const kind = params.get("kind");
  const id = params.get("lesson");
  if (!course || !id || !Object.hasOwn(listTypes, kind)) {
    return fail("Invalid link. Open this page from your course dashboard.");
  }

  const [title, folder, ink, wash] = course;
  const base = new URL("../" + folder + "/", document.baseURI);
  const type = listTypes[kind];
  document.body.style.setProperty("--ink", ink);
  document.body.style.setProperty("--wash", wash);
  byId("course").textContent = title;
  byId("heading").textContent = type.label;

  // Only load content from a folder registered in courses.js.
  const script = document.createElement("script");
  script.src = new URL("content.js", base).href;
  script.onerror = () => fail("Course materials could not be loaded.");
  script.onload = render;
  document.head.append(script);

  function render() {
    if (typeof units === "undefined") return script.onerror();
    const matches = Object.values(units).flat().filter(row =>
      row[3]?.kind === kind && row[3].id === id);
    if (!matches.length) return fail("Page not found. Open the link from your course dashboard.");
    if (matches.length > 1) return fail("Duplicate lesson ID. Please contact your teacher.");
    const { name, assignments } = matches[0][3];
    document.title = name + " · " + type.label + " · " + title;
    byId("heading").textContent = type.label + " · " + name;
    if (!Array.isArray(assignments) || !assignments.length) return fail("No items posted yet.");

    for (const assignment of assignments) renderItem(assignment);
    if (type.footer) {
      byId("footerTitle").textContent = type.footerTitle || "";
      byId("footerText").textContent = type.footer;
      byId("footer").hidden = false;
    }
    byId("status").hidden = true;
  }

  function renderItem({ title, link, notes }) {
    const item = document.createElement("li");
    const heading = document.createElement("h2");
    heading.textContent = title;
    if (link?.trim()) {
      try {
        const url = new URL(link, base);
        if (!["http:", "https:", "file:"].includes(url.protocol) ||
            (url.protocol === "file:" && location.protocol !== "file:")) throw new Error();
        const anchor = document.createElement("a");
        anchor.href = url.href;
        anchor.target = "_blank";
        anchor.rel = "noopener";
        anchor.textContent = title;
        heading.replaceChildren(anchor);
      } catch {
        heading.append(" (link unavailable)");
      }
    }
    item.append(heading);
    if (notes?.trim()) {
      const description = document.createElement("p");
      description.textContent = notes;
      description.style.whiteSpace = "pre-line";
      item.append(description);
    }
    byId("assignments").append(item);
  }
})();
