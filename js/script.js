document.addEventListener("DOMContentLoaded", function () {
  const tooltipTitleCallback = {
    plugins: {
      tooltip: {
        callbacks: {
          title: function (tooltipItems) {
            const item = tooltipItems[0];
            let label = item.chart.data.labels[item.dataIndex];
            if (Array.isArray(label)) {
              return label.join(" ");
            } else {
              return label;
            }
          },
        },
      },
    },
  };

  const palette = {
    dark: "#001219",
    primary: "#005f73",
    secondary: "#0a9396",
    accent: "#94d2bd",
    highlight: "#e9d8a6",
    danger: "#ee9b00",
  };

  var tariffCtx = document.getElementById("tariffChart").getContext("2d");
  new Chart(tariffCtx, {
    type: "bar",
    data: {
      labels: ["Pakistan", "Bangladesh", "Vietnam", "India"],
      datasets: [
        {
          label: "New US Reciprocal Tariff Rate (%)",
          data: [19, 20, 20, 50],
          backgroundColor: [
            palette.secondary,
            palette.accent,
            palette.accent,
            palette.danger,
          ],
          borderColor: [
            palette.primary,
            palette.primary,
            palette.primary,
            palette.dark,
          ],
          borderWidth: 2,
          borderRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: "y",
      scales: {
        x: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Tariff Rate (%)",
            font: { size: 14 },
          },
          grid: { drawOnChartArea: false },
        },
        y: { grid: { display: false } },
      },
      plugins: {
        ...tooltipTitleCallback.plugins,
        legend: { display: false },
        title: {
          display: true,
          text: "US Tariff Rates on Key Asian Textile Exporters",
          font: { size: 18, weight: "bold" },
          padding: { top: 10, bottom: 20 },
        },
      },
    },
  });

  const tariffRateInput = document.getElementById("tariffRate");
  const electricityRateInput = document.getElementById("electricityRate");
  const interestRateInput = document.getElementById("interestRate");
  const tariffRateValue = document.getElementById("tariffRateValue");
  const electricityRateValue = document.getElementById("electricityRateValue");
  const interestRateValue = document.getElementById("interestRateValue");
  const simExports = document.getElementById("simExports");
  const simMarketShare = document.getElementById("simMarketShare");
  const simEmployment = document.getElementById("simEmployment");

  const baseValues = {
    exports: 17.89,
    marketShare: 7.8,
    employment: 15.0,
    tariff: 19,
    electricity: 12,
    interest: 11.3,
  };

  function updateSimulation() {
    const currentTariff = parseFloat(tariffRateInput.value);
    const currentElectricity = parseFloat(electricityRateInput.value);
    const currentInterest = parseFloat(interestRateInput.value);

    tariffRateValue.textContent = `${currentTariff}%`;
    electricityRateValue.textContent = `${currentElectricity.toFixed(1)}¢`;
    interestRateValue.textContent = `${currentInterest.toFixed(1)}%`;

    const tariffEffect = (baseValues.tariff - currentTariff) * 0.25;
    const electricityEffect =
      (baseValues.electricity - currentElectricity) * 0.5;
    const interestEffect = (baseValues.interest - currentInterest) * 0.3;

    let newExports =
      baseValues.exports + tariffEffect + electricityEffect + interestEffect;
    let newMarketShare =
      baseValues.marketShare +
      tariffEffect * 0.15 +
      electricityEffect * 0.2 +
      interestEffect * 0.1;
    let newEmployment =
      baseValues.employment +
      tariffEffect * 0.08 +
      electricityEffect * 0.15 +
      interestEffect * 0.05;

    newExports = Math.max(5, newExports);
    newMarketShare = Math.max(2, newMarketShare);
    newEmployment = Math.max(10, newEmployment);

    simExports.textContent = `$${newExports.toFixed(2)}B`;
    simMarketShare.textContent = `${newMarketShare.toFixed(2)}%`;
    simEmployment.textContent = `${newEmployment.toFixed(1)}M`;
  }

  tariffRateInput.addEventListener("input", updateSimulation);
  electricityRateInput.addEventListener("input", updateSimulation);
  interestRateInput.addEventListener("input", updateSimulation);

  updateSimulation();
});
