
// CATEGORY SWITCHING
const categoryButtons = document.querySelectorAll(".category-btn");
const categories = document.querySelectorAll(".product-category");

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    categories.forEach(category => {
      category.classList.toggle(
        "active",
        category.id === selectedCategory
      );
    });
  });
});


// ENGLISH / ALBANIAN LANGUAGE SWITCH
let currentLanguage = "en";

const languageButton = document.querySelector("#language-toggle");

languageButton.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "sq" : "en";

  document.querySelectorAll("[data-en][data-sq]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });

  document.documentElement.lang = currentLanguage;
});


// MOBILE NAVIGATION
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  });
});
