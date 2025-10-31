
import React from 'react'
import Hero from './sections/Hero'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './sections/About'
import { DarkModeProvider } from './components/DarkModeContext'
import PopularAreas from './sections/PopularAreas'
import Properties from './sections/Properties'
import Services from './sections/Services'
import Client from './sections/Client'
import Contact from './sections/Contact'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Abouts from './Pages/Abouts'
import ContactDetail from './Pages/ContactDetail'
import PropertyList from './Pages/PropertyList'
import PropertiesDetail from './Pages/PropertiesDetail'
import { property } from './components/export'
import ServiceDetail from './Pages/ServiceDetails'
import ServiceList from './Pages/ServiceList'
const App = () => {
  return (
<DarkModeProvider>
  <Router>
    <div className='min-h-screen'>
      <Header/>
      {/* Home page */}
      <Routes>
        <Route path="/" element={
          <>
          <Hero/>
          <About/>
          <PopularAreas/>
          <Properties/>
          <Services/>
          <Client/>
          <Contact/>
          </>
          }/>
          {/* About page */}
          <Route path="/abouts" element={<Abouts />}/>
          <Route path="/contactdetail" element={<ContactDetail />}/>
          <Route path='/properties' element={<PropertyList/>}/>
          <Route path="/property/:id" element={<PropertiesDetail properties={property}/>}/>
          <Route path='/services' element={<ServiceList/>}/>
          <Route path="/service/:id" element={<ServiceDetail/>}/>
      </Routes>
      <Footer/>
    </div>
  </Router>
</DarkModeProvider>
  )
}

export default App






// import React from 'react'
// import Hero from './sections/Hero'
// import Header from './components/Header'
// import Footer from './components/Footer'
// import About from './sections/About'
// import PopularAreas from './sections/PopularAreas'
// import Properties from './sections/Properties'
// import Services from './sections/Services'
// import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
// import Contact from './sections/Contact'
// import { DarkModeProvider } from './components/DarkModeContext'
// import Client from './sections/Client'
// import Abouts from './Pages/Abouts'
// import ContactDetail from './Pages/ContactDetail'
// import PropertyList from './Pages/PropertyList'
// import PropertiesDetail from './Pages/PropertiesDetail'
// import { property } from './components/export'
// import ServiceDetails from './Pages/ServiceDetails'
// import ServiceList from './Pages/ServiceList'



// const App = () => {
//   return (
    
//     <DarkModeProvider>
//     <Router>
//     <div className='min-h-screen'>
//       <Header/>

//       {/* home page */}
//       <Routes>

//         <Route path='/' element={
//         <>
//       <Hero/>
//       <About/>
//       <PopularAreas/>
//       <Properties/>
//       <Services/>
//       <Client/>
//       <Contact/>
      

//       </>
//         }/>
//         <Route path="/abouts" element={<Abouts/>}/>
//         <Route path="/contactdetail" element={<ContactDetail/>}/> 
//         <Route path="/properties" element={<PropertyList/>}/>
//         <Route path="/property/:id" element={<PropertiesDetail properties={property}/>}/>
//         <Route path="/services" element={<ServiceList/>}/>
//         <Route path="/service" element={<ServiceDetails/>}/>
        

//       </Routes>
//       <Footer/>
      

//     </div>
//     </Router>
    
//     </DarkModeProvider>
   

    
//   )
// }

// export default App