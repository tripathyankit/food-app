export default function CartPage({ cart, setPage }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart-page">
      <h1>🛒 Your Cart</h1>

      {cart.map((item, i) => (
        <div key={i} className="cart-item">
          {item.name} ({item.size}) x {item.qty} = ₹
          {item.price * item.qty}
        </div>
      ))}

      <h2>Total: ₹{total}</h2>

      <button
        className="order-btn"
        onClick={() => alert("🎉 Order Placed Successfully!")}
      >
        Place Order 🎉
      </button>

      <p>📞 Call us: 9876543210</p>

      <button onClick={() => setPage("home")}>⬅ Back</button>
    </div>
  );
}