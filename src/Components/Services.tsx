import React from 'react'
import img from '../Assets/images/satellite.webp'
import img2 from '../Assets/images/plane.webp'
import img3 from '../Assets/images/mic.webp'
import img4 from '../Assets/images/setting-icon.webp'
import img5 from '../Assets/images/red-rectangle.webp'

const Services = () => {
    return (
        <>
            <div className="service-sect main-padding">

                {/* <img src={img5} alt="" /> */}
                <div className="container">
                    <div className="service-text main-text-body-css">
                        <h3 className='service-tagline main-tagline'>CATEGORY</h3>
                        <h1 className='service-title main-titles'>WHAT We Offer Best Services</h1>
                        {/* <p className='service-desc'>We provide a wide range of services to cater to all your travel needs. From booking flights and hotels to organizing tours and activities, we've got you covered.</p> */}
                    </div>

                    <div className="service-cards card-padding">
                        <div className="row ">
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="servc-card">
                                    <div className="card-icon">
                                        <img src={img} alt="Home" />
                                    </div>
                                    <h3 className='cards-title'>Calculated Weather </h3>
                                    <p className='card-desc'>Built Wicket longer admire do barton vanity itself do in it.</p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="servc-card" style={{ position: 'relative' }}>
                                    <div className="card-icon">
                                        <img src={img2} alt="Home" />
                                    </div>
                                    <h3 className='cards-title'>Best Flights </h3>
                                    <p className='card-desc'>Engrossed listening. Park gate sell they west hard for the.</p>
                                    <div className='service_img'>
                                        <img src={img5} alt="" style={{ width: '80px' }} />
                                    </div>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="servc-card">
                                    <div className="card-icon">
                                        <img src={img3} alt="Home" />
                                    </div>
                                    <h3 className='cards-title'>Local Events </h3>
                                    <p className='card-desc'>Barton vanity itself do in it. Preferd to men it engrossed listening. </p>
                                </div>
                            </div>
                            <div className="col-12 col-sm-6 col-lg-3">
                                <div className="servc-card">
                                    <div className="card-icon">
                                        <img src={img4} alt="Home" />
                                    </div>
                                    <h3 className='cards-title'>Customization</h3>
                                    <p className='card-desc'>We deliver outsourced aviation services formilitary customers.</p>
                                </div>
                            </div>
                        </div>



                        {/* <div className="row">
                            <div className="col-3">
                            <div className="servc-card custom-card">
                                <div className="card-icon" style={{ position: 'relative', left: 0, top: 0, marginBottom: '16px' }}>
                                    <img src={img} alt="Custom Icon" />
                                </div>
                                <h3 className="card-title">New Service</h3>
                                <p className="card-desc">This is a description of the new service card, demonstrating the requested layout.</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="servc-card custom-card">
                                <div className="card-icon" style={{ position: 'relative', left: 0, top: 0, marginBottom: '16px' }}>
                                    <img src={img2} alt="Custom Icon" />
                                </div>
                                <h3 className="card-title">New Service</h3>
                                <p className="card-desc">This is a description of the new service card, demonstrating the requested layout.</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="servc-card custom-card">
                                <div className="card-icon" style={{ position: 'relative', left: 0, top: 0, marginBottom: '16px' }}>
                                    <img src={img3} alt="Custom Icon" />
                                </div>
                                <h3 className="card-title">New Service</h3>
                                <p className="card-desc">This is a description of the new service card, demonstrating the requested layout.</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="servc-card custom-card">
                                <div className="card-icon" style={{ position: 'relative', left: 0, top: 0, marginBottom: '16px' }}>
                                    <img src={img4} alt="Custom Icon" />
                                </div>
                                <h3 className="card-title">New Service</h3>
                                <p className="card-desc">This is a description of the new service card, demonstrating the requested layout.</p>
                            </div>
                        </div>
                        </div> */}
                        {/* Add your service cards here */}

                    </div>
                </div>
            </div>
        </>
    )
}

export default Services