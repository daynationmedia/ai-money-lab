
document.addEventListener("DOMContentLoaded", function () {
  const content = document.getElementById("post-content");
  const toc = document.getElementById("post-toc");

  if (!content || !toc) return;

  const headings = content.querySelectorAll("h2, h3");

  if (!headings.length) {
    toc.innerHTML = "<p>No sections available yet.</p>";
    return;
  }

  const list = document.createElement("ul");

  headings.forEach(function (heading, index) {
    if (!heading.id) {
      heading.id = "section-" + (index + 1);
    }

    const item = document.createElement("li");
    const link = document.createElement("a");

    link.href = "#" + heading.id;
    link.textContent = heading.textContent;

    if (heading.tagName === "H3") {
      item.style.marginLeft = "15px";
    }

    item.appendChild(link);
    list.appendChild(item);
  });

  toc.innerHTML = "";
  toc.appendChild(list);
});
