// Menu data — edit this array to change what shows on the page.
const menuItems = [
  { emoji: "🥐", name: "Butter Croissant", desc: "Flaky, laminated, 72-hour dough.", price: "$4.00" },
  { emoji: "🍞", name: "Country Sourdough", desc: "Naturally leavened, crackly crust.", price: "$9.00" },
  { emoji: "🧁", name: "Seasonal Cupcakes", desc: "Rotating flavors every week.", price: "$3.50" },
  { emoji: "🍪", name: "Brown Butter Cookie", desc: "Sea salt, dark chocolate chunks.", price: "$3.00" },
  { emoji: "🥧", name: "Fruit Galette", desc: "Whatever's fresh from the market.", price: "$6.00" },
  { emoji: "🎂", name: "Custom Cakes", desc: "Birthdays, weddings, anything.", price: "Inquire" },
];

const grid = document.getElementById("menu-grid");
grid.innerHTML = menuItems
  .map(
    (item) => `
      <article class="menu-card">
        <div class="menu-emoji" aria-hidden="true">${item.emoji}</div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <span class="menu-price">${item.price}</span>
      </article>`
  )
  .join("");

// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => links.classList.remove("open"))
);

// Placeholder form handling (no backend yet)
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("form-note").hidden = false;
  e.target.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
