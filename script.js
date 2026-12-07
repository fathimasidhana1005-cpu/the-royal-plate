
/* ==================================
   THE ROYAL PLATE - JAVASCRIPT
================================== */

// LESSON 5 - BASIC FUNCTIONS

let restaurantName = "THE ROYAL PLATE";

/* =====================================
   STEP 27.8.13.23 - EXPORT VISIBLE ORDERS
===================================== */

// Store the orders currently shown in Spending History
let visibleSpendingHistoryOrders = [];


function calculateBill(price, quantity) {
    let total = price * quantity;
    alert("Your total bill is Rs. " + total);
}

function welcomeCustomer() {
    alert("Welcome to THE ROYAL PLATE!");
}

function checkFood() {
    let foodAvailable = true;

    if (foodAvailable === true) {
        alert("Chicken Pizza is available!");
    } else {
        alert("Sorry! Chicken Pizza is sold out.");
    }
}


// SPECIAL OFFER BUTTON

let specialButton =
    document.getElementById("special-button");

let specialFood =
    document.getElementById("special-food");

if (specialButton && specialFood) {
    specialButton.addEventListener("click", function() {
        specialFood.textContent =
            "Chicken Pizza - Rs. 2250 (10% OFF!)";
    });
}


// FOOD ARRAY

let foods = [
    "Chicken Pizza",
    "Beef Burger",
    "Fried Rice",
    "Pasta",
    "Chocolate Cake"
];

console.log(foods);


// SHOW ALL FOODS

let foodItems = [
    "Chicken Pizza",
    "Beef Burger",
    "Fried Rice",
    "Pasta",
    "Chocolate Cake"
];

let showFoodsButton =
    document.getElementById("show-foods");

let foodList =
    document.getElementById("food-list");

if (showFoodsButton && foodList) {
    showFoodsButton.addEventListener("click", function() {

        foodList.innerHTML = "";

        foodItems.forEach(function(food) {
            let listItem = document.createElement("li");
            listItem.textContent = food;
            foodList.appendChild(listItem);
        });

    });
}


// FOOD OBJECT

let food = {
    name: "Chicken Pizza",
    price: 2500,
    category: "Main Course",
    available: true
};

console.log(food);


// RESTAURANT MENU ITEMS

let menuItems = [
    {
        name: "Chicken Pizza",
        price: 2500,
        category: "Main Course",
        image: "images/pizza.jpg"
    },
    {
        name: "Beef Burger",
        price: 1800,
        category: "Fast Food",
        image: "images/burger.jpg"
    },
    {
        name: "Fried Rice",
        price: 1500,
        category: "Main Course",
        image: "images/fried-rice.jpg"
    },
    {
        name: "Chocolate Cake",
        price: 1200,
        category: "Dessert",
        image: "images/cake.jpg"
    }
];


console.log(menuItems);


// SHOPPING CART ARRAY

let cart = JSON.parse(localStorage.getItem("royalPlateCart")) || [];


// ADD TO CART FUNCTION


/* ==================================
   STEP 23 - TOAST NOTIFICATION
================================== */

let toastTimer;

function showToast(message) {

    let toast =
        document.getElementById("toast-notification");

    let toastMessage =
        document.getElementById("toast-message");

    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(function() {

        toast.classList.remove("show");

    }, 3000);
}



function addToCart(foodName, foodPrice) {

    let existingItem = cart.find(function(item) {
        return item.name === foodName;
    });

    if (existingItem) {
        existingItem.quantity =
            (existingItem.quantity || 1) + 1;
    } else {
        cart.push({
            name: foodName,
            price: foodPrice,
            quantity: 1
        });
    }

    saveCart();
    displayCart();
    showToast(foodName + " added to cart successfully!");
}

/* ==================================
   STEP 24 - CART COUNTER
================================== */

function updateCartCount() {

    let cartCount =
        document.getElementById("cart-count");

    if (!cartCount) return;

    let totalQuantity = 0;

    cart.forEach(function(item) {

        totalQuantity += item.quantity || 1;

    });

    cartCount.textContent = totalQuantity;

}


function saveCart() {

    localStorage.setItem(
        "royalPlateCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


// DISPLAY SHOPPING CART


function displayCart() {

    let cartItems =
        document.getElementById("cart-items");

    let cartTotal =
        document.getElementById("cart-total");

    if (!cartItems || !cartTotal) {
        console.error("Cart HTML elements not found!");
        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        // Create a container for each item
        let cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        // Display food name and price
        let foodText = document.createElement("span");

        foodText.textContent =
            item.name + " - Rs. " +
            item.price.toLocaleString("en-LK");

        // Create Remove button
        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";

        // Remove item when clicked
        removeButton.addEventListener("click", function() {

            removeFromCart(index);

        });

        cartItem.appendChild(foodText);
        cartItem.appendChild(removeButton);

        cartItems.appendChild(cartItem);

        total = total + item.price;

    });

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cartTotal.textContent =
        "Total: Rs. " + total.toLocaleString("en-LK");
}



// DISPLAY MENU AND ADD TO CART BUTTONS


/* ==================================
   FOOD SEARCH AND CATEGORY FILTER
================================== */

let dynamicFoodList =
    document.getElementById("dynamic-food-list");

let foodSearch =
    document.getElementById("food-search");

let categoryFilter =
    document.getElementById("category-filter");


// DISPLAY MENU FUNCTION

function displayMenu(items) {

    if (!dynamicFoodList) {
        return;
    }

    dynamicFoodList.innerHTML = "";

    if (items.length === 0) {

        let message = document.createElement("p");
        message.textContent = "No food items found.";

        dynamicFoodList.appendChild(message);
        return;
    }

    items.forEach(function(item) {

        // Create food card
        let foodCard = document.createElement("div");
        foodCard.className = "dynamic-food-card";

// Create food image
let foodImage = document.createElement("img");

foodImage.src = item.image;
foodImage.alt = item.name;
foodImage.className = "food-card-image";

// Add image to food card
foodCard.appendChild(foodImage);

        ;

foodImage.src = item.image;
foodImage.alt = item.name;
foodImage.className = "food-card-image";

foodCard.appendChild(foodImage);

        // Food name
        let foodName = document.createElement("h3");
        foodName.textContent = item.name;

        // Food price
        let foodPrice = document.createElement("p");
        foodPrice.textContent =
            "Rs. " + item.price.toLocaleString("en-LK");

        // Food category
        let foodCategory = document.createElement("p");
        foodCategory.textContent = item.category;

        // Add to Cart button
        let addButton = document.createElement("button");

        addButton.textContent = "Add to Cart";
        addButton.className = "add-cart-btn";

        addButton.addEventListener("click", function() {

            addToCart(item.name, item.price);

        });

        // Add elements to food card
        foodCard.appendChild(foodName);
        foodCard.appendChild(foodPrice);
        foodCard.appendChild(foodCategory);
        foodCard.appendChild(addButton);

        // Display food card
        dynamicFoodList.appendChild(foodCard);

    });

}


// SEARCH AND FILTER FUNCTION

function filterMenu() {

    let searchText = foodSearch
        ? foodSearch.value.toLowerCase().trim()
        : "";

    let selectedCategory = categoryFilter
        ? categoryFilter.value
        : "All";

    let filteredItems = menuItems.filter(function(item) {

        let matchesSearch =
            item.name.toLowerCase().includes(searchText);

        let matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayMenu(filteredItems);
}


// SEARCH EVENT

if (foodSearch) {

    foodSearch.addEventListener("input", function() {

        filterMenu();

    });

}


// CATEGORY FILTER EVENT

if (categoryFilter) {

    categoryFilter.addEventListener("change", function() {

        filterMenu();

    });

}


// DISPLAY MENU WHEN PAGE LOADS

filterMenu();





// INITIAL CART DISPLAY

displayCart();

function displayCart() {

    let cartItems = document.getElementById("cart-items");
    let cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {

        let quantity = item.quantity || 1;

        let cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        let foodText = document.createElement("span");
        foodText.textContent =
            item.name + " - Rs. " +
            item.price.toLocaleString("en-LK");

        let controls = document.createElement("div");
        controls.className = "quantity-controls";

        let minusButton = document.createElement("button");
        minusButton.textContent = "−";
        minusButton.addEventListener("click", function() {
            changeQuantity(index, -1);
        });

        let quantityText = document.createElement("span");
        quantityText.textContent = quantity;

        let plusButton = document.createElement("button");
        plusButton.textContent = "+";
        plusButton.addEventListener("click", function() {
            changeQuantity(index, 1);
        });

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.className = "remove-btn";
        removeButton.addEventListener("click", function() {
            removeFromCart(index);
        });

        controls.appendChild(minusButton);
        controls.appendChild(quantityText);
        controls.appendChild(plusButton);
        controls.appendChild(removeButton);

        cartItem.appendChild(foodText);
        cartItem.appendChild(controls);

        cartItems.appendChild(cartItem);

        total += item.price * quantity;
    });

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cartTotal.textContent =
        "Total: Rs. " + total.toLocaleString("en-LK");
}
function changeQuantity(index, change) {

    let item = cart[index];

    if (!item) return;

    item.quantity = (item.quantity || 1) + change;

    if (item.quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}
function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    displayCart();

}

function clearCart() {

    cart = [];

    localStorage.removeItem("royalPlateCart");

    displayCart();
    updateCartCount();

}


// CLEAR CART BUTTON

let clearCartButton =
    document.getElementById("clear-cart-btn");

if (clearCartButton) {

    clearCartButton.addEventListener("click", function() {

        clearCart();

    });

}

/* CUSTOMER CHECKOUT FORM */

/* CUSTOMER CHECKOUT AND RECEIPT */

let checkoutForm =
    document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your shopping cart is empty!");
            return;
        }

        let customerName =
            document.getElementById("customer-name").value;

        let customerEmail =
            document.getElementById("customer-email").value;

        let customerPhone =
            document.getElementById("customer-phone").value;

        let customerAddress =
            document.getElementById("customer-address").value;

        let customerCity =
            document.getElementById("customer-city").value;

        let paymentMethod =
            document.getElementById("payment-method").value;

        
let total = 0;

cart.forEach(function(item) {

    total += item.price * (item.quantity || 1);

});

let orderId =
    "TRP-" + Date.now();
        let order = {
            orderId: orderId,
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            address: customerAddress,
            city: customerCity,
            payment: paymentMethod,
            products: [...cart],
            total: total,
            orderDate: new Date().toLocaleString("en-LK")
        };

        console.log("Customer Order:", order);

let orderHistory =
    JSON.parse(localStorage.getItem("royalPlateOrders")) || [];

orderHistory.push(order);

localStorage.setItem(
    "royalPlateOrders",
    JSON.stringify(orderHistory)
);

displayOrderHistory();


        // CREATE RECEIPT

        let receiptSection =
            document.getElementById("receipt-section");

        let receiptContent =
            document.getElementById("receipt-content");
        console.log("Receipt section:", receiptSection);
console.log("Receipt content:", receiptContent);

        if (receiptSection && receiptContent) {

            receiptContent.innerHTML = "";

            function addReceiptLine(label, value) {

                let paragraph = document.createElement("p");

                let heading = document.createElement("strong");
                heading.textContent = label + ": ";

                paragraph.appendChild(heading);
                paragraph.appendChild(
                    document.createTextNode(value)
                );

                receiptContent.appendChild(paragraph);
            }

            let heading = document.createElement("h3");
            heading.textContent = "THE ROYAL PLATE";
            receiptContent.appendChild(heading);
            addReceiptLine("Order ID", order.orderId);
            addReceiptLine("Customer", order.name);
            addReceiptLine("Email", order.email);
            addReceiptLine("Phone", order.phone);
            addReceiptLine("Address", order.address);
            addReceiptLine("City", order.city);
            addReceiptLine("Date", order.orderDate);

            receiptContent.appendChild(
                document.createElement("hr")
            );

            let itemsHeading = document.createElement("h3");
            itemsHeading.textContent = "Ordered Foods";
            receiptContent.appendChild(itemsHeading);

           order.products.forEach(function(item) {

    let foodLine = document.createElement("p");

    let quantity = item.quantity || 1;

    foodLine.textContent =
        item.name + " x " + quantity +
        " - Rs. " +
        (item.price * quantity).toLocaleString("en-LK");

    receiptContent.appendChild(foodLine);

});

            receiptContent.appendChild(
                document.createElement("hr")
            );

            addReceiptLine(
                "Total",
                "Rs. " + order.total.toLocaleString("en-LK")
            );

            addReceiptLine("Payment", order.payment);

            let thankYou = document.createElement("h3");
            thankYou.textContent = "Thank You for Your Order!";
            receiptContent.appendChild(thankYou);

            receiptSection.style.display = "block";

            receiptSection.scrollIntoView({
                behavior: "smooth"
            });
        }

        // EMPTY CART AFTER CHECKOUT

        cart = [];

        localStorage.removeItem("royalPlateCart");

        displayCart();
        updateCartCount();


        checkoutForm.reset();

    });

}


// PRINT RECEIPT BUTTON

let printReceiptButton =
    document.getElementById("print-receipt-btn");

if (printReceiptButton) {

    printReceiptButton.addEventListener("click", function() {

        window.print();

    });

}

/* ==================================
   ORDER HISTORY
================================== */

function displayOrderHistory() {

    let historyList =
        document.getElementById("order-history-list");

    if (!historyList) {
        return;
    }

    let orders =
        JSON.parse(localStorage.getItem("royalPlateOrders")) || [];

    historyList.innerHTML = "";

    if (orders.length === 0) {
        historyList.textContent = "No previous orders found.";
        return;
    }

    // Show newest orders first
    orders.slice().reverse().forEach(function(order) {

        let orderCard = document.createElement("div");
        orderCard.className = "history-card";

        let orderTitle = document.createElement("h3");
        orderTitle.textContent = order.orderId;

        let customer = document.createElement("p");
        customer.textContent = "Customer: " + order.name;

        let date = document.createElement("p");
        date.textContent = "Date: " + order.orderDate;

        let payment = document.createElement("p");
        payment.textContent = "Payment: " + order.payment;

        let total = document.createElement("p");
        total.textContent =
            "Total: Rs. " + order.total.toLocaleString("en-LK");

        let foodHeading = document.createElement("h4");
        foodHeading.textContent = "Ordered Foods";

        orderCard.appendChild(orderTitle);
        orderCard.appendChild(customer);
        orderCard.appendChild(date);
        orderCard.appendChild(payment);
        orderCard.appendChild(total);
        orderCard.appendChild(foodHeading);

        order.products.forEach(function(item) {

            let foodLine = document.createElement("p");

            foodLine.textContent =
                item.name + " - Rs. " +
                item.price.toLocaleString("en-LK");

            orderCard.appendChild(foodLine);

        });

        historyList.appendChild(orderCard);

    });

}


// CLEAR ORDER HISTORY

let clearHistoryButton =
    document.getElementById("clear-history-btn");

if (clearHistoryButton) {

    clearHistoryButton.addEventListener("click", function() {

        let confirmClear = confirm(
            "Are you sure you want to delete all order history?"
        );

        if (confirmClear) {

            localStorage.removeItem("royalPlateOrders");

            displayOrderHistory();

        }

    });

}


// DISPLAY SAVED HISTORY WHEN PAGE LOADS

displayOrderHistory();

/* ==================================
   STEP 25 - DARK / LIGHT MODE
================================== */

let themeToggle =
    document.getElementById("theme-toggle");

// Load previously saved theme
let savedTheme =
    localStorage.getItem("royalPlateTheme");

// Apply saved theme when page loads
if (savedTheme === "light") {

    document.body.classList.add("light-mode");

}

// Update button text
function updateThemeButton() {

    if (!themeToggle) return;

    if (document.body.classList.contains("light-mode")) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

}

// Set correct button text on page load
updateThemeButton();

// Change theme when button is clicked
if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {

            localStorage.setItem("royalPlateTheme", "light");

        } else {

            localStorage.setItem("royalPlateTheme", "dark");

        }

        updateThemeButton();

    });

}


/* ==================================
   STEP 27 - ORDER TRACKING SYSTEM
================================== */

let trackOrderButton =
    document.getElementById("track-order-btn");

let trackingOrderInput =
    document.getElementById("tracking-order-id");

let trackingResult =
    document.getElementById("tracking-result");

