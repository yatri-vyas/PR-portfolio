import React from 'react';

function Hero() {
    return (
        <section className='hero'>
            <div className="container">
                <div id="carouselExample" className="carousel slide">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <div className="container">
                                <div className="row align-items-center">

                                    {/* LEFT CONTENT */}
                                    <div className="col-6 text-start">

                                        <h5 className="text-warning fw-bold mb-2">
                                            25% Sale
                                        </h5>

                                        <h1 className="fw-bold display-4 mb-3">
                                            Comfy Sofa <br /> Home - Office
                                        </h1>

                                        <p className="text-muted mb-3">
                                            Comfortable and stylish sofa for your home office
                                        </p>

                                        <h3 className="fw-bold mb-3">
                                            $54
                                        </h3>

                                        <button className="btn btn-dark px-4 py-2 rounded-pill">
                                            View Details
                                        </button>
                                    </div>

                                    {/* RIGHT IMAGE */}
                                    <div className="col-6 text-center">
                                        <img
                                            src="https://themewagon.github.io/furnish/assets/images/slider-img-3.png"
                                            className="img-fluid"
                                            alt="sofa"
                                        />
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div className="container">
                                <div className="row align-items-center">
                                    <div className="col-6 text-start">

                                        <h5 className="text-warning fw-bold mb-2">
                                            25% Sale
                                        </h5>

                                        <h1 className="fw-bold display-4 mb-3">
                                            Comfy Sofa <br /> Home - Office
                                        </h1>

                                        <p className="text-muted mb-3">
                                            Comfortable and stylish sofa for your home office
                                        </p>
                                        <h3 className="fw-bold mb-3">
                                            $54
                                        </h3>

                                        <button className="btn btn-dark px-4 py-2 rounded-pill">
                                            View Details
                                        </button>
                                    </div>
                                    <div className="col-6 text-center">
                                        <img src="https://themewagon.github.io/furnish/assets/images/slider-img-1.png" className="img-fluid" alt="sofa" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div className="container">
                                <div className="row align-items-center">

                                    {/* LEFT CONTENT */}
                                    <div className="col-6 text-start">

                                        <h5 className="text-warning fw-bold mb-2">
                                            25% Sale
                                        </h5>

                                        <h1 className="fw-bold display-4 mb-3">
                                            Comfy Sofa <br /> Home - Office
                                        </h1>

                                        <p className="text-muted mb-3">
                                            Comfortable and stylish sofa for your home office
                                        </p>

                                        <h3 className="fw-bold mb-3">
                                            $54
                                        </h3>

                                        <button className="btn btn-dark px-4 py-2 rounded-pill">
                                            View Details
                                        </button>
                                    </div>

                                    {/* RIGHT IMAGE */}
                                    <div className="col-6 text-center">
                                        <img
                                            src="https://themewagon.github.io/furnish/assets/images/slider-img-3.png"
                                            className="img-fluid"
                                            alt="sofa"
                                        />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true" />
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true" />
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
        </section >
    );
}

export default Hero;
