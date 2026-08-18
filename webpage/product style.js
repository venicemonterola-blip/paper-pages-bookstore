/* =====================================================
   PAPER & PAGES - COMPLETE JAVASCRIPT
   16 BOOKS + CART + FAVORITES + CHECKOUT
   GALLERY FILTER + CURSOR + BANNER
===================================================== */


/* =========================
   PRODUCTS
========================= */

const products = [

    {
        id: 1,
        name: "Stephanie Garber Books",
        price: 650,
        image: "images/book1.jpg.jpg"
    },

    {
        id: 2,
        name: "Suzzanne Collins Books",
        price: 595,
        image: "images/book2.jpg.jpg"
    },

    {
        id: 3,
        name: "Laura Nowlin Books",
        price: 680,
        image: "images/book3.jpg.jpg"
    },

    {
        id: 4,
        name: "Jenny Han Books",
        price: 450,
        image: "images/book4.jpg.jpg"
    },

    {
        id: 5,
        name: "Rebecca Yarros Books",
        price: 570,
        image: "images/book5.jpg.jpg"
    },

    {
        id: 6,
        name: "Eden Emory Books",
        price: 550,
        image: "images/book6.jpg.jpg"
    },

    {
        id: 7,
        name: "Jennifer Lynn Barnes Books",
        price: 620,
        image: "images/book7.jpg.jpg"
    },

    {
        id: 8,
        name: "Taylor Jenkins Reid Book",
        price: 560,
        image: "images/book8.jpg.jpg"
    },

    {
        id: 9,
        name: "Sarah J. Maas Books",
        price: 560,
        image: "images/book9.jpg.jpg"
    },

    {
        id: 10,
        name: "Stephanie Garber Books 2",
        price: 560,
        image: "images/book10.jpg.jpg"
    },

    {
        id: 11,
        name: "Tahereh Mafi Books",
        price: 560,
        image: "images/book11.jpg.jpg"
    },

    {
        id: 12,
        name: "Lynn Painter Books",
        price: 560,
        image: "images/book12.jpg.jpg"
    },

    {
        id: 13,
        name: "Boys Of Tommen Books",
        price: 560,
        image: "images/book13.jpg.jpg"
    },

    {
        id: 14,
        name: "Holly Black Books",
        price: 560,
        image: "images/book14.jpg.jpg"
    },

    {
        id: 15,
        name: "Colleen Hoover Books",
        price: 560,
        image: "images/book15.jpg.jpg"
    },

    {
        id: 16,
        name: "Lynn Painter Books 2",
        price: 560,
        image: "images/book16.jpg.jpg"
    }

];


/* =========================
   LOCAL STORAGE
========================= */

let cart =
    JSON.parse(localStorage.getItem("paperPagesCart")) || [];

let favorites =
    JSON.parse(localStorage.getItem("paperPagesFavorites")) || [];


/* =========================
   PAGE LOAD
========================= */

document.addEventListener("DOMContentLoaded", function () {

    setupFavorites();

    updateCart();

    updateFavoriteCount();

    restoreFavorites();

    updateFavoritesSection();

    setupCursor();

    setupBanner();

    setupGallery();

});


/* =========================
   FIND PRODUCT
========================= */

function findProduct(name) {

    return products.find(function (product) {
        return product.name === name;
    });

}


/* =========================
   ADD TO CART
========================= */

function buyBook(name) {

    const oldNames = {

        "The Midnight Library":
            "Stephanie Garber Books",

        "It Ends With Us":
            "Suzzanne Collins Books",

        "Atomic Habits":
            "Laura Nowlin Books",

        "The Alchemist":
            "Jenny Han Books",

        "The 5 AM Club":
            "Rebecca Yarros Books",

        "The Fault in Our Stars":
            "Eden Emory Books",

        "The Book Thief":
            "Jennifer Lynn Barnes Books",

        "Divergent":
            "Taylor Jenkins Reid Book"

    };


    const actualName =
        oldNames[name] || name;


    const product =
        findProduct(actualName);


    if (!product) {

        showToast("⚠️ Book not found: " + actualName);

        return;
    }


    cart.push({

        id: product.id,

        name: product.name,

        price: product.price,

        image: product.image

    });


    localStorage.setItem(
        "paperPagesCart",
        JSON.stringify(cart)
    );


    updateCart();

    openCart();

    showToast(
        "🛒 " + product.name + " added to cart!"
    );

}