function trackOrder() {

    if (!trackingOrderInput || !trackingResult) return;

    let enteredOrderId = trackingOrderInput.value.trim();

    trackingResult.innerHTML = "";

    if (enteredOrderId === "") {
        trackingResult.textContent =
            "Please enter your Order ID.";
        return;
    }

    let orders = JSON.parse(
        localStorage.getItem("royalPlateOrders")
    ) || [];

    let foundOrder = orders.find(function(order) {
        return order.orderId === enteredOrderId;
    });

    if (!foundOrder) {
        trackingResult.textContent =
            "Order not found. Please check your Order ID.";
        return;
    }

    let trackingCard = document.createElement("div");
    trackingCard.className = "tracking-card";

    let orderHeading = document.createElement("h3");
    orderHeading.textContent =
        "Order ID: " + foundOrder.orderId;

    trackingCard.appendChild(orderHeading);

    let customerInfo = document.createElement("p");
    customerInfo.textContent =
        "Customer: " + foundOrder.name;

    trackingCard.appendChild(customerInfo);

    let orderDate = document.createElement("p");
    orderDate.textContent =
        "Order Date: " + foundOrder.orderDate;

    trackingCard.appendChild(orderDate);

    let statusHeading = document.createElement("h3");
    statusHeading.textContent = "Order Progress";

    trackingCard.appendChild(statusHeading);

    let stages = [
        "Order Placed",
        "Preparing Food",
        "Out for Delivery",
        "Delivered"
    ];

    // Demo status: newly created orders start at stage 1
    let currentStage = foundOrder.statusStage || 1;

/* Display cancelled order status */

if (foundOrder.cancelled) {

    let cancelledMessage =
        document.createElement("div");

    cancelledMessage.className =
        "order-cancelled-message";

    cancelledMessage.textContent =
        "❌ This order has been cancelled.";

    trackingCard.appendChild(cancelledMessage);

    trackingResult.appendChild(trackingCard);

    return;
}

    
/* STEP 27.5 - ORDER PROGRESS BAR */

let progressContainer = document.createElement("div");
progressContainer.className = "order-progress-container";

let progressBar = document.createElement("div");
progressBar.className = "order-progress-bar";

let progressFill = document.createElement("div");
progressFill.className = "order-progress-fill";

let progressText = document.createElement("p");
progressText.className = "order-progress-text";

let progressPercentage = currentStage * 25;

progressFill.style.width = progressPercentage + "%";

progressText.textContent =
    "Order Progress: " + progressPercentage + "%";

progressBar.appendChild(progressFill);

progressContainer.appendChild(progressBar);
progressContainer.appendChild(progressText);

trackingCard.appendChild(progressContainer);

/* =====================================
   STEP 27.6 - ESTIMATED DELIVERY TIME
===================================== */

// Demo delivery estimates for each order status

let deliveryTimes = [
    "30–45 minutes",
    "20–30 minutes",
    "10–15 minutes",
    "Delivered"
];

// Get the estimated time based on order status
let estimatedTime = deliveryTimes[currentStage - 1];

// Create delivery estimate container
let deliveryEstimate = document.createElement("div");

deliveryEstimate.className = "delivery-estimate";

// Create heading
let deliveryHeading = document.createElement("h4");

deliveryHeading.textContent = "🚚 Estimated Delivery Time";

// Create estimated time text
let deliveryTimeText = document.createElement("div");

deliveryTimeText.className = "delivery-estimate-time";

deliveryTimeText.textContent = estimatedTime;

// Create information note
let deliveryNote = document.createElement("p");

deliveryNote.className = "delivery-estimate-note";

deliveryNote.textContent =
    "Demo estimate based on the current order status.";

// Add elements to the container
deliveryEstimate.appendChild(deliveryHeading);

deliveryEstimate.appendChild(deliveryTimeText);

deliveryEstimate.appendChild(deliveryNote);

// Display inside the tracking card
trackingCard.appendChild(deliveryEstimate);

/* STEP 27.7 - CANCEL ORDER BUTTON */

// Show cancellation button only for
// orders that are still at "Order Placed"

if (currentStage === 1 && !foundOrder.cancelled) {

    let cancelButton = document.createElement("button");

    cancelButton.textContent = "Cancel Order";

    cancelButton.className = "cancel-order-btn";

    cancelButton.type = "button";

cancelButton.addEventListener("click", function() {

    let confirmCancel = confirm(
        "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) {
        return;
    }

    let orders = JSON.parse(
        localStorage.getItem("royalPlateOrders")
    ) || [];

    let orderToCancel = orders.find(function(order) {
        return order.orderId === foundOrder.orderId;
    });

    if (!orderToCancel) {
        alert("Order not found.");
        return;
    }

    if (orderToCancel.cancelled) {
        alert("This order is already cancelled.");
        trackOrder();
        return;
    }

    if ((orderToCancel.statusStage || 1) !== 1) {
        alert(
            "This order can no longer be cancelled."
        );
        trackOrder();
        return;
    }

    orderToCancel.cancelled = true;

    localStorage.setItem(
        "royalPlateOrders",
        JSON.stringify(orders)
    );

    alert("Your order has been cancelled.");

    trackOrder();

});


    trackingCard.appendChild(cancelButton);

}


    stages.forEach(function(stage, index) {

        let step = document.createElement("div");
        step.className = "tracking-step";

        if (index < currentStage) {
            step.classList.add("completed");
            step.textContent = "✓ " + stage;
        } else {
            step.textContent = "○ " + stage;
        }

        trackingCard.appendChild(step);

    });

    trackingResult.appendChild(trackingCard);
}

if (trackOrderButton) {
    trackOrderButton.addEventListener("click", trackOrder);
}

/* =====================================
   STEP 27.4 - UPDATE ORDER STATUS
===================================== */

const updateStatusButton =
    document.getElementById("update-order-status-btn");

function updateOrderStatus() {

    const orderId = document
        .getElementById("admin-order-id")
        .value.trim();

    const newStatus = Number(
        document.getElementById("admin-order-status").value
    );

    const message =
        document.getElementById("admin-status-message");

    if (orderId === "") {
        message.textContent = "Please enter an Order ID.";
        return;
    }

    let orders = JSON.parse(
        localStorage.getItem("royalPlateOrders")
    ) || [];

    const order = orders.find(function(item) {
        return item.orderId === orderId;
    });

    if (!order) {
        message.textContent =
            "Order not found. Please check the Order ID.";
        return;
    }

if (order.cancelled) {
    message.textContent =
        "Cancelled orders cannot be updated.";
    return;
}


    // Save the updated status
    order.statusStage = newStatus;
   
    localStorage.setItem(
        "royalPlateOrders",
        JSON.stringify(orders)
    );
    displayCustomerDashboard();

    const statusNames = [
        "Order Placed",
        "Preparing Food",
        "Out for Delivery",
        "Delivered"
    ];

    message.textContent =
        "Order status updated to: " +
        statusNames[newStatus - 1] + " ✓";

    // Refresh tracking if the same order is displayed
    const trackingInput =
        document.getElementById("tracking-order-id");

    if (
        trackingInput &&
        trackingInput.value.trim() === orderId
    ) {
        trackOrder();
    }
}

if (updateStatusButton) {
    updateStatusButton.addEventListener(
        "click",
        updateOrderStatus
    );
}

/* =====================================
   STEP 27.8 - CUSTOMER ORDER DASHBOARD
===================================== */
// STEP 27.8.4 - CURRENT ORDER FILTER

let currentDashboardFilter = "all";
// STEP 27.8.5 - ORDER SEARCH

let currentDashboardSearch = "";

/* =====================================
   STEP 27.8.13.9 - HISTORY STATUS FILTER
===================================== */

