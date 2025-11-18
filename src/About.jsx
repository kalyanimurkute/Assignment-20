import React from 'react'
import "./About.css";
import Navbar from './Navbar.jsx';
function About() {
  return (
    <div className="about-page">
        <Navbar />
        <h3 className="head">!!..About Page..!!</h3>
        <p>welcome to the about page.</p>
    </div>
  )
}

export default About;