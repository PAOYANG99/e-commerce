import React from 'react'
import NewArrival01 from '/imgs/NewProducts/01-new-arrival.png'
import NewArrival02 from '/imgs/NewProducts/02-new-arrival.png'
import NewArrival03 from '/imgs/NewProducts/03-new-arrival.png'
import NewArrival04 from '/imgs/NewProducts/04-new-arrival.png'

function Featured() {
  return (
    <div className='container mx-auto'>
        <div className='py-20'>
            <div className="flex items-center gap-2 mb-3 py-5">
                <div className="w-4 h-8 bg-red-500 rounded" />
                <span className="text-red-500 font-medium">Featured</span>
            </div>
            <h2 className="text-4xl font-bold">New Arrival</h2>
            <div className='grid grid-cols-2 gap-10 py-20 justify-between   '>
                <div className='relative w-full bg-black rounded'> 
                    <div className='pt-165 px-10 absolute text-white'>
                        <h2 className='text-2xl'>PlayStation 5</h2>
                        <p className='py-5'>Black and White version of the PS5 <br /> coming out on sale.</p>
                        <button className='underline underline-offset-4'>Shop Now</button>
                    </div>
                    <img src={NewArrival01} className='mx-auto w-full pt-23 object-cover' alt="" />
                    
                </div>
                <div className='relative w-full '>
                    <div className='pt-75 px-10 absolute text-white'>
                        <h2 className='text-2xl'>Women’s Collections</h2>
                        <p className='py-5'>Featured woman collections that <br /> give you another vibe.</p>
                        <button className='underline underline-offset-4'>Shop Now</button>
                    </div>
                    <img src={NewArrival02} className='w-full bg-black rounded' alt="" />
                    <div className='grid grid-cols-2 gap-10 pt-10 justify-between'>
                        <div className='pt-50 px-10 absolute text-white'>
                        <h2 className='text-2xl'>Speakers</h2>
                        <p className='py-2'>Amazon wireless speakers</p>
                        <button className='underline underline-offset-4'>Shop Now</button>
                        </div>
                        <div className='pt-50 pl-110 absolute text-white'>
                        <h2 className='text-2xl'>Perfume 5</h2>
                        <p className='py-2'>GUCCI INTENSE OUD EDP </p>
                        <button className='underline underline-offset-4'>Shop Now</button>
                        </div>
                        <div className=' py-5  bg-black rounded'>
                            <img src={NewArrival03} className='mx-auto pt-6  border' alt="" />  
                        </div>
                        <div className=' py-10 bg-black rounded'>
                            <img src={NewArrival04} className='mx-auto pt-6 ' alt="" />
                        </div> 
                    </div>
                    
                </div>

            </div>
        </div>
    </div>
  )
}

export default Featured
