// 1. Find the button
const button = document.getElementById("theme-toggle");

// 2. Run this every time the button is clicked
button.addEventListener("click", function () {
  // 3. Add the "dark" class if it's missing, remove it if it's there
  document.body.classList.toggle("dark");

  // 4. Change the button's label to match
  if (document.body.classList.contains("dark")) {
    button.textContent = "Light mode";
  } else {
    button.textContent = "Dark mode";
  }
});