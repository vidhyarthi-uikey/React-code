import React from "react";
import "./Home.css"


 function Footer(){
    return(
        <>
        <footer className="bg-dark text-white mt-5 p-4 text-center">
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-3">
            <h5>About Us</h5>
            <p>We are committed to providing the best service and products to our customers.</p>
          </div>

          <div className="col-md-4 mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-white text-decoration-none">Home</a></li>
              <li><a href="#" className="text-white text-decoration-none">Services</a></li>
              <li><a href="#" className="text-white text-decoration-none">About</a></li>
              <li><a href="#" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h5>Contact</h5>
            <p>Email: info@example.com</p>
            <p>Phone: +91 12345 67890</p>
          </div>

        </div>

        <hr className="bg-light" />

        <p className="mb-0">&copy; 2025 YourWebsiteName. All rights reserved.</p>
      </div>
    </footer>
        </>
    )
}

 function Footer2(){
    return(
        <>
        <h1 style={{color:"blue",}}>footer2</h1>
       <h1 className="para">vidhyarthi</h1>

        </>
    )
}
export{Footer,Footer2}