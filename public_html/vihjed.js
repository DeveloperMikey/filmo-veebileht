document.querySelectorAll(".vihjeNupud input[data-hint]").forEach((nupp) => {
  nupp.addEventListener("click", () => alert(nupp.dataset.hint));
});
