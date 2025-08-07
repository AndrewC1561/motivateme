const quotes = [
  "Success is not final; failure is not fatal.",
  "The only limit to our realization of tomorrow is our doubts of today.",
  "Dream big and dare to fail.",
  "Don't watch the clock; do what it does. Keep going.",
  "Opportunities don't happen. You create them."
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote-box").innerText = quotes[randomIndex];
}
