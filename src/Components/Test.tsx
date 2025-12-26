import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import user from '../Assets/images/image.webp';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
// import './TestimonialSliderCustom.css'; // Optional: use if separating CSS

const testimonials = [
    {
        // img: user,
        name: 'John Doe',
        message: 'This is the best service I’ve ever used!',
        role: 'CEO, Example Co.',
    },
    {
        // img: user,
        name: 'Jane Smith',
        message: 'Superb experience and great value!',
        role: 'Marketing Lead, XYZ Inc.',
    },
    {
        // img: user,
        name: 'Alice Johnson',
        message: 'They truly care about their customers.',
        role: 'Designer, Pixel Art',
    },
];

const TestimonialSlider = () => {
    return (
        <div className="testimonial-slider-wrapper">
            <div className="testimonial-slider-box">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    navigation={{
                        nextEl: '.testimonial-arrow-next',
                        prevEl: '.testimonial-arrow-prev',
                    }}
                    pagination={{ el: '.testimonial-pagination', clickable: true }}
                    autoplay={{ delay: 3000 }}
                    loop
                >
                    {testimonials.map((item, index) => (
                        <SwiperSlide key={index}>

                            <div className="testimonial-slide-card">

                                <div className="testimonial-info">
                                    <p className="testimonial-slide-message">“{item.message}”</p>
                                    <h5 className="testimonial-slide-name">{item.name}</h5>
                                    <p className="testimonial-slide-role">{item.role}</p>
                                </div>

                                <div className="testimonial-slide-image">
                                    <img src={user} alt="" style={{ width: '70px' }} />
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Arrows */}
                <div className="test_arrows">
                    <div className="testimonial-arrow-prev"> ‹ </div>
                    <div className="testimonial-arrow-next"> › </div>
                </div>


                {/* Pagination */}
                <div className="testimonial-pagination"></div>
            </div>
        </div>
    );
};

export default TestimonialSlider;
