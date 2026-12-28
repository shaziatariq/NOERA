/* =========================================
   NOÉRA — COMPLETE WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   1. PRODUCT DATABASE
========================================= */

const products = [
    {
        id: "ivory-grace",
        name: "Ivory Grace Dress",
        category: "DRESSES",
        filter: "dresses",
        price: 18500,
        image: "assets/images/product-img-ivory-grace-dress.webp",
        description: "Discover timeless elegance with the Ivory Grace Dress. A graceful piece created for effortless everyday sophistication.",
        gallery: [
    "assets/images/product-img-ivory-grace-dress.webp",
    "assets/images/ivory-grace-back.webp",
    "assets/images/ivory-grace-details.webp"
]
    },
    {
        id: "midnight-elegance",
        name: "Midnight Elegance Dress",
        category: "DRESSES",
        filter: "dresses",
        price: 21000,
        image: "assets/images/product-img-midnight-elegance-dress.webp",
        description: "A refined wardrobe essential with a timeless silhouette and understated elegance.",
        gallery: [
    "assets/images/product-img-midnight-elegance-dress.webp",
    "assets/images/midnight-elegance-back.webp",
    "assets/images/midnight-elegance-details.webp"
]
    },
    {
        id: "soft-taupe",
        name: "Soft Taupe Co-ord",
        category: "CO-ORD SETS",
        filter: "coords",
        price: 16900,
        image: "assets/images/product-img-soft taupe-co-ord.webp",
        description: "An effortlessly coordinated look designed to bring simplicity and elegance together.",
        gallery: [
    "assets/images/product-img-soft taupe-co-ord.webp",
    "assets/images/soft-taupe-back.webp",
    "assets/images/soft-taupe-details.webp"
]
    },
    {
        id: "olive-muse",
        name: "Olive Muse Co-ord",
        category: "CO-ORD SETS",
        filter: "coords",
        price: 17500,
        image: "assets/images/product-img-olive-muse-co-ord.webp",
        description: "A sophisticated co-ord set that brings a refined touch to your wardrobe.",
        gallery: [
    "assets/images/product-img-olive-muse-co-ord.webp",
    "assets/images/olive-muse-back.webp",
    "assets/images/olive-muse-closeup.webp"
]
    },
    {
        id: "ivory-shirt",
        name: "Classic Ivory Shirt",
        category: "TOPS",
        filter: "tops",
        price: 14500,
        image: "assets/images/product-img-ivory-shirt.webp",
        description: "A timeless wardrobe staple that pairs beautifully with your everyday essentials.",
        gallery: [
    "assets/images/product-img-ivory-shirt.webp",
    "assets/images/ivory-shirt-back.webp",
    "assets/images/ivory-shirt-closeup.webp"
]
    },
    {
        id: "champagne-tunic",
        name: "Champagne Tunic",
        category: "TOPS",
        filter: "tops",
        price: 15900,
        image: "assets/images/product-img-beige-champagne tunic.webp",
        description: "An elegant tunic with a versatile look for a polished and effortless wardrobe.",
        gallery: [
    "assets/images/product-img-beige-champagne tunic.webp",
    "assets/images/beige-champagne-back.webp",
    "assets/images/beige-champagne-closeup.webp"
]
    },
    {
        id: "midnight-coat",
        name: "Midnight Tailored Coat",
        category: "OUTERWEAR",
        filter: "outerwear",
        price: 22500,
        image: "assets/images/product-img-midnight-tailored-coat.webp",
        description: "A timeless outerwear piece that adds a sophisticated finishing touch to your look.",
        gallery: [
    "assets/images/product-img-midnight-tailored-coat.webp",
    "assets/images/midnight-coat-back.webp",
    "assets/images/midnight-coat-closeup.webp"
]
    },
    {
        id: "sandstone-coat",
        name: "Sandstone Coat",
        category: "OUTERWEAR",
        filter: "outerwear",
        price: 20500,
        image: "assets/images/product-img-sandstone coat.webp",
        description: "A versatile outerwear essential with understated and timeless appeal.",
        gallery: [
    "assets/images/product-img-sandstone coat.webp",
    "assets/images/sandstone-coat-back.webp",
    "assets/images/sandstone-coat-closeup.webp"
]
    }
];


