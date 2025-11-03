import React from 'react'
import { MdKeyboardArrowRight } from "react-icons/md";
import { IoIosArrowRoundBack } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";

//Components
import Heroslider from '../components/Heroslider';
import PromotionToday from '../components/PromotionToday'
import Categories from '../components/Categories'
import BestSellingProducts from '../components/BestSellingProducts'
import SpeakerPromoBanner from '../components/SpeakerPromoBanner'
import OurProducts from '../components/OurProducts'
import Featured from '../components/Featured'
import Services from '../components/services'

function Home() {
    
  return (
    <>
        <div className='container mx-auto ' >
            
            {/* section 1 */}
            <section className='md:flex  md:space-x-10 '>
                
                    <div className='md:flex md:w-60 border-r  border-gray-300 justify-between'>
                        <ul className='md:pt-8  '>
                            <li className='flex items-center '>Woman’s Fashion </li>
                            <li className='flex items-center py-3'>Men’s Fashion </li>
                            <li className='flex items-center  '>Electronics </li>
                            <li className='flex items-center  py-3'>Home & Lifestyle </li>
                            <li className='flex items-center '>Medicine </li>
                            <li className='flex items-center py-3'>Sports & Outdoor </li>
                            <li className='flex items-center '>Baby’s & Toys </li>
                            <li className='flex items-center py-3'>Groceries & Pets </li>
                            <li className='flex items-center '>Health & Beauty </li>
                        </ul>
                    <div className=' items-center px-2 md:py-8'>
                       <MdKeyboardArrowRight className='md:text-2xl'/> 
                       <MdKeyboardArrowRight className='md:text-2xl'/>    
                    </div>
                    </div>
                    <Heroslider/> 
                    </section>
                    <PromotionToday/>
                    <Categories/>
                    <BestSellingProducts/>
                    <SpeakerPromoBanner/>
                    <OurProducts/>    
                    <Featured/>
                    <Services/>
        </div>  
    </>
  )
}

export default Home
