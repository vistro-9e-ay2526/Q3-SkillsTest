function calculate() {
    const ticketPrice = 250;
    const adminFee = 50;

    let qty = document.getElementById("Quantity").value;
    let subtotal = Number(qty) * ticketPrice;
    let total = subtotal + adminFee;

    document.getElementById("subtotal").textContent = "Php. " +subtotal.toFixed(2);
    document.getElementById("total").textContent = "Php. " + total.toFixed(2);
}

function reset() {
    document.getElementById("Quantity").value = 0;
    document.getElementById("subtotal").textContent = "Php. 0.00";
    document.getElementById("total").textContent = "Php. 0.00";
}