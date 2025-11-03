import React,{ useEffect, useState } from 'react'
import Product09 from '/imgs/products/09-product.png'

function SpeakerPromoBanner() {

      // ===== COUNTDOWN TARGET =====
    // ค่าเริ่มต้นคงที่
       const [time, setTime] = useState({
           days: 3,
           hours: 23,
           minutes: 19,
           seconds: 56,
       });
   
       useEffect(() => {
           const timer = setInterval(() => {
               setTime(prev => {
               let { days, hours, minutes, seconds } = prev;
   
               if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) {
                   clearInterval(timer);
                   return prev;
               }
   
               if (seconds > 0) seconds--;
               else {
                   seconds = 59;
                   if (minutes > 0) minutes--;
                   else {
                   minutes = 59;
                   if (hours > 0) hours--;
                   else {
                       hours = 23;
                       if (days > 0) days--;
                   }
                   }
               }
   
           return { days, hours, minutes, seconds };
           });
       }, 1000);
   
     return () => clearInterval(timer);
   }, []);

  return (
    <div className='py-20'>
        <section className=" bg-black text-white h-[500px]  rounded-lg flex items-center relative overflow-hidden container mx-auto">
        
        {/* LEFT TEXT BLOCK */}
        <div className="pl-10 space-y-5  w-[70%]">
            <p className='py-2 text-[#00ff66]'>Categories</p>
            <h2 className="text-6xl font-bold leading-tight">
                Enhance Yourbr <br />
                Music Experience
            </h2>

            {/* COUNTDOWN */}
            <div className="flex items-center gap-6">
            <div className="text-center  bg-white text-black py-3 px-5 rounded-full">
                <p className="text-xl font-bold">{String(time.days).padStart(2,"0")}</p>
                <p className="text-xs opacity-70">Days</p>
            </div>
            <div className="text-center bg-white text-black py-3 px-4 rounded-full">
                <p className="text-xl font-bold">{String(time.hours).padStart(2,"0")}</p>
                <p className="text-xs opacity-70">Hours</p>
            </div>
            <div className="text-center bg-white text-black py-3 px-3 rounded-full">
                <p className="text-xl font-bold">{String(time.minutes).padStart(2,"0")}</p>
                <p className="text-xs opacity-70">Minutes</p>
            </div>
            <div className="text-center bg-white text-black py-3 px-2 rounded-full">
                <p className="text-xl font-bold">{String(time.seconds).padStart(2,"0")}</p>
                <p className="text-xs opacity-70">Seconds</p>
            </div>
            </div>

            {/* BUTTON */}
            <div className='pt-5'>
                <button className="bg-[#00ff66] hover:bg-green-600 text-black font-semibold px-6 py-2 rounded transition cursor-pointer">
                Buy Now!
            </button>
            </div>
        </div>

        {/* RIGHT SPEAKER IMAGE */}
        <div className="w-full h-full flex items-end justify-end py-5 pr-5">
            <img
            src={Product09} 
            alt="speaker"
            className="h-full object-contain w-full py-5 drop-shadow-[0_0_50px_rgba(255,255,255,0.25)]"
            />
        </div>

        </section>
    </div>
  )
}

export default SpeakerPromoBanner
