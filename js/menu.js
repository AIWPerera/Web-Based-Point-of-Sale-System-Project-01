
let productList = [];

fetch("products.json")
    .then(response => response.json())
    .then(data => {

        productList = data;

        let productContainer = document.getElementById("productContainer");

        let body = "";

        productList.forEach(product => {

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

                            <button class="add-btn">
                                Add to Cart
                            </button>

                        </div>

                    </div>

                </div>
            `;

        });

        productContainer.innerHTML = body;

    });