let currentHistoryFilter = "all";

 function displayCustomerDashboard() {

    let orders = JSON.parse(
        localStorage.getItem("royalPlateOrders")
    ) || [];
   
    let totalOrders = orders.length;

    let cancelledOrders = orders.filter(function(order) {
        return order.cancelled === true;
    }).length;

    let deliveredOrders = orders.filter(function(order) {
        return !order.cancelled &&
               Number(order.statusStage || 1) === 4;
    }).length;

    let activeOrders =
        totalOrders - cancelledOrders - deliveredOrders;

/* =====================================
   STEP 27.8.13 - SPENDING HISTORY TABLE
===================================== */

// Find the table body
let spendingHistoryBody =
    document.getElementById("spending-history-body");

if (spendingHistoryBody) {

    // Clear existing table rows
    spendingHistoryBody.innerHTML = "";

    
/* =====================================
   STEP 27.8.13.6 - SEARCH SPENDING HISTORY
===================================== */

// Get search input
let historySearchInput =
    document.getElementById("spending-history-search");

// Get the search text
let historySearchText = historySearchInput
    ? historySearchInput.value.toLowerCase().trim()
    : "";

// Display newest orders first
let historyOrders = [...orders].reverse();

/* =====================================
   STEP 27.8.13.29 - DATE RANGE FILTER
===================================== */

// Get selected dates
let historyStartDate =
    document.getElementById("history-start-date").value;

let historyEndDate =
    document.getElementById("history-end-date").value;

// Convert saved order date to a local calendar date
function getOrderCalendarDate(order) {

    // Newer orders use a timestamp in their order ID
    let orderId = String(order.orderId || "");

    let timestampMatch = orderId.match(/^TRP-(\d{13})$/);

    if (timestampMatch) {

        let timestampDate =
            new Date(Number(timestampMatch[1]));

        if (!isNaN(timestampDate.getTime())) {
            return timestampDate;
        }

    }

    // Fallback for older orders
    let savedDate = new Date(order.orderDate);

    if (!isNaN(savedDate.getTime())) {
        return savedDate;
    }

    return null;
}

// Apply selected date range
historyOrders = historyOrders.filter(function(order) {

    let orderDate = getOrderCalendarDate(order);

    if (!orderDate) {
        return !historyStartDate && !historyEndDate;
    }

    let year = orderDate.getFullYear();

    let month = String(
        orderDate.getMonth() + 1
    ).padStart(2, "0");

    let day = String(
        orderDate.getDate()
    ).padStart(2, "0");

    let orderDateString =
        `${year}-${month}-${day}`;

    if (
        historyStartDate &&
        orderDateString < historyStartDate
    ) {
        return false;
    }

    if (
        historyEndDate &&
        orderDateString > historyEndDate
    ) {
        return false;
    }

    return true;

});


// Filter orders based on search
historyOrders = historyOrders.filter(function(order) {

    let orderId = String(order.orderId || "")
        .toLowerCase();

    let orderDate = String(order.orderDate || "")
        .toLowerCase();

    let amount = Number(order.total || 0);

    let amountText =
        "rs. " + amount.toLocaleString("en-LK");

    let status = "";

    if (order.cancelled === true) {

        status = "cancelled";

    } else {

        let stage = Number(order.statusStage || 1);

        let statusNames = {
            1: "order placed",
            2: "preparing food",
            3: "out for delivery",
            4: "delivered"
        };

        status = statusNames[stage] || "active";

    }

    // Check whether any field matches
    return (
        orderId.includes(historySearchText) ||
        orderDate.includes(historySearchText) ||
        amountText.includes(historySearchText) ||
        String(amount).includes(historySearchText) ||
        status.includes(historySearchText)
    );

});

/* Filter Spending History by Order Status */

historyOrders = historyOrders.filter(function(order) {

    let isCancelled = order.cancelled === true;

    let stage = Number(order.statusStage || 1);

    if (currentHistoryFilter === "all") {
        return true;
    }

    if (currentHistoryFilter === "cancelled") {
        return isCancelled;
    }

    if (currentHistoryFilter === "delivered") {
        return !isCancelled && stage === 4;
    }

    if (currentHistoryFilter === "active") {
        return !isCancelled && stage >= 1 && stage <= 3;
    }

    return true;

});


/* =====================================
   STEP 27.8.13.15 - RESULTS COUNTER
===================================== */

// Get results counter element
let historyResultsCount =
    document.getElementById(
        "spending-history-results-count"
    );

// Count all saved orders
let totalHistoryOrders = orders.length;

// Count orders matching search and filters
let matchingHistoryOrders = historyOrders.length;

// Update results counter
if (historyResultsCount) {

    historyResultsCount.textContent =
        "Showing " +
        matchingHistoryOrders +
        " of " +
        totalHistoryOrders +
        " orders";

}

/* =====================================
   STEP 27.8.13.18 - SORT SPENDING HISTORY
===================================== */

// Get sorting dropdown
let historySortSelect =
    document.getElementById(
        "spending-history-sort-select"
    );

// Get selected sorting option
let selectedHistorySort = historySortSelect
    ? historySortSelect.value
    : "newest";

// Sort the filtered orders
historyOrders.sort(function(a, b) {

    // Get order amounts
    let amountA = Number(a.total) || 0;
    let amountB = Number(b.total) || 0;

    // Use order IDs for date sorting
    // Our IDs contain Date.now() timestamps
    let timeA = Number(
        String(a.orderId || "").replace("TRP-", "")
    );

    let timeB = Number(
        String(b.orderId || "").replace("TRP-", "")
    );

    // Fallback for orders without timestamp IDs
    let indexA = orders.indexOf(a);
    let indexB = orders.indexOf(b);

    if (!Number.isFinite(timeA)) {
        timeA = indexA;
    }

    if (!Number.isFinite(timeB)) {
        timeB = indexB;
    }

    // Newest orders first
    if (selectedHistorySort === "newest") {
        return timeB - timeA;
    }

    // Oldest orders first
    if (selectedHistorySort === "oldest") {
        return timeA - timeB;
    }

    // Highest amount first
    if (selectedHistorySort === "highest") {
        return amountB - amountA;
    }

    // Lowest amount first
    if (selectedHistorySort === "lowest") {
        return amountA - amountB;
    }

    return 0;

});

// Save the filtered and sorted orders
// for CSV downloading

visibleSpendingHistoryOrders = [...historyOrders];

/* =====================================
   STEP 27.8.13.38 - SPENDING COMPARISON
===================================== */

// Get comparison HTML elements
const comparisonCurrent =
    document.getElementById("comparison-current-amount");

const comparisonPrevious =
    document.getElementById("comparison-previous-amount");

const comparisonPercentage =
    document.getElementById("comparison-percentage");

const comparisonMessage =
    document.getElementById("spending-comparison-message");

// Use the selected date inputs
const comparisonStartValue =
    document.getElementById("history-start-date").value;

const comparisonEndValue =
    document.getElementById("history-end-date").value;

// Format currency
function formatComparisonMoney(amount) {

    return "Rs. " + amount.toLocaleString("en-LK", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

}

// Parse YYYY-MM-DD as a local date
function parseComparisonDate(value) {

    const parts = value.split("-").map(Number);

    return new Date(
        parts[0],
        parts[1] - 1,
        parts[2]
    );

}

// Use a date without the time
function comparisonDayNumber(date) {

    return Math.floor(
        Date.UTC(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        ) / 86400000
    );

}

// Calculate only when both dates are selected
if (comparisonStartValue && comparisonEndValue) {

    const selectedStart =
        parseComparisonDate(comparisonStartValue);

    const selectedEnd =
        parseComparisonDate(comparisonEndValue);

    const startDay =
        comparisonDayNumber(selectedStart);

    const endDay =
        comparisonDayNumber(selectedEnd);

    if (startDay > endDay) {

        comparisonCurrent.textContent = "Rs. 0.00";
        comparisonPrevious.textContent = "Rs. 0.00";
        comparisonPercentage.textContent = "N/A";

        comparisonPercentage.className = "no-change";

        comparisonMessage.textContent =
            "The From Date must not be after the To Date.";

    } else {

        // Number of days, including both dates
        const periodDays = endDay - startDay + 1;

        // Previous period has equal length
        const previousStartDay =
            startDay - periodDays;

        const previousEndDay =
            startDay - 1;

        // Use the existing status filter
        function matchesComparisonStatus(order) {

            if (order.cancelled === true) {
                return false;
            }

            const stage = Number(
                order.statusStage || 1
            );

            if (currentHistoryFilter === "cancelled") {
                return false;
            }

            if (currentHistoryFilter === "active") {
                return stage < 4;
            }

            if (currentHistoryFilter === "delivered") {
                return stage === 4;
            }

            return true;
        }

        // Calculate total for any period
        function calculatePeriodSpending(
            firstDay,
            lastDay
        ) {

            return orders.reduce(function(total, order) {

                if (!matchesComparisonStatus(order)) {
                    return total;
                }

                // Reuse date helper from Lesson 27.8.13.29
                const orderDate =
                    getOrderCalendarDate(order);

                if (!orderDate) {
                    return total;
                }

                const orderDay =
                    comparisonDayNumber(orderDate);

                if (
                    orderDay < firstDay ||
                    orderDay > lastDay
                ) {
                    return total;
                }

                // Apply the existing history search
                const searchInput =
                    document.getElementById(
                        "spending-history-search"
                    );

                const searchText = searchInput
                    ? searchInput.value.toLowerCase().trim()
                    : "";

                const stage = Number(
                    order.statusStage || 1
                );

                const statusNames = {
                    1: "Order Placed",
                    2: "Preparing Food",
                    3: "Out for Delivery",
                    4: "Delivered"
                };

                const status =
                    statusNames[stage] || "Active";

                const searchableText = [
                    order.orderId || "",
                    order.orderDate || "",
                    order.total ?? "",
                    status
                ].join(" ").toLowerCase();

                if (
                    searchText &&
                    !searchableText.includes(searchText)
                ) {
                    return total;
                }

                return total + (
                    Number(order.total) || 0
                );

            }, 0);

        }

        // Calculate both periods
        const currentTotal =
            calculatePeriodSpending(
                startDay,
                endDay
            );

        const previousTotal =
            calculatePeriodSpending(
                previousStartDay,
                previousEndDay
            );

drawSpendingComparisonChart(currentTotal, previousTotal);


        // Display amounts
        comparisonCurrent.textContent =
            formatComparisonMoney(currentTotal);

        comparisonPrevious.textContent =
            formatComparisonMoney(previousTotal);

        // Reset percentage styling
        comparisonPercentage.className = "";

        if (previousTotal === 0) {

            if (currentTotal === 0) {

                comparisonPercentage.textContent = "0%";

                comparisonPercentage.classList.add(
                    "no-change"
                );

                comparisonMessage.textContent =
                    "No spending was recorded in either period.";

            } else {

                comparisonPercentage.textContent = "New";

                comparisonPercentage.classList.add(
                    "increase"
                );

                comparisonMessage.textContent =
                    "Spending was recorded in the selected period, but not in the previous period.";

            }

        } else {

            const percentageChange =
                ((currentTotal - previousTotal) /
                    previousTotal) * 100;

            const roundedChange =
                Math.abs(percentageChange).toFixed(1);

            if (percentageChange > 0) {

                comparisonPercentage.textContent =
                    "+" + roundedChange + "%";

                comparisonPercentage.classList.add(
                    "increase"
                );

                comparisonMessage.textContent =
                    "Your spending increased by " +
                    roundedChange +
                    "% compared with the previous period.";

            } else if (percentageChange < 0) {

                comparisonPercentage.textContent =
                    "-" + roundedChange + "%";

                comparisonPercentage.classList.add(
                    "decrease"
                );

                comparisonMessage.textContent =
                    "Your spending decreased by " +
                    roundedChange +
                    "% compared with the previous period.";

            } else {

                comparisonPercentage.textContent = "0%";

                comparisonPercentage.classList.add(
                    "no-change"
                );

                comparisonMessage.textContent =
                    "Your spending remained the same.";

            }

        }

    }

} else {

    comparisonCurrent.textContent = "Rs. 0.00";
    comparisonPrevious.textContent = "Rs. 0.00";
    comparisonPercentage.textContent = "N/A";

    comparisonPercentage.className = "no-change";

    comparisonMessage.textContent =
        "Select both From Date and To Date to compare spending.";

}


/* =====================================
   STEP 27.8.13.35 - SPENDING SUMMARY
===================================== */

// Get currently displayed orders
let summaryOrders = [...visibleSpendingHistoryOrders];

// Exclude cancelled orders
let validSummaryOrders = summaryOrders.filter(function(order) {

    return order.cancelled !== true;

});

// Calculate total number of orders
let summaryOrderCount = validSummaryOrders.length;

// Calculate total spending
let summaryTotalSpent = validSummaryOrders.reduce(
    function(total, order) {

        return total + (Number(order.total) || 0);

    },
    0
);

// Calculate average order value
let summaryAverageOrder = summaryOrderCount > 0
    ? summaryTotalSpent / summaryOrderCount
    : 0;

// Get HTML elements
let dateSummaryTotal =
    document.getElementById("date-summary-total");

let dateSummaryOrders =
    document.getElementById("date-summary-orders");

let dateSummaryAverage =
    document.getElementById("date-summary-average");

// Update total spending
if (dateSummaryTotal) {

    dateSummaryTotal.textContent =
        "Rs. " + summaryTotalSpent.toLocaleString(
            "en-LK",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

}

// Update total orders
if (dateSummaryOrders) {

    dateSummaryOrders.textContent = summaryOrderCount;

}

// Update average order value
if (dateSummaryAverage) {

    dateSummaryAverage.textContent =
        "Rs. " + summaryAverageOrder.toLocaleString(
            "en-LK",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

}



    if (historyOrders.length === 0) {

        let row = document.createElement("tr");
        let cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "No spending history yet.";

        row.appendChild(cell);
        spendingHistoryBody.appendChild(row);

    } else {

        historyOrders.forEach(function(order) {

            // Create table row
            let row = document.createElement("tr");

            // Order ID
            let idCell = document.createElement("td");
            idCell.textContent = order.orderId || "N/A";

            // Order Date
            let dateCell = document.createElement("td");
            dateCell.textContent = order.orderDate || "N/A";

            // Order Amount
            let amountCell = document.createElement("td");

            let amount = Number(order.total) || 0;

            amountCell.textContent =
                "Rs. " + amount.toLocaleString("en-LK");

            // Order Status
            let statusCell = document.createElement("td");

            let statusBadge = document.createElement("span");

            statusBadge.className = "spending-status";

            if (order.cancelled === true) {

                statusBadge.textContent = "Cancelled";
                statusBadge.classList.add("cancelled");

            } else if (Number(order.statusStage || 1) === 4) {

                statusBadge.textContent = "Delivered";
                statusBadge.classList.add("delivered");

            } else {

                let stage = Number(order.statusStage || 1);

                let statusNames = {
                    1: "Order Placed",
                    2: "Preparing Food",
                    3: "Out for Delivery"
                };

                statusBadge.textContent =
                    statusNames[stage] || "Active";

                statusBadge.classList.add("active");

            }

            statusCell.appendChild(statusBadge);

            // Add cells to row
            row.appendChild(idCell);
            row.appendChild(dateCell);
            row.appendChild(amountCell);
            row.appendChild(statusCell);

            // Add row to table
            spendingHistoryBody.appendChild(row);

        });

    }

}

/* =====================================
   STEP 27.8.12 - MONTHLY SPENDING
===================================== */

// Get the current date
let today = new Date();

// Current month and year
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

// Previous month (handles January automatically)
let previousDate = new Date(currentYear, currentMonth - 1, 1);

let previousMonth = previousDate.getMonth();
let previousYear = previousDate.getFullYear();

// Spending totals
let currentMonthTotal = 0;
let previousMonthTotal = 0;

// Calculate spending from saved orders
orders.forEach(function(order) {

    // Ignore cancelled orders
    if (order.cancelled === true) {
        return;
    }

    // Convert saved order date into a Date object
    let orderDate = new Date(order.orderDate);

    // Ignore orders with invalid dates
    if (isNaN(orderDate.getTime())) {
        return;
    }

    let orderMonth = orderDate.getMonth();
    let orderYear = orderDate.getFullYear();

    let amount = Number(order.total) || 0;

    // Spending this month
    if (orderMonth === currentMonth &&
        orderYear === currentYear) {

        currentMonthTotal += amount;

    }

    // Spending last month
    if (orderMonth === previousMonth &&
        orderYear === previousYear) {

        previousMonthTotal += amount;

    }

});

// Display spending amounts
let currentSpendingElement =
    document.getElementById("current-month-spending");

let previousSpendingElement =
    document.getElementById("previous-month-spending");

if (currentSpendingElement) {

    currentSpendingElement.textContent =
        "Rs. " + currentMonthTotal.toLocaleString("en-LK");

}

if (previousSpendingElement) {

    previousSpendingElement.textContent =
        "Rs. " + previousMonthTotal.toLocaleString("en-LK");

}

// Calculate percentage change
let percentageChange = 0;
let comparisonMessage = "";

if (previousMonthTotal > 0) {

    percentageChange =
        ((currentMonthTotal - previousMonthTotal)
        / previousMonthTotal) * 100;

    if (percentageChange > 0) {

        comparisonMessage = "📈 Spending increased compared with last month.";

    } else if (percentageChange < 0) {

        comparisonMessage = "📉 Spending decreased compared with last month.";

    } else {

        comparisonMessage = "Your spending stayed the same.";

    }

} else {

    comparisonMessage =
        "No spending recorded last month for comparison.";

}

// Update percentage and message
let percentageElement =
    document.getElementById("monthly-spending-percentage");

let messageElement =
    document.getElementById("monthly-spending-message");

if (percentageElement) {

    if (previousMonthTotal === 0) {

        percentageElement.textContent = "N/A";

    } else {

        percentageElement.textContent =
            (percentageChange > 0 ? "+" : "") +
            percentageChange.toFixed(1) + "%";

    }

}

if (messageElement) {

    messageElement.textContent = comparisonMessage;

}

/* =====================================
   STEP 27.8.12.6 - UPDATE PROGRESS BARS
===================================== */

// Find progress bar elements
let currentProgressBar =
    document.getElementById("current-progress-bar");

let previousProgressBar =
    document.getElementById("previous-progress-bar");

// Find amount labels
let currentProgressAmount =
    document.getElementById("current-progress-amount");

let previousProgressAmount =
    document.getElementById("previous-progress-amount");

// Find the highest spending amount
let maximumSpending = Math.max(
    currentMonthTotal,
    previousMonthTotal,
    1
);

// Calculate progress percentages
let currentProgressPercentage =
    (currentMonthTotal / maximumSpending) * 100;

let previousProgressPercentage =
    (previousMonthTotal / maximumSpending) * 100;

// Update current month progress bar
if (currentProgressBar) {

    currentProgressBar.style.width =
        currentProgressPercentage + "%";

}

// Update previous month progress bar
if (previousProgressBar) {

    previousProgressBar.style.width =
        previousProgressPercentage + "%";

}

// Display current month amount
if (currentProgressAmount) {

    currentProgressAmount.textContent =
        "Rs. " + currentMonthTotal.toLocaleString("en-LK");

}

// Display previous month amount
if (previousProgressAmount) {

    previousProgressAmount.textContent =
        "Rs. " + previousMonthTotal.toLocaleString("en-LK");

}


    // Update customer spending chart
    drawSpendingChart();


/* =====================================
   STEP 27.8.8 - ORDER SUMMARY
===================================== */

// Exclude cancelled orders

let validOrders = orders.filter(function(order) {
    return order.cancelled !== true;
});

/* =====================================
   STEP 27.8.9 - MOST ORDERED FOOD
===================================== */

// Store food names and total quantities
let foodCounts = {};

// Count food items from non-cancelled orders
validOrders.forEach(function(order) {

    (order.products || []).forEach(function(item) {

        let foodName = item.name;
        let quantity = Number(item.quantity || 1);

        if (!foodName) return;

        if (!Number.isFinite(quantity) || quantity <= 0) {
            quantity = 1;
        }

        if (foodCounts[foodName] === undefined) {
            foodCounts[foodName] = 0;
        }

        foodCounts[foodName] += quantity;

    });

});

// Find the most frequently ordered food
let favoriteFood = "";
let highestCount = 0;

Object.keys(foodCounts).forEach(function(foodName) {

    if (foodCounts[foodName] > highestCount) {

        highestCount = foodCounts[foodName];
        favoriteFood = foodName;

    }

});

// Find HTML elements
let favoriteFoodName =
    document.getElementById("favorite-food-name");

let favoriteFoodCount =
    document.getElementById("favorite-food-count");

// Update the Favourite Food card
if (favoriteFoodName && favoriteFoodCount) {

    if (favoriteFood) {

        favoriteFoodName.textContent = favoriteFood;

        favoriteFoodCount.textContent =
            "Ordered " + highestCount + " times";

    } else {

        favoriteFoodName.textContent = "No orders yet";

        favoriteFoodCount.textContent =
            "Order something delicious!";

    }

}

/* =====================================
   STEP 27.8.10 - TOP 3 FAVOURITE FOODS
===================================== */

// Convert food counts into an array
let sortedFoods = Object.entries(foodCounts);

// Sort foods from highest to lowest quantity
sortedFoods.sort(function(a, b) {
    return b[1] - a[1];
});

// Select only the top 3 foods
let topThreeFoods = sortedFoods.slice(0, 3);

// Find the leaderboard container
let topFoodsList =
    document.getElementById("top-foods-list");

// Medal icons
let medals = ["🥇", "🥈", "🥉"];

// Display the leaderboard
if (topFoodsList) {

    // Clear previous leaderboard
    topFoodsList.innerHTML = "";

    if (topThreeFoods.length === 0) {

        topFoodsList.textContent =
            "No favourite foods yet.";

    } else {

        topThreeFoods.forEach(function(food, index) {

            let foodName = food[0];
            let orderCount = food[1];

            // Create leaderboard card
            let card = document.createElement("div");
            card.className = "top-food-card";

            // Create medal
            let medal = document.createElement("span");
            medal.className = "top-food-rank";
            medal.textContent = medals[index];

            // Create food information
            let info = document.createElement("div");
            info.className = "top-food-info";

            let name = document.createElement("h4");
            name.textContent = foodName;

            let count = document.createElement("p");
            count.textContent =
                "Ordered " + orderCount + " times";

            // Add information to card
            info.appendChild(name);
            info.appendChild(count);

            card.appendChild(medal);
            card.appendChild(info);

            // Add card to leaderboard
            topFoodsList.appendChild(card);

        });

    }

}

// Calculate total spending

let totalSpent = validOrders.reduce(function(total, order) {

    return total + (Number(order.total) || 0);

}, 0);

// Calculate average order value

let averageOrder = validOrders.length > 0
    ? totalSpent / validOrders.length
    : 0;

// Update summary cards

let totalSpentElement =
    document.getElementById("summary-total-spent");

let averageOrderElement =
    document.getElementById("summary-average-order");

if (totalSpentElement && averageOrderElement) {

    totalSpentElement.textContent =
        "LKR " + totalSpent.toLocaleString("en-LK", {
            maximumFractionDigits: 2
        });

    averageOrderElement.textContent =
        "LKR " + averageOrder.toLocaleString("en-LK", {
            maximumFractionDigits: 2
        });

}


    // Update dashboard counters

    document.getElementById(
        "dashboard-total-orders"
    ).textContent = totalOrders;

    document.getElementById(
        "dashboard-active-orders"
    ).textContent = activeOrders;

    document.getElementById(
        "dashboard-delivered-orders"
    ).textContent = deliveredOrders;

    document.getElementById(
        "dashboard-cancelled-orders"
    ).textContent = cancelledOrders;

    // Display saved orders

    let ordersList = document.getElementById(
        "dashboard-orders-list"
    );

    ordersList.innerHTML = "";

    if (orders.length === 0) {
        ordersList.textContent =
            "You have no previous orders.";
        return;
    }

    let statusNames = [
        "Order Placed",
        "Preparing Food",
        "Out for Delivery",
        "Delivered"
    ];

    
// Filter orders based on selected button



let filteredOrders = orders.filter(function(order) {

    let stage = Number(order.statusStage || 1);

    // Check order status
    let matchesStatus = false;

    if (currentDashboardFilter === "active") {
        matchesStatus = !order.cancelled && stage < 4;
    } else if (currentDashboardFilter === "delivered") {
        matchesStatus = !order.cancelled && stage === 4;
    } else if (currentDashboardFilter === "cancelled") {
        matchesStatus = order.cancelled === true;
    } else {
        matchesStatus = true;
    }

    // Check Order ID
    let matchesSearch = String(order.orderId || "")
        .toLowerCase()
        .includes(currentDashboardSearch);

    return matchesStatus && matchesSearch;

});


// Display message if no matching orders

if (filteredOrders.length === 0) {
    ordersList.textContent =
        "No orders found for this category.";
    return;
}

// Show newest matching orders first

[...filteredOrders].reverse().forEach(function(order) {

        let card = document.createElement("div");
        card.className = "dashboard-order-card";

        let heading = document.createElement("h4");
        heading.textContent = "Order ID: " + order.orderId;

        let date = document.createElement("p");
        date.textContent =
            "Date: " + (order.orderDate || "Not available");

        let amount = document.createElement("p");

        let total = Number(order.total || 0);

        amount.textContent =
            "Total: LKR " + total.toLocaleString("en-LK");

        let status = document.createElement("span");
        status.className = "dashboard-status";

        if (order.cancelled) {

            status.textContent = "Cancelled";
            status.classList.add("cancelled");

        } else {

            let stage = Number(order.statusStage || 1);

            stage = Math.max(1, Math.min(4, stage));

            status.textContent = statusNames[stage - 1];

            if (stage === 4) {
                status.classList.add("delivered");
            }
        }

        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(amount);
        card.appendChild(status);

/* =====================================
   STEP 27.8.6 - VIEW ORDER DETAILS
===================================== */

// Create View Details button

let detailsButton = document.createElement("button");

detailsButton.textContent = "View Details";

detailsButton.className = "view-order-details-btn";

detailsButton.type = "button";

// Create hidden details container

let detailsContainer = document.createElement("div");

detailsContainer.className = "order-details-container";

detailsContainer.hidden = true;

// Display payment method

let paymentInfo = document.createElement("p");

paymentInfo.textContent =
    "Payment Method: " + (order.payment || "Not available");

detailsContainer.appendChild(paymentInfo);

// Display ordered food items

let foodHeading = document.createElement("h4");

foodHeading.textContent = "Ordered Food Items";

detailsContainer.appendChild(foodHeading);

(order.products || []).forEach(function(item) {

    let foodItem = document.createElement("p");

    let quantity = Number(item.quantity || 1);

    let itemTotal = Number(item.price || 0) * quantity;

    foodItem.textContent =
        item.name + " x " + quantity +
        " - LKR " + itemTotal.toLocaleString("en-LK");

    detailsContainer.appendChild(foodItem);

});

// Toggle details when button is clicked

detailsButton.addEventListener("click", function() {

    detailsContainer.hidden = !detailsContainer.hidden;

    if (detailsContainer.hidden) {
        detailsButton.textContent = "View Details";
    } else {
        detailsButton.textContent = "Hide Details";
    }

    detailsButton.setAttribute(
        "aria-expanded",
        String(!detailsContainer.hidden)
    );

});

// Add button and details to order card

detailsButton.setAttribute("aria-expanded", "false");

card.appendChild(detailsButton);

card.appendChild(detailsContainer);

/* =====================================
   STEP 27.8.7 - REORDER BUTTON
===================================== */

// Create Reorder button

let reorderButton = document.createElement("button");

reorderButton.textContent = "🛒 Reorder";

reorderButton.className = "reorder-btn";

reorderButton.type = "button";

// Reorder button click event

reorderButton.addEventListener("click", function() {

    let products = order.products || [];

    if (products.length === 0) {
        alert("No food items found in this order.");
        return;
    }

    products.forEach(function(item) {

        let quantity = Number(item.quantity || 1);

        if (!Number.isFinite(quantity) || quantity < 1) {
            quantity = 1;
        }

        let existingItem = cart.find(function(cartItem) {
            return cartItem.name === item.name;
        });

        if (existingItem) {

            existingItem.quantity =
                (existingItem.quantity || 1) + quantity;

        } else {

            cart.push({
                name: item.name,
                price: Number(item.price),
                quantity: quantity
            });

        }

    });

    // Save and refresh cart

    saveCart();

    displayCart();

    showToast("Items added to your cart!");

});

// Add button to order card

card.appendChild(reorderButton);



        ordersList.appendChild(card);

    });
}

// Load dashboard when the page opens

if (document.getElementById("customer-dashboard")) {
    displayCustomerDashboard();
}

/* =====================================
   STEP 27.8.4 - FILTER BUTTON EVENTS
===================================== */

let dashboardFilterButtons =
    document.querySelectorAll(".dashboard-filter-btn");

dashboardFilterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected filter
        currentDashboardFilter =
            button.getAttribute("data-filter");

        // Remove active style from all buttons
        dashboardFilterButtons.forEach(function(btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        // Highlight selected button
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        // Refresh order list
        displayCustomerDashboard();

    });

});

/* =====================================
   STEP 27.8.5 - ORDER SEARCH EVENT
===================================== */

let dashboardOrderSearch =
    document.getElementById("dashboard-order-search");

if (dashboardOrderSearch) {

    dashboardOrderSearch.addEventListener("input", function() {

        currentDashboardSearch =
            dashboardOrderSearch.value.toLowerCase().trim();

        displayCustomerDashboard();

    });

}

/* =====================================
   STEP 27.8.11 - CUSTOMER SPENDING CHART
===================================== */

function drawSpendingChart() {

    // Get saved orders
    let orders = JSON.parse(
        localStorage.getItem("royalPlateOrders")
    ) || [];

    // Exclude cancelled orders
    let validOrders = orders.filter(function(order) {
        return order.cancelled !== true;
    });

    // Show the last 5 orders
    let recentOrders = validOrders.slice(-5);

    // Find canvas and message
    let canvas = document.getElementById("spending-chart");

    let emptyMessage =
        document.getElementById("spending-chart-empty");

    if (!canvas) return;

    let ctx = canvas.getContext("2d");

    if (!ctx) return;

    // Match canvas drawing size to its display size
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;

    if (width === 0 || height === 0) return;

    let ratio = window.devicePixelRatio || 1;

    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Clear the chart
    ctx.clearRect(0, 0, width, height);

    if (recentOrders.length === 0) {

        if (emptyMessage) {
            emptyMessage.textContent =
                "No spending data available yet.";
        }

        return;
    }

    if (emptyMessage) {
        emptyMessage.textContent = "";
    }

    // Read spending amounts
    let amounts = recentOrders.map(function(order) {
        return Math.max(0, Number(order.total) || 0);
    });

    let maxAmount = Math.max(...amounts, 1);

    // Chart dimensions
    let left = 48;
    let right = 12;
    let top = 35;
    let bottom = 45;

    let chartWidth = width - left - right;
    let chartHeight = height - top - bottom;

    if (chartWidth <= 0 || chartHeight <= 0) return;

    // Detect light mode
    let lightMode =
        document.body.classList.contains("light-mode");

    let textColor = lightMode ? "#333333" : "#ffffff";
    let gridColor = lightMode ? "#dddddd" : "#555555";

    // Draw horizontal grid lines
    ctx.strokeStyle = gridColor;
    ctx.fillStyle = textColor;
    ctx.font = "11px Arial";

    for (let i = 0; i <= 4; i++) {

        let y = top + (chartHeight / 4) * i;

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(width - right, y);
        ctx.stroke();

        let value = maxAmount * (1 - i / 4);

        ctx.textAlign = "right";

        ctx.fillText(
            Math.round(value).toLocaleString("en-LK"),
            left - 7,
            y + 4
        );
    }

    // Calculate bar width
    let slotWidth = chartWidth / amounts.length;
    let barWidth = Math.min(slotWidth * 0.55, 65);

    // Draw spending bars
    amounts.forEach(function(amount, index) {

        let barHeight = (amount / maxAmount) * chartHeight;

        let x = left + index * slotWidth
            + (slotWidth - barWidth) / 2;

        let y = top + chartHeight - barHeight;

        // Gold bar
        ctx.fillStyle = "#d4af37";

        ctx.fillRect(
            x,
            y,
            barWidth,
            barHeight
        );

        // Spending amount above bar
        ctx.fillStyle = textColor;
        ctx.textAlign = "center";
        ctx.font = "11px Arial";

        ctx.fillText(
            "Rs. " + amount.toLocaleString("en-LK"),
            x + barWidth / 2,
            Math.max(12, y - 8)
        );

        // Order label
        ctx.fillText(
            "Order " + (index + 1),
            x + barWidth / 2,
            height - 18
        );

    });

}

/* =====================================
   STEP 27.8.11.4 - RESPONSIVE CHART
===================================== */

// Redraw chart when browser window resizes

window.addEventListener("resize", function() {

    drawSpendingChart();

});

/* =====================================
   SPENDING HISTORY LIVE SEARCH
===================================== */

const spendingHistorySearchInput =
    document.getElementById("spending-history-search");

if (spendingHistorySearchInput) {

    spendingHistorySearchInput.addEventListener(
        "input",
        function() {

            displayCustomerDashboard();

        }
    );

}

/* =====================================
   HISTORY FILTER BUTTON EVENTS
===================================== */

const historyFilterButtons =
    document.querySelectorAll(".history-filter-btn");

historyFilterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get selected filter
        currentHistoryFilter =
            button.getAttribute("data-history-filter");

        // Remove active class from all buttons
        historyFilterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Highlight selected button
        button.classList.add("active");

        // Refresh spending history
        displayCustomerDashboard();

    });

});

