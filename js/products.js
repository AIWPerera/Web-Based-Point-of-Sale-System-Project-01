//  PRODUCTS CRUD


// Product List
let productList = [];

const CATEGORIES = [
    "Burgers",
    "Fries",
    "Drinks",
    "Desserts",
    "Submarines",
    "Chicken",
    "Hot Dogs"
];


//  HELPER FUNCTIONS 


// Format Price
function money(n) {
    return "Rs. " + Number(n).toLocaleString("en-LK", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}


// Escape HTML
function esc(s) {

    return String(s == null ? "" : s).replace(/[&<>"']/g, function(c) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[c];

    });

}


// Generate New ID

function nextId(list) {
    return list.length
        ? Math.max(...list.map(p => Number(p.id))) + 1
        : 1;

}


// Save Products
function save() {
    localStorage.setItem(
        "grillMasterProducts",
        JSON.stringify(productList)
    );

}


// Toast Message

function toast(msg, icon = "success") {

    Swal.fire({

        toast: true,
        position: "top-end",
        icon: icon,
        title: msg,
        showConfirmButton: false,
        timer: 1800

    });

}


//  LOAD PRODUCTS 

function loadProducts() {

    let savedProducts = localStorage.getItem("grillMasterProducts");

    if (savedProducts !== null) {
        productList = JSON.parse(savedProducts);
        loadProductTable();
    } else {
        fetch("products.json")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Products file not found");
                }
                return response.json();
            })

            .then(data => {
                productList = data;
                save();
                loadProductTable();
            })

            .catch(error => {

                console.log("Error loading products:", error);

                document.getElementById("tblProduct").innerHTML = `
                    <tr>
                        <td colspan="5" class="text-center">
                            Unable to load products.
                        </td>
                    </tr>
                `;

            });

    }

}


//  PRODUCTS TABLE

function loadProductTable() {

    const sorted = [...productList].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    document.getElementById("tblProduct").innerHTML = sorted.length

        ? sorted.map(p => `

            <tr>

                <td>
                    <img
                        src="${esc(p.image)}"
                        alt="${esc(p.name)}"
                        class="product-image">
                </td>

                <td class="fw-semibold">
                    ${esc(p.name)}
                </td>

                <td>
                    ${esc(p.category)}
                </td>

                <td class="price-heading">
                    ${money(p.price)}
                </td>

                <td>
                    <button class="edit-btn"  onclick="btnEditProductOnAction(${p.id})"> Edit </button>
                    <button class="delete-btn" onclick="btnDeleteProductOnAction(${p.id})"> Delete </button>
                </td>
            </tr>

        `).join("")

        : `

            <tr>
                <td colspan="5" class="text-center">
                    No products yet.
                </td>
            </tr>
        `;

}


// SEARCH PRODUCTS

function searchProducts() {

    const searchValue = document
        .getElementById("searchProduct")
        .value
        .toLowerCase();

    const filteredProducts = productList.filter(function(p) {

        return p.name.toLowerCase().includes(searchValue);

    });

    displaySearchResults(filteredProducts);

}


// Display Search Results

function displaySearchResults(products) {

    document.getElementById("tblProduct").innerHTML = products.length

        ? products.map(p => `

            <tr>
                <td>
                    <img
                        src="${esc(p.image)}"
                        alt="${esc(p.name)}"
                        class="product-image">
                </td>


                <td class="fw-semibold">
                    ${esc(p.name)}
                </td>


                <td>
                    ${esc(p.category)}
                </td>


                <td class="price-heading">
                    ${money(p.price)}
                </td>


                <td>
                    <button class="edit-btn" onclick="btnEditProductOnAction(${p.id})">Edit</button>

                    <button class="delete-btn" onclick="btnDeleteProductOnAction(${p.id})">  Delete </button>
                </td>
            </tr>

        `).join("")

        : `

            <tr>
                <td colspan="5" class="text-center">
                    No matching products found.
                </td>
            </tr>
        `;

}


//  PRODUCT FORM 

function productForm(p) {

    const isEdit = !!p;

    p = p || {

        name: "",
        category: CATEGORIES[0],
        price: "",
        image: ""

    };


    return Swal.fire({

        title: isEdit ? "Edit Product" : "Add Product",

        html: `

            <div class="swal-form">

                <label for="fName">
                    Name
                </label>

                <input
                    id="fName"
                    class="form-control"
                    maxlength="40"
                    value="${esc(p.name)}">


                <label for="fCategory">
                    Category
                </label>

                <select
                    id="fCategory"
                    class="form-select">

                    ${CATEGORIES.map(c => `

                        <option ${c === p.category ? "selected" : ""}>
                            ${c}
                        </option>

                    `).join("")}

                </select>


                <label for="fPrice">
                    Price (Rs.)
                </label>

                <input
                    id="fPrice"
                    type="number"
                    min="0.01"
                    step="0.01"
                    class="form-control"
                    value="${esc(p.price)}">


                <label for="fImage">
                    Image URL
                </label>

                <input
                    id="fImage"
                    type="url"
                    class="form-control"
                    placeholder="Enter image URL"
                    value="${esc(p.image || "")}">

            </div>

        `,


        focusConfirm: false,

        showCancelButton: true,

        confirmButtonText: isEdit
            ? "Save Changes"
            : "Add Product",

        cancelButtonText: "Cancel",

        confirmButtonColor: "#dc3545",


        preConfirm: () => {

            const name = document
                .getElementById("fName")
                .value
                .trim();

            const category = document
                .getElementById("fCategory")
                .value;

            const price = parseFloat(
                document.getElementById("fPrice").value
            );

            const image = document
                .getElementById("fImage")
                .value
                .trim();


            // Name Validation

            if (name === "") {
                Swal.showValidationMessage("Name is required");
                return false;

            }


            // Price Validation

            if (isNaN(price) || price <= 0) {
                Swal.showValidationMessage("Enter a price above 0");
                return false;

            }


            // Image Validation

            if (image === "") {
                Swal.showValidationMessage("Image URL is required");
                return false;
            }


            return {
                name: name,
                category: category,
                price: price,
                image: image
            };
        }
    });
}


// ADD PRODUCT 

function btnAddProductOnAction() {
    productForm().then(result => {
        if (!result.isConfirmed) return;

        productList.push({

            id: nextId(productList),

            ...result.value

        });

        save();
        loadProductTable();
        toast("Product added");

    });

}


//  EDIT PRODUCT 

function btnEditProductOnAction(id) {

    const product = productList.find(p =>
        Number(p.id) === Number(id)
    );

    if (!product) return;


    productForm(product).then(result => {

        if (!result.isConfirmed) return;

        Object.assign(product, result.value);
        save();
        loadProductTable();
        toast("Product updated");

    });

}


//    DELETE PRODUCT 

function btnDeleteProductOnAction(id) {
    const product = productList.find(p =>
        Number(p.id) === Number(id)
    );

    if (!product) return;

    Swal.fire({

        icon: "warning",
        title: "Delete product?",
        text: `"${product.name}" will be removed from the menu.`,
        showCancelButton: true,
        confirmButtonText: "Yes, delete",
        cancelButtonText: "Cancel",
        confirmButtonColor: "#dc3545"

    }).then(result => {

        if (!result.isConfirmed) return;


        productList = productList.filter(p =>
            Number(p.id) !== Number(id)
        );


        save();
        loadProductTable();
        toast("Product deleted");

    });

}


// START 

loadProducts();