/* =========================================
   2. GENERAL HELPERS
========================================= */

const formatPrice = (price) => {
    return "Rs. " + Number(price).toLocaleString("en-PK");
};

const getProduct = (id) => {
    return products.find(product => product.id === id);
};

const getProductIdFromTitle = (title) => {
    const product = products.find(item =>
        item.name.toLowerCase() === title.trim().toLowerCase()
    );

    return product ? product.id : null;
};

const readStorage = (key, fallback = []) => {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
};

const saveStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

let cart = readStorage("noeraCart");
let wishlist = readStorage("noeraWishlist");

if (!Array.isArray(cart)) cart = [];
if (!Array.isArray(wishlist)) wishlist = [];

cart = cart.map(item => ({
    ...item,
    quantity: Math.max(1, Number(item.quantity) || 1)
}));

const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
};

const getWishlistCount = () => {
    return wishlist.length;
};


/* =========================================
   3. SCREEN NOTIFICATIONS
========================================= */

function showToast(message, type = "success") {

    let toast = document.querySelector(".noera-toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.className = "noera-toast";

        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");

        toast.style.cssText = `
            position: fixed;
            top: 24px;
            right: 24px;
            z-index: 999999;
            max-width: 360px;
            width: calc(100% - 32px);
            padding: 16px 22px;
            background: #142B50;
            color: #FFFFFF;
            font-family: inherit;
            font-size: 14px;
            line-height: 1.5;
            letter-spacing: 0.3px;
            border-left: 4px solid #C6A66B;
            border-radius: 4px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18);
            opacity: 0;
            transform: translateY(-12px);
            visibility: hidden;
            transition: opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease;
            pointer-events: none;
        `;

        document.body.appendChild(toast);
    }

    toast.textContent = message;

    toast.style.borderLeftColor =
        type === "error" ? "#A33B50" : "#C6A66B";

    toast.classList.add("show");

    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
    toast.style.visibility = "visible";

    clearTimeout(toast.hideTimer);

    toast.hideTimer = setTimeout(() => {

        toast.style.opacity = "0";
        toast.style.transform = "translateY(-12px)";
        toast.style.visibility = "hidden";

        toast.classList.remove("show");

    }, 3000);
}


/* =========================================
   4. HEADER COUNTS
========================================= */

function updateHeaderCounts() {

    const bagLink = document.querySelector(".bag-link");
    const wishlistLink = document.querySelector(".wishlist-icon");

    if (bagLink) {

        let count = bagLink.querySelector(".header-count");

        if (!count) {
            count = document.createElement("span");
            count.className = "header-count";
            bagLink.appendChild(count);
        }

        const total = getCartCount();

        count.textContent = total;
        count.hidden = total === 0;

        bagLink.setAttribute(
            "aria-label",
            `Shopping bag, ${total} items`
        );
    }

    if (wishlistLink) {

        let count = wishlistLink.querySelector(".header-count");

        if (!count) {
            count = document.createElement("span");
            count.className = "header-count";
            wishlistLink.appendChild(count);
        }

        const total = getWishlistCount();

        count.textContent = total;
        count.hidden = total === 0;

        wishlistLink.setAttribute(
            "aria-label",
            `Wishlist, ${total} items`
        );
    }
}


/* =========================================
   5. HAMBURGER MENU
========================================= */

function setupNavigation() {

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (!header || !menuToggle || !navbar) return;

    function closeMenu() {

        header.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = header.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {

        if (
            header.classList.contains("menu-open") &&
            !header.contains(event.target)
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }
    });
}


/* =========================================
   6. PRODUCT LINKS
========================================= */

