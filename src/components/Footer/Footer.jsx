import React from 'react'
import "./Footer.css"
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id="footer">
      <div className="footer-content">
        <div className="footer-content-left">

<p>"Serving happiness on every plate. Explore our diverse menu, enjoy fresh ingredients, and experience the taste you’ll love."</p>
      <div className="footer-social-icons">
        <img src={assets.facebook_icon} alt="" />
        <img src={assets.twitter_icon} alt="" />
        <img src={assets.twitter_icon} alt="" />
      </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About us</li>
                <li> Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
<h2>GET IN TOUCH</h2>
<ul>
    <li>+1-222-654-324 </li>
    <li>contact-spicy@gmail.com</li>
</ul>

        </div>
        
      </div>
      <hr/>
      <p className="footer-copyright">Copyright 2026 spicy@gmail.com-All Right Reserved</p>
    </div>
  )
}

export default Footer