/* =====================================
   STEP 27.8.13.12 - CLEAR HISTORY FILTERS
===================================== */

// Get Clear Filters button
const clearHistoryFiltersButton =
    document.getElementById(
        "clear-spending-history-filters"
    );
document.getElementById("history-start-date").value = "";
document.getElementById("history-end-date").value = "";
updateQuickDateButtons(null);
// Add click event
if (clearHistoryFiltersButton) {

    clearHistoryFiltersButton.addEventListener(
        "click",
        function() {

            // STEP 1: Clear search text
            const searchInput =
                document.getElementById(
                    "spending-history-search"
                );

            if (searchInput) {
                searchInput.value = "";
            }

            // STEP 2: Reset status filter
            currentHistoryFilter = "all";

            // STEP 3: Reset button highlights
            const filterButtons =
                document.querySelectorAll(
                    ".history-filter-btn"
                );

            filterButtons.forEach(function(button) {

                button.classList.remove("active");

                if (
                    button.getAttribute(
                        "data-history-filter"
                    ) === "all"
                ) {
                    button.classList.add("active");
                }

            });

            // STEP 4: Refresh dashboard

/* =====================================
   STEP 27.8.13.19 - RESET SORTING
===================================== */

// Get sorting dropdown
const historySortDropdown =
    document.getElementById(
        "spending-history-sort-select"
    );

// Reset sorting to Newest First
if (historySortDropdown) {

    historySortDropdown.value = "newest";

}

            displayCustomerDashboard();

        }
    );

}

/* =====================================
   SPENDING HISTORY SORT EVENT
===================================== */

const spendingHistorySortSelect =
    document.getElementById(
        "spending-history-sort-select"
    );

if (spendingHistorySortSelect) {

    spendingHistorySortSelect.addEventListener(
        "change",
        function() {

            // Refresh dashboard with selected sort
            displayCustomerDashboard();

        }
    );

}

/* =====================================
   STEP 27.8.13.22 - DOWNLOAD CSV
===================================== */

const downloadHistoryButton =
    document.getElementById(
        "download-spending-history"
    );

if (downloadHistoryButton) {

    downloadHistoryButton.addEventListener(
        "click",
        function() {

            
            
// STEP 1: Get the currently displayed orders

// Refresh the Spending History first
displayCustomerDashboard();

// Use the same filtered and sorted orders
let orders = [...visibleSpendingHistoryOrders];


            // STEP 2: Check if orders exist
            if (orders.length === 0) {

             alert("No matching orders to download!");
                return;
            }

            // STEP 3: CSV column headings
            let csvRows = [
                ["Order ID", "Order Date", "Amount (LKR)", "Status"]
            ];

            // STEP 4: Add order information
            orders.forEach(function(order) {

                let status = "";

                if (order.cancelled === true) {

                    status = "Cancelled";

                } else {

                    let stage = Number(order.statusStage || 1);

                    let statusNames = {
                        1: "Order Placed",
                        2: "Preparing Food",
                        3: "Out for Delivery",
                        4: "Delivered"
                    };

                    status = statusNames[stage] || "Active";

                }

                csvRows.push([
                    order.orderId || "N/A",
                    order.orderDate || "N/A",
                    Number(order.total) || 0,
                    status
                ]);

            });

            // STEP 5: Escape CSV values safely
            function escapeCSV(value) {

                let text = String(value);

                // Prevent spreadsheet formula execution
                if (/^[\s]*[=+\-@]/.test(text)) {
                    text = "'" + text;
                }

                return '"' +
                    text.replace(/"/g, '""') +
                    '"';

            }

            // STEP 6: Convert rows into CSV
            let csvContent = csvRows
                .map(function(row) {

                    return row.map(escapeCSV).join(",");

                })
                .join("\r\n");

            // STEP 7: Create CSV file
            let csvBlob = new Blob(
                ["\uFEFF" + csvContent],
                {
                    type: "text/csv;charset=utf-8;"
                }
            );

            // STEP 8: Create download link
            let downloadURL =
                URL.createObjectURL(csvBlob);

            let downloadLink =
                document.createElement("a");

            downloadLink.href = downloadURL;

            
const now = new Date();

const fileTimestamp =
    now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0") + "_" +
    String(now.getHours()).padStart(2, "0") + "-" +
    String(now.getMinutes()).padStart(2, "0") + "-" +
    String(now.getSeconds()).padStart(2, "0");

downloadLink.download =
    "The_Royal_Plate_Spending_Report_" +
    fileTimestamp + ".png";

               
            // STEP 9: Download file
            document.body.appendChild(downloadLink);

            downloadLink.click();

/* Show chart download success message */

const downloadMessage = document.createElement("div");

downloadMessage.textContent =
    "✅ Spending Comparison Report downloaded successfully!";

downloadMessage.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: #171717;
    color: #d4af37;
    padding: 16px 24px;
    border: 1px solid #d4af37;
    border-radius: 10px;
    font-size: 14px;
    font-weight: bold;
    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    z-index: 9999;

    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.4s ease, transform 0.4s ease;

`;

document.body.appendChild(downloadMessage);

requestAnimationFrame(function () {
    requestAnimationFrame(function () {
        downloadMessage.style.opacity = "1";
        downloadMessage.style.transform = "translateY(0)";
    });
});

setTimeout(function () {
    downloadMessage.remove();
}, 3000);


            document.body.removeChild(downloadLink);

            // STEP 10: Clean up
            setTimeout(function() {
                URL.revokeObjectURL(downloadURL);
            }, 1000);

        }
    );

}

/* =====================================
   STEP 27.8.13.26 - PRINT SPENDING HISTORY
===================================== */

const printHistoryButton =
    document.getElementById("print-spending-history");

if (printHistoryButton) {

    printHistoryButton.addEventListener("click", function() {

        // Refresh filtered and sorted orders
        displayCustomerDashboard();

        let orders = [...visibleSpendingHistoryOrders];

        if (orders.length === 0) {
            alert("No matching orders to print!");
            return;
        }

        // Escape text for safe HTML output
        function escapePrintHTML(value) {
            return String(value ?? "").replace(
                /[&<>"']/g,
                function(char) {
                    const entities = {
                        "&": "&amp;",
                        "<": "&lt;",
                        ">": "&gt;",
                        '"': "&quot;",
                        "'": "&#39;"
                    };

                    return entities[char];
                }
            );
        }

        // Convert each order into a table row
        let tableRows = orders.map(function(order) {

            let status = "";

            if (order.cancelled === true) {
                status = "Cancelled";
            } else {
                let stage = Number(order.statusStage || 1);

                let statusNames = {
                    1: "Order Placed",
                    2: "Preparing Food",
                    3: "Out for Delivery",
                    4: "Delivered"
                };

                status = statusNames[stage] || "Active";
            }

            let amount = Number(order.total) || 0;

            return `
                <tr>
                    <td>${escapePrintHTML(order.orderId || "N/A")}</td>
                    <td>${escapePrintHTML(order.orderDate || "N/A")}</td>
                    <td>Rs. ${amount.toLocaleString("en-LK")}</td>
                    <td>${escapePrintHTML(status)}</td>
                </tr>
            `;

        }).join("");

        // Calculate total of displayed orders
        let totalAmount = orders.reduce(function(sum, order) {
            return sum + (Number(order.total) || 0);
        }, 0);

        // Open a separate print window
        let printWindow = window.open("", "_blank");

        if (!printWindow) {
            alert("Please allow pop-ups to print your history.");
            return;
        }

        // Create a printable report
        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="en">

            <head>
                <meta charset="UTF-8">

                <title>The Royal Plate - Spending History</title>

                <style>
                    body {
                        font-family: Arial, sans-serif;
                        color: #222;
                        padding: 25px;
                    }

                    h1 {
                        color: #b8860b;
                        text-align: center;
                        margin-bottom: 5px;
                    }

                    h2 {
                        text-align: center;
                        font-size: 18px;
                    }

                    .report-info {
                        margin: 25px 0;
                        line-height: 1.8;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }

                    th, td {
                        border: 1px solid #cccccc;
                        padding: 12px;
                        text-align: left;
                        font-size: 12px;
                        overflow-wrap: anywhere;
                    }

                    th {
                        background-color: #d4af37;
                        color: #171717;
                    }

                    tr:nth-child(even) {
                        background-color: #f5f5f5;
                    }

                    .total {
                        margin-top: 25px;
                        text-align: right;
                        font-weight: bold;
                    }

                    .footer {
                        margin-top: 40px;
                        text-align: center;
                        color: #777;
                        font-size: 12px;
                    }

                    @media print {
                        body {
                            padding: 0;
                        }

                        thead {
                            display: table-header-group;
                        }

                        tr {
                            break-inside: avoid;
                        }
                    }
                </style>
            </head>

            <body>

                <h1>THE ROYAL PLATE</h1>

                <h2>Customer Spending History Report</h2>

                <div class="report-info">
                    <strong>Report Date:</strong>
                    ${escapePrintHTML(new Date().toLocaleString("en-LK"))}
                    <br>
                    <strong>Total Orders:</strong> ${orders.length}
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Order Date</th>
                            <th>Amount (LKR)</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>

                <div class="total">
                    Total Order Value:
                    Rs. ${totalAmount.toLocaleString("en-LK")}
                </div>

                <div class="footer">
                    Thank you for choosing THE ROYAL PLATE!
                </div>

            </body>
            </html>
        `);

        printWindow.document.close();

        // Open browser print dialog
        printWindow.focus();
        printWindow.print();

    });

}

/* =====================================
   DATE RANGE FILTER EVENT LISTENERS
===================================== */

const historyStartDateInput =
    document.getElementById("history-start-date");

const historyEndDateInput =
    document.getElementById("history-end-date");

if (historyStartDateInput && historyEndDateInput) {

    historyStartDateInput.addEventListener(
        "change",
        function() {

            displayCustomerDashboard();

        }
    );

    historyEndDateInput.addEventListener(
        "change",
        function() {

            displayCustomerDashboard();

        }
    );

}


/* =====================================
   STEP 27.8.13.32 - QUICK DATE FILTERS
===================================== */

// Get all quick date buttons
const quickDateButtons =
    document.querySelectorAll(".quick-date-btn");

// Get existing date inputs
const quickStartDate =
    document.getElementById("history-start-date");

const quickEndDate =
    document.getElementById("history-end-date");

// Format a local date as YYYY-MM-DD
function formatQuickDate(date) {

    let year = date.getFullYear();

    let month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    let day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// Update selected button appearance
function updateQuickDateButtons(selectedRange) {

document.querySelectorAll(".quick-date-btn").forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.range === selectedRange
        );

    });

}

