(() => {
  const range = document.getElementById("duty-amount");
  const output = document.getElementById("duty-output");

  if (!range || !output) return;

  const formatter = new Intl.NumberFormat(document.documentElement.lang, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });

  const updateAmount = () => {
    output.value = formatter.format(Number(range.value));
    output.textContent = output.value;
  };

  range.addEventListener("input", updateAmount);
  updateAmount();
})();
