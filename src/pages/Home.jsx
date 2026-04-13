import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import PizzaBox from "../components/PizzaBox";

const menu = [
  { name: "Margherita", veg: true, price: 200, img: "https://images.unsplash.com/photo-1601924928376-5f3f8d2b0e59?w=400" },
  { name: "Pepperoni", veg: false, price: 300, img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400" },
  { name: "Veg Supreme", veg: true, price: 250, img: "https://images.unsplash.com/photo-1548365328-9f547fb0953a?w=400" },
  { name: "BBQ Chicken", veg: false, price: 320, img: "https://images.unsplash.com/photo-1594007654729-407eedc4fe24?w=400" },
  { name: "Paneer Pizza", veg: true, price: 270, img: "https://images.unsplash.com/photo-1620374645498-af6bd681a0bd?w=400" },
  { name: "Cheese Burst", veg: true, price: 280, img: "https://images.unsplash.com/photo-1600628422019-6e1d2d1c7f5f?w=400" },
];

export default function Home({ cart, setCart }) {
  const navigate = useNavigate();
  const [qty, setQty] = useState({});
  const [size, setSize] = useState({});

  const getPrice = (base, s) => {
    if (s === "Medium") return base * 1.5;
    if (s === "Large") return base * 2;
    return base;
  };

  const addToCart = (item) => {
    const q = qty[item.name] || 1;
    const s = size[item.name] || "Small";
    const price = getPrice(item.price, s);

    const items = Array(q).fill({
      name: item.name,
      size: s,
      price,
    });

    setCart([...cart, ...items]);
  };

  return (
    <div>
      <div className="header">
        <h1>🍕 Pizza King</h1>
        <p>FOODMYDOOR - Delivering since 2018 🚚</p>
        <button onClick={() => navigate("/cart")}>
          🛒 Cart ({cart.length})
        </button>
      </div>

      <div className="layout">
        <div className="menu">
          {menu.map((item, i) => {
            const s = size[item.name] || "Small";
            const price = getPrice(item.price, s);

            return (
              <div className="card" key={i}>
                <div className="dot" style={{ background: item.veg ? "green" : "red" }} />
                <h2>{item.name}</h2>
                <img src={item.img} />

                <p>₹{price}</p>

                <select onChange={(e) => setSize({ ...size, [item.name]: e.target.value })}>
                  <option>Small</option>
                  <option>Medium</option>
                  <option>Large</option>
                </select>

                <div className="qty">
                  <button onClick={() =>
                    setQty({ ...qty, [item.name]: Math.max(1, (qty[item.name] || 1) - 1) })
                  }>-</button>

                  <span>{qty[item.name] || 1}</span>

                  <button onClick={() =>
                    setQty({ ...qty, [item.name]: (qty[item.name] || 1) + 1 })
                  }>+</button>
                </div>

                <button onClick={() => addToCart(item)}>Add to Cart 🛒</button>
              </div>
            );
          })}

          {/* COKE */}
          <div className="card">
            <h2>🥤 Coke</h2>
            <img src="https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400" />
            <p>₹80</p>
            <button onClick={() =>
              setCart([...cart, { name: "Coke", size: "Regular", price: 80 }])
            }>
              Add Coke
            </button>
          </div>
        </div>

        <div className="three">
          <Canvas>
            <ambientLight />
            <directionalLight position={[5, 5, 5]} />
            <PizzaBox />
            <OrbitControls />
          </Canvas>
        </div>
      </div>
    </div>
  );
}