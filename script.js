document.addEventListener("DOMContentLoaded", function () {

  /* ---------------------------------------
     PART 1: Slider value display (UI only)
  ---------------------------------------- */

  const factors = ["price", "quality", "usability", "durability", "aesthetic"];

  factors.forEach(factor => {
    const slider = document.getElementById(`w-${factor}`);
    const display = document.getElementById(`w-${factor}-value`);

    if (!slider || !display) return;

    display.textContent = slider.value;

    slider.addEventListener("input", () => {
      display.textContent = slider.value;
    });
  });

  /* ---------------------------------------
     PART 2: Main calculation logic
  ---------------------------------------- */

  document.getElementById("calculateBtn").addEventListener("click", function () {

    const weights = {
      price: Number(document.getElementById("w-price").value),
      quality: Number(document.getElementById("w-quality").value),
      usability: Number(document.getElementById("w-usability").value),
      durability: Number(document.getElementById("w-durability").value),
      aesthetic: Number(document.getElementById("w-aesthetic").value)
    };

    const productA = {
      price: Number(document.getElementById("a-price").value),
      quality: Number(document.getElementById("a-quality").value),
      usability: Number(document.getElementById("a-usability").value),
      durability: Number(document.getElementById("a-durability").value),
      aesthetic: Number(document.getElementById("a-aesthetic").value)
    };

    const productB = {
      price: Number(document.getElementById("b-price").value),
      quality: Number(document.getElementById("b-quality").value),
      usability: Number(document.getElementById("b-usability").value),
      durability: Number(document.getElementById("b-durability").value),
      aesthetic: Number(document.getElementById("b-aesthetic").value)
    };

    const allValues = [
      ...Object.values(weights),
      ...Object.values(productA),
      ...Object.values(productB)
    ];

    if (allValues.some(v => v <= 0 || isNaN(v))) {
      document.getElementById("result").textContent =
        "Please fill in all fields with valid numbers.";
      return;
    }

    function calculateScore(product, weights) {
      return (
        product.price * weights.price +
        product.quality * weights.quality +
        product.usability * weights.usability +
        product.durability * weights.durability +
        product.aesthetic * weights.aesthetic
      );
    }

    const scoreA = calculateScore(productA, weights);
    const scoreB = calculateScore(productB, weights);

    let winner;
    if (scoreA > scoreB) {
      winner = "Product A is the recommended choice.";
    } else if (scoreB > scoreA) {
      winner = "Product B is the recommended choice.";
    } else {
      winner = "Both products are equally suitable.";
    }

    document.getElementById("result").innerHTML = `
      <p><strong>Product A Total Score:</strong> ${scoreA}</p>
      <p><strong>Product B Total Score:</strong> ${scoreB}</p>
      <p>The recommendation is based on weighted factor importance.</p>
      <p><strong>${winner}</strong></p>
    `;
  });

});