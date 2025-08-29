document.addEventListener("DOMContentLoaded", function() {
  // Fraud Detection Rules
  const form = document.getElementById("fraud-form");
  const resultDiv = document.getElementById("fraud-result");

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const amount = parseFloat(document.getElementById("amount").value);
    const avgAmount = parseFloat(document.getElementById("avgAmount").value);
    const balance = parseFloat(document.getElementById("balance").value);
    const location = document.getElementById("location").value.trim().toLowerCase();

    let resultText = "";

    if (location !== "india" && location !== "delhi" && location !== "mumbai" && location !== "bangalore") {
      resultText = "⚠️ Fraud Detected: Transaction Abroad!";
      resultDiv.style.color = "red";
    } else if (amount > 3 * avgAmount) {
      resultText = "⚠️ Fraud Detected: Exceeds 3x Avg Transaction!";
      resultDiv.style.color = "red";
    } else if (amount > 10000) {
      resultText = "⚠️ Fraud Detected: Exceeds 10,000 limit!";
      resultDiv.style.color = "red";
    } else if (amount > balance) {
      resultText = "⚠️ Fraud Detected: Insufficient Balance!";
      resultDiv.style.color = "red";
    } else {
      resultText = "✅ Transaction Safe!";
      resultDiv.style.color = "green";
    }

    resultDiv.textContent = resultText;
  });

  // Chart.js Results
  const ctx = document.getElementById("resultsChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Accuracy", "Precision", "Recall"],
      datasets: [
        { label: "Classical ML", data: [85, 80, 78], backgroundColor: "rgba(0,212,255,0.5)" },
        { label: "Quantum ML", data: [92, 90, 88], backgroundColor: "rgba(255,0,128,0.5)" }
      ]
    },
    options: { animation: { duration: 1500 } }
  });

  // Contact Form
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("contactResponse").textContent = "✅ Thanks for contacting us! We'll reply soon.";
    contactForm.reset();
  });

  // Scroll animation for sections
  const sections = document.querySelectorAll(".section, .usecase");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => observer.observe(section));
});