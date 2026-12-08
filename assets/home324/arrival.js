const sourceLabels = new Map([
  ["daangn", "당근"],
  ["somoim", "소모임"],
  ["munto", "문토"],
  ["threads", "Threads"],
  ["instagram", "인스타그램"]
]);

const label = sourceLabels.get(new URLSearchParams(location.search).get("from"));
if (label) {
  const arrival = document.getElementById("arrival");
  arrival.textContent = label + "에서 오셨군요.";
  arrival.hidden = false;
}
