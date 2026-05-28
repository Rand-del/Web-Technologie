document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("toggleViewBtn");
  const listView = document.getElementById("listView");
  const tileView = document.getElementById("tileView");

 
  let isTile = true;
  tileView.style.display = "";
  listView.style.display = "none";
  btn.textContent = "Listenansicht";

  btn.addEventListener("click", () => {
    isTile = !isTile;

    if (isTile) {
      tileView.style.display = "";
      listView.style.display = "none";
      btn.textContent = "Listenansicht";
    } else {
      tileView.style.display = "none";
      listView.style.display = "";
      btn.textContent = "Kachelansicht";
    }
  });
});
