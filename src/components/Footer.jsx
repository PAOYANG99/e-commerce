import React from 'react'
import { TiSocialFacebook } from "react-icons/ti";
import { PiTwitterLogoLight,PiInstagramLogoLight } from "react-icons/pi";
import { RiLinkedinLine } from "react-icons/ri";
import { AiOutlineSend } from "react-icons/ai";



function Footer() {


    const footerData = [
        {
            id: 1,
            title: "Exclusive",
            type: "subscribe", // ใช้แยกประเภท section
            description: "Get 10% off your first order",
            inputPlaceholder: "Enter your email",
            buttonIcon: <AiOutlineSend size={30}/>, // icon สมมติ
            name: "subscribe",
        },
        {
            id: 2,
            title: "Support",
            items: [
            "111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.",
            "exclusive@gmail.com",
            "+88015-88888-9999",
            ],
            
        },
        {
            id: 3,
            title: "Account",
            items: ["My Account", "Login / Register", "Cart", "Wishlist", "Shop"],
        },
        {
            id: 4,
            title: "Quick Link",
            items: ["Privacy Policy", "Terms Of Use", "FAQ", "Contact"],
        },
        {
            id: 5,
            title: "Download App",
            type: "download",
            description: "Save $3 with App New User Only",
            qrImage: "/imgs/DownloadApp/03-download.png",
            storeLinks: [
            { name: "Google Play", img: "/imgs/DownloadApp/01-download.png"},
            { name: "App Store", img: "/imgs/DownloadApp/02-download.png" },
            ],
            socials: [
            { name: "Facebook", icon: <TiSocialFacebook/> },
            { name: "Twitter", icon: <PiTwitterLogoLight/> },
            { name: "Instagram", icon: <PiInstagramLogoLight/> },
            { name: "LinkedIn", icon: <RiLinkedinLine/> },
            ],
        },
    ];                              

  return (
     
    <div className=" bg-black">
        <div className='container mx-auto' >
            <div className='grid grid-cols-5 gap-20  text-white py-10 px-10'>
                {footerData.map((section) => (
                <div key={section.id} className="space-y-3">
                    <h4 className="font-semibold text-white">{section.title}</h4>
                    <h4 className="font-semibold text-white" >{section.name}</h4>

                    {/* Section: Subscribe */}
                    {section.type === "subscribe" && (
                    <div>
                        <p className="text-gray-400 text-sm">{section.description}</p>
                        <div className="flex mt-2  ">
                        <input
                            type="email"
                            placeholder={section.inputPlaceholder}
                            className=" px-2 py-3 text-sm  border border-gray-500 rounded flex-1 "
                        />
                        <button className="text-white  cursor-pointer ">
                            {section.buttonIcon}
                        </button>
                        </div>
                    </div>
                    )}

                    {/* Section: List Items */}
                    {!section.type && (
                    <ul className="text-gray-400 text-sm space-y-1">
                        {section.items.map((item, i) => (
                        <li key={i}>{item}</li>
                        ))}
                    </ul>
                    )}

                    {/* Section: Download */}
                    {section.type === "download" && (
                    <div className="space-y-3">
                        <p className="text-gray-400 text-sm">{section.description}</p>
                        <div className="grid grid-cols-2 w-full ">
                            <img src={section.qrImage} alt="QR" className="w-20" />
                            <div>
                            {section.storeLinks.map((s, i) => (
                                <img key={i} src={s.img} alt={s.name} className="py-1" />
                            ))}
                            </div>
                        </div>
                        
                        <div className="flex gap-3 text-white mt-2">
                        {section.socials.map((s, i) => (
                            <span key={i}>
                            <i className={`icon-${s.icon}`}></i>
                            </span>
                        ))}
                        </div>
                    </div>
                    )}
                </div>
                
            ))}
        </div>
            <p className='text-gray-400 text-sm py-5 text-center'>Copyright Rimel 2022. All right reserved</p>
        </div>
    </div>
  )
}

export default Footer
