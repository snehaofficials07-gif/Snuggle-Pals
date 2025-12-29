import logo from './logo.svg';
import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import Products from './components/Products/Products';
import Cartpage from './components/Cartpage';
import { Provider } from "react-redux";
import { store } from "./Reduxx/store";
import Orderspage from './components/Orderspage';
import HomeNav from './components/Home Page/HomeNav';
import Navbar from './components/Common Nav/Navbar';
import Blog from './components/BLOGS/Blog';
import BlogDetails from './components/BLOGS/BlogDetails';
import Services from './components/SERVICESS/Services';
import BabySitter from './components/SERVICESS/BabySitter';
import BabyCare from './components/SERVICESS/BabyCare';
import SigninGoogle from './components/Authentication/SigninGoogle';
import SignupWithEmail from './components/Authentication/SignupWithEmail';
import Stories from './components/STORIESS/Stories';
import StoryView from './components/STORIESS/StoryView';
import Wishlist from "./components/Wishlist";

// import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { useEffect } from 'react';

function SwalCloser() {
  const location = useLocation();

  useEffect(() => {
    Swal.close(); // 👈 route change → close popup
  }, [location]);

  return null;
}



function App() {

  

  return (
    <div  className='app'>




      {/* <SP_Nav/>

      <Products/> */}



      <BrowserRouter>
      <SwalCloser />

      <Navbar/>
      <div className="page-content">

        <Routes>


          <Route path='/products' element={<Products />} />

          <Route path='/cart' element={<Cartpage />} />

          <Route path='/homenav' element={<HomeNav/>} />
         
          <Route path='orders' element={<Orderspage/>} />

          <Route path='/blogs' element={<Blog/>} /> 

          <Route path="/blogdetail/:id"element={<BlogDetails/>} /> 

          <Route path='/services' element={<Services/>} />

          <Route path='/baby-sitter' element={<BabySitter/>} />

          <Route path='/babycare' element={<BabyCare/>} />

          <Route path='/SigninGoogle' element={<SigninGoogle/>} />

          <Route path='/SignupWithEmail' element={<SignupWithEmail/>} />

          <Route path='/stories' element={<Stories/>} />

         <Route path="/storyview/:id" element={<StoryView />} />

         <Route path='/wishlist' element={<Wishlist/>} />





        </Routes>
      </div>



      </BrowserRouter>




    </div>
  );
}

export default App;
