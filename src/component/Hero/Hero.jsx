
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import './Hero.css';
import FeatureCard from '../FeatureCard/FeatureCard';

const Hero = () => {
  // تأثيرات الحركة
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
    <section className="hero-section">
      {/* صورة الخلفية */}
      <div 
        className="hero-background"
        style={{ 
          backgroundImage: `url('/assets/img/hero.jpg')` 
        }}
      ></div>
      
      <div className="hero-overlay"></div>

      <Container>
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="mb-5 mb-lg-0">
            <motion.div
              variants={textVariants}
              initial="hidden"
              animate="visible"
              className="hero-content"
            >
              <motion.div 
                variants={itemVariants}
                className="badge-container mb-4"
              >
                <span className="badge-primary">
                  <i className="fas fa-crown me-2"></i>
                  نظام متطور
                </span>
              </motion.div>

              <motion.h1 
                variants={itemVariants}
                className="hero-title mb-4"
              >
                نظام الجدولة الأكاديمية
                <span > الذكي</span>
              </motion.h1>

              <motion.p 
                variants={itemVariants}
                className="hero-subtitle mb-5"
              >
                حل متكامل لتوليد الجداول الدراسية باستخدام أحدث تقنيات الذكاء الاصطناعي. 
                صُمم خصيصاً لمساعدتك في إنشاء جداول دراسية متوازنة وخالية من التعارضات 
                في أقل وقت ممكن.
              </motion.p>

              
            </motion.div>
          </Col>
        </Row>
      </Container>
      {/* <Card/> */}
     
    </section>
    <FeatureCard/>
    </>
    
    
  );
};

export default Hero;