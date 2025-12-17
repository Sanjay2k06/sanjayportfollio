import { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './CircularGallery.css';

gsap.registerPlugin(ScrollTrigger);

const CircularGallery = () => {
  const titleRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      }
    );

    gsap.fromTo(
      swiperRef.current,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        scrollTrigger: {
          trigger: swiperRef.current,
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1,
        },
      }
    );
  }, []);

  const galleryImages = [
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/qsbt8uv9_WhatsApp%20Image%202025-12-17%20at%2010.21.00%20PM.jpeg',
      title: 'Hackathon Collaboration',
      description: 'Team collaboration during technical event',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/hoqqyipp_WhatsApp%20Image%202025-12-17%20at%2010.25.17%20PM%20%282%29.jpeg',
      title: 'IoT Hardware Setup',
      description: 'ESP32 development and sensor integration',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/amgtpt4e_WhatsApp%20Image%202025-12-17%20at%2010.25.16%20PM.jpeg',
      title: 'Team Workspace',
      description: 'Collaborative development environment',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/y8r62k6a_WhatsApp%20Image%202025-12-17%20at%2010.25.17%20PM%20%281%29.jpeg',
      title: 'ESP32 Development',
      description: 'Building IoT solutions with microcontrollers',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_3a757823-5b81-4577-be73-afee788cdfb0/artifacts/7iahnug3_WhatsApp%20Image%202025-12-17%20at%2010.25.18%20PM.jpeg',
      title: 'Project Demo',
      description: 'Showcasing technical innovations',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_dark-dev-folio-1/artifacts/n62w91ao_WhatsApp%20Image%202025-12-17%20at%2010.25.17%20PM%20%282%29.jpeg',
      title: 'Hardware Integration',
      description: 'Circuit design and prototyping',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_dark-dev-folio-1/artifacts/ay2hoc65_WhatsApp%20Image%202025-12-17%20at%2010.25.18%20PM%20%281%29.jpeg',
      title: 'Technical Workshop',
      description: 'Knowledge sharing and innovation',
    },
  ];

  return (
    <section className="gallery-section" id="gallery">
      <div className="gallery-wrapper">
        <motion.div
          ref={titleRef}
          className="gallery-header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Journey Through Innovation</h2>
          <p className="section-subtitle">
            Moments captured from hackathons, projects, and hardware development
          </p>
        </motion.div>

        <div ref={swiperRef} className="gallery-container">
          <Swiper
            modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 40,
              stretch: 0,
              depth: 120,
              modifier: 1,
              slideShadows: true,
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            loop={true}
            speed={800}
            className="enhanced-swiper"
          >
            {galleryImages.map((image, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  className="gallery-slide-enhanced"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="slide-image-wrapper">
                    <img src={image.url} alt={image.title} />
                    <div className="slide-gradient"></div>
                  </div>
                  <div className="slide-overlay-enhanced">
                    <h3 className="slide-title-enhanced">{image.title}</h3>
                    <p className="slide-description">{image.description}</p>
                    <div className="slide-indicator"></div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default CircularGallery;