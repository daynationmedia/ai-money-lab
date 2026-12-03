document.addEventListener("DOMContentLoaded", function () {

  const content = document.getElementById("post-content");
  const toc = document.getElementById("post-toc");
  const nativeAd = document.getElementById("in-content-native-slot");
  const middleAd = document.getElementById("in-content-ad-slot");

  if (!content) return;

  /* =================================
     1. AUTOMATIC TABLE OF CONTENTS
  ================================= */

  if (toc) {
    const headings = content.querySelectorAll("h2, h3");

    if (!headings.length) {
      toc.innerHTML = "<p>No sections available yet.</p>";
    } else {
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
    }
  }

  /* =================================
     2. TWO AUTOMATIC AD POSITIONS
  ================================= */

  const paragraphs = content.querySelectorAll("p");

  if (paragraphs.length >= 3) {

    const nativeIndex = Math.floor(paragraphs.length / 3);
    const middleIndex = Math.floor((paragraphs.length * 2) / 3);

    if (nativeAd) {
      paragraphs[nativeIndex].insertAdjacentElement(
        "afterend",
        nativeAd
      );
    }

    if (middleAd) {
      paragraphs[middleIndex].insertAdjacentElement(
        "afterend",
        middleAd
      );
    }

  } else {
    if (nativeAd) content.appendChild(nativeAd);
    if (middleAd) content.appendChild(middleAd);
  }

});
