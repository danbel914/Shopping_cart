// ===== Shopping cart – DOM events =====

// Each product is an outer ".card-body" placed directly inside ".list-products"
const products = document.querySelectorAll(".list-products > .card-body");
const totalElement = document.querySelector(".total");

// Recalculate the total price: sum of (unit price × quantity) for every product still in the cart
function updateTotal() {
  let total = 0;
  const remainingProducts = document.querySelectorAll(".list-products > .card-body");

  remainingProducts.forEach(function (product) {
    const unitPrice = parseFloat(product.querySelector(".unit-price").textContent);
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += unitPrice * quantity;
  });

  totalElement.textContent = " " + total + " $ ";
}

products.forEach(function (product) {
  const plusBtn = product.querySelector(".fa-plus-circle");
  const minusBtn = product.querySelector(".fa-minus-circle");
  const quantityElement = product.querySelector(".quantity");
  const deleteBtn = product.querySelector(".fa-trash-alt");
  const heartBtn = product.querySelector(".fa-heart");

  // 1. "+" button: increase quantity
  plusBtn.addEventListener("click", function () {
    quantityElement.textContent = parseInt(quantityElement.textContent) + 1;
    updateTotal();
  });

  // 1. "-" button: decrease quantity (never below 0)
  minusBtn.addEventListener("click", function () {
    const quantity = parseInt(quantityElement.textContent);
    if (quantity > 0) {
      quantityElement.textContent = quantity - 1;
      updateTotal();
    }
  });

  // 2. Trash button: remove the product from the cart
  deleteBtn.addEventListener("click", function () {
    product.remove();
    updateTotal();
  });

  // 3. Heart button: like / unlike, the color changes accordingly
  heartBtn.addEventListener("click", function () {
    if (heartBtn.style.color === "red") {
      heartBtn.style.color = "black";
    } else {
      heartBtn.style.color = "red";
    }
  });
});

// 4. Show the correct total when the page loads
updateTotal();
