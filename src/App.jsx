import { useState } from "react";
import "./App.css";
import PizzaBox from "./components/PizzaBox";
import CartPage from "./components/CartPage";

const pizzas = [
  {
    name: "Margherita",
    price: 200,
    veg: true,
    img: "https://images.unsplash.com/photo-1601924582975-7e1d02cba8d0"
  },
  {
    name: "Pepperoni",
    price: 300,
    veg: false,
    img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65"
  },
  {
    name: "Veg Supreme",
    price: 250,
    veg: true,
    img: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143"
  },
  {
    name: "BBQ Chicken",
    price: 320,
    veg: false,
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");

  const addToCart = (pizza, size, qty) => {
    const multiplier = size === "Medium" ? 1.5 : size === "Large" ? 2 : 1;
    const price = pizza.price * multiplier;

    setCart([...cart, { ...pizza, size, qty, price }]);
  };

  return (
    <>
      {/* HEADER */}
      <div className="header">
        <h1>🍕 Pizza King</h1>
        <p>FOODMYDOOR - Delivering since 2018 🚚</p>
        <button className="cart-btn" onClick={() => setPage("cart")}>
          🛒 Cart ({cart.length})
        </button>
      </div>

      {page === "home" ? (
        <div className="layout">
          {/* LEFT MENU */}
          <div className="menu">
            {pizzas.map((pizza, index) => (
              <PizzaCard key={index} pizza={pizza} addToCart={addToCart} />
            ))}
          </div>

          {/* RIGHT 3D */}
          <div className="viewer">
            <PizzaBox />
          </div>
        </div>
      ) : (
        <CartPage cart={cart} setPage={setPage} />
      )}
    </>
  );
}

function PizzaCard({ pizza, addToCart }) {
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("Small");

  return (
    <div className="card">
      <div className={pizza.veg ? "veg-dot" : "nonveg-dot"}></div>

      <h2>{pizza.name}</h2>

      <img src={pizza.img} alt="" />

      <p className="price">₹{pizza.price}</p>

      <select value={size} onChange={(e) => setSize(e.target.value)}>
        <option>Small</option>
        <option>Medium</option>
        <option>Large</option>
      </select>

      <div className="qty">
        <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <button
        className="add-btn"
        onClick={() => addToCart(pizza, size, qty)}
      >
        Add to Cart 🛒
      </button>
    </div>
  );
}

export default App;