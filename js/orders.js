
// Order details
let orders = JSON.parse(localStorage.getItem("orders")) || [];


// Display Orders
function loadOrders() {

    let tableBody = document.getElementById("ordersTableBody");

    tableBody.innerHTML = "";

    orders.forEach(function(order) {

        let itemCount = 0;

        order.items.forEach(function(item) {
            itemCount += item.quantity;
        });

        tableBody.innerHTML += `
            <tr>
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.date}</td>
                <td>${itemCount}</td>
                <td>Rs. ${Number(order.total).toFixed(2)}</td>
                <td>${order.status || "Placed"}</td>
                <td>
                    <button class="delete-btn" onclick="deleteOrder(${order.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

}


// Save Orders
function saveOrders() {

    localStorage.setItem("orders", JSON.stringify(orders));

}


// Delete Order
function deleteOrder(id) {

    let confirmDelete = confirm("Are you sure you want to delete this order?");

    if (confirmDelete) {

        orders = orders.filter(function(order) {
            return order.id !== id;
        });

        saveOrders();

        loadOrders();

        alert("Order deleted successfully!");

    }

}


// Load Orders when page opens
loadOrders();
