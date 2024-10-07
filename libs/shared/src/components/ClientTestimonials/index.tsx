// 'use client';

// import { Button, Carousel, Container } from '@/React-Bootstrap';
// import { RIGHTARROWWHITE, TRAINING_ADV, TRAINING_CYC } from '@/assets/images';

// import { CLIENT_TESTIMONIAL } from 'constants/dummyData';
// import CustomImage from 'elements/ImageWithPlaceholder';
// import DUMMYUSER from '@/assets/images/homepage/ dummy-user.png';
// import Slider from 'react-slick';
// import TestimonialCard from './TestimonialCard';
// import { memo } from 'react';

// const sliderSettings = {
//   centerPadding: '60px',
//   slidesToShow: 3,
//   arrows: false,
//   dots: false,
//   infinite: false,
//   speed: 500,
//   cssEase: 'ease-out',
//   responsive: [
//     {
//       breakpoint: 768,
//       centerMode: true,
//       settings: {
//         centerPadding: '40px',
//         slidesToShow: 2,
//       },
//     },
//     {
//       breakpoint: 480,
//       settings: {
//         centerMode: true,
//         centerPadding: '60px',
//         slidesToShow: 1,
//       },
//     },
//   ],
// };

// const ClientTestimonials = () => (
//   <section className="testimonial">
//     <Container>
//       <h3 className="section-title">
//         What <span>People Say</span>
//       </h3>
//       <p className="sub-text">
//         Lorem ipsum dolor sit amet, dolor sit adipiscing Lorem ipsum dolor sit
//         amet, dolor sit adipiscing Lourem ipsum dolor sit amet, dolor sit
//         adipiscing. Lorem ipsum dolor sit amet, dolor sit adipiscing
//       </p>
//       {/* <Carousel indicators={false}>
//         {CLIENT_TESTIMONIAL.map((item, i) => (
//           <Carousel.Item key={item.name + i}>
//             <TestimonialCard
//               productImg={item.productImg}
//               userImage={item.userImage}
//               testimonial={item.testimonial}
//               name={item.name}
//               designation={item.designation}
//             />
//           </Carousel.Item>
//         ))}
//       </Carousel> */}
//       <Slider {...sliderSettings}>
//         <div className="slider-list">
//           <div className="carousal-card">
//             <div className="card-header">
//               <div className="image-container">
//                 <CustomImage
//                   src={DUMMYUSER}
//                   alt="User"
//                   width={48}
//                   height={48}
//                 />
//               </div>
//               <div className="rating">
//                 <span className="star"></span>
//                 <span className="star"></span>
//                 <span className="star"></span>
//                 <span className="star"></span>
//                 <span className="star"></span>
//                 <span className="text">(5.0)</span>
//               </div>
//             </div>
//             <div className="title">Adventure Training</div>
//             <p className="des">
//               Lorem ipsum dolor sit amet, dolor sit ading Lorem ipsum dolor sit
//               amet, dolor sit adipiscing Lourem ipsum dolor sit amet, dolor sit
//               adipiscing. Lorem ipsum dolor sit amet, dolor sit adipiscing Lorem
//               ipsum dolor sit amet, dolor sit ading Lorem ipsum dolor sit amet,
//               dolor sit adipiscing...
//             </p>
//             <div className="rating-image-container">
//               <CustomImage
//                 src={TRAINING_ADV}
//                 alt="User"
//                 width={80}
//                 height={60}
//               />
//               <CustomImage
//                 src={TRAINING_CYC}
//                 alt="User"
//                 width={80}
//                 height={60}
//               />
//             </div>
//           </div>
//         </div>
//         <div className="slider-list">
//           <div className="carousal-card">
//             <div className="card-header">
//               <div className="image-container">
//                 <CustomImage
//                   src={DUMMYUSER}
//                   alt="User"
//                   width={48}
//                   height={48}
//                 />
//               </div>
//               <div className="user-rating">
//                 <div className="rating">
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="text">(5.0)</span>
//                 </div>
//               </div>
//             </div>
//             <div className="title">Adventure Training</div>
//             <p className="des">
//               Lorem ipsum dolor sit amet, dolor sit ading Lorem ipsum dolor sit
//               amet, dolor sit adipiscing Lourem ipsum dolor sit amet, dolor sit
//               adipiscing. Lorem ipsum dolor sit amet, dolor sit adipiscing Lorem
//               ipsum dolor sit amet, dolor sit ading Lorem ipsum dolor sit amet,
//               dolor sit adipiscing...
//             </p>
//             <div className="rating-image-container">
//               <CustomImage
//                 src={TRAINING_ADV}
//                 alt="User"
//                 width={80}
//                 height={60}
//               />
//               <CustomImage
//                 src={TRAINING_CYC}
//                 alt="User"
//                 width={80}
//                 height={60}
//               />
//             </div>
//           </div>
//         </div>
//         <div className="slider-list">
//           <div className="carousal-card">
//             <div className="card-header">
//               <div className="image-container">
//                 <CustomImage
//                   src={DUMMYUSER}
//                   alt="User"
//                   width={48}
//                   height={48}
//                 />
//               </div>
//               <div className="user-rating">
//                 <div className="rating">
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="star"></span>
//                   <span className="text">(5.0)</span>
//                 </div>
//               </div>
//             </div>
//             <div className="title">Adventure Training</div>
//             <p className="des">
//               Lorem ipsum dolor sit amet, dolor sit ading Lorem ipsum dolor sit
//               amet, dolor sit adipiscing Lourem ipsum dolor sit amet, dolor sit
//               adipiscing. Lorem ipsum dolor sit amet, dolor sit adipiscing Lorem
//               ipsum dolor sit amet, dolor sit ading Lorem ipsum dolor sit amet,
//               dolor sit adipiscing...
//             </p>
//             <div className="rating-image-container">
//               <CustomImage
//                 src={TRAINING_ADV}
//                 alt="User"
//                 width={80}
//                 height={60}
//               />
//               <CustomImage
//                 src={TRAINING_CYC}
//                 alt="User"
//                 width={80}
//                 height={60}
//               />
//             </div>
//           </div>
//         </div>
//       </Slider>
//       <div className="text-center">
//         <Button variant="primary">
//           Explore All
//           <CustomImage
//             src={RIGHTARROWWHITE}
//             alt="Arrow"
//             width={32}
//             height={32}
//           />
//         </Button>
//       </div>
//     </Container>
//   </section>
// );

// export default memo(ClientTestimonials);
