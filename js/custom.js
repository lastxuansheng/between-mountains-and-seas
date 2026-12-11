// Reveal English translations while keeping Chinese originals visible.
document.addEventListener("DOMContentLoaded", function () {
  const translationButtons = document.querySelectorAll(".translation-toggle");
  translationButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const translation = document.getElementById(button.getAttribute("aria-controls"));
      const opening = translation.hidden;
      translation.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
      const label = opening ? (button.dataset.closeLabel || 'Hide English translation') : (button.dataset.openLabel || 'Read English translation');
      button.innerHTML = label + (opening ? ' <span aria-hidden="true">−</span>' : ' <span aria-hidden="true">＋</span>');
    });
  });

  // Filter the classics by theme and report the number of visible poems.
  const filterButtons = document.querySelectorAll("[data-filter]");
  const poems = document.querySelectorAll(".poem-card");
  const resultCount = document.getElementById("result-count");
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const theme = button.dataset.filter;
      let count = 0;
      filterButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
      poems.forEach(function (poem) {
        poem.hidden = theme !== "all" && poem.dataset.theme !== theme;
        if (!poem.hidden) count++;
      });
      resultCount.textContent = count + (count === 1 ? " poem" : " poems");
    });
  });
});