function setupProductLinks() {

    document.querySelectorAll(".product-card, .shop-product-card").forEach(card => {

        const title = card.querySelector("h3");
        if (!title) return;

        const id = getProductIdFromTitle(title.textContent);
        if (!id) return;

        card.querySelectorAll("a").forEach(link => {
            link.href = `product.html?id=${id}`;
        });
    });
}


/* =========================================
   7. SHOP PAGE
========================================= */

function setupShopPage() {

    const container = document.querySelector(".shop-product-container");

    if (!container) return;

    const cards = Array.from(
        container.querySelectorAll(".shop-product-card")
    );

    const filterButtons = document.querySelectorAll(".filter-btn");
    const sortSelect = document.querySelector("#sort-products");
    const countText = document.querySelector(".shop-toolbar p");

    let activeCategory = "all";

    function updateProducts() {

        let visibleCards = cards.filter(card => {

            const matchesCategory =
                activeCategory === "all" ||
                card.dataset.category === activeCategory;

            card.style.display = matchesCategory ? "" : "none";

            return matchesCategory;
        });

        if (sortSelect) {

            const sortValue = sortSelect.value;

            visibleCards.sort((a, b) => {

                const productA = getProduct(
                    getProductIdFromTitle(a.querySelector("h3").textContent)
                );

                const productB = getProduct(
                    getProductIdFromTitle(b.querySelector("h3").textContent)
                );

                if (!productA || !productB) return 0;

                if (sortValue === "low-high") {
                    return productA.price - productB.price;
                }

                if (sortValue === "high-low") {
                    return productB.price - productA.price;
                }

                if (sortValue === "name") {
                    return productA.name.localeCompare(productB.name);
                }

                return products.findIndex(p => p.id === productA.id) -
                    products.findIndex(p => p.id === productB.id);
            });

            visibleCards.forEach(card => container.appendChild(card));
        }

        if (countText) {
            countText.textContent =
                `Showing ${visibleCards.length} Products`;
        }
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            activeCategory = button.dataset.category;

            updateProducts();
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener("change", updateProducts);
    }

    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");

    if (requestedCategory) {

        const matchingButton = Array.from(filterButtons).find(button =>
            button.dataset.category === requestedCategory
        );

        if (matchingButton) {
            matchingButton.click();
        }
    }

    updateProducts();
}


/* =========================================
   8. HOMEPAGE CATEGORY LINKS
========================================= */

function setupCategoryLinks() {

    document.querySelectorAll(".category-card").forEach(card => {

        const heading = card.querySelector("h3");
        if (!heading) return;

        const name = heading.textContent.toLowerCase();

        let category = "";

        if (name.includes("dress")) category = "dresses";
        if (name.includes("top")) category = "tops";
        if (name.includes("co-ord")) category = "coords";
        if (name.includes("outerwear")) category = "outerwear";

        if (category) {
            card.href = `shop.html?category=${category}`;
        }
    });
}


/* =========================================
   9. PRODUCT DETAIL PAGE
========================================= */

