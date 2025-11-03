import React,{useRef, useState} from 'react'
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { AiOutlineHeart, AiFillStar,AiOutlineStar, } from "react-icons/ai";
import { IoEyeOutline } from "react-icons/io5";
import ProductCard from './ProductCard';


function OurProducts() {
    const scrollRef = useRef(null);
    const slaiderRef = useRef(null);

    
    // Helper: parse "$120" -> 120
    const parsePrice = (p) => Number(String(p).replace(/[^0-9.]/g, "")) || 0;
    const fmt = (n) => `$${n}`;
    const TopProducts = [
        
        { 
            id: 1,
            name: "HAVIT HV-G92 Gamepad",
            price: "$120",
            rating: 4.6,
            reviews: 29,
            colors: [
            { code: "#ff0000", img: "/imgs/products/14-product.png" },
            { code: "#431313ff", img: "/imgs/products/10-product.png" },
            ], 
            isNew: true 
        },
        { 
            id: 2, 
            name: "AK-900 Keyboard", 
            price: "$960",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/15-product.png" },
                { code: "#431313ff", img: "/imgs/products/15-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 3, 
            name: "Gaming Monitor", 
            price: "$370",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/16-product.png" },
                { code: "#431313ff", img: "/imgs/products/16-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 4, 
            name: "S-Series Chair", 
            price: "$375",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/17-product.png" },
                { code: "#431313ff", img: "/imgs/products/17-product.png" },
            ], 
            isNew: true 
        },
        { 
            id: 5, 
            name: "Headphone X5", 
            price: "$250", 
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
        { 
            id: 7, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
        { 
            id: 8, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 9, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 10, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
        { 
            id: 11, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
    ];
    const BottomProducts = [
        
        { 
            id: 1,
            name: "HAVIT HV-G92 Gamepad",
            price: "$120",
            rating: 4.6,
            reviews: 29,
            colors: [
            { code: "#ff0000", img: "/imgs/products/10-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 2, 
            name: "AK-900 Keyboard", 
            price: "$960",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/11-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 3, 
            name: "Gaming Monitor", 
            price: "$370",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/12-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 4, 
            name: "S-Series Chair", 
            price: "$375",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/13-product.png" },
            ], 
            isNew: false
        },
        { 
            id: 5, 
            name: "Headphone X5", 
            price: "$250", 
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
        { 
            id: 7, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
        { 
            id: 8, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 9, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ], 
            isNew: false 
        },
        { 
            id: 10, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
        { 
            id: 11, 
            name: "Wireless Mouse", 
            price: "$45",
            rating: 4.6,
            reviews: 29,
            colors: [
                { code: "#ff0000", img: "/imgs/products/14-product.png" },
                { code: "#431313ff", img: "/imgs/products/14-product.png" },
            ],
            isNew: false 
        },
    ];

  const scrollLeft = () => scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  const scrollRight = () => scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });

  const slaiderLeft = () => slaiderRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  const slaiderRight = () => slaiderRef.current?.scrollBy({ left: 300, behavior: "smooth" });


  return (
        <section className="container  mx-auto mt-12">
            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
                <div className="w-4 h-8 bg-red-500 rounded" />
                <span className="text-red-500 font-medium">Our Products</span>
            </div>
            <div className='flex justify-between py-10'>
                <h2 className="text-4xl font-bold">Explore Our Products</h2>
                <div className="flex justify-end gap-2 mb-4">
                <button
                    onClick={slaiderLeft}
                    className="p-2 rounded-full border hover:bg-gray-100"
                >
                    <FiChevronLeft />
                </button>
                <button
                    onClick={slaiderRight}
                    className="p-2 rounded-full border hover:bg-gray-100"
                >
                    <FiChevronRight />
                </button>
            </div>
            </div>
                

            
            <div
                ref={slaiderRef}
                className="flex gap-5  overflow-x-auto scroll-smooth no-scrollbar pb-4"
                >
                {BottomProducts.map((item) => (
                    
                    <ProductCard  key={item.id} className='relative' item={item} />
                    
                ))}
            </div>
            {/* ============== SLIDE ล่าง (ตัวหลัก – ใช้การ์ดใหม่) ============== */}
            <div className="py-10">
                {/* Arrow Controls (ล่าง) */}
                <div className="flex justify-end gap-2 mb-4">
                <button
                    onClick={scrollLeft}
                    className="p-2 rounded-full border hover:bg-gray-100"
                >
                    <FiChevronLeft />
                </button>
                <button
                    onClick={scrollRight}
                    className="p-2 rounded-full border hover:bg-gray-100"
                >
                    <FiChevronRight />
                </button>
                </div>

                {/* Slider ล่าง */}
               
                <div
                ref={scrollRef}
                className="flex gap-5  overflow-x-auto scroll-smooth no-scrollbar pb-4"
                >
                {TopProducts.map((item) => (
                    
                    <ProductCard  key={item.id} className='relative' item={item} />
                    
                ))}
                </div>
            </div>

            {/* View all */}
            <div className="flex justify-center mt-8">
                <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded">
                View All Products
                </button>
            </div>
        </section>
  )
}

export default OurProducts
