import React,{useEffect} from "react";
import { useDarkMode } from "../components/DarkModeContext";
import { FaStar,FaSun,FaMoon } from "react-icons/fa";
import { client } from "../components/export";
import AOS from 'aos'
import 'aos/dist/aos.css'
const Clint = () => {
  useEffect(() => {
    AOS.init({
      offset: 200,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
    })
  }, [])
  const { darkMode,toggleDarkMode } = useDarkMode();

  return (
    <div className={`${darkMode === "dark" ? "bg-black" : "bg-transparent"}pb-20`}>
      <section
        id="testimonials"
        className="lg:px-15 px-6 py-20 w-full h-fit m-auto bg-cover bg-center rounded-xl flex justify-center"
      >
        <div className="flex-col justify-center items-start gap-4">
          <h1
            data-aos="zoom-in"
            className="text-red-500 dark:text-white text-[40px] font-semibold leading-10"
          >
            OUR CLIENTS
          </h1>
          <h1
            data-aos="zoom-in"
            className="text-red-500 dark:text-white text-[40px] font-semibold leading-10"
          >
            What our clients <br /> saying about us
          </h1>
        </div>
      </section>

      <div
        id="clients-box"
        className="grid lg:grid-cols-3 grid-cols-1 justify-center items-center gap-8 w-full"
      >
        {client.map((item, index) => (
          <div
            data-aos="zoom-in"
            data-aos-delay="200"
            key={index}
            className="bg-white dark:bg-gray-900 hover:bg-pink-100 cursor-pointer p-12 flex flex-col justify-center
             items-center gap-6 rounded-xl w-full text-black"
          >
            <img
              src={item.image}
              alt=""
              className="w-[70px] transform hover:scale-110 transition-transform duration-300"
            />
            <div className="flex flex-col justify-center items-start gap-1">
              <h1 className="text-xl text-black font-semibold dark:text-white">
                {item.name}
              </h1>
              <h1 className="text-slate-600 dark:text-white">{item.text}</h1>
            </div>

            <p className="text-md text-justify text-slate-600 dark:text-white">
              {item.feedback}
            </p>

            <div className="flex justify-start items-start gap-2 w-full">
              <FaStar className="  size-4 text-yellow-400" />
              <FaStar className="size-4 text-yellow-400" />
              <i className="size-4 text-yellow-400" />
              <i className="size-4 text-yellow-400" />
              <i className="size-4 text-yellow-400" />
            </div>
          </div>
        ))}
      </div>

      <button onClick={toggleDarkMode} className="flex items-center p-4 rounded-full
      bg-orange-400 fixed lg:top-52 right-6 top-6">
        {darkMode ? <FaMoon size={25} className="text-black"/> : <FaSun size={25} className="text-black"/>}
      </button>
    </div>
  );
};

export default Clint;

