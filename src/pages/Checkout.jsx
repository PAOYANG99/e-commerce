import React, { useState, useEffect } from "react";

function Checkout() {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // ✅ โหลดข้อมูลตะกร้า
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  // ✅ ฟังก์ชันแปลงราคาให้เป็นตัวเลข
  const parsePrice = (price) => {
    if (!price) return 0;
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
  };

  // ✅ คำนวณราคาทั้งหมด
  const subtotal = cart.reduce(
    (sum, item) => sum + parsePrice(item.price) * (item.quantity || 1),
    0
  );
  const total = subtotal - discount;

  // ✅ ใช้คูปองลดราคา
  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "DISCOUNT10") {
      const discountAmount = subtotal * 0.1;
      setDiscount(discountAmount);
      alert("✅ Coupon applied: 10% off!");
    } else {
      alert("❌ Invalid coupon code");
      setDiscount(0);
    }
  };

  // ✅ เมื่อสั่งซื้อสำเร็จ
  const handlePlaceOrder = () => {
    alert("🎉 Order placed successfully!");

    // ล้างข้อมูลทั้งหมด
    localStorage.removeItem("cart");
    localStorage.removeItem("checkoutData");
    localStorage.removeItem("wishlist");

    // แจ้งให้ทุก component อัปเดตทันที
    window.dispatchEvent(new Event("cartUpdated"));
    window.dispatchEvent(new Event("wishlistUpdated"));

    // เปลี่ยนหน้าไป home
    window.location.href = "/";
  };

  return (
    <section className="container mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10 h-screen ">
      {/* ---------------- BILLING DETAILS ---------------- */}
      <div>
        <h2 className="text-xl font-semibold mb-6">Billing Details</h2>

        <form className="space-y-4">
          {[
            { label: "First Name*", type: "text", required: true },
            { label: "Company Name", type: "text" },
            { label: "Street Address*", type: "text", required: true },
            { label: "Apartment, floor, etc. (optional)", type: "text" },
            { label: "Town/City*", type: "text", required: true },
            { label: "Phone Number*", type: "tel", required: true },
            { label: "Email Address*", type: "email", required: true },
          ].map((field, i) => (
            <div key={i}>
              <label className="text-sm font-medium text-gray-700">
                {field.label}
              </label>
              <input
                type={field.type}
                required={field.required}
                className="w-full border border-gray-300 px-3 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-black"
              />
            </div>
          ))}

          <div className="flex items-center gap-2 pt-2">
            <input type="checkbox" id="saveInfo" />
            <label htmlFor="saveInfo" className="text-sm text-gray-700">
              Save this information for faster check-out next time
            </label>
          </div>
        </form>
      </div>

      {/* ---------------- ORDER SUMMARY ---------------- */}
      <div>
        <div className="space-y-4 border-b pb-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b pb-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-12 h-12 object-contain"
                />
                <p className="text-gray-700">{item.name}</p>
              </div>
              <span className="text-gray-900 font-medium">
                ${parsePrice(item.price).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Subtotal + Shipping + Total */}
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping:</span>
            <span className="text-green-600">Free</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-red-500">
              <span>Discount:</span>
              <span>- ${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between font-semibold border-t pt-2">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-6 space-y-3">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="bank"
              checked={paymentMethod === "bank"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>Bank</span>
            <img
              src="/imgs/payments.png"
              alt="payment"
              className="h-4 ml-2 opacity-80"
            />
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <span>Cash on delivery</span>
          </label>
        </div>

        {/* Coupon Code */}
        <div className="mt-6 flex">
          <input
            type="text"
            placeholder="Coupon Code"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            className="border border-gray-300 px-3 py-2 rounded-l-md w-full focus:outline-none focus:ring-1 focus:ring-red-400"
          />
          <button
            onClick={applyCoupon}
            className="bg-red-500 text-white px-6 py-2 rounded-r-md hover:bg-red-600 transition-all duration-200"
          >
            Apply Coupon
          </button>
        </div>

        {/* Place Order */}
        <button
          onClick={handlePlaceOrder}
          className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-all duration-200"
        >
          Place Order
        </button>
      </div>
    </section>
  );
}

export default Checkout;
