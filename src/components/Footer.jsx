import React from 'react';

function Footer() {
  return (
    <>
      <section className='footer bg-dark' >
        <div className="container">
          <div className="row" style={{ paddingTop: "100px" }}>
            <div className="col-12 d-flex justify-content-between">
              <a className="text-decoration-none text-light fs-5 fw-lighter lh-1" href="#">
                Furnish <br /> Template
              </a>
              <div className="text-white" id="">
                <ul className="mt-4 fs-5 list-unstyled d-flex">

                  <li className="nav-item me-4">
                    <a href="#" className="nav-link">Home</a>
                  </li>

                  <li className="nav-item me-4">
                    <a href="#" className="nav-link">About Us</a>
                  </li>

                  <li className="nav-item me-4">
                    <a href="#" className="nav-link">Products</a>
                  </li>

                  <li className="nav-item me-4">
                    <a href="#" className="nav-link">Testimonials</a>
                  </li>

                  <li className="nav-item me-4">
                    <a href="#" className="nav-link">Contact</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-6" style={{ paddingTop: "150px" }}>
              <h1 className='display-3 text-white'>We Design all over <br /> the world</h1>
            </div>
            <div className="col-6 " style={{ paddingTop: "100px" }}>
              <div className="d-flex justify-content-center align-items-center py-5">
                <div className="d-flex gap-4">

                  <div className="border d-flex justify-content-center align-items-center" style={{ width: "70px", height: "70px" }}>
                    <i className="fa-brands fa-facebook-f text-white"></i>
                  </div>

                  <div className="border d-flex justify-content-center align-items-center" style={{ width: "70px", height: "70px" }}>
                    <i className="fa-brands fa-twitter text-white"></i>
                  </div>

                  <div className="border d-flex justify-content-center align-items-center" style={{ width: "70px", height: "70px" }}>
                    <i className="fa-brands fa-instagram text-white"></i>
                  </div>

                  <div className="border d-flex justify-content-center align-items-center" style={{ width: "70px", height: "70px" }}>
                    <i className="fa-brands fa-linkedin-in text-white"></i>
                  </div>

                </div>
              </div>
            </div>
          </div>
          <div className="row ">
            <div className="col-6" style={{paddingTop:"8rem"}}>
              <h5 className='text-white'>Email Id <br />
                <span className='fs-1'>Info@example.com</span>
                </h5>
            </div>
            <div className="col-6 pb-5" style={{paddingTop:"8rem"}}>
              <div className='d-flex justify-content-center align-items-center'>
              <button className='btn border py-3 px-4 btn-dark'>CONTACT</button>
              </div>
            </div>
          </div>
          <hr className='text-white'  />
          <div className="row fs-6">
            <div className="col-6">
              <div className='pt-5 pb-5'>
                <p className='text-white'>© 2025 Furnish. Developed by CodesCandy • Distributed by ThemeWagon. All rights reserved.</p>
              </div>
            </div>
            <div className="col-6">
              <div className='pt-5 pb-5 d-flex justify-content-center align-items-center'>
              <ul className=' text-white list-unstyled d-flex'>
                <li className='me-5' >Privacy Policy </li>
                <li>Terms of Service</li>
              </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
