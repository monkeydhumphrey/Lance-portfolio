/*
  script.js: makes the arrow buttons scroll the project row sideways.
  The row itself is plain CSS (overflow-x + scroll-snap), so swiping and
  the keyboard arrow keys work even without this file.
*/

/*
* ==== WHAT: the project row and its two arrow buttons ====
*/
const track = document.querySelector(".project-cards");
const buttonBox = document.querySelector(".scroll-buttons");
const buttons = document.querySelectorAll(".scroll-button");

/*
* ==== WHAT: how far one click scrolls ====
* ==== DOES: one card's width plus the gap between cards ====
*/
function stepSize() {
     const card = track.querySelector(".project-card");
     const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
     return card.offsetWidth + gap;
}

/*
* ==== WHAT: keeps the buttons in sync with where the row is ====
* ==== DOES: greys out ← at the start and → at the end, and hides both
*       when every card already fits on screen ====
*/
function updateButtons() {
     const maxScroll = track.scrollWidth - track.clientWidth;
     buttonBox.hidden = maxScroll <= 1;
     buttons[0].disabled = track.scrollLeft <= 1;
     buttons[1].disabled = track.scrollLeft >= maxScroll - 1;
}

/*
* ==== WHAT: clicking an arrow ====
* ==== DOES: scrolls one card left (-1) or right (1). the smooth glide comes
*       from the CSS, so it's skipped for people who turned on reduce motion ====
*/
buttons.forEach(function (button) {
     button.addEventListener("click", function () {
          const direction = Number(button.dataset.direction);
          track.scrollBy({ left: direction * stepSize() });
     });
});

track.addEventListener("scroll", updateButtons, { passive: true });
window.addEventListener("resize", updateButtons);
updateButtons();
