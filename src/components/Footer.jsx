import React from 'react'
import './Footer.css'

const Footer = () => {
    return (
    <div className="foot">
        <div className="footer-content">
            <div className="footer-section " style={{ textAlign: 'start' }}>
                <h3>About Us</h3>
                <p>
                    FFCS Organizer is a comprehensive platform designed to cater to all your academic needs, from planning your curriculum to connecting with faculty.
                </p>
            </div>
            <div className="footer-section social" id='social'>
                <h3>Follow Me</h3>
                <p style={{ marginBottom: 10 }}>Connect with me on social media</p>
                <div className="social-links">
                    <a href="https://www.linkedin.com/in/abhinay-s-bhadauria-a7b588250/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    <a href="https://github.com/AbhinayBhadauria99" target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                </div>
            </div>
        </div>
        <div className="footer-bottom">
            <p>&copy; 2025 FFCS Organizer. All rights reserved by Abhinay Bhadauria</p>
        </div>
        </div>
    )
}

export default Footer;