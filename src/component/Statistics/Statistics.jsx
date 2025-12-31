import React from 'react';
import { Card, Row, Col, Alert, ProgressBar, Table, Badge } from 'react-bootstrap';

const Statistics = ({ statistics }) => {
  if (!statistics || Object.keys(statistics).length === 0) {
    return (
      <Card className="glass-card p-5 text-center">
        <Alert variant="info">
          <h4 className="mb-3">
            <i className="fas fa-info-circle me-2"></i>
            لا توجد إحصائيات متاحة
          </h4>
          <p className="mb-0">يرجى توليد الجدول أولاً لعرض الإحصائيات</p>
        </Alert>
      </Card>
    );
  }

  // التحقق من وجود البيانات وتعيين قيم افتراضية
  const total_classes = parseInt(statistics.total_classes) || 0;
  const teachers_count = parseInt(statistics.teachers_count) || Object.keys(statistics.teachers_distribution || {}).length || 0;
  const rooms_used = parseInt(statistics.rooms_used) || Object.keys(statistics.rooms_distribution || {}).length || 0;
  
  // استخدام قيم فعلية من التوزيعات
  const theoretical_classes = parseInt(statistics.theoretical_classes) || 
    (Object.values(statistics.daily_distribution || {}).reduce((sum, dayClasses) => {
      return sum + (Array.isArray(dayClasses) ? dayClasses.filter(c => c.type === 'نظري').length : 0);
    }, 0) || 0);
  
  const practical_classes = parseInt(statistics.practical_classes) || 
    (Object.values(statistics.daily_distribution || {}).reduce((sum, dayClasses) => {
      return sum + (Array.isArray(dayClasses) ? dayClasses.filter(c => c.type === 'عملي').length : 0);
    }, 0) || 0);
  
  // استخدام التوزيعات الفعلية
  const sections_distribution = statistics.sections_distribution || {};
  const subjects_distribution = statistics.subjects_distribution || {};
  const teachers_distribution = statistics.teachers_distribution || {};
  const rooms_distribution = statistics.rooms_distribution || {};
  const daily_distribution = statistics.daily_distribution || {};

  // حساب عدد الشعب من البيانات الفعلية
  const calculatedSectionsCount = Object.keys(sections_distribution).length;

  // حساب عدد المواد من البيانات الفعلية
  const calculatedSubjectsCount = Object.keys(subjects_distribution).length;

  // حساب النسب المئوية
  const theoreticalPercentage = total_classes > 0 ? ((theoretical_classes / total_classes) * 100).toFixed(1) : 0;
  const practicalPercentage = total_classes > 0 ? ((practical_classes / total_classes) * 100).toFixed(1) : 0;

  // بيانات للرسم البياني الدائري
  const pieData = [
    { 
      name: 'نظري', 
      value: theoretical_classes, 
      percentage: theoreticalPercentage, 
      color: '#15255b' 
    },
    { 
      name: 'عملي', 
      value: practical_classes, 
      percentage: practicalPercentage, 
      color: '#832b2c' 
    }
  ];

  // دالة لرسم الدائرة باستخدام SVG
  const renderPieChart = () => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    let cumulativePercent = 0;

    // إذا لم تكن هناك بيانات
    if (total_classes === 0) {
      return (
        <div className="d-flex flex-column align-items-center">
          <svg width="120" height="120" viewBox="0 0 120 120" className="mb-2">
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="#e9ecef"
              strokeWidth="20"
            />
            <circle cx="60" cy="60" r="25" fill="white" />
            <text
              x="60"
              y="60"
              textAnchor="middle"
              dy=".3em"
              style={{
                fontSize: '14px',
                fontWeight: 'bold',
                fill: '#6c757d'
              }}
            >
              0
            </text>
          </svg>
          <div className="text-center mt-2">
            <small style={{ color: '#6c757d' }}>
              <i className="fas fa-info-circle me-1"></i>
              لا توجد حصص
            </small>
          </div>
        </div>
      );
    }

    return (
      <div className="d-flex flex-column align-items-center">
        <svg width="120" height="120" viewBox="0 0 120 120" className="mb-2">
          {/* دائرة الخلفية */}
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#f0f0f0"
            strokeWidth="20"
          />
          
          {pieData.map((item, index) => {
            if (item.value === 0) {
              // إذا كانت القيمة صفر، لا نرسم شيئاً
              return null;
            }
            
            const percent = parseFloat(item.percentage) / 100;
            const strokeDasharray = `${circumference * percent} ${circumference * (1 - percent)}`;
            const rotation = cumulativePercent * 360;
            
            const segment = (
              <circle
                key={index}
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth="20"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={circumference / 4}
                transform={`rotate(${rotation} 60 60)`}
                style={{
                  transition: 'stroke-dasharray 0.8s ease'
                }}
              />
            );
            
            cumulativePercent += percent;
            return segment;
          })}
          
          {/* المركز */}
          <circle cx="60" cy="60" r="25" fill="white" />
          <text
            x="60"
            y="60"
            textAnchor="middle"
            dy=".3em"
            style={{
              fontSize: '14px',
              fontWeight: 'bold',
              fill: total_classes > 0 ? '#15255b' : '#6c757d'
            }}
          >
            {total_classes}
          </text>
        </svg>
        
        <div className="text-center mt-2">
          <small style={{ color: '#832b2c' }}>
            <i className="fas fa-info-circle me-1"></i>
            إجمالي الحصص
          </small>
        </div>
      </div>
    );
  };

  // تنسيق توزيع الأيام
  const daysOrder = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء'];
  const sortedDailyDistribution = {};
  daysOrder.forEach(day => {
    if (daily_distribution[day] !== undefined) {
      // تحقق إذا كان daily_distribution[day] هو عدد أم مصفوفة
      if (Array.isArray(daily_distribution[day])) {
        sortedDailyDistribution[day] = daily_distribution[day].length;
      } else {
        sortedDailyDistribution[day] = daily_distribution[day];
      }
    }
  });

  // حساب توزيع الشعب (إذا كان sections_distribution كائنًا)
  const topSections = Object.entries(sections_distribution)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // حساب توزيع المدرسين
  const topTeachers = Object.entries(teachers_distribution)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // حساب توزيع القاعات
  const topRooms = Object.entries(rooms_distribution)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5);

  // حساب توزيع المواد
  const topSubjects = Object.entries(subjects_distribution)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3);

  return (
    <Card className="border-0" style={{ direction: "rtl" }}>
      <Card.Body className="p-4">
        <h3 className="mb-4" style={{ color: '#15255b' }}>
          <i className="fas fa-chart-pie me-2" style={{ color: '#832b2c' }}></i>
          الإحصائيات التفصيلية
        </h3>

        {/* الإحصائيات الرئيسية */}
        <Row className="mb-4">
          <Col md={3} sm={6} className="mb-3">
            <div className="stat-card text-center p-3" style={{
              background: 'linear-gradient(135deg, rgba(21, 37, 91, 0.1) 0%, rgba(21, 37, 91, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(21, 37, 91, 0.1)',
              height: '100%'
            }}>
              <div className="stat-icon mb-2">
                <i className="fas fa-chalkboard fa-2x" style={{ color: '#15255b' }}></i>
              </div>
              <div className="stat-number display-6 fw-bold" style={{ color: '#15255b' }}>
                {total_classes || 0}
              </div>
              <div className="stat-label h5" style={{ color: '#832b2c' }}>إجمالي الحصص</div>
            </div>
          </Col>

          <Col md={3} sm={6} className="mb-3">
            <div className="stat-card text-center p-3" style={{
              background: 'linear-gradient(135deg, rgba(131, 43, 44, 0.1) 0%, rgba(131, 43, 44, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(131, 43, 44, 0.1)',
              height: '100%'
            }}>
              <div className="stat-icon mb-2">
                <i className="fas fa-user-tie fa-2x" style={{ color: '#832b2c' }}></i>
              </div>
              <div className="stat-number display-6 fw-bold" style={{ color: '#832b2c' }}>
                {teachers_count || 0}
              </div>
              <div className="stat-label h5" style={{ color: '#15255b' }}>عدد المدرسين</div>
            </div>
          </Col>

          <Col md={3} sm={6} className="mb-3">
            <div className="stat-card text-center p-3" style={{
              background: 'linear-gradient(135deg, rgba(21, 37, 91, 0.1) 0%, rgba(21, 37, 91, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(21, 37, 91, 0.1)',
              height: '100%'
            }}>
              <div className="stat-icon mb-2">
                <i className="fas fa-building fa-2x" style={{ color: '#15255b' }}></i>
              </div>
              <div className="stat-number display-6 fw-bold" style={{ color: '#15255b' }}>
                {rooms_used || 0}
              </div>
              <div className="stat-label h5" style={{ color: '#832b2c' }}>القاعات المستخدمة</div>
            </div>
          </Col>

          <Col md={3} sm={6} className="mb-3">
            <div className="stat-card text-center p-3" style={{
              background: 'linear-gradient(135deg, rgba(131, 43, 44, 0.1) 0%, rgba(131, 43, 44, 0.05) 100%)',
              borderRadius: '10px',
              border: '1px solid rgba(131, 43, 44, 0.1)',
              height: '100%'
            }}>
              <div className="stat-icon mb-2">
                <i className="fas fa-users fa-2x" style={{ color: '#832b2c' }}></i>
              </div>
              <div className="stat-number display-6 fw-bold" style={{ color: '#832b2c' }}>
                {calculatedSectionsCount || 0}
              </div>
              <div className="stat-label h5" style={{ color: '#15255b' }}>عدد الشعب</div>
            </div>
          </Col>
        </Row>

        {/* توزيع النوع (نظري/عملي) مع الرسم البياني */}
        <Row className="mb-4">
          <Col md={6} className="mb-3">
            <Card className="h-100" style={{
              border: '1px solid rgba(21, 37, 91, 0.1)',
              borderRadius: '10px'
            }}>
              <Card.Body>
                <h5 style={{ color: '#15255b' }}>
                  <i className="fas fa-book me-2" style={{ color: '#832b2c' }}></i>
                  توزيع نوع الحصص
                </h5>
                
                <div className="row mt-3">
                  <div className="col-md-6">
                    <div className="d-flex flex-column align-items-center justify-content-center h-100">
                      {renderPieChart()}
                      
                      {/* مفتاح الألوان */}
                      <div className="mt-3" style={{ width: '100%' }}>
                        <div className="d-flex justify-content-between mb-1">
                          <div className="d-flex align-items-center">
                            <div style={{
                              width: '12px',
                              height: '12px',
                              backgroundColor: '#15255b',
                              borderRadius: '2px',
                              marginLeft: '5px'
                            }}></div>
                            <small style={{ color: '#15255b' }}>نظري</small>
                          </div>
                          <small style={{ color: '#15255b', fontWeight: 'bold' }}>
                            {theoretical_classes} ({theoreticalPercentage}%)
                          </small>
                        </div>
                        
                        <div className="d-flex justify-content-between">
                          <div className="d-flex align-items-center">
                            <div style={{
                              width: '12px',
                              height: '12px',
                              backgroundColor: '#832b2c',
                              borderRadius: '2px',
                              marginLeft: '5px'
                            }}></div>
                            <small style={{ color: '#832b2c' }}>عملي</small>
                          </div>
                          <small style={{ color: '#832b2c', fontWeight: 'bold' }}>
                            {practical_classes} ({practicalPercentage}%)
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="d-flex flex-column justify-content-center h-100">
                      <div className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span style={{ color: '#15255b' }}>
                            <i className="fas fa-book-reader me-1"></i>
                            نظري
                          </span>
                          <span className="fw-bold" style={{ color: '#15255b' }}>
                            {theoretical_classes} ({theoreticalPercentage}%)
                          </span>
                        </div>
                        <ProgressBar 
                          variant="primary" 
                          now={theoreticalPercentage} 
                          style={{ 
                            height: '12px',
                            backgroundColor: 'rgba(21, 37, 91, 0.1)'
                          }}
                        />
                      </div>
                      
                      <div>
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span style={{ color: '#832b2c' }}>
                            <i className="fas fa-flask me-1"></i>
                            عملي
                          </span>
                          <span className="fw-bold" style={{ color: '#832b2c' }}>
                            {practical_classes} ({practicalPercentage}%)
                          </span>
                        </div>
                        <ProgressBar 
                          variant="danger" 
                          now={practicalPercentage} 
                          style={{ 
                            height: '12px',
                            backgroundColor: 'rgba(131, 43, 44, 0.1)'
                          }}
                        />
                      </div>
                      
                      <div className="mt-3 p-2 text-center" style={{
                        backgroundColor: 'rgba(21, 37, 91, 0.05)',
                        borderRadius: '8px',
                        border: '1px solid rgba(21, 37, 91, 0.1)'
                      }}>
                        <small style={{ color: '#832b2c' }}>
                          <i className="fas fa-info-circle me-1"></i>
                          مجموع الحصص: <strong>{total_classes}</strong>
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* توزيع الحصص على الأيام */}
          <Col md={6} className="mb-3">
            <Card className="h-100" style={{
              border: '1px solid rgba(21, 37, 91, 0.1)',
              borderRadius: '10px'
            }}>
              <Card.Body>
                <h5 style={{ color: '#15255b' }}>
                  <i className="fas fa-calendar-alt me-2" style={{ color: '#832b2c' }}></i>
                  توزيع الحصص على الأيام
                </h5>
                {Object.keys(sortedDailyDistribution).length > 0 ? (
                  <>
                    <Table hover className="mt-3">
                      <tbody>
                        {Object.entries(sortedDailyDistribution).map(([day, count]) => {
                          const dayCount = parseInt(count) || 0;
                          const dayPercentage = total_classes > 0 ? ((dayCount / total_classes) * 100).toFixed(1) : 0;
                          return (
                            <tr key={day}>
                              <td style={{ color: '#15255b', fontWeight: '500', width: '30%' }}>
                                <i className="fas fa-calendar-day me-2" style={{ color: '#832b2c' }}></i>
                                {day}
                              </td>
                              <td width="20%">
                                <Badge 
                                  style={{ 
                                    backgroundColor: '#15255b',
                                    fontSize: '14px',
                                    padding: '6px 12px'
                                  }}
                                >
                                  {dayCount} حصة
                                </Badge>
                              </td>
                              <td width="50%">
                                <div className="d-flex align-items-center">
                                  <div style={{ flex: 1, marginRight: '10px' }}>
                                    <ProgressBar 
                                      now={dayPercentage} 
                                      style={{ 
                                        height: '10px',
                                        backgroundColor: 'rgba(21, 37, 91, 0.1)'
                                      }}
                                    />
                                  </div>
                                  <span style={{ 
                                    color: '#832b2c', 
                                    fontWeight: 'bold',
                                    minWidth: '50px'
                                  }}>
                                    {dayPercentage}%
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </Table>
                    
                    {total_classes > 0 && (
                      <div className="mt-3 text-center">
                        <small style={{ color: '#6c757d' }}>
                          متوسط الحصص اليومي: <strong>{(total_classes / Object.keys(sortedDailyDistribution).length).toFixed(1)}</strong>
                        </small>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-4">
                    <i className="fas fa-calendar-times fa-3x mb-3" style={{ color: '#e0e0e0' }}></i>
                    <p style={{ color: '#6c757d' }}>لا توجد حصص في الأيام المحددة</p>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* الشعب الأكثر نشاطاً */}
        {topSections.length > 0 && (
          <Card className="mb-4" style={{
            border: '1px solid rgba(21, 37, 91, 0.1)',
            borderRadius: '10px'
          }}>
            <Card.Body>
              <h5 style={{ color: '#15255b' }}>
                <i className="fas fa-users me-2" style={{ color: '#832b2c' }}></i>
                الشعب الأكثر نشاطاً
              </h5>
              <Row>
                {topSections.map(([section, count], index) => {
                  const sectionCount = parseInt(count) || 0;
                  const percentage = total_classes > 0 ? ((sectionCount / total_classes) * 100).toFixed(1) : 0;
                  return (
                    <Col md={4} sm={6} key={section} className="mb-2">
                      <div className="p-3" style={{
                        backgroundColor: 'rgba(21, 37, 91, 0.05)',
                        borderRadius: '8px',
                        border: '1px solid rgba(21, 37, 91, 0.1)',
                        height: '100%'
                      }}>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span style={{ color: '#15255b', fontWeight: '500' }}>
                            <i className="fas fa-user-graduate me-2" style={{ color: '#832b2c' }}></i>
                            {section}
                          </span>
                          <Badge style={{ 
                            backgroundColor: index === 0 ? '#832b2c' : '#15255b',
                            fontSize: '14px'
                          }}>
                            {sectionCount}
                          </Badge>
                        </div>
                        <ProgressBar 
                          now={percentage} 
                          style={{ 
                            height: '6px',
                            backgroundColor: 'rgba(21, 37, 91, 0.1)'
                          }}
                        />
                        <div className="text-end mt-1">
                          <small style={{ color: '#6c757d' }}>{percentage}%</small>
                        </div>
                      </div>
                    </Col>
                  );
                })}
              </Row>
            </Card.Body>
          </Card>
        )}

        {/* المدرسين الأكثر نشاطاً */}
        {topTeachers.length > 0 && (
          <Card className="mb-4" style={{
            border: '1px solid rgba(21, 37, 91, 0.1)',
            borderRadius: '10px'
          }}>
            <Card.Body>
              <h5 style={{ color: '#15255b' }}>
                <i className="fas fa-user-tie me-2" style={{ color: '#832b2c' }}></i>
                المدرسين الأكثر نشاطاً
              </h5>
              <Row>
                {topTeachers.map(([teacher, count], index) => (
                  <Col md={4} sm={6} key={teacher} className="mb-2">
                    <div className="d-flex justify-content-between align-items-center p-2" style={{
                      backgroundColor: 'rgba(21, 37, 91, 0.05)',
                      borderRadius: '5px',
                      border: '1px solid rgba(21, 37, 91, 0.1)',
                      height: '100%'
                    }}>
                      <span style={{ 
                        color: '#15255b',
                        fontSize: '14px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        <i className="fas fa-chalkboard-teacher me-2" style={{ color: '#832b2c' }}></i>
                        {teacher}
                      </span>
                      <Badge style={{ 
                        backgroundColor: index === 0 ? '#832b2c' : '#15255b',
                        minWidth: '40px'
                      }}>
                        {count}
                      </Badge>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        )}

        
      </Card.Body>
    </Card>
  );
};

export default Statistics;