// Handle quick date button clicks
quickDateButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let range = button.dataset.range;

        let today = new Date();

        let startDate = new Date(today);

        let endDate = new Date(today);

        if (range === "today") {

            // Today only
            startDate = new Date(today);

        } else if (range === "7days") {

            // Today and previous 6 days
            startDate.setDate(today.getDate() - 6);

        } else if (range === "30days") {

            // Today and previous 29 days
            startDate.setDate(today.getDate() - 29);

        } else if (range === "month") {

            // First day of current month
            startDate = new Date(
                today.getFullYear(),
                today.getMonth(),
                1
            );

        } else {

            return;

        }

        
// TEST: Check date inputs
console.log("Start input:", quickStartDate);
console.log("End input:", quickEndDate);

console.log("Start date:", formatQuickDate(startDate));
console.log("End date:", formatQuickDate(endDate));

// Update date inputs
if (quickStartDate && quickEndDate) {

    quickStartDate.value = formatQuickDate(startDate);
    quickEndDate.value = formatQuickDate(endDate);

    console.log("Date inputs updated successfully!");

} else {

    console.error("Date inputs not found!");

}


        // Highlight selected quick filter
        updateQuickDateButtons(range);

        // Refresh spending history
        displayCustomerDashboard();

    });

});

// Clear quick selection when dates are changed manually
[quickStartDate, quickEndDate].forEach(function(input) {

    if (input) {

        input.addEventListener("change", function() {

            updateQuickDateButtons(null);

        });

    }

});

/* =====================================
   SPENDING COMPARISON CHART
===================================== */


function drawSpendingComparisonChart(currentTotal, previousTotal) {

    const canvas = document.getElementById(
        "spending-comparison-chart"
    );

    const emptyMessage = document.getElementById(
        "comparison-chart-empty"
    );

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return;
    }

    
   canvas.style.width = "100%";
canvas.style.height = window.innerWidth <= 600 ? "350px" : "300px";

const width = canvas.clientWidth;
const height = canvas.clientHeight;

if (width === 0 || height === 0) {
    return;
}

const ratio = window.devicePixelRatio || 1;

canvas.width = Math.round(canvas.clientWidth * ratio);
canvas.height = Math.round(canvas.clientHeight * ratio);
ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
ctx.clearRect(0, 0, width, height);
    if (currentTotal == null || previousTotal == null) {

        if (emptyMessage) {
            emptyMessage.style.display = "block";
            emptyMessage.textContent =
                "Select a date range to view your chart.";
        }

        return;
    }

    if (emptyMessage) {
        emptyMessage.style.display = "none";
    }

    const values = [
        Math.max(0, Number(currentTotal) || 0),
        Math.max(0, Number(previousTotal) || 0)
    ];

    const labels = [
        "Selected Period",
        "Previous Period"
    ];

    const colors = [
    "#d4af37",
    "#a3a3a3"
];

    const lightMode = document.body.classList.contains(
        "light-mode"
    );

    const textColor = lightMode ? "#333333" : "#ffffff";
    const gridColor = lightMode ? "#dddddd" : "#555555";

    const top = 45;
    const bottom = 55;
    const left = 20;
    const right = 20;

    const chartHeight = height - top - bottom;
    const chartWidth = width - left - right;

    const maxValue = Math.max(...values, 1);

    // Draw grid lines
    ctx.strokeStyle = gridColor;
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {

        const y = top + (chartHeight / 4) * i;

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(width - right, y);
        ctx.stroke();

    }

    // Draw spending bars
    const groupWidth = chartWidth / 2;
    const barWidth = Math.min(100, groupWidth * 0.5);

    values.forEach(function(value, index) {

        const barHeight =
            (value / maxValue) * chartHeight;

        const x =
            left +
            groupWidth * index +
            (groupWidth - barWidth) / 2;

        const y =
            top + chartHeight - barHeight;

        ctx.fillStyle = colors[index];

        ctx.fillRect(x, y, barWidth, barHeight);

        ctx.fillStyle = textColor;
        ctx.textAlign = "center";
        ctx.font = "bold 12px Arial";

        ctx.fillText(
            "Rs. " + value.toLocaleString("en-LK"),
            x + barWidth / 2,
            Math.max(18, y - 10),
            Math.max(65, groupWidth - 8)
        );

        ctx.font = "12px Arial";

        ctx.fillText(
    labels[index],
    x + barWidth / 2,
    top + chartHeight + 25,
    Math.max(65, groupWidth - 8)
);

    });



}

/* =====================================
   DOWNLOAD SPENDING COMPARISON CHART
===================================== */

const downloadComparisonButton =
    document.getElementById("download-comparison-chart");

