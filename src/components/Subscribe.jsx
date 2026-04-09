import React from 'react';

function Subscribe() {
    return (
        <>
            <section className='subscribe'>
                <div className="conatiner">
                    <div className="row" style={{
                        padding: "100px"
                    }}>
                        <div className="col-12">
                            <div className='text-center'>
                                <h3 className='display-5 fw-normal'>Subscribe to our Newsletter</h3>
                                <input type="text" className='mt-2 pt-2 pb-2 ps-3 rounded-2 border-1' style={{
                                    paddingRight: "200px"
                                }} placeholder='Enter your email' />
                                <button className='btn btn-dark ms-4 p-2'>Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Subscribe;