function setupProductPage() {

    const productTitle = document.querySelector(".product-title");

    if (!productTitle) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id") || "ivory-grace";

    const product = getProduct(productId);

    if (!product) {
        showToast("This product could not be found.", "error");
        return;
    }

    const mainImage = document.querySelector("#main-product-image");
    const category = document.querySelector(".product-category");
    const price = document.querySelector(".product-price");
    const description = document.querySelector(".product-description");

    productTitle.textContent = product.name;

    if (category) category.textContent = product.category;
    if (price) price.textContent = formatPrice(product.price);
    if (description) description.textContent = product.description;

    if (mainImage) {
        mainImage.src = product.image;
        mainImage.alt = product.name;
    }

    document.title = `${product.name} | NOÉRA`;

    /* PRODUCT GALLERY */

    const thumbnailContainer = document.querySelector(".product-thumbnails");

    const galleryImages = product.gallery || [product.image];

    if (thumbnailContainer && mainImage) {

        thumbnailContainer.innerHTML = galleryImages.map((image, index) => `
            <button
                type="button"
                class="thumbnail ${index === 0 ? "active" : ""}"
                data-image="${image}"
                aria-label="View product image ${index + 1}">
                <img src="${image}" alt="${product.name} view ${index + 1}">
            </button>
        `).join("");

        let currentImageIndex = 0;

        function showGalleryImage(index) {

            currentImageIndex =
                (index + galleryImages.length) % galleryImages.length;

            mainImage.src = galleryImages[currentImageIndex];

            thumbnailContainer.querySelectorAll(".thumbnail").forEach((button, i) => {
                button.classList.toggle("active", i === currentImageIndex);
            });
        }

        thumbnailContainer.addEventListener("click", event => {

            const button = event.target.closest(".thumbnail");
            if (!button) return;

            const index = galleryImages.indexOf(button.dataset.image);

            if (index !== -1) {
                showGalleryImage(index);
            }
        });

        const previousButton = document.querySelector(".gallery-prev");
        const nextButton = document.querySelector(".gallery-next");

        if (previousButton) {
            previousButton.addEventListener("click", () => {
                showGalleryImage(currentImageIndex - 1);
            });
        }

        if (nextButton) {
            nextButton.addEventListener("click", () => {
                showGalleryImage(currentImageIndex + 1);
            });
        }

        const galleryControls = galleryImages.length > 1;

        if (previousButton) previousButton.hidden = !galleryControls;
        if (nextButton) nextButton.hidden = !galleryControls;
    }


    /* SIZE SELECTION */

    const sizeButtons = document.querySelectorAll(".size-options button");

    sizeButtons.forEach(button => {

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {

            sizeButtons.forEach(item => {
                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");
        });
    });


    /* PRODUCT QUANTITY */

    const quantityDisplay = document.querySelector("#product-quantity");
    const minusButton = document.querySelector(".quantity-minus");
    const plusButton = document.querySelector(".quantity-plus");

    let quantity = 1;

    function updateQuantity() {
        if (quantityDisplay) {
            quantityDisplay.textContent = quantity;
        }
    }

    if (minusButton) {

        minusButton.addEventListener("click", () => {

            if (quantity > 1) {
                quantity--;
                updateQuantity();
            }
        });
    }

    if (plusButton) {

        plusButton.addEventListener("click", () => {

            quantity++;
            updateQuantity();
        });
    }


    /* WISHLIST BUTTON */

    const wishlistButton = document.querySelector(".wishlist-btn");

    function updateWishlistButton() {

        if (!wishlistButton) return;

        const isSaved = wishlist.includes(product.id);

        wishlistButton.classList.toggle("active", isSaved);

        wishlistButton.textContent = isSaved ? "♥" : "♡";

        wishlistButton.setAttribute(
            "aria-label",
            isSaved ? "Remove from Wishlist" : "Add to Wishlist"
        );
    }

    if (wishlistButton) {

        updateWishlistButton();

        wishlistButton.addEventListener("click", () => {

            toggleWishlist(product.id);

            updateWishlistButton();
        });
    }


    /* ADD TO CART AND BUY NOW */

    const addButton = document.querySelector(".add-to-cart-btn");
    const buyButton = document.querySelector(".buy-now-btn");

    function addCurrentProductToCart() {

        const selectedSize = document.querySelector(
            ".size-options button.active"
        );

        if (!selectedSize) {

            showToast("Please select a size before adding to your bag.", "error");

            const sizeSection = document.querySelector(".product-size-section");

            if (sizeSection) {
                sizeSection.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

            return false;
        }

        addToCart(
            product.id,
            selectedSize.textContent.trim(),
            quantity
        );

        return true;
    }

    if (addButton) {

        addButton.addEventListener("click", () => {
            addCurrentProductToCart();
        });
    }

    if (buyButton) {

        buyButton.addEventListener("click", () => {

            if (addCurrentProductToCart()) {
                window.location.href = "checkout.html";
            }
        });
    }


    /* SIZE GUIDE */

    const sizeGuideButton = document.querySelector(".size-guide-btn");

    if (sizeGuideButton) {
        sizeGuideButton.addEventListener("click", openSizeGuide);
    }


    /* RELATED PRODUCTS */

    document.querySelectorAll(".related-product-container .product-card").forEach(card => {

        const title = card.querySelector("h3");
        if (!title) return;

        const relatedId = getProductIdFromTitle(title.textContent);

        if (relatedId) {

            card.querySelectorAll("a").forEach(link => {
                link.href = `product.html?id=${relatedId}`;
            });
        }
    });
}


/* =========================================
   10. SIZE GUIDE
========================================= */

function openSizeGuide() {

    let modal = document.querySelector(".size-guide-modal");

    if (modal) return;

    modal = document.createElement("div");
    modal.className = "size-guide-modal";

    modal.innerHTML = `
        <div class="size-guide-content" role="dialog"
             aria-modal="true" aria-labelledby="size-guide-title">

            <button type="button" class="size-guide-close"
                aria-label="Close size guide">×</button>

            <p>NOÉRA FIT GUIDE</p>

            <h2 id="size-guide-title">Size Guide</h2>

            <p>
                Choose the size that feels most comfortable.
                For the best fit, refer to the measurements
                provided with the actual product when available.
            </p>

            <div class="size-guide-options">
                <span>S — Small</span>
                <span>M — Medium</span>
                <span>L — Large</span>
                <span>XL — Extra Large</span>
            </div>

        </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", event => {

        if (
            event.target === modal ||
            event.target.closest(".size-guide-close")
        ) {
            modal.remove();
        }
    });

    function closeSizeGuide(event) {

        if (event.key === "Escape") {

            modal.remove();

            document.removeEventListener("keydown", closeSizeGuide);
        }
    }

    document.addEventListener("keydown", closeSizeGuide);
}


/* =========================================
   11. CART FUNCTIONS
========================================= */

function addToCart(productId, size, quantity = 1) {

    const product = getProduct(productId);

    if (!product) return;

    const existingItem = cart.find(item =>
        item.id === productId && item.size === size
    );

    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        cart.push({
            id: productId,
            size: size,
            quantity: quantity
        });
    }

    saveStorage("noeraCart", cart);

    updateHeaderCounts();

    showToast(`${product.name} added to your bag.`);
}


function changeCartQuantity(productId, size, change) {

    const item = cart.find(item =>
        item.id === productId && item.size === size
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(cartItem =>
            !(cartItem.id === productId && cartItem.size === size)
        );
    }

    saveStorage("noeraCart", cart);

    updateHeaderCounts();

    renderCart();
}


function removeCartItem(productId, size) {

    cart = cart.filter(item =>
        !(item.id === productId && item.size === size)
    );

    saveStorage("noeraCart", cart);

    updateHeaderCounts();

    renderCart();

    showToast("Item removed from your bag.");
}


/* =========================================
   12. CART PAGE
========================================= */

function renderCart() {

    const container = document.querySelector(".cart-items");

    if (!container) return;

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="cart-empty">
                <h2>Your bag is currently empty</h2>
                <p>Discover something beautiful from NOÉRA.</p>
                <a href="shop.html" class="continue-shopping">
                    CONTINUE SHOPPING
                </a>
            </div>
        `;

    } else {

        container.innerHTML = cart.map(item => {

            const product = getProduct(item.id);

            if (!product) return "";

            return `
                <div class="cart-item">

                    <div class="cart-item-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>

                    <div class="cart-item-info">

                        <h3>${product.name}</h3>

                        <p class="cart-item-price">${formatPrice(product.price)}</p>

                        <p class="cart-item-size">Size: ${item.size}</p>

                        <div class="cart-item-quantity">

                            <button type="button" class="cart-quantity-minus"
                                data-id="${item.id}" data-size="${item.size}"
                                aria-label="Decrease quantity">−</button>

                            <span>${item.quantity}</span>

                            <button type="button" class="cart-quantity-plus"
                                data-id="${item.id}" data-size="${item.size}"
                                aria-label="Increase quantity">+</button>

                        </div>

                        <button type="button" class="remove-item"
                            data-id="${item.id}" data-size="${item.size}">
                            Remove
                        </button>

                    </div>

                    <p class="cart-line-total">
                        ${formatPrice(product.price * item.quantity)}
                    </p>

                </div>
            `;

        }).join("");
    }

    updateCartSummary();
}


function updateCartSummary() {

    const subtotal = cart.reduce((total, item) => {

        const product = getProduct(item.id);

        return total + (product ? product.price * item.quantity : 0);

    }, 0);

    const subtotalRow = document.querySelector(
        ".cart-summary .summary-row"
    );

    const shippingRow = document.querySelectorAll(
        ".cart-summary .summary-row"
    )[1];

    const totalElement = document.querySelector(
        ".cart-summary .summary-total"
    );

    if (subtotalRow) {

        subtotalRow.innerHTML = `
            <span>Subtotal</span>
            <span>${formatPrice(subtotal)}</span>
        `;
    }

    if (shippingRow) {

        shippingRow.innerHTML = `
            <span>Shipping</span>
            <span>${subtotal >= 15000 ? "Complimentary" : "Calculated at checkout"}</span>
        `;
    }

    if (totalElement) {

        totalElement.innerHTML = `
            <span>Total</span>
            <span>${formatPrice(subtotal)}</span>
        `;
    }

    const checkoutButton = document.querySelector(".checkout-btn");

    if (checkoutButton) {

        checkoutButton.style.opacity = cart.length === 0 ? "0.5" : "1";

        checkoutButton.setAttribute(
            "aria-disabled",
            String(cart.length === 0)
        );
    }
}


function setupCartPage() {

    const container = document.querySelector(".cart-items");

    if (!container) return;

    renderCart();

    container.addEventListener("click", event => {

        const minusButton = event.target.closest(".cart-quantity-minus");
        const plusButton = event.target.closest(".cart-quantity-plus");
        const removeButton = event.target.closest(".remove-item");

        if (minusButton) {

            changeCartQuantity(
                minusButton.dataset.id,
                minusButton.dataset.size,
                -1
            );
        }

        if (plusButton) {

            changeCartQuantity(
                plusButton.dataset.id,
                plusButton.dataset.size,
                1
            );
        }

        if (removeButton) {

            removeCartItem(
                removeButton.dataset.id,
                removeButton.dataset.size
            );
        }
    });

    const checkoutButton = document.querySelector(".checkout-btn");

    if (checkoutButton) {

        checkoutButton.addEventListener("click", event => {

            if (cart.length === 0) {

                event.preventDefault();

                showToast("Your bag is empty. Add a product first.", "error");
            }
        });
    }
}


/* =========================================
   13. WISHLIST FUNCTIONS
========================================= */

function toggleWishlist(productId) {

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(id => id !== productId);

        showToast("Removed from your wishlist.");

    } else {

        wishlist.push(productId);

        showToast("Added to your wishlist.");
    }

    saveStorage("noeraWishlist", wishlist);

    updateHeaderCounts();
}


