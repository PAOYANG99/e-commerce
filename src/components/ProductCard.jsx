import React, { useState, useEffect } from "react";
import { AiFillStar, AiOutlineStar, AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { IoEyeOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function ProductCard({ item }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const navigate = useNavigate();
  if (!item) return null;
  


  // ✅ ตรวจสอบว่าอยู่ใน wishlist หรือยัง
  useEffect(() => {
    if (!item?.id) return; 
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    setIsWishlisted(wishlist.some((p) => p.id === item.id));
  }, [item.id]);

  // ✅ เพิ่ม/ลบจาก wishlist
  const toggleWishlist = () => {
     if (!item) return;
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    // สร้างข้อมูลสินค้าใหม่ให้ครบก่อนเก็บ
    const productData = {
      id: item.id,
      name: item.name,
      price: item.price,
      img: item.img || activeColor?.img,
      rating: item.rating,
      reviews: item.reviews,
      colors: item.colors,
      isNew: item.isNew,
    };

    let updated;
    if (isWishlisted) {
      updated = wishlist.filter((p) => p.id !== item.id);
    } else {
      updated = [...wishlist, item];
    }

    localStorage.setItem("wishlist", JSON.stringify(updated));
    setIsWishlisted(!isWishlisted);

    // ✅ อัปเดตทันทีในทุก component
    window.dispatchEvent(new Event("wishlistUpdated"));
    setIsWishlisted(!isWishlisted);

  };
 

  // ✅ คำนวณราคา
  const priceNum = Number(String(item.price).replace(/[^0-9.]/g, "")) || 0;
  const oldPrice = priceNum + 40;

  const hasColors = Array.isArray(item.colors) && item.colors.length > 0;
  const [activeColor, setActiveColor] = useState(hasColors ? item.colors[0] : null);

  const addToCart = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  // ✅ ดึงรูปภาพที่แสดงอยู่ตอนนี้
  const productImage =
    (activeColor && activeColor.img) || item.img || item.colors?.[0]?.img || "";
  // ตรวจสอบว่ามีสินค้าอยู่แล้วไหม
  const exists = cart.some((p) => p.id === item.id);
  let updatedCart;

  if (exists) {
    // ถ้ามีแล้วให้เพิ่มจำนวน (quantity)
    updatedCart = cart.map((p) =>
      p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
    );
  } else {
    // ✅ เพิ่มสินค้าใหม่พร้อมรูปภาพ
    updatedCart = [
      ...cart,
      { ...item, quantity: 1, img: productImage },
    ];
  }

  localStorage.setItem("cart", JSON.stringify(updatedCart));

  // แจ้งให้ส่วนอื่นรู้ว่ามีการเปลี่ยนแปลง
  window.dispatchEvent(new Event("cartUpdated"));
};

  return (
    <div className="group relative w-[220px] bg-white rounded-lg shadow p-3 flex-shrink-0">
      <div className="relative">
        {/* ✅ ป้าย NEW */}
        {item.isNew && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
            NEW
          </span>
        )}

        {/* ✅ ปุ่มหัวใจ */}
        <button
          type="button"
          onClick={toggleWishlist}
          className="absolute top-2 right-2 z-10 bg-white border border-gray-300 rounded-full p-1 hover:bg-gray-50"
          aria-label="Add to wishlist"
        >
          {isWishlisted ? (
            <AiFillHeart className="text-red-500" size={18} />
          ) : (
            <AiOutlineHeart className="text-gray-600" size={18} />
          )}
        </button>

        {/* ✅ ปุ่มดูสินค้า */}
        <button
          type="button"
          className="absolute top-10 right-2 z-10 bg-white border border-gray-300 rounded-full p-1 hover:bg-gray-50"
          aria-label="Quick view"
        >
          <IoEyeOutline className="text-gray-600" size={18} />
        </button>

        {/* ✅ รูปสินค้า */}
        <img
          src={activeColor?.img ? activeColor.img : item.img}
          alt={item.name}
          className="w-full py-5 bg-zinc-100 px-10 h-36 object-contain select-none"
          draggable="false"
        />

        {/* ✅ Add to Cart ตอน hover */}
        <button
          type="button"
          onClick={addToCart}
          className="absolute left-3 right-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition bg-black text-white w-auto py-2 rounded-sm text-sm"
        >
          Add To Cart
        </button>
      </div>

      {/* ✅ ชื่อสินค้า */}
      <h3 className="mt-2 font-medium text-sm line-clamp-2 min-h-[40px]">
        {item.name}
      </h3>

      {/* ✅ ราคา */}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-red-500 font-semibold">${priceNum}</span>
        <span className="text-gray-400 line-through text-sm">${oldPrice}</span>
        <span className="text-red-500 text-xs">-5%</span>
      </div>

      {/* ✅ คะแนนรีวิว */}
      <div className="mt-3 flex items-center gap-2 text-sm">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) =>
            i < Math.floor(item.rating) ? (
              <AiFillStar key={i} className="text-yellow-400" />
            ) : (
              <AiOutlineStar key={i} className="text-yellow-400" />
            )
          )}
        </div>
        <span className="text-gray-700">{item.rating}</span>
        <span className="text-gray-400">({item.reviews})</span>
      </div>

      {/* ✅ สีสินค้า */}
      {hasColors && item.colors.length > 1 && (
        <div className="flex gap-2 mt-3">
          {item.colors.map((c, index) => (
            <div
              key={index}
              onClick={() => setActiveColor(c)}
              className={`w-5 h-5 rounded-full cursor-pointer transition ${
                activeColor?.code === c.code ? "ring-2 ring-black" : ""
              }`}
              style={{ backgroundColor: c.code }}
              title={c.code}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductCard;
