import React, { useEffect } from 'react'
import { useDarkMode } from '../components/DarkModeContext'
import AOS from 'aos'
import 'aos/dist/aos.css'

const Contact = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    })
  }, [])

  const { darkMode } = useDarkMode()

  return (
    <div className={`${darkMode === "dark" ? "bg-black" : "bg-transparent"} pb-20`}>
      <section
        id="contact"
        className={`${darkMode === "dark" ? "bg-gray-800" : "bg-red-100"} 
        lg:w-[95%] w-full m-auto rounded-xl grid lg:grid-cols-2 grid-cols-1 justify-center items-center 
        lg:px-36 px-6 py-20 gap-10`}
      >
        {/* Left Side - Contact Form */}
        <div data-aos="zoom-in" className="bg-white dark:bg-black p-10 flex flex-col justify-center items-start gap-4 rounded-xl">
          <h1 className="text-2xl text-black font-semibold dark:text-white">Send us email</h1>

          <input
            type="text"
            placeholder="Enter your full name"
            className="w-full px-6 py-3 border-2 border-gray-200 rounded-xl dark:text-white"
          />

          <input
            type="email"
            placeholder="Enter your valid email"
            className="w-full px-6 py-3 border-2 border-gray-200 rounded-xl dark:text-white"
          />

          <input
            type="number"
            placeholder="Enter your valid number"
            className="w-full px-6 py-3 border-2 border-gray-200 rounded-xl dark:text-white"
          />

          <textarea
            rows="5"
            cols="30"
            placeholder="Enter your message"
            className="w-full px-6 py-3 border-2 border-gray-200 rounded-xl dark:text-white"
          ></textarea>

          <button className="bg-red-600 w-full text-md px-8 py-3 text-white font-semibold rounded-xl hover:bg-black dark:hover:bg-red-700 cursor-pointer dark:text-white">
            SEND EMAIL
          </button>
        </div>

        {/* Right Side - Info Section */}
        <div className="flex flex-col justify-center items-start gap-8 lg:p-20 p-6">
          <h1 data-aos="zoom-in" data-aos-delay="200" className="text-red-500 dark:text-white">
            Reach Us
          </h1>

          <h1 data-aos="zoom-in" data-aos-delay="400" className="text-black text-[40px] font-semibold leading-10 dark:text-white">
            Contact Information
          </h1>

          <p
            data-aos="zoom-in"
            data-aos-delay="600"
            className="text-xl text-gray-600 text-justify dark:text-white"
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora, at!
          </p>

          <button className="bg-red-600 w-full text-md px-8 py-3 text-white font-semibold rounded-xl hover:bg-black dark:hover:bg-red-700 cursor-pointer dark:text-white">
            SEND EMAIL
          </button>
        </div>
      </section>
    </div>
  )
}

export default Contact
