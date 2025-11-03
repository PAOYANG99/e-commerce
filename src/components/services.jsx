import React from 'react'
import { LiaShippingFastSolid } from "react-icons/lia";
import { PiHeadsetLight } from "react-icons/pi";
import { IoShieldCheckmarkOutline } from "react-icons/io5";

function services() {

    const services = [
        {
            id: 1,
            title: "FREE AND FAST DELIVERY",
            icon: <LiaShippingFastSolid size={40} />,
            text: "Free delivery for all orders over $140",
        },
        {
            id: 2,
            title: "24/7 CUSTOMER SERVICE",
            icon: <PiHeadsetLight size={40} />,
            text: "Friendly 24/7 customer support",
        },
        {
            id: 3,
            title: "MONEY BACK GUARANTEE",
            icon: <IoShieldCheckmarkOutline size={40} />,
            text: "We return money within 30 days",
        }
    ]
  return (
    <div className='container mx-auto pb-40'>
        <div className='grid grid-cols-3 text-center '>
            {services.map((item) => (
            
                <div className='mx-auto ' key={item.id}>
                     <div className=' mx-auto bg-gray-500 text-white rounded-full w-20 h-20 flex items-center justify-center '>
                        <div className='mx-auto absolute  bg-black w-15 h-15 rounded-full ' />
                        <div className='relative'>{item.icon}</div>
                     </div>
                    <h2 className='text-xl font-bold pt-10 pb-3'>{item.title}</h2>
                    <p>{item.text}</p>
                </div>
            
            ))}
        </div>
    </div>
  )
}

export default services
