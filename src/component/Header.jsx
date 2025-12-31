import React, { useState } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Header = () => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const navItems = [
    { id: 1, name: 'الرئيسية', path: '/', icon: 'fas fa-home' },
    { id: 2, name: 'توليد الجدول', path: '/input', icon: 'fas fa-calendar-alt' },
    { id: 3, name: 'النتائج', path: '/results', icon: 'fas fa-table' },
    { id: 4, name: 'الإحصائيات', path: '/statistics', icon: 'fas fa-chart-bar' },
    { id: 5, name: 'التعليمات', path: '/instructions', icon: 'fas fa-question-circle' },
  ];

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={navVariants}
    >
      <Navbar 
        style={{ backgroundColor: '#15245a',color: 'white',direction: 'rtl' }} 
        variant="dark" 
        expand="lg" 
        expanded={expanded}
        className=" shadow"
        
      >
        <Container>
          <motion.div variants={itemVariants}>
            <Navbar.Brand as={Link} to="/" className="d-flex align-items-center ">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                
              </motion.div>
              <div>
                <img src='/public/assets/img/logo.png' alt="Logo" height="20" className="me-2 h-15" />
              </div>
            </Navbar.Brand>
          </motion.div>

          <Navbar.Toggle 
            aria-controls="basic-navbar-nav" 
            onClick={() => setExpanded(!expanded)}
          />

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              {navItems.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Nav.Link 
                    as={Link}
                    to={item.path}
                    className="mx-2 px-3 py-2 rounded color-white"
                    style={{
                      transition: 'all 0.3s',
                      border: '1px solid transparent'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#7e2f2e';
                      e.currentTarget.style.backgroundColor = 'rgba(52, 148, 230, 0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'transparent';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                    onClick={() => setExpanded(false)}
                  >
                    <i className={`${item.icon} me-2`}></i>
                    {item.name}
                  </Nav.Link>
                </motion.div>
              ))}
            </Nav>

            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                variant="danger" 
                className="px-4"
                style={{ backgroundColor: "#7e2f2e" }}
                onClick={() => navigate('/input')}
              >
                
                ابدأ الآن
              </Button>
            </motion.div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.div>
  );
};

export default Header;