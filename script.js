let totalRevenue = 0;

function addSale() {

    let product = document.getElementById("productName").value;
    let quantity = parseInt(document.getElementById("quantity").value);
    let price = parseFloat(document.getElementById("price").value);

    if (product === "" || isNaN(quantity) || isNaN(price)) {
        alert("Please fill all fields correctly!");
        return;
    }

    let total = quantity * price;
    totalRevenue += total;

    let table = document.getElementById("salesTable").getElementsByTagName("tbody")[0];
    let newRow = table.insertRow();

    newRow.insertCell(0).innerHTML = product;
    newRow.insertCell(1).innerHTML = quantity;
    newRow.insertCell(2).innerHTML = "₹ " + price;
    newRow.insertCell(3).innerHTML = "₹ " + total;

    document.getElementById("totalRevenue").innerText = totalRevenue;

    document.getElementById("productName").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";
}