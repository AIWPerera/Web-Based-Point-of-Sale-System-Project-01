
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
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <h4 class="product-price"> Rs. ${product.price} </h4>
                    <button class="add-btn"  onclick="addToCart(${product.id})">  Add to Cart  </button>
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

    if (!selectedProduct) {
        return;
    }

    let existingProduct = cartList.find(function(product) {

        return product.id === productId;

    });


    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cartList.push({

            id: selectedProduct.id,
            name: selectedProduct.name,
            price: Number(selectedProduct.price),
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

        body = `
            <p class="empty-cart">
                Cart is empty.<br>
                Tap an item to add it.
            </p>
        `;

    } else {

        cartList.forEach(product => {

            body += `
                <div class="cart-item">

                    <h3>${product.name}</h3>

                    <p>Price: Rs. ${product.price.toFixed(2)}</p>

                    <div class="cart-controls">
                        <button onclick="decreaseQuantity(${product.id})">-</button>
                        <span>${product.quantity}</span>
                        <button onclick="increaseQuantity(${product.id})"> + </button>
                    </div>

                    <p> Total: Rs.
                        ${(product.price * product.quantity).toFixed(2)}
                    </p>

                    <button class="remove-btn" onclick="removeFromCart(${product.id})"> Remove </button>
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

    if (selectedProduct) {
        selectedProduct.quantity++;
        displayCart();
    }

}


// Decrease Quantity

function decreaseQuantity(productId) {

    let selectedProduct = cartList.find(function(product) {

        return product.id === productId;

    });

    if (selectedProduct) {

        selectedProduct.quantity--;

        if (selectedProduct.quantity === 0) {
            removeFromCart(productId);
        } else {
            displayCart();
        }
    }
}


// Remove Product from Cart

function removeFromCart(productId) {

    cartList = cartList.filter(function(product) {
        return product.id !== productId;
    });
    displayCart();
}


// Calculate Total

function calculateTotal() {
    let subtotal = 0;
    cartList.forEach(product => {
        subtotal += product.price * product.quantity;
    });


    // Get Discount Percentage

    let discountPercentage = Number(
        document.getElementById("discountPercentage").value
    );

    if (
        !Number.isFinite(discountPercentage) ||
        discountPercentage < 0 ||
        discountPercentage > 100
    ) {
        discountPercentage = 0;
    }


    // Calculate Discount
    let discount = subtotal * discountPercentage / 100;

    // Delivery Fee
    let deliveryFee = 300;

    // Calculate Final Total
    let total = subtotal - discount + deliveryFee;

    // Display Results
    document.getElementById("subtotal").innerHTML =subtotal.toFixed(2);
    document.getElementById("discount").innerHTML =discount.toFixed(2);
    document.getElementById("deliveryFee").innerHTML = deliveryFee.toFixed(2);
    document.getElementById("total").innerHTML = total.toFixed(2);

}


// Clear Cart
function clearCart() {
    cartList = [];
    document.getElementById("discountPercentage").value = 0;
    displayCart();
}


// Place Order
function placeOrder() {
    if (cartList.length === 0) {
        alert("Your cart is empty!");
        return;
    }


    // Calculate Order Amounts
    let subtotal = 0;

    cartList.forEach(product => {
        subtotal += product.price * product.quantity;
    });


    let discountPercentage = Number(
        document.getElementById("discountPercentage").value
    );

    if (
        !Number.isFinite(discountPercentage) ||
        discountPercentage < 0 ||
        discountPercentage > 100
    ) {
        alert("Please enter a discount between 0 and 100.");
        return;
    }


    let discount = subtotal * discountPercentage / 100;
    let deliveryFee = 300;
    let total = subtotal - discount + deliveryFee;


    // Get Selected Customer
    let customer = document.getElementById("customerSelect").value;


    // Create Order Object

    let order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        customer: customer,
        items: cartList.map(function(product) {

            return {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: product.quantity
            };
        }),
        subtotal: subtotal,
        discount: discount,
        deliveryFee: deliveryFee,
        total: total
    };


    // Get Existing Orders

    let orderList = JSON.parse(
        localStorage.getItem("orders")
    ) || [];


    // Add New Order
    orderList.push(order);


    // Save Orders
    localStorage.setItem(
        "orders",
        JSON.stringify(orderList)
    );


    alert("Order placed successfully!");

    // Clear Cart
    clearCart();
}


// Discount Input Event
document.getElementById("discountPercentage").addEventListener(
    "input",
    calculateTotal
);

// Initial Cart Display
displayCart();




// Load customers to Home Page dropdown
function loadCustomerOptions() {

    let customerSelect = document.getElementById("customerSelect");

    let customers = JSON.parse(localStorage.getItem("grillCustomers")) || [];

    customerSelect.innerHTML = `
        <option value="Walk-in Customer">Walk-in Customer</option>
    `;

    customers.forEach(function(customer) {

        customerSelect.innerHTML += `
            <option value="${customer.name}">${customer.name}</option>
        `;

    });

}

// Load customer options when Home Page opens
loadCustomerOptions();
