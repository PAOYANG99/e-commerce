import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const loadCart = () => {
      const stored = JSON.parse(localStorage.getItem("cart")) || [];
      setCart(stored);
    };

    loadCart();
    window.addEventListener("cartUpdated", loadCart);
    return () => window.removeEventListener("cartUpdated", loadCart);
  }, []);

  const updateQuantity = (id, newQty) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: newQty } : item
    );
    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(updated));
    setCart(updated);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const clearCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const applyCoupon = () => {
    if (coupon.trim().toLowerCase() === "discount10") {
      setDiscount(0.1); // ลด 10%
      alert("✅ Coupon Applied: 10% off!");
    } else {
      setDiscount(0);
      alert("❌ Invalid coupon code!");
    }
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price.replace(/[^0-9.]/g, "")) * item.quantity,
    0
  );
  const total = subtotal - subtotal * discount;

  // 🧭 ส่งข้อมูลไปหน้า Checkout
  const handleProceedToCheckout = () => {
    localStorage.setItem("checkoutData", JSON.stringiy(cart));
    navigate("/checkout");
  };

  return (
    <section className="container mx-auto py-10 px-4 h-screen">
      <h2 className="text-xl font-semibold mb-8">Shopping Cart ({cart.length})</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty.</p>
      ) : (
        <>
          {/* ===== ตารางสินค้า ===== */}
          <div className="border rounded-md overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Quantity</th>
                  <th className="py-3 px-4">Subtotal</th>
                  <th className="py-3 px-4"></th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => {
                  const price = Number(item.price.replace(/[^0-9.]/g, ""));
                  const subtotal = price * item.quantity;
                  return (
                    <tr key={item.id} className="border-t hover:bg-gray-50 transition">
                      <td className="py-4 px-4 flex items-center gap-4">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-16 h-16 object-contain rounded"
                        />
                        <span className="font-medium">{item.name}</span>
                      </td>
                      <td className="py-4 px-4">${price}</td>
                      <td className="py-4 px-4">
                        <input
                          type="number"
                          min="1"
                          max="10"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(item.id, Number(e.target.value))
                          }
                          className="border border-gray-300 rounded-md px-2 py-1 w-16 text-center focus:ring-1 focus:ring-red-400 focus:outline-none"
                        />
                      </td>
                      <td className="py-4 px-4">${subtotal}</td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* ===== ปุ่มด้านล่าง ===== */}
          <div className="flex justify-between mt-6 flex-wrap gap-3">
            <Link
              to="/"
              className="border px-4 py-2 text-sm hover:bg-gray-100 rounded"
            >
              Return To Shop
            </Link>
            <button
              onClick={() => window.location.reload()}
              className="border px-4 py-2 text-sm hover:bg-gray-100 rounded"
            >
              Update Cart
            </button>
          </div>

          {/* ===== ส่วนล่าง (Coupon + Total) ===== */}
          <div className="flex justify-between mt-10 flex-wrap gap-6">
            {/* Coupon */}
            <div className="flex gap-2 w-full max-w-md">
              <input
                type="text"
                placeholder="Coupon Code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="border border-gray-300 px-4 py-2 h-10 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-red-400"
              />
              <button
                onClick={applyCoupon}
                className="bg-red-500 text-white px-6 py-2 h-10 rounded-r-md hover:bg-red-600 font-medium transition-all duration-200"
              >
                Apply Coupon
              </button>
            </div>

            {/* Summary */}
            <div className="border rounded-md p-5 w-80 shadow-sm">
              <h3 className="font-semibold mb-4 text-lg">Cart Total</h3>
              <div className="flex justify-between py-2 border-b text-sm">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between py-2 border-b text-sm">
                <span>Shipping:</span>
                <span className="text-green-600">Free</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between py-2 border-b text-green-600 text-sm">
                  <span>Discount:</span>
                  <span>-{(discount * 100).toFixed(0)}%</span>
                </div>
              )}
              <div className="flex justify-between py-2 font-semibold">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button
                onClick={handleProceedToCheckout}
                className="w-full bg-red-500 text-white py-2 rounded mt-4 hover:bg-red-600 transition-all duration-200"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
