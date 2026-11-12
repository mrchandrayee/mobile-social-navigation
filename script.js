// The original interaction is CSS-only, using three radio inputs.
// This small enhancement updates the accessible/demo status text.
const choices = [
  ["facebook", "Facebook"],
  ["twitter", "Twitter"],
  ["instagram", "Instagram"]
];

const selectedName = document.querySelector("#selectedName");

choices.forEach(([id, name]) => {
  document.getElementById(id).addEventListener("change", () => {
    selectedName.textContent = name;
  });
});
