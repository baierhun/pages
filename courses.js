// Title, folder, text color, background color, symbol
const courses = [
  ["Intro to AI", "introAI", "#6632ab", "#eee6ff", "AI"],
  ["Intro to CS", "introCS", "#9c411d", "#ffebd9", "{ }"],
  ["AP Computer Science A", "apcsa", "#3843ae", "#e3e8ff", "J"],
  ["Shared resources", "shared", "#415368", "#e4ebf1", "+"],
  ["Engineering Smart Solutions", "smartEngineering", "#00695a", "#d6f6e9", "Ω"],
  ["Programming", "programming", "#945008", "#fff1bd", ">_"],
  ["Software Engineering", "softwareEngineering", "#01618b", "#d8f2ff", "//"],
];

// Register another list type here and add a wrapper like homework() below.
const listTypes = {
  homework: {
    label: "Homework",
    footerTitle: "Before Class",
    footer: "Complete your own work. If you get stuck, save your attempt and note where you need help. Bring your questions to class on the due date."
  }
};

function courseList(kind, id, title, assignments) {
  const folder = location.pathname.split("/").at(-2);
  const course = folder === "desk" ? new URLSearchParams(location.search).get("course") : folder;
  const name = id + " — " + title;
  const query = new URLSearchParams({ course, kind, lesson: id });
  return [name, "../desk/list.html?" + query, listTypes[kind].label,
          { kind, id: String(id), name, assignments }];
}

function homework(id, title, assignments) {
  return courseList("homework", id, title, assignments);
}
