import React,{useEffect, useState} from 'react'
import { Link,useLocation } from 'react-router-dom';
import { CiSearch } from "react-icons/ci";
import { IoIosHeartEmpty } from "react-icons/io";
import { PiShoppingCartLight } from "react-icons/pi";
import { FiUser,FiShoppingBag } from "react-icons/fi";
import { RxCrossCircled } from "react-icons/rx";
import { MdOutlineStarBorder } from "react-icons/md";
import { TbLogout2 } from "react-icons/tb";


function Navbar() {


    const [cartCount, setCartCount] = useState(0);
    const [user, setUser] = useState(null);
    const location = useLocation();
    const [toggle, setToggle] = useState(false);

    const [wishlistCount, setWishlistCount] = useState(0);


    useEffect(() => {
    const updateCart = () => {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    };

        updateCart();
        window.addEventListener("cartUpdated", updateCart);
        window.addEventListener("storage", updateCart);

        return () => {
            window.removeEventListener("cartUpdated", updateCart);
            window.removeEventListener("storage", updateCart);
        };
    }, []);
    useEffect(() => {
        const updateWishlist = () => {
            const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
            setWishlistCount(wishlist.length);
        };

        updateWishlist();

        // ✅ ฟังทั้ง event “storage” และ “wishlistUpdated”
        window.addEventListener("storage", updateWishlist);
        window.addEventListener("wishlistUpdated", updateWishlist);

        return () => {
            window.removeEventListener("storage", updateWishlist);
            window.removeEventListener("wishlistUpdated", updateWishlist);
        };
    }, []);


    const handleToggle = () => {
        setToggle(!toggle); //false + false = turue
    }


     useEffect(() => {
    // โหลด user จาก localStorage
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
        setUser(JSON.parse(storedUser));
        }
  }, []);

   const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        window.location.href = "/";
  };
  return (
    <nav className='border-b border-gray-300'>
        <div className='container mx-auto '>
            <div className='md:flex md:items-center md:justify-between md:py-5 '>
                <h2 className='md:text-2xl md:font-bold'>Exclusive</h2>
                <ul className='md:flex md:items-center md:space-x-7 '>
                    <li className={`${location.pathname === "/" ? "underline" : ""}  `}><Link to="/">Home</Link></li>
                    <li className={`${location.pathname === "/contact" ? "underline" : ""}  `}><Link to="/contact">Contact</Link></li>
                    <li className={`${location.pathname === "/about" ? "underline" : ""}  `}><Link to="/about">About</Link></li>
                    {!user && (
                      <li className={`${location.pathname === "/signUp" ? "underline" : ""}  `}><Link to="/signUp">Sign Up</Link></li>  
                    )}
                    
                    
                </ul>
                <div className='md:flex  md:items-center md:space-x-5'>
                    <div className='relative md:flex md:items-center bg-zinc-300 w-64 md:rounded-md'>
                        <input type="text" name="" className=' md:border md:border-gray-300 md:rounded-md md:px-3 md:py-2 md:w-full focus:border-black focus:outline-none' placeholder='What are you looking for?' id="" />
                        <CiSearch className='absolute  right-0  items-center justify-center text-3xl pr-2 '/>
                     </div>
                     <Link to="/wishlist" className="relative">
                        <IoIosHeartEmpty className="text-2xl" />
                        {wishlistCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                            {wishlistCount}
                            </span>
                        )}
                    </Link>

                    
                    <div className="relative">
                    <Link to="/cart">
                        <PiShoppingCartLight className="text-2xl" />
                        {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center">
                            {cartCount}
                        </span>
                        )}
                    </Link>
                    </div>
                    {user && (
                        <div className="relative absolute flex items-center gap-2 group">
                            <button className={`${location.pathname === "/profile" ? "bg-red-500 text-white" : ""} text-black p-2 rounded-full `}>
                                <FiUser onClick={handleToggle} className=' cursor-pointer   ' size={18} />
                            </button>   
                            <ul className={`absolute w-60 top-10 right-0 bg-gradient-to-b from-gray-500  backdrop-blur-lg text-white rounded-md py-2 px-4 space-y-2 z-10 ${toggle ? "block" : "hidden"} `}>
                                <li ><Link className='flex items-center gap-2' to="/profile"><FiUser/>Manage My Account</Link></li>
                                <li><Link className='flex items-center gap-2' to=""><FiShoppingBag/>My Orders</Link></li>
                                <li><Link className='flex items-center gap-2' to=""><RxCrossCircled/>My Cancellations</Link></li>
                                <li><Link className='flex items-center gap-2' to=""><MdOutlineStarBorder/>My Reviews</Link></li>
                                <li><Link className='flex items-center gap-2' onClick={handleLogout} to="/"><TbLogout2/>Logout</Link></li>
                                
                            </ul>
                            <p>{user.name} </p> 
                        </div>
                        
                        
                    )}
                </div>
                
            </div>

        </div>
      
    </nav>
  )
}

export default Navbar
