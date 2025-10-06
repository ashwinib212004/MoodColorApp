const moods = {
  happy: {
    color: "linear-gradient(135deg, #FFD54F, #FFB300)",
    quotes: [
      "Happiness is homemade 😊",
      "Smile — it's contagious!",
      "Find joy in the little things 🌼"
    ]
  },
  sad: {
    color: "linear-gradient(135deg, #74ABE2, #5563DE)",
    quotes: [
      "It’s okay to feel blue 💙",
      "Tears cleanse the soul 💧",
      "Every storm runs out of rain 🌧️"
    ]
  },
  calm: {
    color: "linear-gradient(135deg, #A1FFCE, #FAFFD1)",
    quotes: [
      "Breathe deeply and relax 🌿",
      "Peace begins with a deep breath 🧘",
      "Tranquility is power 🌸"
    ]
  },
  energetic: {
    color: "linear-gradient(135deg, #FF416C, #FF4B2B)",
    quotes: [
      "You got this! 💪",
      "Energy flows where focus goes ⚡",
      "Push your limits 🚀"
    ]
  },
  love: {
    color: "linear-gradient(135deg, #FF9A9E, #FAD0C4)",
    quotes: [
      "Love makes life beautiful 💖",
      "You are loved and worthy ❤️",
      "Let love lead the way 💞"
    ]
  }
};

const greeting = document.getElementById("greeting");
const quote = document.getElementById("quote");
const copyBtn = document.getElementById("copyBtn");

// Set dynamic greeting
const hour = new Date().getHours();
if (hour < 12) greeting.textContent = "Good Morning, Ashwini ☀️";
else if (hour < 18) greeting.textContent = "Good Afternoon, Ashwini 🌻";
else greeting.textContent = "Good Evening, Ashwini 🌙";

function setMood(mood) {
  const moodData = moods[mood];
  document.body.style.background = moodData.color;
  const randomQuote =
    moodData.quotes[Math.floor(Math.random() * moodData.quotes.length)];
  quote.textContent = randomQuote;
}

document.querySelectorAll(".mood-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mood = btn.classList[1];
    if (mood === "surprise") {
      const allMoods = Object.keys(moods);
      setMood(allMoods[Math.floor(Math.random() * allMoods.length)]);
    } else {
      setMood(mood);
    }
  });
});

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(quote.textContent);
  copyBtn.textContent = "✅ Copied!";
  setTimeout(() => (copyBtn.textContent = "📋 Copy Quote"), 2000);
});
