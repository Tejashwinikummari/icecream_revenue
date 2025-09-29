function predictRevenue() {
  const temp = document.getElementById("temperature").value;
  const resultDiv = document.getElementById("result");

  if (temp === "" || isNaN(temp)) {
    resultDiv.innerHTML = "⚠ Please enter a valid temperature.";
    resultDiv.style.color = "red";
    return;
  }

  // Simple linear model: revenue = 300 + 20 * temperature
  let revenue = 300 + 20 * parseFloat(temp);

  resultDiv.style.color = "green";
  resultDiv.innerHTML = `Predicted Revenue: ₹${revenue.toFixed(2)}`;
}
