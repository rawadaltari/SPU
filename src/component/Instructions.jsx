import React from 'react';
import { Card, ListGroup } from 'react-bootstrap';

const Instructions = () => {
  return (
    <Card className="glass-card p-4" style={{ direction: 'rtl' }}>
      <h3 className="mb-4" style={{ 
        color: '#15255b',
        borderBottom: '3px solid #832b2c',
        paddingBottom: '10px'
      }}>
        <i className="fas fa-info-circle me-2" style={{ color: '#832b2c' }}></i>
        التعليمات والإرشادات
      </h3>

      <div className="instructions">
        {/* كيفية الاستخدام */}
        <div className="mb-4">
          <h5 className="mb-3" style={{ 
            color: '#832b2c',
            backgroundColor: 'rgba(131, 43, 44, 0.1)',
            padding: '10px 15px',
            borderRadius: '8px',
            borderRight: '4px solid #832b2c'
          }}>
            <i className="fas fa-play ms-2" style={{ color: '#832b2c' }}></i>
            كيفية الاستخدام:
          </h5>
          <ListGroup as="ol" numbered className="mb-4" style={{ 
            backgroundColor: 'rgba(21, 37, 91, 0.03)',
            borderRadius: '10px',
            padding: '15px'
          }}>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-user-tie ms-2" style={{ color: '#832b2c' }}></i>
              املأ بيانات الأساتذة والمواد وتعييناتهم حسب الأمثلة المعطاة
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-cogs ms-2" style={{ color: '#832b2c' }}></i>
              اضغط على زر "توليد الجدول" لبدء عملية التوليد
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-hourglass-half ms-2" style={{ color: '#832b2c' }}></i>
              انتظر حتى يظهر الجدول (قد يستغرق حتى 30 ثانية)
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-file-excel ms-2" style={{ color: '#832b2c' }}></i>
              يمكنك تصدير الجدول كملف Excel جاهز
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-chart-bar ms-2" style={{ color: '#832b2c' }}></i>
              استخدم زر "عرض الإحصائيات" لمشاهدة تحليلات الجدول
            </ListGroup.Item>
          </ListGroup>
        </div>

        {/* القيود المطبقة تلقائيًا */}
        <div className="mb-4">
          <h5 className="mb-3" style={{ 
            color: '#832b2c',
            backgroundColor: 'rgba(131, 43, 44, 0.1)',
            padding: '10px 15px',
            borderRadius: '8px',
            borderRight: '4px solid #832b2c'
          }}>
            <i className="fas fa-cogs ms-2" style={{ color: '#832b2c' }}></i>
            القيود المطبقة تلقائيًا:
          </h5>
          <div className="row mb-4">
            <div className="col-md-6 mb-3">
              <Card className="h-100" style={{
                border: '1px solid #15255b',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(21, 37, 91, 0.1) 0%, rgba(21, 37, 91, 0.05) 100%)'
              }}>
                <Card.Body>
                  <Card.Title className="mb-2" style={{ color: '#15255b' }}>
                    <i className="fas fa-chalkboard-teacher ms-2" style={{ color: '#832b2c' }}></i>
                    المواد النظرية
                  </Card.Title>
                  <Card.Text style={{ color: '#15255b', fontWeight: '500' }}>
                    القاعات 1-18 فقط
                  </Card.Text>
                </Card.Body>
              </Card>
            </div>
            
            <div className="col-md-6 mb-3">
              <Card className="h-100" style={{
                border: '1px solid #28a745',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(40, 167, 69, 0.1) 0%, rgba(40, 167, 69, 0.05) 100%)'
              }}>
                <Card.Body>
                  <Card.Title className="mb-2" style={{ color: '#28a745' }}>
                    <i className="fas fa-flask ms-2" style={{ color: '#28a745' }}></i>
                    المواد العملية
                  </Card.Title>
                  <Card.Text style={{ color: '#28a745', fontWeight: '500' }}>
                    المخابر 18-31 فقط
                  </Card.Text>
                </Card.Body>
              </Card>
            </div>
            
            <div className="col-md-6 mb-3">
              <Card className="h-100" style={{
                border: '1px solid #fd7e14',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(253, 126, 20, 0.1) 0%, rgba(253, 126, 20, 0.05) 100%)'
              }}>
                <Card.Body>
                  <Card.Title className="mb-2" style={{ color: '#fd7e14' }}>
                    <i className="fas fa-graduation-cap ms-2" style={{ color: '#fd7e14' }}></i>
                    المواد النظرية-العملية
                  </Card.Title>
                  <Card.Text style={{ color: '#fd7e14', fontWeight: '500' }}>
                    القاعات النظرية فقط
                  </Card.Text>
                </Card.Body>
              </Card>
            </div>
            
            <div className="col-md-6 mb-3">
              <Card className="h-100" style={{
                border: '1px solid #832b2c',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, rgba(131, 43, 44, 0.1) 0%, rgba(131, 43, 44, 0.05) 100%)'
              }}>
                <Card.Body>
                  <Card.Title className="mb-2" style={{ color: '#832b2c' }}>
                    <i className="fas fa-exclamation-triangle ms-2" style={{ color: '#832b2c' }}></i>
                    قيود النصاب
                  </Card.Title>
                  <Card.Text style={{ color: '#832b2c', fontWeight: '500' }}>
                    لا تتجاوز حصص الأستاذ نصابه اليومي أو الأسبوعي
                  </Card.Text>
                </Card.Body>
              </Card>
            </div>
          </div>
        </div>

        {/* نصائح للحصول على أفضل النتائج */}
        <div className="mb-4">
          <h5 className="mb-3" style={{ 
            color: '#832b2c',
            backgroundColor: 'rgba(131, 43, 44, 0.1)',
            padding: '10px 15px',
            borderRadius: '8px',
            borderRight: '4px solid #832b2c'
          }}>
            <i className="fas fa-lightbulb ms-2" style={{ color: '#832b2c' }}></i>
            نصائح للحصول على أفضل النتائج:
          </h5>
          <ListGroup className="mb-4" style={{ 
            backgroundColor: 'rgba(21, 37, 91, 0.03)',
            borderRadius: '10px',
            padding: '15px'
          }}>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-check-circle ms-2" style={{ color: '#28a745' }}></i>
              تأكد من تعيين مدرس لكل مادة ونوع
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-check-circle ms-2" style={{ color: '#28a745' }}></i>
              اضبط النصاب الأسبوعي حسب العدد المتوقع من الحصص
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-check-circle ms-2" style={{ color: '#28a745' }}></i>
              استخدم أيام الدوام لتحسين توزيع الجدول
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-check-circle ms-2" style={{ color: '#28a745' }}></i>
              إذا لم تكن النتائج مرضية، حاول زيادة عدد الشعب
            </ListGroup.Item>
            <ListGroup.Item className="border-0 bg-transparent" style={{ color: '#15255b' }}>
              <i className="fas fa-check-circle ms-2" style={{ color: '#28a745' }}></i>
              تحقق من توافق نوع المادة مع القاعة المخصصة
            </ListGroup.Item>
          </ListGroup>
        </div>

        {/* معلومات إضافية */}
        <div className="mt-4 pt-3" style={{ 
          borderTop: '2px dashed #e0e0e0',
          backgroundColor: 'rgba(21, 37, 91, 0.03)',
          padding: '15px',
          borderRadius: '8px'
        }}>
          <div className="row text-center">
            <div className="col-md-4 mb-3">
              <div className="p-2" style={{ color: '#15255b' }}>
                <i className="fas fa-clock fa-2x mb-2" style={{ color: '#832b2c' }}></i>
                <h6 style={{ color: '#15255b' }}>سرعة التنفيذ</h6>
                <small>توليد الجدول خلال 30 ثانية</small>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-2" style={{ color: '#15255b' }}>
                <i className="fas fa-chart-line fa-2x mb-2" style={{ color: '#832b2c' }}></i>
                <h6 style={{ color: '#15255b' }}>خوارزمية متقدمة</h6>
                <small>تعتمد على خوارزميات وراثية</small>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="p-2" style={{ color: '#15255b' }}>
                <i className="fas fa-file-excel fa-2x mb-2" style={{ color: '#28a745' }}></i>
                <h6 style={{ color: '#15255b' }}>تصدير متعدد</h6>
                <small>تصدير إلى Excel بسهولة</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Instructions;