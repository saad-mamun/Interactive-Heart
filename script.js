const heart = document.getElementById("heart");

// When the mouse enters the heart area
heart.addEventListener("mouseenter", () => {
  heart.classList.add("is-hovered");
  console.log("Mouse is over the heart!");
});

// When the mouse leaves the heart area
heart.addEventListener("mouseleave", () => {
  heart.classList.remove("is-hovered");
  console.log("Mouse left the heart.");
});
