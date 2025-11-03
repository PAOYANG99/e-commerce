import React, { useState, useEffect }from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import Phone01 from '/imgs/Phone/01-phone.png'
import ClientLogo01 from '/imgs/clients/01-client-logo.png'





function Heroslider() {

    const slides = [
      {
        id: 1,
        title: "iPhone 14 Series",
        subtitle: ["Up to 10%" , "off Voucher"],
        image: Phone01 ,
      },
      {
        id: 2,
        title: "iPhone 16 Series",
        subtitle: ["Up to 20%" , "off Voucher"],
        image: Phone01,
      },
      {
        id: 3,
        title: "iPhone 17 Series",
        subtitle: ["Up to 30%" , "off Voucher"],
        image: Phone01,
      },
    ];
    const [currentIndex, setCurrentIndex] = useState(0);

  // ✅ เปลี่ยนภาพอัตโนมัติทุก 5 วินาที
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000); // 5000ms = 5 วินาที

    return () => clearInterval(timer);
  }, []);


  return (
    <>
        <div className='md:pt-10 w-full container  mx-auto ' >
            <div className=' relative text-white w-full bg-black  md:px-10   justify-between '>
                <div className='md:flex justify-between'>
                    <div className="px-10 py-10 justify-center">
                        <div className='flex items-center gap-3 '>
                            <img src={ClientLogo01}  alt="" />
                            {slides[currentIndex].title}
                        </div>
                        <p className='py-5 text-5xl font-bold leading-tight'>
                            {slides[currentIndex].subtitle[0]} <br />
                            {slides[currentIndex].subtitle[1]}
                        </p>
                        <div className='flex items-center'>
                            <button className="text-lg font-semibold underline underline-offset-4 hover:text-gray-300 transition">Shop Now</button>
                            <IoIosArrowRoundForward className='text-3xl ml-1'/>
                        </div>
                    </div>
                    <img src={slides[currentIndex].image} className='  object-cover' alt="" />
                
                {/* จุดบอกตำแหน่ง (Indicators) */}
                </div>
                <div className=" absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {slides.map((_, i) => (
                    <div
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-3 h-3 rounded-full  ${
                        i === currentIndex ? "bg-pink-500" : "bg-gray-400"
                        }`}
                    ></div>
                    ))}
                </div> 
            </div> 
        </div>
    </>
  )
}

export default Heroslider
