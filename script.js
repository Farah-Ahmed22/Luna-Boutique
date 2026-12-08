// LUNA BOUTIQUE - MAIN JAVASCRIPT

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("show");
        });
    }

    // SHOPPING CART
    let cart = JSON.parse(localStorage.getItem("lunaCart")) || [];

    function saveCart() {
        localStorage.setItem("lunaCart", JSON.stringify(cart));
    }

    function updateCartCount() {
        const countElements = document.querySelectorAll(".cart-count");

        countElements.forEach(function (element) {
            element.textContent = cart.reduce(
                (total, item) => total + item.quantity, 0
            );
        });
    }

    function renderCart() {
        const cartItems = document.getElementById("cartItems");
        const cartTotal = document.getElementById("cartTotal");

        if (!cartItems || !cartTotal) return;

        cartItems.innerHTML = "";

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is empty.</p>";
        }

        let total = 0;

        cart.forEach(function (item, index) {
            total += item.price * item.quantity;

            const div = document.createElement("div");
            div.className = "cart-item";

            const name = document.createElement("span");
            name.textContent =
                item.name + " x " + item.quantity;

            const price = document.createElement("strong");
            price.textContent =
                "$" + (item.price * item.quantity).toFixed(2);

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";
            removeButton.addEventListener("click", function () {
                cart.splice(index, 1);
                saveCart();
                updateCartCount();
                renderCart();
            });

            div.appendChild(name);
            div.appendChild(price);
            div.appendChild(removeButton);

            cartItems.appendChild(div);
        });

        cartTotal.textContent = "Total: $" + total.toFixed(2);
    }

    // ADD PRODUCT TO CART
    const addButtons = document.querySelectorAll(".add-cart");

    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const name = button.dataset.name;
            const price = Number(button.dataset.price);

            const existingProduct = cart.find(
                item => item.name === name
            );

            if (existingProduct) {
                existingProduct.quantity++;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            saveCart();
            updateCartCount();
            renderCart();

            alert(name + " added to your cart successfully!");
        });

    });

    // CLEAR CART
    const clearButton = document.getElementById("clearCart");

    if (clearButton) {
        clearButton.addEventListener("click", function () {

            if (cart.length === 0) {
                alert("Your cart is already empty.");
                return;
            }

            cart = [];
            saveCart();
            updateCartCount();
            renderCart();

            alert("Your cart has been cleared.");
        });
    }

    // PRODUCT FILTER
    const filterButtons = document.querySelectorAll(".filter-btn");
    const productCards = document.querySelectorAll(".product-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            productCards.forEach(function (card) {

                const category = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    category === selectedCategory
                ) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }

            });

        });

    });

    // CONTACT FORM VALIDATION
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();
            const formMessage = document.getElementById("formMessage");

            if (!name || !email || !subject || !message) {
                formMessage.style.color = "red";
                formMessage.textContent =
                    "Please fill in all fields.";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                formMessage.style.color = "red";
                formMessage.textContent =
                    "Please enter a valid email address.";
                return;
            }

            formMessage.style.color = "green";
            formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been received.";

            contactForm.reset();

        });

    }

    // INITIALIZE CART
    updateCartCount();
    renderCart();

});