/* =========================
   CART
========================= */

function openCart() {

    const drawer =
        document.getElementById("cartDrawer");

    const overlay =
        document.getElementById("cartOverlay");


    if (drawer) {

        drawer.classList.add("open");

        drawer.classList.add("active");

        drawer.style.right = "0";

    }


    if (overlay) {

        overlay.classList.add("show");

        overlay.classList.add("open");

        overlay.style.display = "block";

    }


    updateCart();

}


function closeCart() {

    const drawer =
        document.getElementById("cartDrawer");

    const overlay =
        document.getElementById("cartOverlay");


    if (drawer) {

        drawer.classList.remove("open");

        drawer.classList.remove("active");

        drawer.style.right = "-450px";

    }


    if (overlay) {

        overlay.classList.remove("show");

        overlay.classList.remove("open");

        overlay.style.display = "none";

    }

}


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");


    if (cartCount) {

        cartCount.textContent =
            cart.length;

    }


    let total = 0;


    cart.forEach(function (item) {

        total += Number(item.price) || 0;

    });


    if (cartTotal) {

        cartTotal.textContent =
            "₱" + total.toLocaleString("en-PH");

    }


    if (!cartItems) return;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div class="empty-icon">
                    🛒
                </div>

                <h3>Your cart is empty</h3>

                <p>Add some books to your cart!</p>

            </div>

        `;

        return;
    }


    cartItems.innerHTML = "";


    cart.forEach(function (item, index) {

        const cartItem =
            document.createElement("div");


        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
                class="cart-book-image"
            >

            <div class="cart-item-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    ₱${Number(item.price).toLocaleString("en-PH")}
                </p>

            </div>

            <button
                class="remove-cart"
                onclick="removeFromCart(${index})"
            >
                ×
            </button>

        `;


        cartItems.appendChild(cartItem);

    });

}


/* =========================
   REMOVE CART
========================= */

function removeFromCart(index) {

    cart.splice(index, 1);


    localStorage.setItem(
        "paperPagesCart",
        JSON.stringify(cart)
    );


    updateCart();

    showToast("🗑️ Book removed from cart.");

}


/* =========================
   FAVORITES
========================= */

function setupFavorites() {

    const buttons =
        document.querySelectorAll(".heart-btn");


    buttons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            event.stopPropagation();


            const card =
                this.closest(".product");


            if (!card) return;


            const title =
                card.querySelector("h2");


            if (!title) return;


            const name =
                title.textContent.trim();


            toggleFavorite(name);

        });

    });

}


function toggleFavorite(name) {

    const index =
        favorites.indexOf(name);


    if (index === -1) {

        favorites.push(name);

        showToast("💜 Added to favorites!");

    } else {

        favorites.splice(index, 1);

        showToast("💜 Removed from favorites.");

    }


    localStorage.setItem(
        "paperPagesFavorites",
        JSON.stringify(favorites)
    );


    updateFavoriteCount();

    restoreFavorites();

    updateFavoritesSection();

}


function restoreFavorites() {

    const buttons =
        document.querySelectorAll(".heart-btn");


    buttons.forEach(function (button) {

        const card =
            button.closest(".product");


        if (!card) return;


        const title =
            card.querySelector("h2");


        if (!title) return;


        const name =
            title.textContent.trim();


        if (favorites.includes(name)) {

            button.textContent = "♥";

            button.classList.add("liked");

            button.classList.add("active");

        } else {

            button.textContent = "♡";

            button.classList.remove("liked");

            button.classList.remove("active");

        }

    });

}


