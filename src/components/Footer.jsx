import React from 'react'
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaBuilding, FaMobile, FaFax,FaMoon,FaSun,FaArrowUp } from 'react-icons/fa'
import { IoMdMail } from 'react-icons/io'
import { useDarkMode } from './DarkModeContext'
import { Link } from 'react-scroll'
import prop7 from '../assets/images/prop7.jpg'
import prop8 from '../assets/images/prop8.jpg'

const Footer = () => {
  const { darkMode,toggleDarkMode } = useDarkMode()

  return (
    <>
    <footer
      className={`${
        darkMode === 'dark' ? 'bg-black' : 'bg-gray-900'
      } w-full m-auto lg:px-20 px-10 py-20 grid lg:grid-cols-3 grid-cols-1 justify-center items-start lg:gap-20 gap-10`}
    >
      {/* About Us Section */}
      <div className="flex flex-col justify-center items-start gap-5">
        <h1 className="text-2xl text-white font-semibold">About Us</h1>
        <p className="text-slate-200 text-justify">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
          voluptatibus eos odit quam autem omnis temporibus sint cumque ipsum!
        </p>

        {/* Social Icons */}
        <div id="social-icons" className="flex flex-col justify-start items-center gap-4 mt-5">
          <div className="p-3 rounded-xl bg-white hover:bg-red-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300">
            <FaFacebookF className="size-5" />
          </div>
          <div className="p-3 rounded-xl bg-white hover:bg-red-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300">
            <FaTwitter className="size-5" />
          </div>
          <div className="p-3 rounded-xl bg-white hover:bg-red-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300">
            <FaYoutube className="size-5" />
          </div>
          <div className="p-3 rounded-xl bg-white hover:bg-red-600 hover:text-white cursor-pointer transform hover:scale-110 transition-transform duration-300">
            <FaInstagram className="size-5" />
          </div>
        </div>

        <h1 className="text-white mt-8">Copyright Real Estate, All Rights Reserved</h1>
      </div>

      {/* Contact Us Section */}
      <div className="flex flex-col justify-center items-start gap-5">
        <h1 className="text-white text-2xl font-semibold">Contact Us</h1>

        <div className="flex justify-center items-center gap-3">
          <FaBuilding className="text-white size-5" />
          <p className="text-slate-200">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
          </p>
        </div>

        <div className="flex justify-center items-center gap-3">
          <FaMobile className="text-white size-5" />
          <p className="text-slate-200">+91-9876543222</p>
        </div>

        <div className="flex justify-center items-center gap-3">
          <FaFax className="text-white size-5" />
          <p className="text-slate-200">9843 98834</p>
        </div>

        <div className="flex justify-center items-center gap-3">
          <IoMdMail className="text-white size-5" />
          <p className="text-slate-200">abc12@gmail.com</p>
        </div>
        </div>


        <div className='flex flex-col justify-center items-start gap-6'>
          <h1 className='text-white font-semibold text-2xl'>Views of houses</h1>
          <div className='flex justify-center items-center gap-4'>
            <img src={prop7} className='w-[120px] rounded-lg transform hover:scale-110
            cursor-pointer transition-transform duration-300' alt="" />
         
            <div>
              <h1 className='text-lg text-white'>Views Beach</h1>
              <p className='text-slate-400'>$400</p>
            </div>
          </div>

          <div className='flex  justify-center items-center gap-4'>
         
              <div className='flex justify-center items-center gap-4'>
               <img src={prop8} className='w-[120px] rounded-lg transform hover:scale-110
               cursor-pointer transition-transform duration-300' alt="" />
              <div>
                <h1 className='text-lg text-white'>Views Mountains</h1>
                <p className='text-slate-400'>$600</p>
              </div>
           </div>

        </div>
        </div>
      



      
    </footer>

    <div id="icon-box" className='bg-red-600 p-4 rounded-full hover:bg-black cursor-pointer fixed lg:bottom-12 bottom-6 right-6'>
      <Link to="hero" spy={true} offset={-100} smooth={true}>
        <FaArrowUp className='size-6 text-white'/>
      </Link>
    </div>
    <button onClick={toggleDarkMode} className="flex items-center p-4 rounded-full
    bg-orange-400 fixed lg:top-52 right-6 top-6 md:top-45 right-5 top-4 sm:top-40 right-4 top-4  " >
      {darkMode ==="dark" ? (<FaMoon size={25} className="text-black"/>) : (<FaSun size={25} className="text-black"/>)}
    </button>

    </>


    
  )
}

export default Footer

