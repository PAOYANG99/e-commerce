import React, { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  // โหลดข้อมูลจาก localStorage และฟัง event การเปลี่ยนแปลง
  useEffect(() => {
    const loadWishlist = () => {
      const stored = JSON.parse(localStorage.getItem("wishlist")) || [];
      setWishlist(stored);
    };

    loadWishlist(); // โหลดครั้งแรก

    // ✅ ฟัง event เมื่อ wishlist เปลี่ยนแปลง
    window.addEventListener("wishlistUpdated", loadWishlist);

    return () => {
      window.removeEventListener("wishlistUpdated", loadWishlist);
    };
  }, []);

  // ✅ ฟังก์ชันล้างทั้งหมด
  const clearWishlist = () => {
    localStorage.removeItem("wishlist");
    setWishlist([]);
    window.dispatchEvent(new Event("wishlistUpdated")); // แจ้งให้ส่วนอื่นรู้
  };

  return (
    <section className="container mx-auto pt-10 h-screen">
      <div className="flex justify-between items-center mb-6 ">
        <h2 className="text-xl font-semibold">
          Wishlist ({wishlist.length})
        </h2>
        {wishlist.length > 0 && (
          <button
            onClick={clearWishlist}
            className="border px-4 py-2 text-sm hover:bg-gray-100 rounded"
          >
            Clear All
          </button>
        )}
      </div>

      {wishlist.length > 0 ? (
        <div className="flex flex-wrap gap-5">
          {wishlist.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center">
          No items in wishlist yet.
        </p>
      )}
    </section>
  );
}

export default Wishlist;
