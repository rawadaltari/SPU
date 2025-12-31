
import { Card, Table, Button, Alert, Badge } from 'react-bootstrap';
import { exportToExcel, getStatistics } from '../services/api';

const ScheduleTable = ({ 
  scheduleData, 
  fitnessScore, 
  generations, 
  timestamp,
  onStatisticsLoaded,
  onViewStatistics 
}) => {
  const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء'];

  const handleExport = async () => {
    try {
      await exportToExcel();
    } catch (error) {
      alert('حدث خطأ أثناء تصدير الملف');
      console.error(error);
    }
  };

  const handleViewStatistics = async () => {
    try {
      const stats = await getStatistics();
      onStatisticsLoaded(stats);
      onViewStatistics();
    } catch (error) {
      console.error(error);
    }
  };

  if (!scheduleData) {
    return (
      <Card className="glass-card p-5 text-center">
        <Alert variant="info">
          <h4 className="mb-3">
            <i className="fas fa-info-circle me-2"></i>
            لا توجد بيانات للعرض
          </h4>
          <p className="mb-0">يرجى إدخال البيانات وتوليد الجدول أولاً</p>
        </Alert>
      </Card>
    );
  }

  return (
    <Card className="glass-card p-4" style={{
  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
  border: '1px solid rgba(21, 37, 91, 0.1)',
  borderRadius: '15px',
  boxShadow: '0 10px 30px rgba(21, 37, 91, 0.1)',
    direction: 'rtl'
}}>
  <div className="d-flex justify-content-between align-items-center mb-4">
    <div>
      <h3 className="mb-2" style={{ color: '#15255b' }}>
        <i className="fas fa-calendar-week me-2" style={{ color: '#832b2c' }}></i>
        الجدول الأسبوعي
      </h3>
      
      <div className="d-flex flex-wrap gap-3">
        {fitnessScore !== null && (
          <div className="mb-0" style={{
            backgroundColor: 'rgba(40, 167, 69, 0.1)',
            border: '1px solid #28a745',
            borderLeft: '4px solid #28a745',
            borderRadius: '8px',
            padding: '10px 15px',
            color: '#155724'
          }}>
            <strong style={{ color: '#28a745' }}>درجة اللياقة:</strong> {fitnessScore}
          </div>
        )}
        
        {generations !== null && (
          <div className="mb-0" style={{
            backgroundColor: 'rgba(21, 37, 91, 0.1)',
            border: '1px solid #15255b',
            borderLeft: '4px solid #15255b',
            borderRadius: '8px',
            padding: '10px 15px',
            color: '#15255b'
          }}>
            <strong style={{ color: '#15255b' }}>الأجيال المولدة:</strong> {generations}
          </div>
        )}
        
        {timestamp && (
          <div className="mb-0" style={{
            backgroundColor: 'rgba(131, 43, 44, 0.1)',
            border: '1px solid #832b2c',
            borderLeft: '4px solid #832b2c',
            borderRadius: '8px',
            padding: '10px 15px',
            color: '#832b2c'
          }}>
            <strong style={{ color: '#832b2c' }}>الوقت:</strong> {timestamp}
          </div>
        )}
      </div>
    </div>

    <div className="d-flex gap-2">
      <Button onClick={handleExport} style={{
        backgroundColor: '#15255b',
        borderColor: '#15255b',
        padding: '10px 20px',
        fontWeight: '600'
      }}>
        <i className="fas fa-file-excel me-2"></i>
        تصدير إلى Excel
      </Button>
      
      <Button onClick={handleViewStatistics} style={{
        backgroundColor: '#832b2c',
        borderColor: '#832b2c',
        padding: '10px 20px',
        fontWeight: '600'
      }}>
        <i className="fas fa-chart-bar me-2"></i>
        عرض الإحصائيات
      </Button>
    </div>
  </div>

  {days.map(day => (
    scheduleData[day] && scheduleData[day].length > 0 ? (
      <div key={day} className="schedule-day mb-4">
        <h4 className="mb-3" style={{
          color: '#15255b',
          backgroundColor: '',
          padding: '15px',
          borderRadius: '10px',
          borderRight: '5px solid #832b2c'
        }}>
          <i className="fas fa-calendar-day me-2" style={{ color: '#832b2c' }}></i>
          {day}
        </h4>
        
        <Table responsive bordered hover className="rounded" style={{
          borderColor: '#e9ecef',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <thead style={{
            backgroundColor: '#15255b',
            color: '#ffffff'
          }}>
            <tr>
              <th>الوقت</th>
              <th>المادة</th>
              <th>النوع</th>
              <th>الشعبة</th>
              <th>الأستاذ</th>
              <th>القاعة</th>
            </tr>
          </thead>
          <tbody>
            {scheduleData[day].map((item, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #e9ecef' }}>
                <td className="fw-bold" style={{ 
                  color: '#832b2c',
                  fontWeight: '600'
                }}>{item.time}</td>
                <td>
                  <span className="me-2" style={{
                    display: 'inline-block',
                    backgroundColor: '#15255b',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    مادة
                  </span>
                  <span style={{ color: '#15255b', fontWeight: '500' }}>
                    {item.subject}
                  </span>
                </td>
                <td>
                  <span style={{
                    display: 'inline-block',
                    backgroundColor: item.type === 'نظري' ? '#15255b' : 
                                   item.type === 'عملي' ? '#28a745' : 
                                   '#ffc107',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    {item.type}
                  </span>
                </td>
                <td>
                  <span style={{
                    display: 'inline-block',
                    backgroundColor: '#6c757d',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    {item.section}
                  </span>
                </td>
                <td>
                  <span style={{
                    display: 'inline-block',
                    backgroundColor: '#343a40',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    {item.teacher}
                  </span>
                </td>
                <td>
                  <span style={{
                    display: 'inline-block',
                    backgroundColor: '#832b2c',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    {item.room}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    ) : null
  ))}
</Card>
  );
};

export default ScheduleTable;