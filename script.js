// Small interactions

// Export button click
document.querySelector(".export-btn").addEventListener("click", () => {
  alert("Exporting payroll data...");
});

// Simulate dynamic progress update
const progressBar = document.querySelector(".bar");
progressBar.style.width = "35%";