import React from 'react'
import { AiOutlineHeart, AiFillStar,AiOutlineStar, } from "react-icons/ai";
import { IoEyeOutline } from "react-icons/io5";

function BestSellingProducts() {

    // ข้อมูล per-item ตามที่ตกลง
    const products = [
        {
        id: 1,
        name: "HAVIT HV-G92 Gamepad",
        price: "$120",
        oldPrice: "$160",
        discount: 40,
        rating: 4.5,
        reviews: 65,
        img: "/imgs/products/08-product.png",
        },
        {
        id: 2,
        name: "AK-900 Wired Keyboard",
        price: "$960",
        oldPrice: "$1160",
        discount: 35,
        rating: 4.8,
        reviews: 102,
        img: "/imgs/products/07-product.png",
        },
        {
        id: 3,
        name: "IPS LCD Gaming Monitor",
        price: "$370",
        oldPrice: "$400",
        discount: 10,
        rating: 4.3,
        reviews: 41,
        img: "/imgs/products/06-product.png",
        },
        {
        id: 4,
        name: "S-Series Comfort Chair",
        price: "$375",
        oldPrice: "$400",
        discount: 6,
        rating: 4.6,
        reviews: 29,
        img: "/imgs/products/05-product.png",
        },
        {
        id: 5,
        name: "S-Series Comfort Chair",
        price: "$375",
        oldPrice: "$400",
        discount: 6,
        rating: 4.6,
        reviews: 29,
        img: "/imgs/products/07-product.png",
        },
        {
        id: 6,
        name: "S-Series Comfort Chair",
        price: "$375",
        oldPrice: "$400",
        discount: 6,
        rating: 4.6,
        reviews: 29,
        img: "/imgs/products/03-product.png",
        },
        {
        id: 7,
        name: "S-Series Comfort Chair",
        price: "$375",
        oldPrice: "$400",
        discount: 6,
        rating: 4.6,
        reviews: 29,
        img:"/imgs/products/02-product.png",
        },
        {
        id: 8,
        name: "S-Series Comfort Chair",
        price: "$375",
        oldPrice: "$400",
        discount: 6,
        rating: 4.6,
        reviews: 29,
        img: "/imgs/products/04-product.png",
        },
    ];

  return (
    <section  className='container mx-auto'>
          {/* Head tag */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-4 h-8 bg-red-500 rounded" />
            <span className="text-red-500 font-medium">This Month</span>
          </div>
    
          {/* Title + countdown (mock) + arrows */}
          <div className="flex justify-between items-center mb-6">
            <div  iv className="flex items-center  gap-50">
                <h2 className="text-2xl pt-5 font-bold">Best Selling Products</h2>
            </div>
            {/* View all */}
            <div className="flex justify-center mt-8">
                <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded">
                View All 
                </button>
            </div>
          </div>
    
          {/* Product slider */}
          <div
            className="flex gap-5 overflow-x-auto scroll-smooth no-scrollbar pb-4"
          >
            {products.map((item) => (
              <div
                key={item.id}
                className="group relative w-[220px] bg-white rounded-lg shadow p-3 flex-shrink-0"
              >
                {/* รูป + overlays */}
                <div className="relative">
                  {/* ป้ายลดเปอร์เซ็นต์บนรูป (มุมซ้ายบน) */}
                  <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    -{item.discount}%
                  </div>
    
                  {/* หัวใจ (outline-gray) มุมขวาบน */}
                  <button
                    type="button"
                    className="absolute top-2 right-2 z-10 bg-white border border-gray-300 rounded-full p-1 hover:bg-gray-50"
                    aria-label="Add to wishlist"
                  >
                    <AiOutlineHeart className="text-gray-600" size={18} />
                  </button>
    
                  {/* ตา (outline-gray) มุมขวาบน */}
                  <button
                    type="button"
                    className="absolute top-10 right-2 z-10 bg-white border border-gray-300 rounded-full p-1 hover:bg-gray-50"
                    aria-label="Add to wishlist"
                  >
                    <IoEyeOutline className="text-gray-600" size={18} />
                  </button>
    
                  {/* รูปสินค้า */}
                  <img
                    src={item.img}
                    alt=""
                    className="w-full py-5 bg-zinc-200 px-10 h-36 object-contain select-none"
                    draggable="false"
                  />
                  {/* Add to Cart: โผล่ตอน hover เฉพาะ */}
                <button
                  type="button"
                  className="absolute left-3 right-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition
                             bg-black text-white w-auto py-2 rounded-sm text-sm"
                >
                  Add To Cart
                </button>
                </div>
    
                {/* ชื่อสินค้า */}
                <h3 className="mt-2 font-medium text-sm line-clamp-2 min-h-[40px]">
                  {item.name}
                </h3>
    
                {/* ราคา */}
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-red-500 font-semibold">{item.price}</span>
                  <span className="text-gray-400 line-through text-sm">
                    {item.oldPrice}
                  </span>
                </div>
    
                {/* Rating: ห่างจากราคาเล็กน้อย */}
                <div className="mt-3 flex items-center gap-2 text-sm">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => {
                            return i < Math.floor(item.rating) ? (
                            <AiFillStar key={i} className="text-yellow-400" />
                            ) : (
                            <AiOutlineStar key={i} className="text-yellow-400" />
                            );
                        })}
                    </div>
                  <span className="text-gray-700">{item.rating}</span>
                  <span className="text-gray-400">({item.reviews})</span>
                </div>
              </div>
            ))}
          </div>
    
          
        </section>
  )
}

export default BestSellingProducts
