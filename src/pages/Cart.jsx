import { useState } from "react";

export default function Cart({ cart }) {
  const [ordered, setOrdered] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cartPage">
      <h1>🛒 Your Cart</h1>

      {cart.map((item, i) => (
        <p key={i}>
          {item.name} ({item.size}) - ₹{item.price}
        </p>
      ))}

      <h2>Total: ₹{total}</h2>

      <button onClick={() => setOrdered(true)}>
        Place Order 🚀
      </button>

      {ordered && <h2>🎉 Order placed successfully!</h2>}

      <h3>📞 Call: 9876543210</h3>
    </div>
  );
}