function updateFavoriteCount() {

    const count =
        document.getElementById("favoriteCount");


    if (count) {

        count.textContent =
            favorites.length;

    }

}


/* =========================
   OPEN FAVORITES
========================= */

function openFavorites() {

    const panel =
        document.getElementById("favoritePanel");


    if (!panel) return;


    panel.classList.add("open");

    panel.classList.add("active");

    panel.style.right = "0";


    updateFavoritesSection();

}


function closeFavorites() {

    const panel =
        document.getElementById("favoritePanel");


    if (!panel) return;


    panel.classList.remove("open");

    panel.classList.remove("active");

    panel.style.right = "-450px";

}


/* =========================
   FAVORITES PANEL
========================= */

function updateFavoritesSection() {

    const container =
        document.getElementById("favoriteItems");


    if (!container) return;


    if (favorites.length === 0) {

        container.innerHTML = `

            <div class="empty-favorites">

                <div class="empty-icon">
                    ♡
                </div>

                <h3>No Favorites Yet</h3>

                <p>
                    Click the ♡ button on a book
                    to save it here.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML = "";


    favorites.forEach(function (name) {

        const product =
            findProduct(name);


        if (!product) return;


        const card =
            document.createElement("div");


        card.className =
            "favorite-item";


        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="favorite-image"
            >

            <div class="favorite-info">

                <h3>
                    ${product.name}
                </h3>

                <p>
                    ₱${product.price.toLocaleString("en-PH")}
                </p>

                <button
                    onclick="buyFavorite('${escapeQuotes(product.name)}')"
                >
                    🛒 Buy Now
                </button>

            </div>

            <button
                class="favorite-remove"
                onclick="toggleFavorite('${escapeQuotes(product.name)}')"
            >
                ♥
            </button>

        `;


        container.appendChild(card);

    });

}


function buyFavorite(name) {

    buyBook(name);

}


/* =========================
   ESCAPE
========================= */

function escapeQuotes(text) {

    return text
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'");

}


/* =========================
   CHECKOUT
========================= */

function checkoutOrder() {

    if (cart.length === 0) {

        showToast("🛒 Your cart is empty!");

        return;

    }


    cart = [];


    localStorage.setItem(
        "paperPagesCart",
        JSON.stringify(cart)
    );


    updateCart();

    closeCart();


    const popup =
        document.getElementById("orderSuccess");


    if (popup) {

        popup.classList.add("show");

    }

}


function closeOrderPopup() {

    const popup =
        document.getElementById("orderSuccess");


    if (popup) {

        popup.classList.remove("show");

    }

}


/* =========================
   TOAST
========================= */

function showToast(message) {

    let toast =
        document.getElementById("toast");


    if (!toast) {

        toast =
            document.createElement("div");

        toast.id = "toast";

        toast.className = "toast";

        document.body.appendChild(toast);

    }


    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(function () {

        toast.classList.remove("show");

    }, 2000);

}


/* =========================
   BANNER
========================= */

let slideIndex = 0;
let bannerTimer;


function setupBanner() {

    const slides =
        document.querySelectorAll(
            ".banner-section .slide"
        );


    if (!slides.length) return;


    showSlide(0);


    clearInterval(bannerTimer);


    bannerTimer =
        setInterval(function () {

            plusSlides(1);

        }, 5000);

}


function showSlide(index) {

    const slides =
        document.querySelectorAll(
            ".banner-section .slide"
        );

    const dots =
        document.querySelectorAll(
            ".banner-section .dot"
        );


    if (!slides.length) return;


    if (index >= slides.length) {

        slideIndex = 0;

    }

    else if (index < 0) {

        slideIndex =
            slides.length - 1;

    }

    else {

        slideIndex = index;

    }


    slides.forEach(function (slide) {

        slide.style.display = "none";

        slide.classList.remove("active");

    });


    dots.forEach(function (dot) {

        dot.classList.remove("active");

    });


    slides[slideIndex].style.display =
        "block";


    slides[slideIndex].classList.add(
        "active"
    );


    if (dots[slideIndex]) {

        dots[slideIndex].classList.add(
            "active"
        );

    }

}


