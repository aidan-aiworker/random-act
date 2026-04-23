const acts = [
  "Send a thank-you message to someone who helped you recently.",
  "Hold the door open for a stranger today.",
  "Leave a kind note for a coworker or neighbour.",
  "Donate something you no longer need.",
  "Check in on a friend you haven't spoken to in a while.",
  "Pay for someone's coffee or tea.",
  "Compliment a stranger sincerely.",
  "Pick up a piece of litter you see on your walk.",
  "Share a book, recipe, or playlist you love with someone.",
  "Offer to help someone carry something heavy.",
];

function getRandomAct(exclude) {
  const options = acts.filter((a) => a !== exclude);
  return options[Math.floor(Math.random() * options.length)];
}

const actText = document.querySelector(".act-text");
const btnComplete = document.querySelector(".btn-complete");
const btnSkip = document.querySelector(".btn-skip");

actText.textContent = getRandomAct();

btnComplete.addEventListener("click", () => {
  actText.textContent = "Great job! Come back tomorrow for your next act.";
  btnComplete.disabled = true;
  btnSkip.disabled = true;
});

btnSkip.addEventListener("click", () => {
  actText.textContent = getRandomAct(actText.textContent);
});
