import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <>
    
    <footer>
      <p>Questions? Contact us.</p>

      <div>
        <a id="footer-links" href="#">FAQ</a>
        <a id="footer-links" href="#">Help Center</a>
        <a id="footer-links" href="#">Account</a>
        <a id="footer-links" href="#">Media Center</a>
      </div>

      <div>
        <a id="footer-links" href="#">Investor Relations</a>
        <a id="footer-links" href="#">Jobs</a>
        <a id="footer-links" href="#">Ways to Watch</a>
        <a id="footer-links" href="#">Terms of Use</a>
      </div>

      <div>
        <a id="footer-links" href="#">Privacy</a>
        <a id="footer-links" href="#">Cookie Preferences</a>
        <a id="footer-links" href="#">Corporate Information</a>
        <a id="footer-links" href="#">Contact Us</a>
      </div>

      <div>
        <a id="footer-links" href="#">Speed Test</a>
        <a id="footer-links" href="#">Legal Notices</a>
        <a id="footer-links" href="#">Only on Netflix</a>
      </div>

      <div>
      <select>
        <option>English</option>
        <option>Hindi</option>
      </select>

      <p id="project-id">Netflix India</p>
      </div>

    </footer>
    
    </>
  )
}

export default Footer