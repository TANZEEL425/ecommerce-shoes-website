const toggleBtn = document.getElementById("menu-toggle");
const closeBtn = document.querySelector(".close-btn");
const menu = document.querySelector(".menu");

// Open/close toggle
toggleBtn.addEventListener("click", () => {
  menu.classList.toggle("show");
});

// Close button
closeBtn.addEventListener("click", () => {
  menu.classList.remove("show");
});

// Close menu when clicking a link
document.querySelectorAll(".menu li a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("show");
  });
});
