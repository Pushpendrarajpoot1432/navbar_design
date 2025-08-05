import React, { useEffect } from 'react'
import './App.css'
import Navbar from './component/Navbar'
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles

const App = () => {

  useEffect(()=>{
    AOS.init();
  },[])
  return (
    <>
      <Navbar/>
    </>
  )
}

export default App