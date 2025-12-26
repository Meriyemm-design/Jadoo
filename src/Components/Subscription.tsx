import React from 'react'
import logo from '../Assets/images/jadoo_.webp'
import play from '../Assets/images/google_play.webp'
import apple from '../Assets/images/play_store.webp'
import send from '../Assets/images/send_icon.webp'
import stars from '../Assets/images/stars-pattern.webp'
import img from '../Assets/images/axon.webp'
import img2 from '../Assets/images/expedia.webp'
import img3 from '../Assets/images/jetstar.webp'
import img4 from '../Assets/images/qantas.webp'
import img5 from '../Assets/images/talia.webp'

const Subscription = () => {
    return (
        <>
            {/* <div className="LogoSection main-padding">
                <div className="container">
                    <div className="col-12">
                        <div className="row">
                            <div className="logos">
                                <div className="col-2">
                                    <img src={img} alt="" />
                                </div>
                                <div className="col-2">
                                    <img src={img2} alt="" />
                                </div>
                                <div className="col-2">
                                    <img src={img3} alt="" />
                                </div>
                                <div className="col-2">
                                    <img src={img4} alt="" />
                                </div>
                                <div className="col-2">
                                    <img src={img5} alt="" />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div> */}

            <div className="brand-section main-padding">
                <div className="container">
                    <div className="row justify-content-center align-items-center text-center">
                        <div className="col-6 col-sm-4 col-md-2 mb-4 brand-card">
                            <img src={img} alt="axon" className="brand-logo" />
                        </div>
                        <div className="col-6 col-sm-4 col-md-2 mb-4">
                            <img src={img2} alt="jetstar" className="brand-logo" />
                        </div>
                        <div className="col-6 col-sm-4 col-md-2 mb-4">
                            <div className="logo-highlight p-3">
                                <img src={img3} alt="expedia" className="brand-logo" />
                            </div>
                        </div>
                        <div className="col-6 col-sm-4 col-md-2 mb-4">
                            <img src={img4} alt="qantas" className="brand-logo" />
                        </div>
                        <div className="col-6 col-sm-4 col-md-2 mb-4">
                            <img src={img5} alt="alitalia" className="brand-logo" />
                        </div>
                    </div>
                </div>
            </div>




            <div className="jadoo-subscribe-wrapper main-padding">
                <div className="stars_img">
                    <img src={stars} alt="" style={{ width: '180px' }} />
                </div>
                <div className="container jadoo-subscribe-container">
                    {/* Decorative Background Elements */}
                    {/* <div className="jadoo-subscribe-deco jadoo-subscribe-circle">
                        <img src={stars} alt="" />
                    </div> */}

                    {/* Plane Icon */}
                    <div className="jadoo-subscribe-icon">
                        <img src={send} alt="" style={{ width: '80px', height: '80px' }} />
                        {/* <i className="ri-navigation-fill"></i> */}
                    </div>
                    <h2 className="jadoo-subscribe-heading">
                        Subscribe to get information, latest news and other interesting offers about Jadoo
                    </h2>
                    <div className="jadoo-subscribe-form">
                        <div className="subscribe-box">
                            <div className="input__field">
                                <i className="ri-mail-line"></i>
                                <input type="email" placeholder="johndoe@gmail.com" />
                            </div>

                            <div className="jadoo-subscribe-button-col">
                                <button className="jadoo-subscribe-btn">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <footer className="footer main-padding">
                <div className="footer-column">
                    <a href='#' className="footer-brand">
                        <img src={logo} alt="Logo" width="120" height="50" className="custom-logo" />
                    </a>
                    <p className="footer-description">
                        We always make our customers happy by providing as many choices as
                        possible
                    </p>
                </div>
                <div className="rigth_footer_columns">
                    <div className="footer-column">
                        <div className="footer-title">About</div>
                        <div className="footer-links">
                            <a href="#">About</a>
                            <a href="#">Careers</a>
                            <a href="#">Mobile</a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <div className="footer-title">Contact</div>
                        <div className="footer-links">
                            <a href="#">Help/FAQ</a>
                            <a href="#">Press</a>
                            <a href="#">Affilates</a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <div className="footer-title">More</div>
                        <div className="footer-links">
                            <a href="#">Airlinefees</a>
                            <a href="#">Airline</a>
                            <a href="#">Low fare tips</a>
                        </div>
                    </div>

                    <div className="footer-column footer-subscribe">
                        <div className="footer-social-icons">
                            <i className="ri-facebook-circle-fill"></i>
                            <i className="ri-twitter-fill"></i>
                            <i className="ri-instagram-line"></i>
                        </div>
                        <div className="footer-title">
                            Discover our app
                        </div>
                        <div className="subscribe-box">
                            <a href="#" className="subscribe-img">
                                <img src={play} alt="" style={{ width: '150px', height: '50px' }} />
                            </a>
                            <a href="#" className="subscribe-img">
                                <img src={apple} alt="" style={{ width: '150px', height: '50px' }} />
                            </a>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Subscription