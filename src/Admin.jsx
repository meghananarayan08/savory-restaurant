
import { useState, useEffect } from "react";
import restaurantData from "./restaurantData";
import "./Admin.css";

function Admin({ onLogout }) {
  const [menuItems, setMenuItems] = useState(() => {
  const savedItems = localStorage.getItem("savoryMenu");

  return savedItems
    ? JSON.parse(savedItems)
    : restaurantData.dishes;
});
  const [editingIndex, setEditingIndex] = useState(null);
  const [orders, setOrders] = useState(() => {
  return JSON.parse(localStorage.getItem("savoryOrders") || "[]");
});

const updateOrderStatus = (orderId, newStatus) => {
  const updatedOrders = orders.map((order) =>
    order.orderId === orderId
      ? { ...order, status: newStatus }
      : order
  );

  setOrders(updatedOrders);

  localStorage.setItem(
    "savoryOrders",
    JSON.stringify(updatedOrders)
  );
};
  useEffect(() => {
  localStorage.setItem("savoryMenu", JSON.stringify(menuItems));
}, [menuItems]);
  const [newItem, setNewItem] = useState({
  name: "",
  category: "Starters",
  price: "",
  image: "",
});
const resetMenu = () => {
  const confirmReset = window.confirm(
    "Are you sure you want to restore the original menu?"
  );

  if (confirmReset) {
    setMenuItems(restaurantData.dishes);
    localStorage.removeItem("savoryMenu");
  }
};
  const deleteItem = (index) => {
    setMenuItems(menuItems.filter((_, i) => i !== index));
  };
  const editItem = (index) => {
  setNewItem({
    ...menuItems[index],
    price: String(menuItems[index].price),
  });

  setEditingIndex(index);
};
  
const addItem = (e) => {
  e.preventDefault();

  const item = {
    ...newItem,
    price: Number(newItem.price),
  };

  if (editingIndex !== null) {
    const updatedItems = [...menuItems];
    updatedItems[editingIndex] = item;
    setMenuItems(updatedItems);
    setEditingIndex(null);
  } else {
    setMenuItems([...menuItems, item]);
  }

  setNewItem({
    name: "",
    category: "Starters",
    price: "",
    image: "",
  });
};


  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>{restaurantData.name}</h2>
        <p>Admin Dashboard</p>

        <nav>
          <a href="#overview">Overview</a>
          <a href="#manage-menu">Manage Menu</a>
          <a href="#orders">Orders</a>
        </nav>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
  <div>
    <h1>Dashboard</h1>
    <p>Welcome back, Restaurant Owner!</p>
  </div>

  <button
    type="button"
    className="logout-button"
    onClick={onLogout}
  >
    Logout
  </button>
</header>

        <section className="admin-stats" id="overview">

  <div className="stat-card">
    <h3>{menuItems.length}</h3>
    <p>Total Menu Items</p>
  </div>

  <div className="stat-card">
    <h3>{orders.length}</h3>
    <p>Total Orders</p>
  </div>

  <div className="stat-card">
    <h3>
      ₹{orders.reduce(
        (total, order) => total + Number(order.total || 0),
        0
      )}
    </h3>
    <p>Total Sales</p>
  </div>

  <div className="stat-card">
    <h3>
      {orders.filter(
        (order) => !order.status || order.status === "Pending"
      ).length}
    </h3>
    <p>Pending Orders</p>
  </div>

  <div className="stat-card">
    <h3>
      {orders.filter(
        (order) => order.status === "Completed"
      ).length}
    </h3>
    <p>Completed Orders</p>
  </div>

</section>

<section className="popular-dishes">
  <h2>Most Popular Dishes</h2>

  {Object.entries(
    orders
      .flatMap((order) => order.items || [])
      .reduce((counts, item) => {
        counts[item.name] =
          (counts[item.name] || 0) + item.quantity;

        return counts;
      }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, quantity], index) => (
      <div className="popular-dish-card" key={name}>
        <span>#{index + 1}</span>
        <strong>{name}</strong>
        <span>{quantity} sold</span>
      </div>
    ))}

  {orders.length === 0 && (
    <p>No sales data available yet.</p>
  )}
</section>

        <section className="admin-menu" id="manage-menu">
            <form className="add-menu-form" onSubmit={addItem}>
  <h3>Add New Dish</h3>

  <input
    type="text"
    placeholder="Dish Name"
    value={newItem.name}
    onChange={(e) =>
      setNewItem({ ...newItem, name: e.target.value })
    }
    required
  />

  <select
    value={newItem.category}
    onChange={(e) =>
      setNewItem({ ...newItem, category: e.target.value })
    }
  >
    <option>Starters</option>
    <option>Pasta</option>
    <option>Pizza</option>
    <option>Main Course</option>
    <option>Desserts</option>
  </select>

  <input
    type="number"
    placeholder="Price in ₹"
    value={newItem.price}
    onChange={(e) =>
      setNewItem({ ...newItem, price: e.target.value })
    }
    required
    min="1"
  />

  <input
    type="url"
    placeholder="Dish Image URL"
    value={newItem.image}
    onChange={(e) =>
      setNewItem({ ...newItem, image: e.target.value })
    }
    required
  />

  <button type="submit">
  {editingIndex !== null ? "Update Dish" : "Add Dish"}
</button>
</form>
          <div className="menu-heading">
  <h2>Manage Menu</h2>

  <button
    type="button"
    className="reset-button"
    onClick={resetMenu}
  >
    Reset Original Menu
  </button>
</div>

          {menuItems.map((item, index) => (
            <div className="admin-menu-item" key={item.name}>
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>{item.category}</p>
                <strong>₹{item.price}</strong>
              </div>

              <div className="menu-actions">
  <button
    type="button"
    className="edit-button"
    onClick={() => editItem(index)}
  >
    Edit
  </button>

  <button
    type="button"
    onClick={() => deleteItem(index)}
  >
    Delete
  </button>
</div>
            </div>
          ))}
        </section>

        <section className="admin-orders" id="orders">
  <h2>Recent Orders ({orders.length})</h2>

  {orders.length === 0 ? (
    <p>No orders available yet.</p>
  ) : (
    orders.map((order) => (
      <div className="order-card" key={order.orderId}>
        <h3>Order #{order.orderId}</h3>

        <p><strong>Customer:</strong> {order.name}</p>
        <p><strong>Phone:</strong> {order.phone}</p>
        <p><strong>Address:</strong> {order.address}</p>
        <p><strong>Payment:</strong> {order.payment}</p>

        <h4>Ordered Items</h4>

        {order.items.map((item, index) => (
          <p key={index}>
            {item.name} × {item.quantity}
          </p>
        ))}

        <strong>Total: ₹{order.total}</strong>
        <div className="order-status">
  <label>Order Status:</label>

  <select
    value={order.status || "Pending"}
    onChange={(e) =>
      updateOrderStatus(order.orderId, e.target.value)
    }
  >
    <option>Pending</option>
    <option>Accepted</option>
    <option>Preparing</option>
    <option>Ready for Pickup</option>
    <option>Completed</option>
    <option>Rejected</option>
  </select>
</div>
      </div>
    ))
  )}
</section>
      </main>
    </div>
  );
}

export default Admin;
