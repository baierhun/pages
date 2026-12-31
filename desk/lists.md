# Posting homework

In any course's content.js, add a row inside a unit's array.

```js
homework("4.11", "2D Arrays", [
  { title: "Reading", link: "https://example.org/", notes: "Read pages 1–3." },
  { title: "Practice", link: "unit4/practice.html" },
  { title: "Worksheet", notes: "Bring your work to class." }
]),
```

Use a unique ID per course and list type. Keep the ID stable to preserve published links.
Each item needs a title. Links and notes are optional. Relative links start in the course folder.
Use Copy link or Canvas embed on the published dashboard.

## Adding another list type

In courses.js, add a property to listTypes, for example
`classwork: { label: "Classwork" }`. Add footerTitle and footer if desired.
Then add this function alongside homework.

```js
function classwork(id, title, assignments) {
  return courseList("classwork", id, title, assignments);
}
```

The dashboard and desk/list.html will use the new type automatically.
