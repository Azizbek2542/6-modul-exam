// Все карточки
const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("search-input");
const sortSelect = document.querySelector(".sort-select");
const typeFilter = document.getElementById("type-filter");

// 1) ФИЛЬТР ПО НАЗВАНИЮ
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase().trim();

  cards.forEach(card => {
    const name = card.querySelector(".name-p").textContent.toLowerCase();

    if (name.includes(value)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

// 2) СОРТИРОВКА A-Z / Z-A
sortSelect.addEventListener("change", () => {
  const main = document.querySelector("main");
  const cardsArray = Array.from(cards);

  if (sortSelect.value === "A-Z") {
    cardsArray.sort((a, b) => {
      const nameA = a.querySelector(".name-p").textContent.toLowerCase();
      const nameB = b.querySelector(".name-p").textContent.toLowerCase();
      return nameA.localeCompare(nameB);
    });
  } else if (sortSelect.value === "Z-A") {
    cardsArray.sort((a, b) => {
      const nameA = a.querySelector(".name-p").textContent.toLowerCase();
      const nameB = b.querySelector(".name-p").textContent.toLowerCase();
      return nameB.localeCompare(nameA);
    });
  }

  // Перерисовываем карточки
  cardsArray.forEach(card => main.appendChild(card));
});


typeFilter.addEventListener("change", () => {
  const selectedGenre = typeFilter.value;

  cards.forEach(card => {
    const genreText = card.querySelector("main .genre")?.textContent || "";

    if (selectedGenre === "" || genreText.includes(selectedGenre)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});




