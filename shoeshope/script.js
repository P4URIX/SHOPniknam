let cart = [];
let total = 0;

/* افزودن محصول */
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    document.getElementById("cart-count").innerText = cart.length;
    updateCart();
}

/* نمایش سبد */
function updateCart() {
    const list = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");

    list.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${item.name} - ${item.price} تومان
            <button class="delete-btn" onclick="removeItem(${index})">حذف</button>
        `;
        list.appendChild(li);
    });

    totalPrice.innerText = "جمع: " + total + " تومان";
}

/* حذف محصول */
function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);

    document.getElementById("cart-count").innerText = cart.length;
    updateCart();
}

/* باز و بسته کردن سبد */
function toggleCart() {
    const cartBox = document.getElementById("cart-box");
    cartBox.style.display = (cartBox.style.display === "block") ? "none" : "block";
}

/* چاپ فاکتور */
function printInvoice() {
    let invoiceWindow = window.open("", "PRINT", "height=600,width=400");

    invoiceWindow.document.write("<html><head><title>فاکتور</title></head><body>");
    invoiceWindow.document.write("<h2>فاکتور خرید</h2>");

    cart.forEach(item => {
        invoiceWindow.document.write(`<p>${item.name} - ${item.price} تومان</p>`);
    });

    invoiceWindow.document.write(`<hr><h3>جمع کل: ${total} تومان</h3>`);
    invoiceWindow.document.write("</body></html>");

    invoiceWindow.document.close();
    invoiceWindow.focus();
    invoiceWindow.print();
    invoiceWindow.close();
}
