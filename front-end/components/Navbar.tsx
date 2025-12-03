'use client';
import Image from 'next/image';
import search_icon from "../assets/images/search.png"
import cart_icon from "../assets/images/shopping-cart.png"
import logo from "../assets/images/shoes.png"
import user_icon from "../assets/images/user.png"
import { useRouter } from 'next/navigation';

const Navbar = () => {

  const router = useRouter()

  const goToCartPage = () => {
    router.push('/cart')
  }

  const goToLoginPage = () => {
    router.push('/login')
  }

  const goToHomePage = () => {
    router.push('/')
  }

  return (
    <div className="h-max w-full bg-white flex justify-between items-center px-4 md:px-8 lg:px-16 py-3 md:py-4 shadow-lg">
      
      {/* Logo Section */}
      <div 
        className="logo-section flex gap-2 md:gap-3 items-center cursor-pointer" 
        onClick={goToHomePage}
      >
        {/* Logo Image Size adjusted */}
        <div className='h-8 w-8 md:h-10 md:w-10'><Image src={logo} alt='logo' className='h-full w-full' /></div>
        {/* Text Size adjusted with responsive prefixes */}
        <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold'>Shoozie</h1>
      </div>

      {/* Search Section - Hidden on small screens, shown on medium and up */}
      <div className="search-section hidden md:flex gap-3 items-center grow mx-4 max-w-sm">
        <input 
          type="text" 
          placeholder='Search' 
          // Width adjusts based on screen size, text size is smaller
          className='border w-full h-8 md:h-10 bg-gray-200 text-base md:text-lg px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500'
        />
        {/* Button size adjusted */}
        <button className='p-2 rounded-full hover:bg-orange-200 cursor-pointer flex items-center justify-center transition duration-150 ease-in-out'>
          {/* Icon size adjusted */}
          <Image src={search_icon} alt='search_icon' className='h-5 w-5 md:h-6 md:w-6'/>
        </button>
      </div>

      {/* Right Icons Section */}
      <div className="right flex gap-2 md:gap-3 items-center">
        
        {/* Cart Icon - Size adjusted and p-2 for padding within the hover effect */}
        <div 
          onClick={goToCartPage} 
          className='p-2 rounded-full hover:bg-orange-200 cursor-pointer flex items-center justify-center transition duration-150 ease-in-out'
        >
          <Image src={cart_icon} alt='cart_icon' className='h-6 w-6 md:h-8 md:w-8'/>
        </div>
        
        {/* User Icon - Size adjusted and p-2 for padding within the hover effect */}
        <div 
          onClick={goToLoginPage} 
          className='p-2 rounded-full hover:bg-orange-200 cursor-pointer flex items-center justify-center transition duration-150 ease-in-out'
        >
          <Image src={user_icon} alt='user_icon' className='h-6 w-6 md:h-8 md:w-8'/>
        </div>
      </div>
    </div>
  )
}

export default Navbar