document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");
  const proposalSection = document.getElementById("proposal-section");
  const successSection = document.getElementById("success-section");

  // Acción al hacer clic en "Sí"
  yesBtn.addEventListener("click", () => {
    proposalSection.classList.add("hidden");
    successSection.classList.remove("hidden");
  });

  // Movimiento del botón "No"
  noBtn.addEventListener("mouseover", () => {
    const container = document.querySelector(".container");
    const containerRect = container.getBoundingClientRect();
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = containerRect.width - btnWidth;
    const maxY = containerRect.height - btnHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
  });

  // Desactivar clic en "No"
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
  });
});