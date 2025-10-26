const quotes = [
    "🎨 Art is not what you see, but what you make others see.",
    "💡 Creativity takes courage — and Ahad had plenty.",
    "🌈 Every artist was first an amateur.",
    "🕊️ The world is conquered not by power, but by imagination."
];

function showQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById("quote").innerText = randomQuote;
}

function sendMessage() {
    const name = document.getElementById("name").value;
    alert(`Thank you, ${name}! Your message has been received.`);
    return false; // prevent real form submission
}