function plusSlides(number) {

    slideIndex += number;

    showSlide(slideIndex);

}


function currentSlide(number) {

    slideIndex =
        number - 1;

    showSlide(slideIndex);

}


/* =========================
   CURSOR
========================= */

function setupCursor() {

    const glow =
        document.querySelector(".cursor-glow");

    const dot =
        document.querySelector(".cursor-dot");


    if (!glow && !dot) return;


    document.addEventListener("mousemove", function (event) {

        if (glow) {

            glow.style.left =
                event.clientX + "px";

            glow.style.top =
                event.clientY + "px";

        }


        if (dot) {

            dot.style.left =
                event.clientX + "px";

            dot.style.top =
                event.clientY + "px";

        }

    });


    const interactive =
        document.querySelectorAll(
            "button, a, .product, img"
        );


    interactive.forEach(function (element) {

        element.addEventListener("mouseenter", function () {

            if (glow) {

                glow.classList.add("hover");

            }

        });


        element.addEventListener("mouseleave", function () {

            if (glow) {

                glow.classList.remove("hover");

            }

        });

    });

}


/* =========================
   GALLERY FILTER
========================= */

function setupGallery() {

    const buttons =
        document.querySelectorAll(".genre-btn");

    const items =
        document.querySelectorAll(".gallery-item");


    if (!buttons.length || !items.length) return;


    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filter =
                this.getAttribute("data-filter");


            buttons.forEach(function (btn) {

                btn.classList.remove("active");

            });


            this.classList.add("active");


            items.forEach(function (item) {

                const genre =
                    item.getAttribute("data-genre");


                if (
                    filter === "all" ||
                    genre === filter
                ) {

                    item.style.display = "";

                }

                else {

                    item.style.display = "none";

                }

            });

        });

    });

}


/* =========================
   CART OVERLAY
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const overlay =
        document.getElementById("cartOverlay");


    if (overlay) {

        overlay.addEventListener(
            "click",
            closeCart
        );

    }

});
/* =====================================================
   SEARCH
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const searchButton =
        document.getElementById("searchButton");

    const searchBox =
        document.getElementById("searchBox");

    const closeButton =
        document.getElementById("closeSearch");

    const searchInput =
        document.getElementById("searchInput");


    /* OPEN SEARCH */

    if (searchButton) {

        searchButton.addEventListener("click", function () {

            searchBox.classList.add("show");

            searchInput.focus();

        });

    }


    /* CLOSE SEARCH */

    if (closeButton) {

        closeButton.addEventListener("click", function () {

            searchBox.classList.remove("show");

            searchInput.value = "";

        });

    }


    /* SEARCH WHILE TYPING */

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            searchBooks();

        });

    }

});


/* =====================================================
   SEARCH PRODUCTS
===================================================== */

function searchBooks() {

    const searchInput =
        document.getElementById("searchInput");

    const searchResults =
        document.getElementById("searchResults");


    if (!searchInput || !searchResults) return;


    const searchText =
        searchInput.value
        .toLowerCase()
        .trim();


    searchResults.innerHTML = "";


    if (searchText === "") {

        return;

    }


    const foundProducts =
        products.filter(function (product) {

            return product.name
                .toLowerCase()
                .includes(searchText);

        });


    if (foundProducts.length === 0) {

        searchResults.innerHTML = `

            <div class="no-result">

                📚 No books found

            </div>

        `;

        return;

    }


    foundProducts.forEach(function (product) {

        const result =
            document.createElement("div");


        result.className =
            "search-result";


        result.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="search-result-info">

                <h3>
                    ${product.name}
                </h3>

                <p>
                    ₱${product.price.toLocaleString("en-PH")}
                </p>

            </div>

        `;


        searchResults.appendChild(result);

    });

}