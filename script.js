const diet = {
  Monday: {
    "Pre Workout": "1 banana",
    Breakfast: "3 egg whites, 1 whole egg omelette",
    Lunch: "Roti, Chicken curry, Salad",
    Snacks: "Roasted chana",
    Dinner: "Grilled chicken / paneer (150 g), Stir-fried vegetables"
  },
  Tuesday: {
    "Pre Workout": "dry fruit",
    Breakfast: "Oats (40 g) with milk, 2 boiled eggs",
    Lunch: "rice (1 small bowl), Fish / chicken, Vegetables salad",
    Snacks: "Fruit bowl",
    Dinner: "Omelette (3 egg whites + 1 whole), Soup"
  },
  Wednesday: {
    "Pre Workout": "1 apple (small), 4 soaked almonds",
    Breakfast: "Upma, 2 boiled eggs",
    Lunch: "rice, Mutton, Salad",
    Snacks: "Handful peanuts / almonds",
    Dinner: "Paneer bhurji / grilled fish, Veggies"
  },
  Thursday: {
    "Pre Workout": "1 banana",
    Breakfast: "2 brown bread + peanut butter, 1 glass milk",
    Lunch: "2 roti, Dal, Mixed vegetable sabzi, Salad",
    Snacks: "Fruit + coconut water",
    Dinner: "Paneer, Vegetable soup"
  },
  Friday: {
    "Pre Workout": "1 slice brown bread, 1 tsp peanut butter",
    Breakfast: "Smoothie (banana + milk + peanut butter)",
    Lunch: "rice, egg curry, Veggies salad",
    Snacks: "Roasted makhana",
    Dinner: "Egg bhurji (3 whites + 1 whole), Salad"
  },
  Saturday: {
    "Pre Workout": "1 banana, 1 tsp honey in warm water",
    Breakfast: "Vegetable poha",
    Lunch: "Khichdi, Salad",
    Snacks: "Fruit + green tea",
    Dinner: "Grilled chicken / paneer, Vegetables"
  },
  Sunday: {
    "Pre Workout": "dry fruit, Coconut water",
    Breakfast: "Idli / Dosa",
    Lunch: "2 roti, Chicken, Salad",
    Snacks: "Fruit / buttermilk",
    Dinner: "Very light: soup / salad"
  },
  Extra: {
    "Pre Workout": "Any of the above",
    Breakfast: "Besan chilla (2), Mint chutney",
    Lunch: "rice (small bowl), Rajma / chole, Salad",
    Snacks: "Fruit bowl",
    Dinner: "Grilled paneer"
  }
};

function renderDay() {
  const day = document.getElementById("daySelect").value;
  const container = document.getElementById("meals");
  container.innerHTML = "";

  Object.entries(diet[day]).forEach(([meal, text]) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${meal}</h3><p>${text}</p>`;
    card.onclick = () => speak(card, text);
    container.appendChild(card);
  });
}

function speak(card, text) {
  speechSynthesis.cancel();
  document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
  card.classList.add("active");

  const u = new SpeechSynthesisUtterance(text);
  u.onend = () => card.classList.remove("active");
  speechSynthesis.speak(u);
}

renderDay();
