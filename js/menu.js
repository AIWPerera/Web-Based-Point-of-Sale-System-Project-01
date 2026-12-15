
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


// Calculate Subtotal, Discount, Tax and Total

function calculateTotal() {

    let subtotal = 0;

    cartList.forEach(product => {

        subtotal += product.price * product.quantity;

    });

    let discount = 0;

    let tax = (subtotal - discount) * 8 / 100;

    let total = subtotal - discount + tax;

    document.getElementById("subtotal").innerHTML = subtotal.toFixed(2);

    document.getElementById("discount").innerHTML = discount.toFixed(2);

    document.getElementById("tax").innerHTML = tax.toFixed(2);

    document.getElementById("total").innerHTML = total.toFixed(2);

}


// Clear Cart

function clearCart() {

    cartList = [];

    displayCart();

}


// Place Order

function placeOrder() {

    if (cartList.length === 0) {

        alert("Your cart is empty!");

    } else {

        alert("Order placed successfully!");

        clearCart();

    }

}
