import React from 'react'
// import styles from './Booking.module.css'
import img from '../Assets/images/selection-rectangle.webp'
import img2 from '../Assets/images/swimming.webp'
import img3 from '../Assets/images/vehicle.webp'
import img4 from '../Assets/images/greece-rome.webp'
import img5 from '../Assets/images/axon.webp'
import img6 from '../Assets/images/expedia.webp'
import img7 from '../Assets/images/jetstar.webp'
import img8 from '../Assets/images/qantas.webp'
import img9 from '../Assets/images/talia.webp'

const Booking = () => {
    return (
        <>
            <div className="booking_Section main-padding">
                <div className="container">
                    <div className="row">
                        <div className="bookng_Sec" >
                            <div className="col-6 ">
                                <div className="booking_left" >
                                    <h4 className="booking_Tagline main-tagline">Easy and Fast</h4>
                                    <h1 className="booking_Title main-titles">
                                        Book Your Next Trip<br />In 3 Easy Steps
                                    </h1>
                                    <div className="booking_cards card-padding">
                                        {/* Card 1 */}
                                        <div className="book_card_1">
                                            <div className="booking_Icon">
                                                <img src={img} alt="Choose Destination" style={{ width: 50, height: 50 }} />
                                            </div>
                                            <div>
                                                <h5 className="bookg_Title">Choose Destination</h5>
                                                <p className="bookg_Desc">
                                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.
                                                </p>
                                            </div>
                                        </div>
                                        {/* Card 2 */}
                                        <div className="book_card_1">
                                            <div className="booking_Image">
                                                <img src={img2} alt="Make Payment" style={{ width: 50, height: 50 }} />
                                            </div>
                                            <div>
                                                <h5 className="bookg_Title">Make Payment</h5>
                                                <p className="bookg_Desc">
                                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.
                                                </p>
                                            </div>
                                        </div>
                                        {/* Card 3 */}
                                        <div className="book_card_1">
                                            <div className="booking_Icon">
                                                <img src={img3} alt="Reach Airport" style={{ width: 50, height: 50 }} />
                                            </div>
                                            <div>
                                                <h5 className="bookg_Title">Reach Airport on Selected Date</h5>
                                                <p className="bookg_Desc">
                                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="col-6">   {/* Right: Card */}
                                <div className="booking_right" >
                                <img src={img4} alt="" style={{ maxWidth: '500px', height: 'auto' }} />
                            </div>
                            </div>
                          
                            
                        </div>
                    </div>
                </div>
            </div>

        </>

    )
}

export default Booking