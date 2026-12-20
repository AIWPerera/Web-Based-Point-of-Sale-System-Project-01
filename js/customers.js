
// Customer details
let customers = JSON.parse(localStorage.getItem("grillCustomers")) || [
    {
        id: 1,
        name: "Nimal Perera",
        phone: "0771234567",
        email: "nimal@example.com"
    },
    {
        id: 2,
        name: "Sanduni Silva",
        phone: "0712345678",
        email: "sanduni@example.com"
    },
    {
        id: 3,
        name: "Kamal Kumar",
        phone: "0761112233",
        email: "kamal@example.com"
    }
];

let editId = null;

// Save customers
function saveCustomers() {
    localStorage.setItem("grillCustomers", JSON.stringify(customers));
}

// Display customers
function loadCustomers() {

    let tableBody = document.getElementById("customerTableBody");

    tableBody.innerHTML = "";

    customers.forEach(function(customer) {

        tableBody.innerHTML += `
            <tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.phone}</td>
                <td>${customer.email}</td>
                <td>
                    <button class="edit-btn" onclick="editCustomer(${customer.id})">Edit</button>
                    <button class="delete-btn" onclick="deleteCustomer(${customer.id})">Delete</button>
                </td>
            </tr>
        `;

    });
}

// Initial loading
loadCustomers();
saveCustomers();


// Open Add Customer Popup
document.getElementById("addCustomerBtn").addEventListener("click", function() {

    editId = null;

    document.getElementById("modalTitle").innerText = "Add Customer";
    document.getElementById("saveCustomerBtn").innerText = "Add Customer";

    document.getElementById("customerForm").reset();

    document.getElementById("customerModal").style.display = "flex";

});


// Close Popup
document.getElementById("cancelCustomerBtn").addEventListener("click", function() {

    document.getElementById("customerModal").style.display = "none";

});


// Add or Update Customer
document.getElementById("customerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let email = document.getElementById("customerEmail").value;

    if (editId === null) {

        let newCustomer = {
            id: customers.length > 0 ? Math.max(...customers.map(function(c) {
                return c.id;
            })) + 1 : 1,
            name: name,
            phone: phone,
            email: email
        };

        customers.push(newCustomer);

        alert("Customer added successfully!");

    } else {

        let customer = customers.find(function(c) {
            return c.id === editId;
        });

        customer.name = name;
        customer.phone = phone;
        customer.email = email;

        alert("Customer updated successfully!");

    }

    saveCustomers();
    loadCustomers();

    document.getElementById("customerModal").style.display = "none";
    document.getElementById("customerForm").reset();

    editId = null;

});


// Edit Customer
function editCustomer(id) {

    let customer = customers.find(function(c) {
        return c.id === id;
    });

    editId = id;

    document.getElementById("modalTitle").innerText = "Edit Customer";
    document.getElementById("saveCustomerBtn").innerText = "Update Customer";

    document.getElementById("customerName").value = customer.name;
    document.getElementById("customerPhone").value = customer.phone;
    document.getElementById("customerEmail").value = customer.email;

    document.getElementById("customerModal").style.display = "flex";

}



// Delete Customer
function deleteCustomer(id) {

    let confirmDelete = confirm("Are you sure you want to delete this customer?");

    if (confirmDelete) {

        customers = customers.filter(function(customer) {
            return customer.id !== id;
        });

        saveCustomers();

        loadCustomers();

        alert("Customer deleted successfully!");

    }

}
