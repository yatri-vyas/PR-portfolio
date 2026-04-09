import React from 'react';

function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-lg header-navbar">
                <div className="container d-flex justify-content-between align-items-center">

                    {/* Logo */}
                    <a className="navbar-brand logo " href="#">
                        Furnish <span className=''>Template</span>
                    </a>

                    {/* Toggle Button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Menu */}
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto nav-menu">

                            <li className="nav-item">
                                <a href="#" className="nav-link">Home</a>
                            </li>

                            <li className="nav-item">
                                <a href="#" className="nav-link">About Us</a>
                            </li>

                            <li className="nav-item">
                                <a href="#" className="nav-link">Products</a>
                            </li>

                            <li className="nav-item">
                                <a href="#" className="nav-link">Testimonials</a>
                            </li>

                            <li className="nav-item">
                                <a href="#" className="nav-link">Contact</a>
                            </li>

                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="d-flex align-items-center ">
                        <i className="fa-solid fa-phone"></i>
                        <p className="mb-0 ms-2 fw-bold">+901234576</p>
                    </div>

                </div>
            </nav>
        </>
    );
}

export default Header;