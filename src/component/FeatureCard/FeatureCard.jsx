
import { Card, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';

const FeatureCard = () => {
  // الألوان الجديدة
  const PRIMARY_COLOR = '#15255b';   // أزرق داكن
  const SECONDARY_COLOR = '#832b2c'; // بني محمر
  const TEXT_COLOR = '#ffffff';      // أبيض

  // بيانات الميزات مع رموز Unicode
  const features = [
    {
      id: 1,
      icon: '⚡',
      title: "توليد سريع",
      description: "توليد الجداول خلال ثوانٍ باستخدام خوارزميات ذكية",
      color: `linear-gradient(135deg, ${PRIMARY_COLOR}, #1a2d6c)`,
      delay: 0.1
    },
    {
      id: 2,
      icon: '🧠',
      title: "ذكاء اصطناعي",
      description: "خوارزميات جينية متطورة لتحقيق أفضل النتائج",
      color: `linear-gradient(135deg, ${SECONDARY_COLOR}, #9a3a3a)`,
      delay: 0.2
    },
    {
      id: 3,
      icon: '✅',
      title: "دقة متناهية",
      description: "نتائج دقيقة خالية من التعارضات بنسبة 99%",
      color: `linear-gradient(135deg, ${PRIMARY_COLOR}, #1a2d6c)`,
      delay: 0.3
    },
    {
      id: 4,
      icon: '📊',
      title: "تصدير متعدد",
      description: "تصدير الجداول بصيغ Excel, , CSV",
      color: `linear-gradient(135deg, ${SECONDARY_COLOR}, #9a3a3a)`,
      delay: 0.4
    },
    
    
    {
      id: 7,
      icon: '👥',
      title: "تعاون فريق",
      description: "مشاركة الجداول بين أعضاء الفريق",
      color: `linear-gradient(135deg, ${PRIMARY_COLOR}, #1a2d6c)`,
      delay: 0.7
    },
    {
      id: 8,
      icon: '⏰',
      title: "توفير وقت",
      description: "توفير أكثر من 80% من الوقت  للجدولة",
      color: `linear-gradient(135deg, ${SECONDARY_COLOR}, #9a3a3a)`,
      delay: 0.8
    }
  ];

  // تأثيرات الحركة للحاوية
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  // تأثيرات الحركة للبطاقة
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    },
    hover: {
      y: -10,
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15
      }
    }
  };

  // تأثيرات الحركة للأيقونة
  const iconVariants = {
    hidden: { rotate: -180, scale: 0 },
    visible: {
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        delay: 0.3
      }
    },
    hover: {
      rotate: 360,
      scale: 1.2,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="features-section py-5" style={{ 
      background: 'linear-gradient(135deg, #f0f2f5 0%, #e4e7eb 100%)',
      color: '#333'
    }}>
      <div className="container">
        {/* عنوان القسم */}
        <motion.div 
          className="text-center mb-5"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="display-4 fw-bold mb-3" style={{ color: PRIMARY_COLOR }}>
            ميزات النظام المتطور
          </h2>
          <p className="lead" style={{ 
            maxWidth: '700px', 
            margin: '0 auto',
            color: '#555'
          }}>
            اكتشف القوة الكاملة لنظام الجدولة الذكي المصمم خصيصاً لتلبية احتياجات الجامعات والمؤسسات التعليمية
          </p>
        </motion.div>

        {/* بطاقات الميزات */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="features-container"
        >
          <Row className="g-4">
            {features.map((feature) => (
              <Col key={feature.id} lg={3} md={6} sm={6}>
                <motion.div
                  variants={cardVariants}
                  whileHover="hover"
                  custom={feature.delay}
                >
                  <Card 
                    className="feature-card h-100 border-0 shadow-lg"
                    style={{ 
                      borderRadius: '20px',
                      overflow: 'hidden',
                      border: 'none',
                      cursor: 'pointer',
                      background: TEXT_COLOR
                    }}
                  >
                    <Card.Body className="p-4 d-flex flex-column align-items-center text-center">
                      {/* الأيقونة المتحركة */}
                      <motion.div
                        className="icon-wrapper mb-4 d-flex align-items-center justify-content-center"
                        style={{
                          width: '80px',
                          height: '80px',
                          borderRadius: '50%',
                          background: feature.color,
                          color: TEXT_COLOR,
                          boxShadow: '0 10px 20px rgba(0, 0, 0, 0.2)'
                        }}
                        variants={iconVariants}
                      >
                        <div className="icon-inner" style={{ fontSize: '2.5rem' }}>
                          {feature.icon}
                        </div>
                      </motion.div>

                      {/* العنوان */}
                      <Card.Title 
                        className="fw-bold mb-3"
                        style={{ 
                          color: feature.id % 2 === 0 ? SECONDARY_COLOR : PRIMARY_COLOR,
                          fontSize: '1.4rem'
                        }}
                      >
                        {feature.title}
                      </Card.Title>

                      {/* الوصف */}
                      <Card.Text className="flex-grow-1" style={{ 
                        lineHeight: '1.6',
                        color: '#555'
                      }}>
                        {feature.description}
                      </Card.Text>

                      {/* خط زخرفي */}
                      <div 
                        className="mt-3"
                        style={{
                          width: '60px',
                          height: '3px',
                          background: feature.color,
                          borderRadius: '5px'
                        }}
                      />
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

       
      </div>

      {/* CSS الإضافي */}
      <style jsx>{`
        .feature-card {
          transition: all 0.3s ease;
        }
        
        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3) !important;
        }
        
        .features-section {
          position: relative;
          overflow: hidden;
        }
        
        /* نمط النقاط في الخلفية */
        .features-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            radial-gradient(${PRIMARY_COLOR}20 2px, transparent 2px),
            radial-gradient(${SECONDARY_COLOR}20 2px, transparent 2px);
          background-size: 50px 50px;
          background-position: 0 0, 25px 25px;
          opacity: 0.3;
          z-index: 0;
        }
        
        .features-container {
          position: relative;
          z-index: 1;
        }
        
        @media (max-width: 768px) {
          .feature-card {
            margin-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default FeatureCard;