import React from 'react'
import '../assets/Styles/landingPage.css'
import walk from '../assets/Images/walk-removebg-preview.png'
import matrix from '../assets/Images/matrix-removebg-preview.png'
import shoes from '../assets/Images/shoes-removebg-preview.png'
import hoodie from '../assets/Images/hoodie-removebg-preview.png'


const LandingPage = () => {
  return (
    <>
    <div className="landingpage">
      <div className="box">
        <h1>WELCOME TO OUR SHOP</h1>
        <p>We believe great style doesn’t need to be complicated. Our goal is to deliver high-quality clothing and footwear that fits seamlessly into your daily life—simple, stylish, and made for everyone.</p>
      </div>
      <div className="flex-box">
      <div className="box1">
        <img src={hoodie} alt="" className='hoodie'/>
      </div>
      <div className="box1">
        <img src={matrix} alt="" className='matrix' />
      </div>
      <div className="box1">
        <img src={shoes} alt="" className='shoes'/>
      </div>
      </div>
    </div>
    </>
  )
}

export default LandingPage