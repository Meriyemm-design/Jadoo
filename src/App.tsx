import React from 'react';
import { BrowserRouter as Router, Route, Routes, BrowserRouter } from 'react-router-dom';
import 'remixicon/fonts/remixicon.css'
import Home from './Components/Home';
import './Styles/style.css'
import Services from './Components/Services';
import Destinations from './Components/Destinations'
import Hamburger from './Components/Hamburger';
import Booking from './Components/Booking';
import Subscription from './Components/Subscription';
import Testimonials from './Components/Testimonials';
// import Test from './Components/Test'



function App() {
  return (

    <>
      <BrowserRouter>
        {/* <Header /> */}
        <Hamburger /> 
        <Routes>
          <Route path="/" element={<Home />} />     {/* Add more routes here as needed */}
        </Routes>
      </BrowserRouter>
      <Services />
      <Destinations />
      {/* <Test />  */}
      <Booking /> 
      <Testimonials />
      <Subscription />

    </>
  );
}

export default App;
