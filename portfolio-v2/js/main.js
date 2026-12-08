/* Final Project - JavaScript
   Written by me for SI 539. */

// 1. Footer: show the current year on every page
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Work page: show only the projects that match the selected type.
//    Each project card has data-type="..." with one or more types separated by spaces,
//    for example data-type="ux product".
let filterForm = document.querySelector("#filter-form");

if (filterForm != null) {
  // Listen for a change on any radio button inside the form
  filterForm.addEventListener("change", filterProjects);
}

function filterProjects() {
  let choice = document.querySelector('input[name="type"]:checked').value;
  let projects = document.querySelectorAll(".project");
  let shown = 0;

  for (let i = 0; i < projects.length; i++) {
    let types = projects[i].dataset.type.split(" ");

    if (choice == "all" || types.includes(choice)) {
      projects[i].style.display = "";      // show it (use the normal CSS display)
      shown = shown + 1;
    } else {
      projects[i].style.display = "none";  // hide it (also hidden from screen readers)
    }
  }

  // Announce the result (the paragraph has aria-live="polite")
  let word = "projects";
  if (shown == 1) {
    word = "project";
  }
  document.getElementById("filter-status").textContent =
    "Showing " + shown + " of " + projects.length + " " + word;
}