function renderWishlist() {

    const container = document.querySelector(".wishlist-container");

    if (!container) return;

    if (wishlist.length === 0) {

        container.innerHTML = `
            <div class="wishlist-empty">
                <h2>Your wishlist is waiting</h2>
                <p>Save your favourite pieces and find them here.</p>
                <a href="shop.html" class="wishlist-view-btn">
                    EXPLORE COLLECTION
                </a>
            </div>
        `;

        return;
    }

    container.innerHTML = wishlist.map(id => {

        const product = getProduct(id);

        if (!product) return "";

        return `
            <div class="wishlist-item">

                <div class="wishlist-item-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="wishlist-item-info">

                    <p class="wishlist-category">${product.category}</p>

                    <h3>${product.name}</h3>

                    <p class="wishlist-price">${formatPrice(product.price)}</p>

                    <div class="wishlist-actions">

                        <a href="product.html?id=${product.id}"
                            class="wishlist-view-btn">
                            VIEW PRODUCT
                        </a>

                        <button type="button"
                            class="wishlist-move-btn"
                            data-id="${product.id}">
                            ADD TO BAG
                        </button>

                        <button type="button"
                            class="wishlist-remove-btn"
                            data-id="${product.id}">
                            Remove
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");
}


function setupWishlistPage() {

    const container = document.querySelector(".wishlist-container");

    if (!container) return;

    renderWishlist();

    container.addEventListener("click", event => {

        const removeButton = event.target.closest(".wishlist-remove-btn");
        const moveButton = event.target.closest(".wishlist-move-btn");

        if (removeButton) {

            toggleWishlist(removeButton.dataset.id);

            renderWishlist();
        }

        if (moveButton) {

            const productId = moveButton.dataset.id;

            window.location.href = `product.html?id=${productId}`;
        }
    });
}


/* =========================================
   14. CHECKOUT PAGE
========================================= */

function renderCheckoutSummary() {

    const container = document.querySelector(".checkout-summary");

    if (!container) return;

    const subtotal = cart.reduce((total, item) => {

        const product = getProduct(item.id);

        return total + (product ? product.price * item.quantity : 0);

    }, 0);

    const shippingText = subtotal >= 15000
        ? "Complimentary"
        : "Calculated at checkout";

    let productsContainer = container.querySelector(
        ".checkout-products-list"
    );

    if (!productsContainer) {

        container.querySelectorAll(".checkout-product").forEach(item => {
            item.remove();
        });

        productsContainer = document.createElement("div");
        productsContainer.className = "checkout-products-list";

        const firstSummaryRow = container.querySelector(
            ".checkout-summary-row"
        );

        if (firstSummaryRow) {
            container.insertBefore(productsContainer, firstSummaryRow);
        } else {
            container.appendChild(productsContainer);
        }
    }

    productsContainer.innerHTML = cart.map(item => {

        const product = getProduct(item.id);

        if (!product) return "";

        return `
            <div class="checkout-product">

                <div class="checkout-product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="checkout-product-info">
                    <h3>${product.name}</h3>
                    <p>Size: ${item.size}</p>
                    <p>Quantity: ${item.quantity}</p>
                </div>

                <p>${formatPrice(product.price * item.quantity)}</p>

            </div>
        `;

    }).join("");

    const rows = container.querySelectorAll(".checkout-summary-row");

    if (rows[0]) {

        rows[0].innerHTML = `
            <span>Subtotal</span>
            <span>${formatPrice(subtotal)}</span>
        `;
    }

    if (rows[1]) {

        rows[1].innerHTML = `
            <span>Shipping</span>
            <span>${shippingText}</span>
        `;
    }

    const total = container.querySelector(".checkout-total");

    if (total) {

        total.innerHTML = `
            <span>Total</span>
            <span>${formatPrice(subtotal)}</span>
        `;
    }
}


function setupCheckoutPage() {

    const placeOrderButton = document.querySelector(".place-order-btn");

    if (!placeOrderButton) return;

    placeOrderButton.removeAttribute("onclick");

    renderCheckoutSummary();

    if (cart.length === 0) {

        placeOrderButton.disabled = true;

        showToast(
            "Your bag is empty. Please add products before checkout.",
            "error"
        );

        return;
    }

    placeOrderButton.addEventListener("click", () => {

        const name = document.querySelector("#full-name");
        const email = document.querySelector("#email");
        const phone = document.querySelector("#phone");
        const address = document.querySelector("#address");
        const city = document.querySelector("#city");
        const postalCode = document.querySelector("#postal-code");

        const fields = [
            name,
            email,
            phone,
            address,
            city,
            postalCode
        ];

        for (const field of fields) {

            if (!field) continue;

            if (!field.value.trim()) {

                field.focus();
                field.reportValidity();

                showToast(
                    "Please complete all required fields.",
                    "error"
                );

                return;
            }

            if (!field.checkValidity()) {

                field.focus();
                field.reportValidity();

                return;
            }
        }

        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (!selectedPayment) {

            showToast("Please select a payment method.", "error");

            return;
        }

        const subtotal = cart.reduce((total, item) => {

            const product = getProduct(item.id);

            return total + (product ? product.price * item.quantity : 0);

        }, 0);

        const order = {
            orderId: "NOERA-" + Date.now(),

            customer: {
                name: name.value.trim(),
                email: email.value.trim(),
                phone: phone.value.trim(),
                address: address.value.trim(),
                city: city.value.trim(),
                postalCode: postalCode.value.trim()
            },

            payment: selectedPayment.value,
            items: [...cart],
            subtotal: subtotal,
            date: new Date().toLocaleDateString()
        };

        saveStorage("noeraLastOrder", order);

        cart = [];

        saveStorage("noeraCart", cart);

        updateHeaderCounts();

        window.location.href = "order-success.html";
    });
}


/* =========================================
   15. ORDER SUCCESS PAGE
========================================= */

function setupOrderSuccessPage() {

    const successContainer = document.querySelector(".success-container");

    if (!successContainer) return;

    const order = readStorage("noeraLastOrder", null);

    if (!order) return;

    const orderDetails = document.createElement("div");

    orderDetails.className = "order-details";

    const details = [
        ["Order Reference:", order.orderId],
        ["Name:", order.customer.name],
        ["Date:", order.date],
        ["Payment:", order.payment.toUpperCase()],
        ["Order Total:", formatPrice(order.subtotal)]
    ];

    details.forEach(([label, value]) => {

        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = label + " ";
        paragraph.appendChild(strong);
        paragraph.append(document.createTextNode(value));

        orderDetails.appendChild(paragraph);
    });

    const divider = successContainer.querySelector(".success-divider");

    if (divider) {
        divider.insertAdjacentElement("afterend", orderDetails);
    } else {
        successContainer.appendChild(orderDetails);
    }
}


/* =========================================
   16. CONTACT FORM
========================================= */

function setupContactForm() {

    const form = document.querySelector(".contact-form");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!form.checkValidity()) {

            form.reportValidity();

            showToast(
                "Please check the required fields.",
                "error"
            );

            return;
        }

        showToast("Thank you! Your message has been submitted.");

        form.reset();
    });
}


/* =========================================
   17. FAQ ACCORDION
========================================= */

function setupFAQ() {

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const question = item.querySelector("h3");
        const answer = item.querySelector("p");

        if (!question || !answer) return;

        question.setAttribute("role", "button");
        question.setAttribute("tabindex", "0");
        question.setAttribute("aria-expanded", "false");

        answer.hidden = true;

        function toggleAnswer() {

            const isOpen = item.classList.toggle("active");

            answer.hidden = !isOpen;

            question.setAttribute("aria-expanded", String(isOpen));
        }

        question.addEventListener("click", toggleAnswer);

        question.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                toggleAnswer();
            }
        });
    });
}


/* =========================================
   18. NEWSLETTER FORM
========================================= */

function setupNewsletter() {

    const form = document.querySelector(".newsletter-form");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        const emailInput = form.querySelector('input[type="email"]');

        if (!emailInput || !emailInput.checkValidity()) {

            if (emailInput) {
                emailInput.reportValidity();
            }

            showToast("Please enter a valid email address.", "error");

            return;
        }

        showToast("Thank you for joining NOÉRA.");

        form.reset();
    });
}


/* =========================================
   19. GLOBAL LINK PROTECTION
========================================= */

function setupGlobalLinks() {

    document.querySelectorAll('a[href="checkout.html"]').forEach(link => {

        link.addEventListener("click", event => {

            if (cart.length === 0) {

                event.preventDefault();

                showToast("Your bag is empty.", "error");
            }
        });
    });
}


/* =========================================
   20. INITIALIZE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    setupNavigation();

    setupProductLinks();

    setupCategoryLinks();

    setupShopPage();

    setupProductPage();

    setupCartPage();

    setupWishlistPage();

    setupCheckoutPage();

    setupOrderSuccessPage();

    setupContactForm();

    setupFAQ();

    setupNewsletter();

    setupGlobalLinks();

    updateHeaderCounts();

});