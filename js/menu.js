
let productList = [];


// Load Products from JSON File

fetch("products.json")
    .then(response => response.json())
    .then(data => {

        productList = data;

        displayProducts(productList);

    })
    .catch(error => {

        document.getElementById("productContainer").innerHTML =
            "<p>Unable to load products. Please check products.json file.</p>";

        console.log(error);

    });


// Display Products

function displayProducts(products) {

    let productContainer = document.getElementById("productContainer");

    let body = "";

    if (products.length === 0) {

        body = "<p>No products found.</p>";

    } else {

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
                                onclick="addToCart('${product.name}')">

                                Add to Cart

                            </button>

                        </div>

                    </div>

                </div>
            `;

        });

    }

    productContainer.innerHTML = body;

}


// Filter Products by Category

function filterProducts(category, button) {

    let filteredProducts;

    if (category === "All") {

        filteredProducts = productList;

    } else {

        filteredProducts = productList.filter(function(product) {

            return product.category === category;

        });

    }

    displayProducts(filteredProducts);


    // Remove Active Class from All Buttons

    let buttons = document.getElementsByClassName("category-btn");

    for (let i = 0; i < buttons.length; i++) {

        buttons[i].classList.remove("active");

    }

    // Add Active Class to Selected Button

    button.classList.add("active");

}


// Add to Cart

function addToCart(productName) {

    alert(productName + " added to cart!");

}
