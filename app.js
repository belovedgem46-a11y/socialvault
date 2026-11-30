
console.log("Welcome to SocialVault!");

const serviceCards = document.querySelectorAll(".card");

serviceCards.forEach((card) => {
  card.addEventListener("click", () => {
    const service = card.querySelector("h3").textContent;

    alert(
      service + " services will be available in a future SocialVault update."
    );
  });
});
