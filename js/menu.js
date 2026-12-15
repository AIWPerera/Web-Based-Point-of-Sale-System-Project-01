
let productList = [];

let cartList = [];


// Load Products from JSON File

fetch("products.json")
    .then(response => response.json())
    .then(data => {

        productList = data;

        displayProducts(productList);

    })
    .catch(error => {

        document.getElementById("productContainer").innerHTML =
            "<p>Unable to load products.</p>";

        console.log(error);

    });


// Display Products

function displayProducts(products) {

    let productContainer = document.getElementById("productContainer");

    let body = "";

    products.forEach(product => {

        body += `
            <div class="col-lg-3 col-md-6 col-sm-6">

                <div class="product-card">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="product-info">

                        <h5>${product.name}</h5>

                        <p>${product.category}</p>

                        <h4 class="product-price">
                            Rs. ${product.price}
                        </h4>

                        <button class="add-btn"
                            onclick="addToCart(${product.id})">

                            Add to Cart

                        </button>

                    </div>

                </div>

            </div>
        `;

    });

    productContainer.innerHTML = body;

}


// Add Product to Cart

function addToCart(productId) {

    let selectedProduct = productList.find(function(product) {

        return product.id === productId;

    });

    let existingProduct = cartList.find(function(product) {

        return product.id === productId;

    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cartList.push({

            id: selectedProduct.id,
            name: selectedProduct.name,
            price: selectedProduct.price,
            quantity: 1

        });

    }

    displayCart();

}


// Display Cart

function displayCart() {

    let cartContainer = document.getElementById("cartContainer");

    let body = "";

    if (cartList.length === 0) {

        body = "<p>Your cart is empty.</p>";

    } else {

        cartList.forEach(product => {

            body += `
                <div class="cart-item">

                    <h5>${product.name}</h5>

                    <p>Price: Rs. ${product.price}</p>

                    <button onclick="decreaseQuantity(${product.id})">
                        -
                    </button>

                    <span>${product.quantity}</span>

                    <button onclick="increaseQuantity(${product.id})">
                        +
                    </button>

                    <p>
                        Total: Rs. ${product.price * product.quantity}
                    </p>

                    <button onclick="removeFromCart(${product.id})">
                        Remove
                    </button>

                </div>
            `;

        });

    }

    cartContainer.innerHTML = body;

    calculateTotal();

}


// Increase Quantity

function increaseQuantity(productId) {

    let selectedProduct = cartList.find(function(product) {

        return product.id === productId;

    });

    selectedProduct.quantity++;

    displayCart();

}


// Decrease Quantity

function decreaseQuantity(productId) {

    let selectedProduct = cartList.find(function(product) {

        return product.id === productId;

    });

    selectedProduct.quantity--;

    if (selectedProduct.quantity === 0) {

        removeFromCart(productId);

    } else {

        displayCart();

    }

}


// Remove Product from Cart

function removeFromCart(productId) {

    cartList = cartList.filter(function(product) {

        return product.id !== productId;

    });

    displayCart();

}


// Calculate Subtotal, Discount, Delivery Fee and Total

function calculateTotal() {

    // Calculate Subtotal

    let subtotal = 0;

    cartList.forEach(product => {

        subtotal += product.price * product.quantity;

    });


    // Get Discount Percentage

    let discountPercentage = Number(
        document.getElementById("discountPercentage").value
    );


    // Validate Discount Percentage

    if (discountPercentage < 0 || discountPercentage > 100) {

        discountPercentage = 0;

    }


    // Calculate Discount Amount

    let discount = subtotal * discountPercentage / 100;


    // Delivery Fee

    let deliveryFee = 400;


    // Calculate Final Total

    let total = subtotal - discount + deliveryFee;


    // Display Results

    document.getElementById("subtotal").innerHTML =
        subtotal.toFixed(2);

    document.getElementById("discount").innerHTML =
        discount.toFixed(2);

    document.getElementById("deliveryFee").innerHTML =
        deliveryFee.toFixed(2);

    document.getElementById("total").innerHTML =
        total.toFixed(2);

}


// Clear Cart

function clearCart() {

    cartList = [];

    document.getElementById("discountPercentage").value = 0;

    displayCart();

}


// Generate Order Receipt

function generateReceipt() {

    let receiptItems = document.getElementById("receiptItems");

    let body = "";

    let subtotal = 0;


    // Display Ordered Products

    cartList.forEach(product => {

        let itemTotal = product.price * product.quantity;

        subtotal += itemTotal;

        body += `
            <p>
                ${product.name} -
                ${product.quantity} x Rs. ${product.price}
                = Rs. ${itemTotal.toFixed(2)}
            </p>
        `;

    });


    receiptItems.innerHTML = body;


    // Calculate Discount

    let discountPercentage = Number(
        document.getElementById("discountPercentage").value
    );

    if (discountPercentage < 0 || discountPercentage > 100) {

        discountPercentage = 0;

    }

    let discount = subtotal * discountPercentage / 100;


    // Delivery Fee

    let deliveryFee = 400;


    // Calculate Final Total

    let total = subtotal - discount + deliveryFee;


    // Display Receipt Date

    document.getElementById("receiptDate").innerHTML =
        "Date: " + new Date().toLocaleString();


    // Display Receipt Amounts

    document.getElementById("receiptSubtotal").innerHTML =
        subtotal.toFixed(2);

    document.getElementById("receiptDiscount").innerHTML =
        discount.toFixed(2);

    document.getElementById("receiptDelivery").innerHTML =
        deliveryFee.toFixed(2);

    document.getElementById("receiptTotal").innerHTML =
        total.toFixed(2);


    // Show Receipt

    document.getElementById("receiptSection").style.display = "block";

}


// Place Order

function placeOrder() {

    if (cartList.length === 0) {

        alert("Your cart is empty!");

    } else {

        generateReceipt();

        alert("Order placed successfully!");

        clearCart();

    }

}
