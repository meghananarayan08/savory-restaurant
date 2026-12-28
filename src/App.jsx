import "./App.css";
import { useState } from "react";
import restaurantData from "./restaurantData";

const dishes = restaurantData.dishes;

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);
  const [trackingOrderId, setTrackingOrderId] = useState("");
  const [trackedOrder, setTrackedOrder] = useState(null);
  const trackOrder = () => {
  const savedOrders = JSON.parse(
    localStorage.getItem("savoryOrders") || "[]"
  );

  const foundOrder = savedOrders.find(
    (order) =>
      order.orderId.toLowerCase() ===
      trackingOrderId.trim().toLowerCase()
  );

  setTrackedOrder(foundOrder || null);
};

const categories = [
  "All",
  "Starters",
  "Main Course",
  "Pizza",
  "Pasta",
  "Desserts",
];

  const filteredDishes =
    selectedCategory === "All"
      ? dishes
      : dishes.filter(
          (dish) => dish.category === selectedCategory
        );

  // Add dishes to cart
  const addToCart = (dish) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.name === dish.name
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.name === dish.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...dish, quantity: 1 }];
    });
  };

  // Cart item count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Cart total
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Update item quantity
  const updateQuantity = (name, change) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.name === name
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Place order
  const handlePlaceOrder = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const order = {
      orderId: "SAV" + Date.now().toString().slice(-6),
      name: formData.get("name"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      payment: formData.get("payment"),
      items: cart,
      total: cartTotal,
    };

    const existingOrders = JSON.parse(
  localStorage.getItem("savoryOrders") || "[]"
);

localStorage.setItem(
  "savoryOrders",
  JSON.stringify([...existingOrders, order])
);

setOrderConfirmation(order);
setCart([]);
setShowCheckout(false);
  };

  return (
    <div className="website">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          {restaurantData.name}
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">Our Story</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="nav-button" href="#contact">
          Book a Table
        </a>

        <a href="#cart" className="cart-link">
          🛒 Cart ({cartCount})
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">{restaurantData.eyebrow}</p>

          <h1>{restaurantData.tagline}</h1>

          <p className="hero-description">
  {restaurantData.description}
</p>

          <div className="hero-buttons">
            <a href="#menu" className="primary-button">
              Explore Menu ↗
            </a>

            <a href="#about" className="secondary-button">
              Our Story
            </a>
          </div>

          <div className="hero-note">
            <span>✳</span> Fresh ingredients. Authentic flavours.
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200"
            alt="Warm and elegant restaurant interior"
          />

          <div className="image-label">
            <span>✳</span>

            <div>
              <strong>Made fresh daily</strong>
              <small>A little taste of happiness</small>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="intro" id="about">
        <p className="eyebrow">A PLACE TO SLOW DOWN</p>

        <h2>
          More than a meal.
          <br />
          <span>It's an experience.</span>
        </h2>

        <p>
          At Savory, we believe every meal deserves a little magic.
          From fresh ingredients to thoughtfully prepared dishes,
          every detail is made to bring people together.
        </p>
      </section>

      {/* MENU SECTION */}
      <section className="menu-section" id="menu">
        <div className="section-heading">
          <div>
            <p className="eyebrow">FRESH FROM OUR KITCHEN</p>
            <h2>
              Our <span>favourites.</span>
            </h2>
          </div>

          <p>Simple ingredients. Beautiful flavours.</p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="category-filters">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`category-button ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* DISH CARDS */}
        <div className="dish-grid">
          {filteredDishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <img src={dish.image} alt={dish.name} />

              <div className="dish-info">
                <div>
                  <small>{dish.category}</small>
                  <h3>{dish.name}</h3>
                </div>

                <strong>₹{dish.price}</strong>
              </div>

              <button
                type="button"
                className="add-cart-button"
                onClick={() => addToCart(dish)}
              >
                + Add to Cart
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* CART SECTION */}
      <section className="cart-section" id="cart">
        <div className="section-heading">
          <p className="eyebrow">YOUR SELECTION</p>
          <h2>
            Your <span>Cart</span>
          </h2>
          <p>Review your delicious choices.</p>
        </div>

        {orderConfirmation ? (
          <div className="order-confirmation">
            <h2>🎉 Order Placed Successfully!</h2>

            <p>Thank you, {orderConfirmation.name}!</p>

            <div className="order-details">
              <p>
                <strong>Order ID:</strong>{" "}
                {orderConfirmation.orderId}
              </p>

              <p>
                <strong>Total Amount:</strong>{" "}
                ₹{orderConfirmation.total}
              </p>

              <p>
                <strong>Payment Method:</strong>{" "}
                {orderConfirmation.payment}
              </p>

              <p>Your demo order has been confirmed.</p>
            </div>

            <button
              type="button"
              className="checkout-button"
              onClick={() => setOrderConfirmation(null)}
            >
              Continue Browsing
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="empty-cart">
            <h3>Your cart is empty!</h3>
            <p>Add some delicious dishes from our menu.</p>

            <a href="#menu" className="primary-button">
              Explore Menu
            </a>
          </div>
        ) : (
          <div className="cart-content">
            {cart.map((item) => (
              <div className="cart-item" key={item.name}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="quantity-controls">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.name, -1)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      type="button"
                      onClick={() => updateQuantity(item.name, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}

            <div className="cart-total">
              <h3>Total: ₹{cartTotal}</h3>
            </div>

            <button
              type="button"
              className="checkout-button"
              onClick={() => setShowCheckout(true)}
            >
              Proceed to Checkout →
            </button>

            {/* CHECKOUT FORM */}
            {showCheckout && (
              <form
                className="checkout-form"
                onSubmit={handlePlaceOrder}
              >
                <h2>Complete Your Order</h2>

                <p>Enter your details for delivery.</p>

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                />

                <textarea
                  name="address"
                  placeholder="Delivery Address"
                  required
                />

                <h3>Choose Payment Method</h3>

                <select
                  name="payment"
                  defaultValue="Cash on Delivery"
                >
                  <option>Cash on Delivery</option>
                  <option>UPI (Demo)</option>
                  <option>Card (Demo)</option>
                </select>

                <button
                  type="submit"
                  className="checkout-button"
                >
                  Place Order
                </button>

                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowCheckout(false)}
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        )}
      </section>

      {/* RESERVATION / CONTACT SECTION */}
      <section className="reservation" id="contact">
        <div>
          <p className="eyebrow">YOUR TABLE IS WAITING</p>

          <h2>
            Good times are
            <br />
            better <span>together.</span>
          </h2>

          <p>
            Planning a dinner or a special celebration?
            We'd love to host you.
           <p className="restaurant-address">
  📍 {restaurantData.address}
</p>
<a
  href={`tel:${restaurantData.phone}`}
  className="phone-button"
>
  Call Restaurant
</a>

<p className="restaurant-hours">
  🕒 {restaurantData.openingHours}
</p> 
          </p>

          <a
  href={`https://wa.me/${restaurantData.whatsapp}`}
  target="_blank"
  rel="noopener noreferrer"
  className="primary-button"
>
  Contact Us on WhatsApp
</a>
        </div>
      </section>
{/* ORDER TRACKING */}
<section className="order-tracking" id="track-order">
  <h2>Track Your Order</h2>
  <p>Enter your Order ID to check your order status.</p>

  <div className="tracking-form">
    <input
      type="text"
      placeholder="Enter your Order ID"
      value={trackingOrderId}
      onChange={(e) => setTrackingOrderId(e.target.value)}
    />

    <button type="button" onClick={trackOrder}>
      Track Order
    </button>
  </div>

  {trackedOrder ? (
    <div className="tracking-result">
  <h3>Order #{trackedOrder.orderId}</h3>

  <p>
    <strong>Customer:</strong> {trackedOrder.name}
  </p>

  <p>
    <strong>Current Status:</strong>{" "}
    {trackedOrder.status || "Pending"}
  </p>

  <div className="order-progress">
    {trackedOrder.status === "Rejected" ? (
      <p className="rejected-message">
        Unfortunately, your order has been rejected.
        Please contact the restaurant.
      </p>
    ) : (
      ["Accepted", "Preparing", "Ready for Pickup", "Completed"].map(
        (step, index) => {
          const currentStep = [
            "Accepted",
            "Preparing",
            "Ready for Pickup",
            "Completed",
          ].indexOf(trackedOrder.status || "Pending");

          return (
            <div
              className={`progress-step ${
                index <= currentStep ? "completed" : ""
              }`}
              key={step}
            >
              <div className="progress-dot">
                {index <= currentStep ? "✓" : index + 1}
              </div>

              <span>{step}</span>
            </div>
          );
        }
      )
    )}
  </div>

  <p>
    <strong>Total:</strong> ₹{trackedOrder.total}
  </p>
</div>
  ) : trackingOrderId.trim() !== "" ? (
    <p>No matching order found. Please check your Order ID.</p>
  ) : null}
</section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          {restaurantData.name}
        </a>

        <p>Good food. Beautiful moments. Always.</p>

        <p>© 2026 Savory Restaurant. Demo portfolio project.</p>
      </footer>

    </div>
  );
}

export default App;
