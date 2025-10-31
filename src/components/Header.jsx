
import React, { useEffect, useState } from "react";
import { useDarkMode } from "./DarkModeContext";
import { FaBars, FaXmark } from "react-icons/fa6";
import { FaUserCircle,FaPhoneAlt } from "react-icons/fa";
import logo from '../assets/images/logo.png'
import { Link } from "react-router-dom";

const Header = () => {
  const { darkMode } = useDarkMode();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showModal,setShowModal] = useState(false);
  const [isLogin,setIsLogin] = useState(true);
  const [user,setUser] =useState(null);
  const [toast,setToast] = useState(null);

//  load current user
  useEffect(()=>{
    const storeUser = JSON.parse(localStorage.getItem("currentUser"));
    if(storeUser) setUser(storeUser);
  },[])

  // auto hide toast
  useEffect(() => {
    if(toast){
      const timer = setTimeout(()=> setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  },[toast]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);


  // handel login & signup

  const handleAuth = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
  
    const users = JSON.parse(localStorage.getItem("users")) || [];
  
    if (isLogin) {
      // LOGIN
      const foundUser = users.find(
        (u) => u.email === email && u.password === password
      );
      if (foundUser) {
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        setUser(foundUser);
        setToast(` Welcome back, ${foundUser.name.split(" ")[0]}!`);
        setShowModal(false);
      } else {
        setToast(" Invalid email or password");
      }
    } else {
      // SIGNUP
      const existing = users.find((u) => u.email === email);
      if (existing) {
        setToast("⚠️ Email already registered. Please log in.");
        setIsLogin(true);
      } else {
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUser", JSON.stringify(newUser));
        setUser(newUser);
        setToast(` Welcome, ${newUser.name.split(" ")[0]}!`);
        setShowModal(false);
      }
    }
  };
  
  // Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    setToast(" Logged out successfully");
  };
  

  const navItems = [
    { link: "Home", path: "/" },
    { link: "Abouts", path: "/abouts" },
    // { link: "Client", path: "client" },
    { link: "Properties", path: "/properties" },
    { link: "Services", path: "services" },
    { link: "Sales", path: "sales" },
    // { link: "Popular Areas", path: "popularareas" },
    { link: "ContactDetail", path: "contactdetail" },
    
  
    
  ];

  return (
    <>
    <nav className={`${darkMode ==="dark" ? "bg-black" : "bg-white"} top-0 w-full flex justify-between items-center lg:px-20 px-3 py-4 gap-4 sticky z-30 `}>
      
      {/* Logo */}
      <div id="logo">
      <img src={logo} alt="Logo" className="lg:w-[150px] w-[120px] dark:invert" />
      </div>

      {/* Desktop nav items */}
      <ul className="lg:flex justify-center items-center gap-8 hidden">
        {navItems.map(({ link, path }) => (
          <Link  className="text-black text-[15px] uppercase font-semibold cursor-pointer px-3 py-2 dark:text-white rounded-lg 
          hover:bg-red-600 hover:text-white"
            key={path}
            to={path}
            
          >
            {link}
          </Link>
        ))}
      </ul>

      {/* Mobile Menu Toggle Button */}
      <div className="flex justify-center items-center lg:hidden" onClick={toggleMenu}>
        {isMenuOpen ? (
          <FaXmark className="text-black dark:text-white text-2xl cursor-pointer" />
        ) : (
          <FaBars className="text-black dark:text-white text-2xl cursor-pointer" />
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          isMenuOpen ? "flex" : "hidden"
        } w-full h-fit bg-slate-800 p-4 absolute top-[80px] left-0`}
        onClick={closeMenu}
      >
        <ul className="flex flex-col justify-center items-center gap-2 w-full">
          {navItems.map(({ link, path }) => (
            <Link
              key={path}
              to={path}
              spy={true}
              offset={-100}
              smooth={true}
              className="text-white uppercase font-semibold cursor-pointer p-3 rounded-lg hover:bg-red-600 hover:text-black w-full text-center"
            >
              {link}
            </Link>
          ))}
        </ul>
      </div>

      {/* Right Side */}
      <div className="flex justify-center items-center lg:gap-8 gap-2">
        <div className="flex justify-center items-center lg:gap-3 gap-1">
          <FaPhoneAlt className="w-5 h-5 text-red-600" />
          <h1 className="lg:text-xl text-sm text-black dark:text-white font-semibold">
            9876543210
          </h1>
        </div>


          {/* User Section */}
      {user ? (
        <div className="relative group flex items-center gap-2 cursor-pointer">
          <FaUserCircle className="w-6 h-6 text-red-600"/>
            {/* User Initial or Icon */}
            <span className="font-semibold text-black dark:text-white">
              Hi, {user.name.split(" ")[0]}
            </span>
            
        

          {/* Dropdown */}
          <div className="absolute hidden group-hover:flex flex-col right-0 bg-white dark:bg-slate-800 shadow-md rounded-lg mt-10 min-w-[120px]">
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-left text-sm hover:bg-red-600 hover:text-white"
            >
              Logout
            </button>
          </div>
        </div>
      ) : (
        <FaUserCircle
        className="w-6 h-6 text-red-600 cursor-pointer hover:text-red-700 transition "
        onClick={()=> setShowModal(true)}
        />
      )}
    </div>
    </nav>



      
      
        {showModal && (
          <div className="fixed inset-0 flex justify-center items-center backdrop-blur-sm bg-black/30 z-50">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg w-[90%] max-w-md relative">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-lg"
              >
                ✕
              </button>

              {/* Tabs */}
              <div className="flex mb-4">
                <button
                  className={`flex-1 py-2 font-semibold ${
                    isLogin
                      ? 'border-b-2 border-red-600 text-red-600'
                      : 'text-gray-500 dark:text-gray-300'
                  }`}
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
                <button
                  className={`flex-1 py-2 font-semibold ${
                    !isLogin
                      ? 'border-b-2 border-red-600 text-red-600'
                      : 'text-gray-500 dark:text-gray-300'
                  }`}
                  onClick={() => setIsLogin(false)}
                >
                  Signup
                </button>
              </div>

              <form onSubmit={handleAuth}>
                {!isLogin && (
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    className="w-full mb-3 border px-3 py-2 rounded dark:bg-slate-700 dark:text-white"
                  />
                )}

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  className="w-full mb-3 border px-3 py-2 rounded dark:bg-slate-700 dark:text-white"
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  required
                  className="w-full mb-3 border px-3 py-2 rounded dark:bg-slate-700 dark:text-white"
                />

                <button
                  type="submit"
                  className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
                >
                  {isLogin ? 'Login' : 'Sign Up'}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 bg-black text-white px-4 py-2 rounded-md shadow-lg animate-fade-in z-[1000]">
            {toast}
          </div>
        )}
      </>
   
  );
};

 export default Header;


//  className=  "text-black text-[15px] uppercase font-semibold cursor-pointer px-3 py-2 dark:text-white rounded-lg hover:bg-red-600 hover:text-white"

// import React, { useEffect } from 'react'
// import { useDarkMode } from '../components/DarkModeContext'
// // import about from '../assets/images/about.png'
// import AOS from 'aos'
// import 'aos/dist/aos.css'
// import { Link } from 'react-router-dom'

// const Abouts = () => {
//   useEffect(() => {
//     AOS.init({
//       offset: 200,
//       duration: 800,
//       easing: 'ease-in-sine',
//       delay: 100,
//     });
//   }, []);

//   const { darkMode } = useDarkMode();

//   return (
//     <div className={`${darkMode === "dark" ? "bg-black text-white" : "bg-white text-black"}`}>
//       <section
//         className="relative w-full h-[400px] flex justify-center items-center"
//         // style={{
//         //   backgroundImage: `url(${bannerimg})`,
//         //   backgroundSize: "cover",
//         //   backgroundPosition: "center",
//         // }}
//       >
//         {/* text on banner */}
//         <div className="relative z-10 text-center px-6">
//           <h1 className="text-4xl lg:text-6xl font-bold uppercase text-white drop-shadow-lg">
//             About Us
//           </h1>
//           <p className="mt-4 text-lg font-medium text-gray-300 drop-shadow-md">
//             Get to know who we are & what we do
//           </p>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Abouts;
