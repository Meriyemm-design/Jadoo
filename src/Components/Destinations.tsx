import React from 'react'
// import styles from './Destinations.module.css'
import img from '../Assets/images/rome.webp'
import img2 from '../Assets/images/london.webp'
import img3 from '../Assets/images/europe.webp'
import img4 from '../Assets/images/springs.webp'

const destinations = [
    {
        img: img,
        title: "Rome, Italy",
        price: "$5,42k",
        days: "10 Days Trip"
    },
    {
        img: img2,
        title: "London, UK",
        price: "$4.2k",
        days: "12 Days Trip"
    },
    {
        img: img3,
        title: "Full Europe",
        price: "$15k",
        days: "28 Days Trip"
    }
]

const Destinations = () => {
    return (
        <div className="destination-Section main-padding">
            <div className="col-lg-3 col-md-6 col-sm-6">

            </div>
            <div> 
                <img src={img4} alt="" className='dest-img' style={{ width:'120px'}} />
            </div>
            <div>
                <div className="destination-Tagline main-tagline">Top Selling</div>
                <div className="destination-Title main-titles">Top Destinations</div>
            </div>
            <div className="cards_Row card-padding">

                <div className="container">
                    <div className="row">
                       
                            {destinations.map((dest, idx) => (
                                 <div className="col-lg-4 col-md-6 col-sm-6">
                                <div className="dest-card dest_cardImg" key={idx}>
                                    <img src={dest.img} alt={dest.title} className="card_Img" />
                                    <div className="card_Box">
                                        <div className="card_Info">
                                            <h6>{dest.title}</h6>
                                            <p>{dest.price}</p>
                                        </div>
                                        <div className="dest_Location">
                                            <span className="locationIcon">
                                                <i className="ri-compass-3-fill"></i>
                                            </span>
                                            <span>{dest.days}</span>
                                        </div>
                                    </div>
                                </div>
                                </div>
                            ))}
                        </div>
                    </div>
            

            </div>
        </div>
    )
}

export default Destinations