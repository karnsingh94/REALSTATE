import React, { useEffect } from 'react'
import { useDarkMode } from '../components/DarkModeContext'
import AOS from 'aos'
import 'aos/dist/aos.css'
import area1 from '../assets/images/area1.jpg'
import area2 from '../assets/images/area2.jpg'
import area3 from '../assets/images/area3.jpg'

const PopularAreas = () => {
  useEffect(() => {
    AOS.init({
      offset: 150,
      duration: 800,
      easing: 'ease-out-cubic',
      delay: 100,
    })
  }, [])

  const { darkMode } = useDarkMode()

  return (
    <div className={`${darkMode === 'dark' ? 'dark bg-black' : 'bg-white'}`}>
      <section
        className={`${darkMode === 'dark' ? 'dark bg-gray-800' : 'bg-red-100'}
        lg:w-[90%] w-full h-fit m-auto bg-cover bg-center rounded-xl 
        grid lg:grid-cols-2 grid-cols-1 gap-10
        lg:px-20 px-6 py-20`}
      >
       
        <div className="flex flex-col justify-center items-start gap-4 text-left">
          <h1
            data-aos="fade-right"
            data-aos-delay="200"
            className="dark:text-white text-gray-800 font-bold text-3xl"
          >
            Explore
          </h1>
          <h1
            data-aos="fade-right"
            data-aos-delay="300"
            className="dark:text-white text-gray-800 font-bold text-3xl"
          >
            Popular Areas
          </h1>
          <p
            data-aos="fade-right"
            data-aos-delay="400"
            className="dark:text-gray-300 text-gray-600 mt-2 leading-relaxed"
          >
            Discover modern apartments, duplex homes, and vibrant community
            spaces tailored for luxury and comfort.
          </p>
        </div>

       
        <div className="flex flex-row justify-center items-start gap-6 w-full">
          {/* Card 1 */}
          <div className="w-1/3 flex flex-col items-center">
            <div
              data-aos="zoom-in"
              data-aos-delay="400"
              style={{ backgroundImage: `url(${area1})` }}
              className="h-[250px] w-full bg-cover bg-center rounded-xl shadow-md"
            ></div>
            <div
              data-aos="slide-up"
              data-aos-delay="500"
              className="mt-4 text-center"
            >
              <p className="text-gray-800 dark:text-white text-base font-medium tracking-wide">
                Beautiful modern apartments with scenic city views.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-1/3 flex flex-col items-center">
            <div
              data-aos="zoom-in"
              data-aos-delay="500"
              style={{ backgroundImage: `url(${area2})` }}
              className="h-[250px] w-full bg-cover bg-center rounded-xl shadow-md"
            ></div>
            <div
              data-aos="slide-up"
              data-aos-delay="600"
              className="mt-4 text-center"
            >
              <p className="text-gray-800 dark:text-white text-base font-medium tracking-wide">
                Spacious duplex homes designed for relaxation.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="w-1/3 flex flex-col items-center">
            <div
              data-aos="zoom-in"
              data-aos-delay="600"
              style={{ backgroundImage: `url(${area3})` }}
              className="h-[250px] w-full bg-cover bg-center rounded-xl shadow-md"
            ></div>
            <div
              data-aos="slide-up"
              data-aos-delay="700"
              className="mt-4 text-center"
            >
              <p className="text-gray-800 dark:text-white text-base font-medium tracking-wide">
                Vibrant community spaces surrounded by greenery and lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PopularAreas


