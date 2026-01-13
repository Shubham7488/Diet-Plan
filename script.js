document.addEventListener("DOMContentLoaded", () => {

  const diet = {
    Monday: {
      "Pre Workout": "1 banana",
      "Breakfast": "3 egg whites, 1 whole egg omelette",
      "Lunch": "Roti, Dal, Mixed vegetable sabzi, Salad",
      "Snacks": "Roasted chana",
      "Dinner": "Grilled paneer (150 g)"
    },
    Tuesday: {
      "Pre Workout": "Dry fruit",
      "Breakfast": "Milk, 2 boiled eggs",
      "Lunch": "Rice (1 small bowl), Kabli chana, Salad",
      "Snacks": "Soyabin boiled",
      "Dinner": "Grilled chicken / paneer, Vegetables"
    },
    Wednesday: {
      "Pre Workout": "1 small apple, 4 soaked almonds",
      "Breakfast": "Upma, 2 boiled eggs",
      "Lunch": "Rice, Mutton, Salad",
      "Snacks": "Handful peanuts / almonds",
      "Dinner": "Soyabin veggies"
    },
    Thursday: {
      "Pre Workout": "1 banana",
      "Breakfast": "2 bread + peanut butter, 1 glass milk",
      "Lunch": "2 roti, Dal, Mixed vegetable sabzi, Salad",
      "Snacks": "Soyabin boiled",
      "Dinner": "Paneer vegetable soup"
    },
    Friday: {
      "Pre Workout": "1 slice brown bread, 1 tsp peanut butter",
      "Breakfast": "Smoothie (banana + milk + peanut butter)",
      "Lunch": "Rice, Fish",
      "Snacks": "Roasted makhana",
      "Dinner": "Egg bhurji (3 whites + 1 whole), Salad"
    },
    Saturday: {
      "Pre Workout": "1 banana, 1 tsp honey in warm water",
      "Breakfast": "Vegetable poha",
      "Lunch": "Khichdi, Salad",
      "Snacks": "Roasted chana",
      "Dinner": "Omelette (3 egg whites + 1 whole), Soup"
    },
    Sunday: {
      "Pre Workout": "Dry fruit, Coconut water",
      "Breakfast": "Idli / Dosa",
      "Lunch": "2 roti, Chicken, Salad",
      "Snacks": "Fruit / buttermilk",
      "Dinner": "Very light soup / salad"
    },
    "Extra for Puja Time": {
      "Pre Workout": "Any of the above",
      "Breakfast": "Besan chilla (2), Mint chutney",
      "Lunch": "Rice (small bowl), Rajma / chole, Salad",
      "Snacks": "Roasted makhana",
      "Dinner": "Grilled paneer"
    }
  };

  const daySelect = document.getElementById("daySelect");

  // 🔥 FIX: ensure cards container exists
  let container = document.getElementById("cards");
  if (!container) {
    container = document.createElement("div");
    container.id = "cards";
    container.style.marginTop = "20px";
    document.body.appendChild(container);
  }

  function renderDay() {
    const day = daySelect.value;
    container.innerHTML = "";

    Object.entries(diet[day]).forEach(([meal, text]) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<h3>${meal}</h3><p>${text}</p>`;

      card.addEventListener("click", () => speak(card, meal, text));
      container.appendChild(card);
    });
  }

  function speak(card, meal, text) {
    speechSynthesis.cancel();
    document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");

    const u = new SpeechSynthesisUtterance(`${meal}. ${text}`);
    u.rate = 0.9;
    u.pitch = 1;
    u.volume = 1;

    u.onend = () => card.classList.remove("active");
    speechSynthesis.speak(u);
  }

  daySelect.addEventListener("change", renderDay);

  renderDay(); // initial load
});
