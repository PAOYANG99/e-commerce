import React, { useRef } from 'react'
import { CiMobile3,CiCamera,CiHeadphones } from "react-icons/ci";
import { HiOutlineComputerDesktop } from "react-icons/hi2";
import { IoWatchOutline } from "react-icons/io5";
import { RiGamepadLine } from "react-icons/ri";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";




function Categories() {

    const scrollRef = useRef(null);

    const scrollLeft = () => {
        scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
    };
    const scrollRight = () => {
        scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
    };


    const categories = [
        { id: 1, label: "Phones", icon: <CiMobile3 size={50} /> },
        { id: 2, label: "Computers", icon: <HiOutlineComputerDesktop size={50} /> },
        { id: 3, label: "SmartWatch", icon: <IoWatchOutline size={50} /> },
        { id: 4, label: "Camera", icon: <CiCamera size={50} /> },
        { id: 5, label: "HeadPhones", icon: <CiHeadphones size={50} /> },
        { id: 7, label: "Gaming", icon: <RiGamepadLine size={50} /> },
        { id: 8, label: "Gaming", icon: <RiGamepadLine size={50} /> },
        { id: 9, label: "Gaming", icon: <RiGamepadLine size={50} /> },
        { id: 10, label: "Gaming", icon: <RiGamepadLine size={50} /> },
       
    ];

  return (
    <section className='container mx-auto' >
        <hr className='py-10 border-gray-300' />
        <div className='flex items-center gap-4'>
            <div className='w-4 h-8 bg-red-500 rounded'/>
            <p className='text-red-500 font-midium'>Categories</p>
        </div>
        <div className='flex justify-between items-center py-5'>
            <h2 className='text-2xl font-bold'>Browse By Category</h2>
            <div className="flex gap-2">
            {/* Arrows */}
        <div className="flex justify-end gap-2 mb-4">
            <button onClick={scrollLeft} className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"><FiChevronLeft /></button>
            <button onClick={scrollRight} className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"><FiChevronRight /></button>
        </div>
          </div>
        </div>
        {/* List categories (slide) */}
      <div ref={scrollRef} className="flex gap-4 justify-between overflow-x-auto scroll-smooth no-scrollbar pb-4">
        {categories.map(cat => (
          <div
            key={cat.id}
            className="min-w-[240px] h-32 flex flex-col justify-center items-center border rounded-lg border-gray-300 cursor-pointer hover:shadow-sm transition hover:bg-red-500 hover:text-white"
          >
            {cat.icon}
            <span className="mt-2 text-sm">{cat.label}</span>
          </div>
        ))}
        
      </div>
      <div className='py-15 border-gray-300'>
        <hr className='border-gray-300'/>
      </div>
        
    </section>
  )
}

export default Categories