if (downloadComparisonButton) {

    downloadComparisonButton.addEventListener("click", function () {

        const canvas =
            document.getElementById("spending-comparison-chart");

        if (!canvas || canvas.width === 0 || canvas.height === 0) {
            alert("Chart is not ready yet!");
            return;
        }

/* Create a professional chart image */

const exportCanvas = document.createElement("canvas");
const exportCtx = exportCanvas.getContext("2d");

exportCanvas.width = 900;
exportCanvas.height = 560;

// Background
exportCtx.fillStyle = "#171717";
exportCtx.fillRect(0, 0, 900, 560);

// Restaurant title
exportCtx.fillStyle = "#d4af37";
exportCtx.font = "bold 32px Arial";
exportCtx.textAlign = "center";
exportCtx.fillText("THE ROYAL PLATE", 450, 55);

// Chart title
exportCtx.fillStyle = "#ffffff";
exportCtx.font = "bold 22px Arial";
exportCtx.fillText("Spending Comparison Report", 450, 95);

// Date range
const startDate =
    document.getElementById("history-start-date")?.value || "All";

const endDate =
    document.getElementById("history-end-date")?.value || "All";

exportCtx.fillStyle = "#aaaaaa";
exportCtx.font = "16px Arial";
exportCtx.fillText(
    "Date Range: " + startDate + " to " + endDate,
    450,
    130
);

// Add existing chart
exportCtx.drawImage(canvas, 60, 155, 780, 330);

// Chart legend
exportCtx.font = "16px Arial";
exportCtx.textAlign = "left";

exportCtx.fillStyle = "#d4af37";
exportCtx.fillRect(235, 510, 16, 16);

exportCtx.fillStyle = "#ffffff";
exportCtx.fillText("Selected Period", 260, 524);

exportCtx.fillStyle = "#a3a3a3";
exportCtx.fillRect(475, 510, 16, 16);

exportCtx.fillStyle = "#ffffff";
exportCtx.fillText("Previous Period", 500, 524);

/* Add report generation date and time */

const generatedAt = new Date().toLocaleString("en-LK", {
    dateStyle: "medium",
    timeStyle: "short"
});

exportCtx.fillStyle = "#aaaaaa";
exportCtx.font = "13px Arial";
exportCtx.textAlign = "right";

exportCtx.fillText(
    "Generated: " + generatedAt,
    870,
    545
);

// Export image
const imageURL = exportCanvas.toDataURL("image/png");


        const downloadLink = document.createElement("a");

        downloadLink.href = imageURL;

        downloadLink.download =
            "The_Royal_Plate_Spending_Comparison.png";

        document.body.appendChild(downloadLink);

        downloadLink.click();
        alert("Chart notification code reached!");

/* Spending Chart Download Notification */

/* Remove any previous chart notification */

const existingChartMessage =
    document.getElementById("chart-download-notification");

if (existingChartMessage) {
    existingChartMessage.remove();
}

const chartMessage = document.createElement("div");

/* Screen reader accessibility */

chartMessage.setAttribute("role", "status");

chartMessage.setAttribute("aria-live", "polite");

chartMessage.setAttribute("aria-atomic", "true");

chartMessage.id = "chart-download-notification";


chartMessage.textContent =
    "✅ Spending Comparison Report downloaded successfully!";

chartMessage.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;

left: 30px;
max-width: 380px;
box-sizing: border-box;
margin-left: auto;
text-align: center;
line-height: 1.5;

    background: #171717;
    color: #d4af37;
    padding: 16px 24px;
    border: 1px solid #d4af37;
    border-radius: 10px;
    font-size: 14px;
    font-weight: bold;
    box-shadow: 0 5px 20px rgba(0,0,0,0.3);
    z-index: 9999;
    
opacity: 1;
transform: translateY(20px);
transition: opacity 0.4s ease, transform 0.4s ease;


`;

/* Add close button to chart notification */

const closeChartMessage = document.createElement("button");

closeChartMessage.textContent = "×";

closeChartMessage.setAttribute(
    "aria-label",
    "Close notification"
);

closeChartMessage.style.cssText = `
    background: transparent;
    border: none;
    color: #d4af37;
    font-size: 24px;
    font-weight: bold;
    cursor: pointer;
    margin-left: 15px;
    vertical-align: middle;
`;
/* Accessible close button */

closeChartMessage.title = "Close notification";

closeChartMessage.addEventListener("focus", function () {
    closeChartMessage.style.outline = "2px solid #d4af37";
    closeChartMessage.style.outlineOffset = "3px";
});

closeChartMessage.addEventListener("blur", function () {
    closeChartMessage.style.outline = "none";
});

closeChartMessage.addEventListener("click", function () {
    chartMessage.remove();
});

chartMessage.appendChild(closeChartMessage);

/* Close chart notification with Escape key */

function closeChartNotificationOnEscape(event) {
    
if (event.key === "Escape") {

    clearTimeout(notificationTimer);

    chartMessage.style.opacity = "0";
    chartMessage.style.transform = "translateY(20px)";

    document.removeEventListener(
        "keydown",
        closeChartNotificationOnEscape
    );

    setTimeout(function () {
        chartMessage.remove();
    }, 400);

}




document.addEventListener(
    "keydown",
    closeChartNotificationOnEscape
);

/* Notification countdown progress bar */

const progressBar = document.createElement("div");

progressBar.style.cssText = `
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: #d4af37;
    border-radius: 0 0 10px 10px;
    transform-origin: left;
   
animation: chartProgress 3s linear forwards;
animation-play-state: running;

`;

if (!document.getElementById("chart-progress-style")) {
    const progressStyle = document.createElement("style");

    progressStyle.id = "chart-progress-style";

    progressStyle.textContent = `
        @keyframes chartProgress {
            from { transform: scaleX(1); }
            to { transform: scaleX(0); }
        }
    `;

    document.head.appendChild(progressStyle);
}

chartMessage.style.overflow = "hidden";
chartMessage.appendChild(progressBar);

/* Pause progress bar on hover */

chartMessage.addEventListener("mouseenter", function () {
    progressBar.style.animationPlayState = "paused";
});

chartMessage.addEventListener("mouseleave", function () {
    progressBar.style.animationPlayState = "running";
});

/* Match notification to website theme */

const isLightMode =
    document.body.classList.contains("light-mode");

if (isLightMode) {

    chartMessage.style.background = "#ffffff";
    chartMessage.style.color = "#8b6914";
    chartMessage.style.borderColor = "#d4af37";

    closeChartMessage.style.color = "#8b6914";

} else {

    chartMessage.style.background = "#171717";
    chartMessage.style.color = "#d4af37";
    chartMessage.style.borderColor = "#d4af37";

    closeChartMessage.style.color = "#d4af37";

}
alert("Notification is ready to display!");
document.body.appendChild(chartMessage);

requestAnimationFrame(function () {
    requestAnimationFrame(function () {
        chartMessage.style.opacity = "1";
        chartMessage.style.transform = "translateY(0)";
    });
});




/* Pause notification countdown on hover */

let remainingTime = 3000;
let timerStartedAt = Date.now();
let notificationTimer;

function hideChartNotification() {
    chartMessage.style.opacity = "0";
    chartMessage.style.transform = "translateY(20px)";

   
setTimeout(function () {

    chartMessage.remove();

    document.removeEventListener(
        "keydown",
        closeChartNotificationOnEscape
    );

}, 400);

}

function startChartNotificationTimer() {
    timerStartedAt = Date.now();

    notificationTimer = setTimeout(function () {
        hideChartNotification();
    }, remainingTime);
}

chartMessage.addEventListener("mouseenter", function () {
    clearTimeout(notificationTimer);

    remainingTime -= Date.now() - timerStartedAt;
    remainingTime = Math.max(0, remainingTime);
});

chartMessage.addEventListener("mouseleave", function () {
    startChartNotificationTimer();
});

startChartNotificationTimer();


        document.body.removeChild(downloadLink);

}

    });    

}

/* CUSTOMER FEEDBACK SYSTEM */

const feedbackForm = document.getElementById("feedback-form");
const feedbackList = document.getElementById("feedback-list");

// Load previously saved reviews
let customerReviews = JSON.parse(
    localStorage.getItem("royalPlateReviews") || "[]"
);

// Display reviews

/* CALCULATE AVERAGE CUSTOMER RATING */

/* CUSTOMER RATING BREAKDOWN */

/* CUSTOMER REVIEW STATISTICS DASHBOARD */

function updateReviewStatistics() {

    const totalReviewsElement =
        document.getElementById("stat-total-reviews");

    const averageRatingElement =
        document.getElementById("stat-average-rating");

    const fiveStarsElement =
        document.getElementById("stat-five-stars");

    if (!totalReviewsElement ||
        !averageRatingElement ||
        !fiveStarsElement) return;

    // Calculate total reviews
    const total = customerReviews.length;

    // Calculate total stars
    const totalStars = customerReviews.reduce(function(sum, review) {
        return sum + Number(review.rating);
    }, 0);

    // Calculate average rating
    const average = total > 0 ? totalStars / total : 0;

    // Count 5-star reviews
    const fiveStarCount = customerReviews.filter(function(review) {
        return Number(review.rating) === 5;
    }).length;

    // Display statistics
    totalReviewsElement.textContent = total;

    averageRatingElement.textContent = average.toFixed(1);

    fiveStarsElement.textContent = fiveStarCount;
}

function updateRatingBreakdown() {

    const ratingBars = document.getElementById("rating-bars");

    if (!ratingBars) return;

    ratingBars.innerHTML = "";

    const total = customerReviews.length;

    for (let stars = 5; stars >= 1; stars--) {

        const count = customerReviews.filter(function(review) {
            return Number(review.rating) === stars;
        }).length;

        const percentage = total > 0
            ? (count / total) * 100
            : 0;

        const row = document.createElement("div");
        row.className = "rating-row";

        const label = document.createElement("span");
        label.textContent = stars + " ⭐";

        const barBackground = document.createElement("div");
        barBackground.className = "rating-bar-background";

        const barFill = document.createElement("div");
        barFill.className = "rating-bar-fill";
        barFill.style.width = percentage + "%";

        const number = document.createElement("span");
        number.textContent = count;

        barBackground.appendChild(barFill);
        row.append(label, barBackground, number);
        ratingBars.appendChild(row);
    }
}

function updateAverageRating() {

    const averageRatingValue =
        document.getElementById("average-rating-value");

    const totalReviews =
        document.getElementById("total-reviews");

    if (!averageRatingValue || !totalReviews) return;

    const reviewCount = customerReviews.length;

    if (reviewCount === 0) {
        averageRatingValue.textContent = "0.0 / 5";
        totalReviews.textContent = "Based on 0 reviews";
        return;
    }

    const totalStars = customerReviews.reduce(
        (sum, review) => sum + Number(review.rating),
        0
    );

    const average = totalStars / reviewCount;

    averageRatingValue.textContent =
        "⭐ " + average.toFixed(1) + " / 5";

    totalReviews.textContent =
        "Based on " + reviewCount +
        (reviewCount === 1 ? " review" : " reviews");
}

function displayReviews() {
    feedbackList.innerHTML = "";
updateAverageRating();
updateRatingBreakdown();
updateReviewStatistics();
    if (customerReviews.length === 0) {
        feedbackList.textContent = "No reviews yet. Be the first!";
        return;
    }

    
const reviewSort = document.getElementById("review-sort");

const sortType = reviewSort ? reviewSort.value : "newest";

// Create a copy so the original reviews stay unchanged

/* SEARCH CUSTOMER REVIEWS */

const reviewSearch = document.getElementById("review-search");

const searchText = reviewSearch
    ? reviewSearch.value.trim().toLowerCase()
    : "";

// Filter reviews by customer name
const sortedReviews = customerReviews.filter(function(review) {
    return review.name.toLowerCase().includes(searchText);
});


if (sortType === "highest") {
    sortedReviews.sort((a, b) => Number(b.rating) - Number(a.rating));
} else if (sortType === "lowest") {
    sortedReviews.sort((a, b) => Number(a.rating) - Number(b.rating));
}

// Display reviews in the selected order

/* NO MATCHING REVIEWS MESSAGE */

if (sortedReviews.length === 0) {
    const noResults = document.createElement("p");

    noResults.className = "no-reviews-found";
    noResults.textContent =
        "🔍 No matching reviews found. Try another name!";

    feedbackList.appendChild(noResults);
    return;
}

sortedReviews.forEach(function(review) {

        const reviewCard = document.createElement("div");
        reviewCard.className = "review-card";

        const name = document.createElement("h4");
        name.textContent = review.name;

        const stars = document.createElement("p");
        stars.textContent = "⭐".repeat(review.rating);

        const message = document.createElement("p");
        message.textContent = review.message;

        const date = document.createElement("small");
        date.textContent = review.date;

/* DELETE REVIEW BUTTON */

const deleteButton = document.createElement("button");

deleteButton.type = "button";
deleteButton.className = "delete-review-btn";

/* EDIT REVIEW BUTTON */

const editButton = document.createElement("button");

editButton.type = "button";
editButton.className = "edit-review-btn";
editButton.textContent = "✏️ Edit Review";

/* EDIT CUSTOMER REVIEW */

editButton.addEventListener("click", function() {

    // Ask for updated feedback
    const updatedMessage = prompt(
        "Edit your review:",
        review.message
    );

    // Stop if Cancel was clicked
    if (updatedMessage === null) {
        return;
    }

    if (updatedMessage.trim() === "") {
        alert("Review cannot be empty!");
        return;
    }

    // Ask for updated star rating
    const updatedRating = prompt(
        "Enter your new rating (1-5):",
        review.rating
    );

    if (updatedRating === null) {
        return;
    }

    const rating = Number(updatedRating);

    if (
        updatedRating.trim() === "" ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
    ) {
        alert("Please enter a valid rating from 1 to 5.");
        return;
    }

    // Update the review
    review.message = updatedMessage.trim();
    review.rating = rating;

/* SAVE LAST EDITED DATE AND TIME */

review.editedAt = new Date().toLocaleString("en-LK", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
});

    // Save changes
    localStorage.setItem(
        "royalPlateReviews",
        JSON.stringify(customerReviews)
    );

    // Refresh reviews and statistics
    displayReviews();

    alert("Review updated successfully! ⭐");

});


/* EDIT CUSTOMER REVIEW */

editButton.addEventListener("click", function() {

    // Ask for updated feedback
    const updatedMessage = prompt(
        "Edit your review:",
        review.message
    );

    // Stop if Cancel was clicked
    if (updatedMessage === null) {
        return;
    }

    if (updatedMessage.trim() === "") {
        alert("Review cannot be empty!");
        return;
    }

    // Ask for updated star rating
    const updatedRating = prompt(
        "Enter your new rating (1-5):",
        review.rating
    );

    if (updatedRating === null) {
        return;
    }

    const rating = Number(updatedRating);

    if (
        updatedRating.trim() === "" ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
    ) {
        alert("Please enter a valid rating from 1 to 5.");
        return;
    }

    // Update the review
    review.message = updatedMessage.trim();
    review.rating = rating;

    // Save changes
    localStorage.setItem(
        "royalPlateReviews",
        JSON.stringify(customerReviews)
    );

    // Refresh reviews and statistics
    displayReviews();

    alert("Review updated successfully! ⭐");

});

/* EDIT CUSTOMER REVIEW */

editButton.addEventListener("click", function() {

    // Ask for updated feedback
    const updatedMessage = prompt(
        "Edit your review:",
        review.message
    );

    // Stop if Cancel was clicked
    if (updatedMessage === null) {
        return;
    }

    if (updatedMessage.trim() === "") {
        alert("Review cannot be empty!");
        return;
    }

    // Ask for updated star rating
    const updatedRating = prompt(
        "Enter your new rating (1-5):",
        review.rating
    );

    if (updatedRating === null) {
        return;
    }

    const rating = Number(updatedRating);

    if (
        updatedRating.trim() === "" ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
    ) {
        alert("Please enter a valid rating from 1 to 5.");
        return;
    }

    // Update the review
    review.message = updatedMessage.trim();
    review.rating = rating;

    // Save changes
    localStorage.setItem(
        "royalPlateReviews",
        JSON.stringify(customerReviews)
    );

    // Refresh reviews and statistics
    displayReviews();

    alert("Review updated successfully! ⭐");

});

deleteButton.textContent = "🗑️ Delete Review";

/* DELETE REVIEW FUNCTION */

deleteButton.addEventListener("click", function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) {
        return;
    }

    // Find the exact review in the original array
    const reviewIndex = customerReviews.indexOf(review);

    if (reviewIndex !== -1) {

        customerReviews.splice(reviewIndex, 1);

        // Save updated reviews
        localStorage.setItem(
            "royalPlateReviews",
            JSON.stringify(customerReviews)
        );

        // Refresh reviews and statistics
        displayReviews();

        alert("Review deleted successfully! 🗑️");
    }

});


        reviewCard.append(name, stars, message, date);

/* DISPLAY ORDER MATCHED BADGE */

if (review.orderMatched === true) {

    const orderBadge = document.createElement("span");

    orderBadge.className = "order-matched-badge";

    orderBadge.textContent = "✓ Order Matched";

    reviewCard.appendChild(orderBadge);
}

/* DISPLAY LAST EDITED TIME */

if (review.editedAt) {
    const editedDate = document.createElement("p");

    editedDate.className = "review-edited-date";
    editedDate.textContent = "✏️ Last edited: " + review.editedAt;

    reviewCard.appendChild(editedDate);
}

/* REVIEW ACTION BUTTONS */

const reviewActions = document.createElement("div");
reviewActions.className = "review-actions";

reviewActions.append(editButton, deleteButton);
reviewCard.appendChild(reviewActions);

        feedbackList.appendChild(reviewCard);
    });
}



// Handle feedback submission
if (feedbackForm && feedbackList) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();
        console.log("Feedback form submitted successfully!");

        const name = document.getElementById("feedback-name").value.trim();
        const rating = Number(
            document.getElementById("feedback-rating").value
        );
        const message = document.getElementById("feedback-message").value.trim();

        if (!name || !message || rating < 1 || rating > 5) {
            alert("Please complete all feedback fields.");
            return;
        }

/* CHECK ORDER DETAILS FOR REVIEW */

const feedbackOrderId = document
    .getElementById("feedback-order-id")
    .value.trim();

const feedbackEmail = document
    .getElementById("feedback-email")
    .value.trim();

let orderMatched = false;

if (feedbackOrderId && feedbackEmail) {
    orderMatched = checkCustomerOrder(
        feedbackOrderId,
        feedbackEmail
    );
}

        
const newReview = {
    name: name,
    rating: rating,
    message: message,

    date: new Date().toLocaleString("en-LK", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    }),

    orderMatched: orderMatched
};
customerReviews.unshift(newReview);
        localStorage.setItem(
            "royalPlateReviews",
            JSON.stringify(customerReviews)
        );

        displayReviews();
        feedbackForm.reset();

/* CLEAR ORDER RESULT AFTER REVIEW SUBMISSION */

const orderCheckMessage =
    document.getElementById("feedback-order-result");

if (orderCheckMessage) {
    orderCheckMessage.textContent = "";
}

        alert("Thank you for your feedback! ⭐");
    });

    displayReviews();
}

/* REVIEW SORTING DROPDOWN */

const reviewSortDropdown = document.getElementById("review-sort");

if (reviewSortDropdown) {
    reviewSortDropdown.addEventListener("change", function() {
        displayReviews();
    });
}

/* LIVE REVIEW SEARCH */

const reviewSearchInput = document.getElementById("review-search");

if (reviewSearchInput) {
    reviewSearchInput.addEventListener("input", function() {
        displayReviews();
    });
}

/* CLEAR REVIEW SEARCH */

const clearReviewSearchButton =
    document.getElementById("clear-review-search");

if (clearReviewSearchButton && reviewSearchInput) {
    clearReviewSearchButton.addEventListener("click", function() {
        reviewSearchInput.value = "";
        displayReviews();
        reviewSearchInput.focus();
    });
}

/* DOWNLOAD CUSTOMER REVIEW STATISTICS */

const downloadReviewStatsButton =
    document.getElementById("download-review-stats");

if (downloadReviewStatsButton) {

    downloadReviewStatsButton.addEventListener("click", function() {

        const total = customerReviews.length;

        const totalStars = customerReviews.reduce(function(sum, review) {
            return sum + Number(review.rating);
        }, 0);

        const average = total > 0 ? totalStars / total : 0;

        const fiveStars = customerReviews.filter(function(review) {
            return Number(review.rating) === 5;
        }).length;

        // Prepare CSV data
        const csvData = [
            ["THE ROYAL PLATE - CUSTOMER REVIEW STATISTICS"],
            ["Statistic", "Value"],
            ["Total Reviews", total],
            ["Average Rating", average.toFixed(1)],
            ["5-Star Reviews", fiveStars],
            ["Generated On", new Date().toLocaleString("en-LK")]
        ];

        const csvContent = csvData
            .map(row => row.join(","))
            .join("\r\n");

        // Create downloadable CSV file
        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "Royal_Plate_Review_Statistics.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);

        alert("Review statistics downloaded successfully! 📊");
    });
}

/* DOWNLOAD ALL CUSTOMER REVIEWS */

const downloadAllReviewsButton =
    document.getElementById("download-all-reviews");

if (downloadAllReviewsButton) {

    downloadAllReviewsButton.addEventListener("click", function() {

        if (customerReviews.length === 0) {
            alert("No customer reviews available to download!");
            return;
        }

        // CSV headers
        const csvRows = [
            ["Customer Name", "Rating", "Feedback", "Date"]
        ];

        // Add customer reviews
        customerReviews.forEach(function(review) {
            csvRows.push([
                review.name,
                review.rating,
                review.message,
                review.date
            ]);
        });

        // Format CSV safely
        const csvContent = csvRows.map(function(row) {
            return row.map(function(value) {
                const text = String(value ?? "");
                return '"' + text.replace(/"/g, '""') + '"';
            }).join(",");
        }).join("\r\n");

        // Create CSV file
        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "Royal_Plate_Customer_Reviews.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);

        alert("Customer reviews downloaded successfully! 📥");
    });
}

/* CHECK CUSTOMER ORDER - LOCAL DEMO */

function checkCustomerOrder(orderId, email) {

    const orders = JSON.parse(
        localStorage.getItem("royalPlateOrders") || "[]"
    );

    return orders.some(function(order) {

        return (
            order.orderId === orderId.trim() &&
            String(order.email).trim().toLowerCase() ===
                email.trim().toLowerCase()
        );

    });
}

/* CHECK FEEDBACK ORDER BUTTON */

const checkFeedbackOrderButton =
    document.getElementById("check-feedback-order");

if (checkFeedbackOrderButton) {

    checkFeedbackOrderButton.addEventListener("click", function() {

        const orderId = document
            .getElementById("feedback-order-id")
            .value.trim();

        const email = document
            .getElementById("feedback-email")
            .value.trim();

        const result = document
            .getElementById("feedback-order-result");

        if (!orderId || !email) {
            result.textContent =
                "⚠️ Please enter both Order ID and email.";
            result.style.color = "#ff7777";
            return;
        }

        const matched = checkCustomerOrder(orderId, email);

        if (matched) {
            result.textContent =
                "✓ Order record matched in this browser!";
            result.style.color = "#f5d76e";
        } else {
            result.textContent =
                "✕ No matching order record found.";
            result.style.color = "#ff7777";
        }

    });
}

/* RESET ORDER CHECK RESULT WHEN DETAILS CHANGE */

const feedbackOrderIdInput =
    document.getElementById("feedback-order-id");

const feedbackEmailInput =
    document.getElementById("feedback-email");

const feedbackOrderResult =
    document.getElementById("feedback-order-result");

function clearFeedbackOrderResult() {
    if (feedbackOrderResult) {
        feedbackOrderResult.textContent = "";
    }
}

if (feedbackOrderIdInput) {
    feedbackOrderIdInput.addEventListener(
        "input",
        clearFeedbackOrderResult
    );
}

if (feedbackEmailInput) {
    feedbackEmailInput.addEventListener(
        "input",
        clearFeedbackOrderResult
    );
}

/* =====================================
   LESSON 21 - RESERVATION DATE VALIDATION
===================================== */

const reservationDateInput =
    document.getElementById("reservation-date");

if (reservationDateInput) {

    // Get today's date in local time
    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    const todayDate = `${year}-${month}-${day}`;

    // Prevent selecting past dates
    reservationDateInput.min = todayDate;

}

/* =====================================
   LESSON 21 - RESERVATION VALIDATION
===================================== */

function validateReservationDateTime(date, time) {

    if (!date || !time) {
        return "Please select a reservation date and time.";
    }

    // Combine the selected date and time
    const selectedDateTime = new Date(
        `${date}T${time}`
    );

    // Check whether the date is valid
    if (Number.isNaN(selectedDateTime.getTime())) {
        return "Please enter a valid reservation date and time.";
    }

    // Prevent past dates and times
    const currentDateTime = new Date();

    if (selectedDateTime <= currentDateTime) {
        return "Please choose a future reservation date and time.";
    }

    // Restaurant opening and closing hours
    const openingTime = "10:00";
    const closingTime = "22:00";

    if (time < openingTime || time > closingTime) {
        return "Reservations are available from 10:00 AM to 10:00 PM.";
    }

    // Check 30-minute intervals
    const minutes = selectedDateTime.getMinutes();

    if (minutes !== 0 && minutes !== 30) {
        return "Please select a 30-minute time slot.";
    }

    // Everything is valid
    return "";
}

/* =====================================
   LESSON 21 - RESERVATION FORM SUBMISSION
===================================== */

const reservationForm =
    document.getElementById("reservation-form");

if (reservationForm) {

    reservationForm.addEventListener("submit", function(event) {

        // Stop the page from refreshing
        event.preventDefault();

        // Get reservation details
        const reservationDate =
            document.getElementById("reservation-date").value;

        const reservationTime =
            document.getElementById("reservation-time").value;

        const reservationMessage =
            document.getElementById("reservation-message");

        // Validate date and time
        const errorMessage = validateReservationDateTime(
            reservationDate,
            reservationTime
        );

        if (errorMessage) {

            reservationMessage.textContent =
                "❌ " + errorMessage;

            reservationMessage.style.color = "#ff7777";

            return;
        }

        
/* SAVE RESERVATION TO LOCAL STORAGE */

// Get customer details
const reservationName = document
    .getElementById("reservation-name").value.trim();

const reservationEmail = document
    .getElementById("reservation-email").value.trim();

const reservationPhone = document
    .getElementById("reservation-phone").value.trim();

const reservationGuests = document
    .getElementById("reservation-guests").value;

const reservationSeating = document
    .getElementById("reservation-seating").value;

const reservationRequest = document
    .getElementById("reservation-request").value.trim();

// Create reservation object
const newReservation = {
    reservationId: "TRP-RES-" + Date.now(),
    name: reservationName,
    email: reservationEmail,
    phone: reservationPhone,
    date: reservationDate,
    time: reservationTime,
    guests: Number(reservationGuests),
    seating: reservationSeating,
    specialRequest: reservationRequest,
    status: "Pending",
    createdAt: new Date().toLocaleString("en-LK")
};

// Get previously saved reservations
const savedReservations = JSON.parse(
    localStorage.getItem("royalPlateReservations") || "[]"
);

/* =========================================
   LESSON 21 - PREVENT DUPLICATE RESERVATIONS
========================================= */

// Check for an existing matching reservation
const duplicateReservation = savedReservations.some(
    function(existingReservation) {

        return (
            existingReservation.phone === newReservation.phone &&
            existingReservation.date === newReservation.date &&
            existingReservation.time === newReservation.time &&
            existingReservation.status !== "Cancelled"
        );

    }
);

// Stop submission if a duplicate exists

/* =========================================
   LESSON 21 - DUPLICATE WARNING MESSAGE
========================================= */

if (duplicateReservation) {

    const reservationMessage =
        document.getElementById("reservation-message");

    if (reservationMessage) {

        reservationMessage.textContent =
            "⚠️ Duplicate reservation detected! " +
            "You already have a reservation request " +
            "for this date and time. " +
            "Please check My Reservations.";

        reservationMessage.style.color = "#ff6b6b";

reservationMessage.classList.add("reservation-error");

        reservationMessage.style.fontWeight = "600";

        reservationMessage.style.textAlign = "center";

        reservationMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        alert(
            "Duplicate reservation detected! " +
            "Please check My Reservations."
        );

    }

    return;
}


// Add the new reservation
savedReservations.push(newReservation);

// Save updated reservations
localStorage.setItem(
    "royalPlateReservations",
    JSON.stringify(savedReservations)
);

    

    // STEP 48: RESERVATION CONFIRMATION

    const confirmationBox =
        document.getElementById("reservation-confirmation");

    const confirmationDetails =
        document.getElementById("reservation-confirmation-details");

    if (confirmationBox && confirmationDetails) {

        confirmationDetails.replaceChildren();

        function addConfirmationDetail(label, value) {
            const paragraph = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = label + ": ";
            paragraph.appendChild(strong);

            paragraph.appendChild(
                document.createTextNode(String(value))
            );

            confirmationDetails.appendChild(paragraph);
        }

        addConfirmationDetail("Reservation ID", newReservation.reservationId);
        addConfirmationDetail("Customer Name", newReservation.name);
        addConfirmationDetail("Date", newReservation.date);
        addConfirmationDetail("Time", newReservation.time);
        addConfirmationDetail("Guests", newReservation.guests);
        addConfirmationDetail("Seating", newReservation.seating);
        addConfirmationDetail("Status", newReservation.status);

// STEP 51 - STORE CONFIRMATION RESERVATION ID

const confirmationCopyBtn =
    document.getElementById("copy-confirmation-id-btn");

const confirmationCopyMessage =
    document.getElementById("confirmation-copy-message");

if (confirmationCopyBtn) {
    confirmationCopyBtn.dataset.reservationId =
        newReservation.reservationId;
}

if (confirmationCopyMessage) {
    confirmationCopyMessage.textContent = "";
}

        confirmationBox.hidden = false;

        confirmationBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

    // Show success message
    // KEEP YOUR EXISTING CODE BELOW THIS LINE

// Show success message

reservationMessage.classList.remove("reservation-error");

reservationMessage.textContent =
    "✓ Reservation request saved successfully! ID: " +
    newReservation.reservationId;

reservationMessage.style.color = "#f5d76e";

// Clear form
reservationForm.reset();

/* =========================================
   LESSON 21 - RESET CHARACTER COUNTER
========================================= */

const requestCounter =
    document.getElementById("reservation-request-counter");

if (requestCounter) {

    // Reset character count
    requestCounter.textContent = "0 / 200 characters";

    // Remove warning colors
    requestCounter.classList.remove(
        "counter-warning",
        "counter-limit"
    );

}

// Update reservation cards immediately
displayReservations();

    });
}

/* =====================================
   LESSON 21 - DISPLAY SAVED RESERVATIONS
===================================== */

function displayReservations() {

    const reservationsList =
        document.getElementById("reservations-list");

    if (!reservationsList) {
        return;
    }

    // Get saved reservations
    const reservations = JSON.parse(
        localStorage.getItem("royalPlateReservations") || "[]"
    );

/* GET RESERVATION SEARCH TEXT */

const reservationSearchInput =
    document.getElementById("reservation-search");

const searchText = reservationSearchInput
    ? reservationSearchInput.value.trim().toLowerCase()
    : "";

// Filter reservations by name or ID

/* FILTER RESERVATIONS BY SEARCH AND STATUS */

const statusFilterElement =
    document.getElementById("reservation-status-filter");

const selectedStatus = statusFilterElement
    ? statusFilterElement.value
    : "All";

const filteredReservations = reservations.filter(
    function(reservation) {

        // Search by customer name or reservation ID
        const customerName = String(
            reservation.name || ""
        ).toLowerCase();

        const reservationId = String(
            reservation.reservationId || ""
        ).toLowerCase();

        const matchesSearch =
            customerName.includes(searchText) ||
            reservationId.includes(searchText);

        // Filter by reservation status
        const matchesStatus =
            selectedStatus === "All" ||
            reservation.status === selectedStatus;

        // Both conditions must match
        return matchesSearch && matchesStatus;

    }
);


    // Clear previous display
    reservationsList.innerHTML = "";

// Update dashboard statistics
updateReservationStats();


    // Show message when no reservations exist
    
/* CHECK IF ANY RESERVATIONS MATCH */

if (filteredReservations.length === 0) {

    const emptyMessage = document.createElement("p");

    emptyMessage.className = "reservation-empty-message";

    if (reservations.length === 0) {

        emptyMessage.textContent =
            "📭 No reservations have been made yet.";

    } else {

        emptyMessage.textContent =
            "🔍 No matching reservations found. " +
            "Try another name, reservation ID, or status.";

    }

    reservationsList.appendChild(emptyMessage);

    return;
}

    // Display newest reservations first
    
/* =====================================
   SORT RESERVATIONS BY CREATION TIME
===================================== */

// Get selected sorting option
const reservationSort =
    document.getElementById("reservation-sort");

const sortOrder = reservationSort
    ? reservationSort.value
    : "newest";

// Create a sorted copy of filtered reservations
const sortedReservations = [...filteredReservations];

// Sort using the timestamp in reservation ID
sortedReservations.sort(function(a, b) {

    const timeA = Number(
        String(a.reservationId || "").replace("TRP-RES-", "")
    );

    const timeB = Number(
        String(b.reservationId || "").replace("TRP-RES-", "")
    );

    if (sortOrder === "oldest") {
        return timeA - timeB;
    }

    return timeB - timeA;

});

// Display sorted reservations
sortedReservations.forEach(function(reservation) {


        const card = document.createElement("div");
        card.className = "reservation-card";

        const heading = document.createElement("h3");
        heading.textContent = "👑 Reservation Details";

        card.appendChild(heading);

        // Helper to create a detail row safely
        function addDetail(label, value) {

            const paragraph = document.createElement("p");

            const strong = document.createElement("strong");
            strong.textContent = label + ": ";

            paragraph.appendChild(strong);

            paragraph.appendChild(
                document.createTextNode(String(value ?? ""))
            );

            card.appendChild(paragraph);
        }

        addDetail("Reservation ID", reservation.reservationId);
        addDetail("Customer", reservation.name);
        addDetail("Email", reservation.email);
        addDetail("Phone", reservation.phone);
        addDetail("Date", reservation.date);
        addDetail("Time", reservation.time);
        addDetail("Guests", reservation.guests);
        addDetail("Seating", reservation.seating);

        if (reservation.specialRequest) {
            addDetail("Special Request", reservation.specialRequest);
        }

        addDetail("Requested On", reservation.createdAt);

        // Reservation status
        const status = document.createElement("span");

        
status.className = "reservation-status";

if (reservation.status === "Cancelled") {
    status.classList.add("cancelled");
} else if (reservation.status === "Pending") {
    status.classList.add("pending");
}


        status.textContent = reservation.status || "Pending";

        card.appendChild(status);
card.appendChild(status);

/* CANCEL RESERVATION BUTTON */

if (reservation.status === "Pending") {
    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.className = "cancel-reservation-btn";
    cancelButton.textContent = "❌ Cancel Reservation";

/* CANCEL RESERVATION FUNCTIONALITY */

cancelButton.addEventListener("click", function() {

    // Ask customer for confirmation
    const confirmCancel = confirm(
        "Are you sure you want to cancel this reservation?"
    );

    if (!confirmCancel) {
        return;
    }

    // Get the latest saved reservations
    const savedReservations = JSON.parse(
        localStorage.getItem("royalPlateReservations") || "[]"
    );

    // Find the reservation using its unique ID
    const reservationToCancel = savedReservations.find(
        function(item) {
            return item.reservationId === reservation.reservationId;
        }
    );

    // Make sure the reservation is still pending
    if (
        !reservationToCancel ||
        reservationToCancel.status !== "Pending"
    ) {
        alert("This reservation can no longer be cancelled.");
        displayReservations();
        return;
    }

    // Change reservation status
    reservationToCancel.status = "Cancelled";

    reservationToCancel.cancelledAt =
        new Date().toLocaleString("en-LK");

    // Save updated reservations
    localStorage.setItem(
        "royalPlateReservations",
        JSON.stringify(savedReservations)
    );

    // Update reservation cards immediately
    displayReservations();

    alert("Reservation request cancelled successfully!");

});

    card.appendChild(cancelButton);
}

/* VIEW RESERVATION DETAILS BUTTON */

const viewDetailsBtn = document.createElement("button");

viewDetailsBtn.textContent = "👁 View Details";

viewDetailsBtn.className = "view-reservation-btn";

viewDetailsBtn.type = "button";

viewDetailsBtn.dataset.reservationId =
    reservation.reservationId;

/* OPEN RESERVATION DETAILS POPUP */

viewDetailsBtn.addEventListener("click", function() {

    // Get popup elements
    const modal = document.getElementById(
        "reservation-details-modal"
    );

    const modalBody = document.getElementById(
        "reservation-modal-body"
    );

    if (!modal || !modalBody) {
        return;
    }

    // Clear previous reservation details
    modalBody.replaceChildren();

    // Create a reusable detail row
    function addDetail(label, value) {

        const paragraph = document.createElement("p");

        const strong = document.createElement("strong");
        strong.textContent = label + ": ";

        const detailText = document.createTextNode(
            String(value ?? "Not provided")
        );

        paragraph.appendChild(strong);
        paragraph.appendChild(detailText);

        modalBody.appendChild(paragraph);
    }

    // Display reservation information
    addDetail("Reservation ID", reservation.reservationId);
    addDetail("Customer Name", reservation.name);
    addDetail("Email", reservation.email);
    addDetail("Phone", reservation.phone);
    addDetail("Date", reservation.date);
    addDetail("Time", reservation.time);
    addDetail("Guests", reservation.guests);
    addDetail("Seating", reservation.seating);
    addDetail(
        "Special Request",
        reservation.specialRequest || "None"
    );
    addDetail("Status", reservation.status);
    addDetail("Created At", reservation.createdAt);

    
// Remember the button that opened the popup
previousReservationFocus = viewDetailsBtn;

// Show popup
modal.hidden = false;

/* SAVE CURRENT RESERVATION ID FOR COPYING */

const copyReservationBtn =
    document.getElementById("copy-reservation-id-btn");

const copyMessage =
    document.getElementById("reservation-copy-message");

if (copyReservationBtn) {
    copyReservationBtn.dataset.reservationId =
        reservation.reservationId;
}

if (copyMessage) {
    copyMessage.textContent = "";
}

// Prevent background scrolling
document.body.style.overflow = "hidden";

    // Focus close button
    document.getElementById(
        "close-reservation-modal"
    )?.focus();

});

// Add button to reservation card
card.appendChild(viewDetailsBtn);

// Add card to the page
reservationsList.appendChild(card);
        
    });

}

// Display reservations when the page loads
displayReservations();

/* =====================================
   LESSON 21 - RESERVATION STATISTICS
===================================== */

function updateReservationStats() {

    // Get saved reservations
    const reservations = JSON.parse(
        localStorage.getItem("royalPlateReservations") || "[]"
    );

    // Count all reservations
    const total = reservations.length;

    // Count pending reservations
    const pending = reservations.filter(function(reservation) {
        return reservation.status === "Pending";
    }).length;

    // Count cancelled reservations
    const cancelled = reservations.filter(function(reservation) {
        return reservation.status === "Cancelled";
    }).length;

    // Get dashboard elements
    const totalElement =
        document.getElementById("total-reservations");

    const pendingElement =
        document.getElementById("pending-reservations");

    const cancelledElement =
        document.getElementById("cancelled-reservations");

    // Update dashboard
    if (totalElement) {
        totalElement.textContent = total;
    }

    if (pendingElement) {
        pendingElement.textContent = pending;
    }

    if (cancelledElement) {
        cancelledElement.textContent = cancelled;
    }
}

// Update statistics when the page loads
updateReservationStats();

/* =====================================
   LESSON 21 - LIVE RESERVATION SEARCH
===================================== */

const reservationSearchBox =
    document.getElementById("reservation-search");

if (reservationSearchBox) {

    reservationSearchBox.addEventListener(
        "input",
        function() {

            // Update results as the user types
            displayReservations();

        }
    );
}

/* =====================================
   LESSON 21 - LIVE RESERVATION STATUS FILTER
===================================== */

const reservationStatusFilter =
    document.getElementById("reservation-status-filter");

if (reservationStatusFilter) {

    reservationStatusFilter.addEventListener(
        "change",
        function() {

            // Update reservation cards instantly
            displayReservations();

        }
    );
}

/* =====================================
   LESSON 21 - CLEAR RESERVATION FILTERS
===================================== */

const clearReservationFiltersBtn =
    document.getElementById("clear-reservation-filters");

if (clearReservationFiltersBtn) {

    clearReservationFiltersBtn.addEventListener(
        "click",
        function() {

            // Get reservation search input
            const searchInput =
                document.getElementById("reservation-search");

            // Get reservation status dropdown
            const statusFilter =
                document.getElementById("reservation-status-filter");

            // Clear search text
            if (searchInput) {
                searchInput.value = "";
            }

            // Reset status to All
            if (statusFilter) {
                statusFilter.value = "All";
            }

            // Refresh reservation cards
            displayReservations();

        }
    );

}

/* =====================================
   LESSON 21 - LIVE RESERVATION SORTING
===================================== */

const reservationSortDropdown =
    document.getElementById("reservation-sort");

if (reservationSortDropdown) {

    reservationSortDropdown.addEventListener(
        "change",
        function() {

            // Refresh reservations in selected order
            displayReservations();

        }
    );

}

/* =====================================
   LESSON 21 - CLOSE RESERVATION POPUP
===================================== */

const reservationModal =
    document.getElementById("reservation-details-modal");

const closeReservationModalBtn =
    document.getElementById("close-reservation-modal");


/* =====================================
   LESSON 21 - ACCESSIBLE RESERVATION MODAL
===================================== */

// Remember which button opened the popup
let previousReservationFocus = null;

function closeReservationDetails() {

    if (!reservationModal) {
        return;
    }

    // Hide the popup
    reservationModal.hidden = true;

    // Restore page scrolling
    document.body.style.overflow = "";

    // Return focus to the View Details button
    if (
        previousReservationFocus &&
        previousReservationFocus.isConnected
    ) {
        previousReservationFocus.focus();
    }

}


// Close using X button
if (closeReservationModalBtn) {

    closeReservationModalBtn.addEventListener(
        "click",
        closeReservationDetails
    );

}

// Close by clicking outside popup
if (reservationModal) {

    reservationModal.addEventListener("click", function(event) {

        if (event.target === reservationModal) {
            closeReservationDetails();
        }

    });

}

// Close using Escape key
document.addEventListener("keydown", function(event) {

    if (
        event.key === "Escape" &&
        reservationModal &&
        !reservationModal.hidden
    ) {
        closeReservationDetails();
    }

});

/* KEEP KEYBOARD FOCUS INSIDE OPEN POPUP */

if (reservationModal) {

    reservationModal.addEventListener(
        "keydown",
        function(event) {

            if (event.key !== "Tab") {
                return;
            }

            const focusableElements =
                reservationModal.querySelectorAll(
                    'button:not([disabled]), ' +
                    'a[href], ' +
                    'input:not([disabled]), ' +
                    'select:not([disabled]), ' +
                    'textarea:not([disabled]), ' +
                    '[tabindex]:not([tabindex="-1"])'
                );

            if (focusableElements.length === 0) {
                event.preventDefault();
                return;
            }

            const firstElement = focusableElements[0];

            const lastElement =
                focusableElements[focusableElements.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {

                event.preventDefault();
                lastElement.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {

                event.preventDefault();
                firstElement.focus();

            }

        }
    );

}
/* =====================================
   LESSON 21 - PRINT RESERVATION DETAILS
===================================== */

const printReservationBtn =
    document.getElementById("print-reservation-btn");

if (printReservationBtn) {

    printReservationBtn.addEventListener(
        "click",
        function() {

            const modal =
                document.getElementById(
                    "reservation-details-modal"
                );

            if (!modal || modal.hidden) {
                return;
            }

            // Open browser print dialog
            window.print();

        }
    );

}

/* =====================================
   LESSON 21 - SAVE RESERVATION AS PDF
===================================== */

const downloadReservationBtn =
    document.getElementById("download-reservation-btn");

if (downloadReservationBtn) {

    downloadReservationBtn.addEventListener(
        "click",
        function() {

            // Check if reservation popup is open
            const modal = document.getElementById(
                "reservation-details-modal"
            );

            if (!modal || modal.hidden) {
                return;
            }

            // Open browser print dialog
            // Customer can choose Save as PDF
            window.print();

        }
    );

}


/* =====================================
   LESSON 21 - COPY RESERVATION ID
===================================== */

const copyReservationIdBtn =
    document.getElementById("copy-reservation-id-btn");

if (copyReservationIdBtn) {

    copyReservationIdBtn.addEventListener(
        "click",
        async function() {

            const reservationId =
                copyReservationIdBtn.dataset.reservationId;

            const message =
                document.getElementById(
                    "reservation-copy-message"
                );

            if (!reservationId) {
                if (message) {
                    message.textContent =
                        "Reservation ID not found.";
                }
                return;
            }

            try {

                // Copy reservation ID
                await navigator.clipboard.writeText(
                    reservationId
                );

                // Show success message
                if (message) {
                    message.textContent =
                        "✅ Reservation ID copied!";
                }

            } catch (error) {

                if (message) {
                    message.textContent =
                        "⚠️ Automatic copying is unavailable. " +
                        "Please select and copy the ID manually.";
                }

                console.error("Copy failed:", error);

            }

        }
    );

}

/* =====================================
   LESSON 21 - CONFIRMATION COPY BUTTON
===================================== */

const copyConfirmationIdBtn =
    document.getElementById("copy-confirmation-id-btn");

if (copyConfirmationIdBtn) {

    copyConfirmationIdBtn.addEventListener(
        "click",
        async function() {

            const reservationId =
                copyConfirmationIdBtn.dataset.reservationId;

            const copyMessage =
                document.getElementById(
                    "confirmation-copy-message"
                );

            if (!reservationId) {
                if (copyMessage) {
                    copyMessage.textContent =
                        "Reservation ID not found.";
                }
                return;
            }

            try {

                await navigator.clipboard.writeText(
                    reservationId
                );

                if (copyMessage) {
                    copyMessage.textContent =
                        "✅ Reservation ID copied successfully!";
                }

            } catch (error) {

                if (copyMessage) {
                    copyMessage.textContent =
                        "⚠️ Unable to copy automatically. " +
                        "Please select and copy the ID manually.";
                }

                console.error(
                    "Confirmation copy failed:",
                    error
                );

            }

        }
    );

}

/* =========================================
   LESSON 21 - PRINT CONFIRMATION SUMMARY
========================================= */

const printConfirmationBtn =
    document.getElementById("print-confirmation-btn");

if (printConfirmationBtn) {

    printConfirmationBtn.addEventListener("click", function() {

        const confirmation =
            document.getElementById("reservation-confirmation");

        if (!confirmation || confirmation.hidden) {
            alert("No reservation confirmation to print.");
            return;
        }

        // Remove any previous temporary print area
        const oldPrintArea =
            document.getElementById("confirmation-print-area");

        if (oldPrintArea) {
            oldPrintArea.remove();
        }

        // Create a temporary print area
        const printArea = document.createElement("div");

        printArea.id = "confirmation-print-area";

        const heading = document.createElement("h1");
        heading.textContent = "THE ROYAL PLATE";

        const subtitle = document.createElement("h2");
        subtitle.textContent = "Reservation Request Summary";

        const details =
            document.getElementById("reservation-confirmation-details");

        const detailsCopy = details.cloneNode(true);

        const note = document.createElement("p");
        note.textContent =
            "Status: Pending. This is a reservation request, " +
            "not a confirmed table booking.";

        printArea.appendChild(heading);
        printArea.appendChild(subtitle);
        printArea.appendChild(detailsCopy);
        printArea.appendChild(note);

        document.body.appendChild(printArea);

        window.print();

    });

}

// Remove temporary print area after printing
window.addEventListener("afterprint", function() {

    const printArea =
        document.getElementById("confirmation-print-area");

    if (printArea) {
        printArea.remove();
    }

});

/* =========================================
   LESSON 21 - DOWNLOAD CONFIRMATION AS PDF
========================================= */

const downloadConfirmationPdfBtn =
    document.getElementById(
        "download-confirmation-pdf-btn"
    );

if (downloadConfirmationPdfBtn) {

    downloadConfirmationPdfBtn.addEventListener(
        "click",
        function() {

            const confirmation =
                document.getElementById(
                    "reservation-confirmation"
                );

            const printBtn =
                document.getElementById(
                    "print-confirmation-btn"
                );

            // Check whether a confirmation exists
            if (!confirmation || confirmation.hidden) {

                alert(
                    "Please submit a reservation request first."
                );

                return;
            }

            // Reuse the existing confirmation print feature
            if (printBtn) {

                printBtn.click();

            } else {

                alert(
                    "Print Confirmation feature is unavailable."
                );

            }

        }
    );

}

/* =========================================
   LESSON 21 - CLOSE CONFIRMATION BUTTON
========================================= */

// Get the Close Confirmation button
const closeConfirmationBtn =
    document.getElementById("close-confirmation-btn");

// Add click event
if (closeConfirmationBtn) {

    closeConfirmationBtn.addEventListener(
        "click",
        function() {

            // Get confirmation summary
            const confirmationBox =
                document.getElementById(
                    "reservation-confirmation"
                );

            // Hide confirmation summary
            if (confirmationBox) {

                confirmationBox.hidden = true;

            }

        }
    );

}

/* =========================================
   LESSON 21 - AUTO CLEAR RESERVATION ERRORS
========================================= */

const reservationFormForErrors =
    document.getElementById("reservation-form");

const reservationErrorMessage =
    document.getElementById("reservation-message");

if (reservationFormForErrors && reservationErrorMessage) {

    // Detect changes to reservation form fields
    reservationFormForErrors.addEventListener(
        "input",
        function() {

            // Clear only error messages
            if (
                reservationErrorMessage.classList.contains(
                    "reservation-error"
                )
            ) {

                reservationErrorMessage.textContent = "";

                reservationErrorMessage.classList.remove(
                    "reservation-error"
                );

                reservationErrorMessage.removeAttribute("style");

            }

        }
    );

    // Also detect changes to dropdowns and date/time fields
    reservationFormForErrors.addEventListener(
        "change",
        function() {

            if (
                reservationErrorMessage.classList.contains(
                    "reservation-error"
                )
            ) {

                reservationErrorMessage.textContent = "";

                reservationErrorMessage.classList.remove(
                    "reservation-error"
                );

                reservationErrorMessage.removeAttribute("style");

            }

        }
    );

}

/* =========================================
   LESSON 21 - FIELD VALIDATION HIGHLIGHT
========================================= */

const reservationValidationForm =
    document.getElementById("reservation-form");

if (reservationValidationForm) {

    const reservationFields =
        reservationValidationForm.querySelectorAll(
            "input, select, textarea"
        );

    // Highlight invalid fields when submitting
    reservationValidationForm.addEventListener(
        "invalid",
        function(event) {

            if (event.target.matches("input, select, textarea")) {
                event.target.classList.add("field-error");
            }

        },
        true
    );

    // Remove highlighting when the field becomes valid
    reservationFields.forEach(function(field) {

        function updateFieldValidation() {

            if (field.checkValidity()) {
                field.classList.remove("field-error");
            }

        }

        field.addEventListener(
            "input",
            updateFieldValidation
        );

        field.addEventListener(
            "change",
            updateFieldValidation
        );

    });

}

/* =========================================
   LESSON 21 - FIELD ERROR MESSAGES
========================================= */

const reservationErrorForm =
    document.getElementById("reservation-form");

if (reservationErrorForm) {

    const fields = reservationErrorForm.querySelectorAll(
        "input, select, textarea"
    );

    fields.forEach(function(field) {

        // Create an error message element
        const errorMessage = document.createElement("small");

        errorMessage.className = "reservation-field-message";
        errorMessage.setAttribute("aria-live", "polite");

        // Insert message immediately after the field
        field.insertAdjacentElement("afterend", errorMessage);

        function showFieldError() {

            if (!field.validity.valid) {

                field.classList.add("field-error");

                if (field.validity.valueMissing) {

                    errorMessage.textContent =
                        "⚠️ Please fill out this field.";

                } else if (field.validity.typeMismatch) {

                    errorMessage.textContent =
                        "⚠️ Please enter a valid value.";

                
} else if (field.validity.patternMismatch) {

    if (field.id === "reservation-phone") {

        errorMessage.textContent =
            "⚠️ Please enter a valid Sri Lankan mobile number " +
            "(e.g. 0771234567 or +94771234567).";

    } else {

        errorMessage.textContent =
            "⚠️ Please check the required format.";

    }

}
 else {

                    errorMessage.textContent =
                        "⚠️ " + field.validationMessage;

                }

            } else {

                field.classList.remove("field-error");

                errorMessage.textContent = "";

            }

        }

        // Show errors after leaving a field
        field.addEventListener("blur", showFieldError);

        // Update errors when editing
        field.addEventListener("input", function() {

            if (field.classList.contains("field-error")) {
                showFieldError();
            }

        });

        field.addEventListener("change", function() {

            if (field.classList.contains("field-error")) {
                showFieldError();
            }

        });

        // Show error if the form is submitted with invalid fields
        field.addEventListener("invalid", showFieldError);

    });

}

/* =========================================
   LESSON 21 - LIVE CHARACTER COUNTER
========================================= */

// Get Special Requests textarea
const reservationRequestField =
    document.getElementById("reservation-request");

// Get character counter
const reservationRequestCounter =
    document.getElementById("reservation-request-counter");

if (reservationRequestField && reservationRequestCounter) {

    
function updateReservationCharacterCount() {

    const characterCount =
        reservationRequestField.value.length;

    reservationRequestCounter.textContent =
        characterCount + " / 200 characters";

    // Remove previous warning styles
    reservationRequestCounter.classList.remove(
        "counter-warning",
        "counter-limit"
    );

    // Show warning near the limit
    if (characterCount >= 200) {

        reservationRequestCounter.classList.add(
            "counter-limit"
        );

    } else if (characterCount >= 180) {

        reservationRequestCounter.classList.add(
            "counter-warning"
        );

    }

}


    // Update counter while typing
    reservationRequestField.addEventListener(
        "input",
        updateReservationCharacterCount
    );

    // Show correct count when page loads
    updateReservationCharacterCount();

}

/* =========================================
   LESSON 21 - CLEAR SPECIAL REQUESTS
========================================= */

// Get the Clear Special Requests button
const clearReservationRequestBtn =
    document.getElementById(
        "clear-reservation-request-btn"
    );

if (clearReservationRequestBtn) {

    clearReservationRequestBtn.addEventListener(
        "click",
        function() {

            // Get the Special Requests field
            const requestField =
                document.getElementById(
                    "reservation-request"
                );

            // Get the character counter
            const requestCounter =
                document.getElementById(
                    "reservation-request-counter"
                );

            // Clear the textarea
            if (requestField) {

                requestField.value = "";

                // Trigger existing character counter update
                requestField.dispatchEvent(
                    new Event("input", {
                        bubbles: true
                    })
                );

                requestField.focus();

            }

            // Reset the counter
            if (requestCounter) {

                requestCounter.textContent =
                    "0 / 200 characters";

                requestCounter.classList.remove(
                    "counter-warning",
                    "counter-limit"
                );

            }

        }
    );

}

/* =========================================
   LESSON 21 - RESET ENTIRE RESERVATION FORM
========================================= */


/* =========================================
   LESSON 21 - LUXURY RESET POPUP FUNCTION
========================================= */

const resetReservationFormBtn =
    document.getElementById(
        "reset-reservation-form-btn"
    );

const reservationResetModal =
    document.getElementById(
        "reservation-reset-modal"
    );

const cancelReservationReset =
    document.getElementById(
        "cancel-reservation-reset"
    );

const confirmReservationReset =
    document.getElementById(
        "confirm-reservation-reset"
    );

if (
    resetReservationFormBtn &&
    reservationResetModal &&
    cancelReservationReset &&
    confirmReservationReset
) {

    // OPEN THE CUSTOM POPUP
    resetReservationFormBtn.addEventListener(
        "click",
        function () {

// Prevent opening while popup is closing
if (
    !reservationResetModal.hidden ||
    reservationResetModal.classList.contains("is-closing")
) {
    return;
}

            reservationResetModal.hidden = false;

document.body.style.overflow = "hidden";

            reservationResetModal.setAttribute(
                "aria-hidden",
                "false"
            );

            
document.getElementById(
    "close-reservation-reset"
).focus();

        }
    );

    // CLOSE THE CUSTOM POPUP
    
/* =========================================
   LESSON 21 - SMOOTH POPUP CLOSING
========================================= */

function closeReservationResetModal() {

    // Prevent closing twice
    if (
        reservationResetModal.hidden ||
        reservationResetModal.classList.contains("is-closing")
    ) {
        return;
    }

    // Start closing animation
    reservationResetModal.classList.add("is-closing");

    // Wait for animation to finish
    setTimeout(function () {

        reservationResetModal.hidden = true;

document.body.style.overflow = "";

        reservationResetModal.setAttribute(
            "aria-hidden",
            "true"
        );

        reservationResetModal.classList.remove(
            "is-closing"
        );

        resetReservationFormBtn.focus();

   
}, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 250);

}


/* =========================================
   LESSON 21 - POPUP CLOSE BUTTON
========================================= */

// Get the popup close button
const closeReservationResetBtn =
    document.getElementById(
        "close-reservation-reset"
    );

// Close popup when X is clicked
if (closeReservationResetBtn) {

    closeReservationResetBtn.addEventListener(
        "click",
        function () {

            closeReservationResetModal();

        }
    ); 

}

    // KEEP MY DETAILS
    cancelReservationReset.addEventListener(
        "click",
        closeReservationResetModal
    );

    // CONFIRM RESET
    confirmReservationReset.addEventListener(
        "click",
        function () {

            const form =
                resetReservationFormBtn.closest("form");

            if (form) {

                // Reset form fields
                form.reset();

/* =========================================
   LESSON 21 - SHOW RESET SUCCESS MESSAGE
========================================= */

const resetSuccessMessage =
    document.getElementById(
        "reservation-reset-success"
    );



if (resetSuccessMessage) {

    // Cancel previous timers
    clearTimeout(resetSuccessMessage.fadeTimer);
    clearTimeout(resetSuccessMessage.hideTimer);

    // Show the success message
    resetSuccessMessage.hidden = false;
    resetSuccessMessage.classList.remove("fade-out");

    // Start fading after 3.5 seconds
    resetSuccessMessage.fadeTimer = setTimeout(function () {

        resetSuccessMessage.classList.add("fade-out");

    }, 3500);

    // Completely hide after 4 seconds
    resetSuccessMessage.hideTimer = setTimeout(function () {

        resetSuccessMessage.hidden = true;

    }, 4000);

}



/* =========================================
   LESSON 21 - RESET SUCCESS ANNOUNCEMENT
========================================= */

const resetAnnouncement =
    document.getElementById(
        "reservation-reset-announcement"
    );

if (resetAnnouncement) {

    // Clear any previous announcement
    resetAnnouncement.textContent = "";

    // Announce successful reset
    setTimeout(function () {

        resetAnnouncement.textContent =
            "Reservation form cleared successfully.";

    }, 100);

}

                // Reset character counter
                const requestField =
                    document.getElementById(
                        "reservation-request"
                    );

                if (requestField) {

                    requestField.dispatchEvent(
                        new Event("input", {
                            bubbles: true
                        })
                    );

                }

                // Remove validation styling
                form.querySelectorAll(
                    ".invalid, .input-error"
                ).forEach(function (field) {

                    field.classList.remove(
                        "invalid",
                        "input-error"
                    );

                });

            }

          
closeReservationResetModal();

});

    // CLOSE WHEN CLICKING OUTSIDE POPUP
    reservationResetModal.addEventListener(
        "click",
        function (event) {

            if (event.target === reservationResetModal) {
                closeReservationResetModal();
            }

        }
    );

    // CLOSE USING ESCAPE KEY
    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                !reservationResetModal.hidden
            ) {

                closeReservationResetModal();

            }

        }
    );




/* POPUP KEYBOARD NAVIGATION */


/* =========================================
   LESSON 21 - THREE BUTTON KEYBOARD NAVIGATION
========================================= */

reservationResetModal.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key !== "Tab" ||
            reservationResetModal.hidden
        ) {
            return;
        }

        const closeButton =
            document.getElementById(
                "close-reservation-reset"
            );

        const firstButton =
            closeButton || cancelReservationReset;

        const lastButton =
            confirmReservationReset;

        // Shift + Tab on first button
        if (
            event.shiftKey &&
            document.activeElement === firstButton
        ) {

            event.preventDefault();
            lastButton.focus();

        }

        // Tab on last button
        else if (
            !event.shiftKey &&
            document.activeElement === lastButton
        ) {

            event.preventDefault();
            firstButton.focus();

        }

    }
);
}

/* =========================================
   LESSON 21 - STEP 103
   HIDE RESET MESSAGE WHEN TYPING
========================================= */

const reservationResetSuccess =
    document.getElementById("reservation-reset-success");

const reservationResetForm =
    document.getElementById("reset-reservation-form-btn")
        ?.closest("form");

if (reservationResetSuccess && reservationResetForm) {

    
reservationResetForm.addEventListener("input", function () {

    if (reservationResetSuccess.hidden) {
        return;
    }

    clearTimeout(reservationResetSuccess.fadeTimer);
    clearTimeout(reservationResetSuccess.hideTimer);

    reservationResetSuccess.classList.remove("fade-out");
    reservationResetSuccess.classList.add("slide-up-exit");

    setTimeout(function () {
        reservationResetSuccess.hidden = true;
        reservationResetSuccess.classList.remove("slide-up-exit");
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300);

});
}

/* =========================================
   LESSON 22 - STEP 114
   BACK TO TOP BUTTON FUNCTIONALITY
========================================= */

const backToTopButton =
    document.getElementById("back-to-top");

if (backToTopButton) {

    backToTopButton.addEventListener("click", function () {

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth"
        });

    });

}

/* =========================================
   LESSON 22 - STEP 116
   SHOW BACK TO TOP ON SCROLL
========================================= */

if (backToTopButton) {

    
function toggleBackToTop() {

    if (window.scrollY > 300) {

        backToTopButton.classList.add("show");

        // Allow keyboard access
        backToTopButton.removeAttribute("tabindex");

    } else {

        backToTopButton.classList.remove("show");

        // Prevent keyboard focus while hidden
        backToTopButton.setAttribute("tabindex", "-1");

        // Move focus away if the button becomes hidden
        if (document.activeElement === backToTopButton) {
            backToTopButton.blur();
        }

    }

}


    window.addEventListener("scroll", toggleBackToTop, {
        passive: true
    });

    // Check scroll position when page loads
    toggleBackToTop();

}

/* =========================================
   LESSON 23 - STEP 142
   FOOTER SCROLL REVEAL
========================================= */

(function () {

    const footer = document.querySelector(".footer");

    if (!footer) return;

    // Respect reduced-motion preferences
    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        return;
    }

    // Keep footer visible if the browser
    // does not support IntersectionObserver
    if (!("IntersectionObserver" in window)) {
        return;
    }

    footer.classList.add("footer-reveal-ready");

    const footerObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    footer.classList.add(
                        "footer-reveal-visible"
                    );

                    observer.unobserve(footer);
                }

            });

        },
        {
            threshold: 0.1
        }
    );

    footerObserver.observe(footer);

})();
