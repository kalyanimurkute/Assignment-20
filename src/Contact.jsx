import React from 'react'
import Navbar from './Navbar.jsx';
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
  <Navbar />
  <h3 className="contact-head">!!..Contact Page..!!</h3>
  <p>welcome to the contact page.</p>

  <div className="contact-box">
    <h4>Contact Info</h4>
    <p>Email: example@gmail.com</p>
    <p>Phone: 1234567890</p>
  </div>
</div>

  )
}

export default Contact;