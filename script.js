function tellFortune() {
  const fortunes = [
    "Yes, but only after you teach a cat to code.",
    "No, because your fridge disagrees.",
    "Definitely, but only if you wear socks on your hands.",
    "Maybe… ask again after eating 37 pizzas.",
    "The stars say yes, but your WiFi says no.",
    "You will be rich… in Monopoly money.",
    "A pigeon will decide your future tomorrow.",
    "Your destiny involves a llama and free WiFi.",
    "You shall rule the world… but only on Tuesdays.",
    "Yes, but only after dancing like a potato."
  ];

  let randomIndex = Math.floor(Math.random() * fortunes.length);
  document.getElementById("fortune").innerText = fortunes[randomIndex];
}
