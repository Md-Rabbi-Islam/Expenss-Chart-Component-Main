fetch("data.json")
.then(response => response.json())
.then(data => {
  const chartContainer = document.querySelector(".chart");
  const maxAmount = Math.max(...data.map(item => item.amount));
  
  data.forEach(item => {
    const barWrapper = document.createElement("div");
    barWrapper.classList.add("bar-wrapper");
    
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${(item.amount / maxAmount) * 100}%`;

    const today =["sun","mon","tue","wed","thu","fri","sat"][new Date().getDay()];
    if (item.day === today) {
      bar.classList.add("highlight");
    }
    
    const tooltip = document.createElement("div");
    tooltip.classList.add("tooltip");
    tooltip.textContent = `${item.amount}`;

    const label = document.createElement("p");
    label.classList.add("day");
    label.textContent = item.day;

    barWrapper.appendChild(tooltip);
    barWrapper.appendChild(bar);
    barWrapper.appendChild(label);

    chartContainer.appendChild(barWrapper);
  });
});