import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Row, Col, Alert, Table, Badge, Modal } from 'react-bootstrap';
import { generateSchedule } from '../services/api';

const InputForm = ({ onScheduleGenerated }) => {
  // مفتاح للتخزين المحلي
  const STORAGE_KEY = 'schedule_generator_data';
  
  // البيانات الافتراضية
  const defaultData = {
    teachers: [
      { id: 1, name: 'أحمد', minWeekly: 8, maxWeekly: 12, maxDaily: 3 },
      { id: 2, name: 'سميرة', minWeekly: 9, maxWeekly: 11, maxDaily: 2 },
      { id: 3, name: 'ليلى', minWeekly: 10, maxWeekly: 12, maxDaily: 3 },
    ],
    subjects: [
      { 
        id: 1, 
        name: 'برمجة 1', 
        sections: [
          { type: 'نظري', count: 3 },
          { type: 'عملي', count: 2 }
        ] 
      },
      { 
        id: 2, 
        name: 'رياضيات', 
        sections: [
          { type: 'نظري', count: 2 }
        ] 
      },
      { 
        id: 3, 
        name: 'فيزياء', 
        sections: [
          { type: 'عملي-نظري', count: 1 }
        ] 
      },
    ],
    assignments: [
      { teacherId: 1, subjectId: 1, type: 'نظري' },
      { teacherId: 1, subjectId: 2, type: 'نظري' },
      { teacherId: 2, subjectId: 1, type: 'عملي' },
      { teacherId: 2, subjectId: 3, type: 'عملي-نظري' },
      { teacherId: 3, subjectId: 2, type: 'نظري' },
    ],
    availability: [
      { teacherId: 1, days: ['السبت', 'الأحد'] },
      { teacherId: 2, days: ['الاثنين', 'الثلاثاء'] },
      { teacherId: 3, days: ['الأحد', 'الاثنين'] },
    ]
  };
  
  // تحميل البيانات المحفوظة أو استخدام الافتراضية
  const loadSavedData = () => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        // التأكد من أن جميع الحقول موجودة
        return {
          teachers: parsedData.teachers || defaultData.teachers,
          subjects: parsedData.subjects || defaultData.subjects,
          assignments: parsedData.assignments || defaultData.assignments,
          availability: parsedData.availability || defaultData.availability,
        };
      }
    } catch (error) {
      console.error('خطأ في تحميل البيانات المحفوظة:', error);
    }
    return defaultData;
  };
  
  // حالة البيانات - تحميل البيانات المحفوظة أولاً
  const [teachers, setTeachers] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [availability, setAvailability] = useState([]);

  // تهيئة البيانات من localStorage عند التحميل الأول
  useEffect(() => {
    const savedData = loadSavedData();
    setTeachers(savedData.teachers);
    setSubjects(savedData.subjects);
    setAssignments(savedData.assignments);
    setAvailability(savedData.availability);
  }, []);

  // حفظ البيانات في localStorage عند أي تغيير
  const saveDataToStorage = (newData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (error) {
      console.error('خطأ في حفظ البيانات:', error);
    }
  };

  // تحديث حالة teachers مع الحفظ
  const updateTeachers = (newTeachers) => {
    setTeachers(newTeachers);
    saveDataToStorage({
      teachers: newTeachers,
      subjects,
      assignments,
      availability
    });
  };

  // تحديث حالة subjects مع الحفظ
  const updateSubjects = (newSubjects) => {
    setSubjects(newSubjects);
    saveDataToStorage({
      teachers,
      subjects: newSubjects,
      assignments,
      availability
    });
  };

  // تحديث حالة assignments مع الحفظ
  const updateAssignments = (newAssignments) => {
    setAssignments(newAssignments);
    saveDataToStorage({
      teachers,
      subjects,
      assignments: newAssignments,
      availability
    });
  };

  // تحديث حالة availability مع الحفظ
  const updateAvailability = (newAvailability) => {
    setAvailability(newAvailability);
    saveDataToStorage({
      teachers,
      subjects,
      assignments,
      availability: newAvailability
    });
  };

  // حالات النماذج
  const [newTeacher, setNewTeacher] = useState({ name: '', minWeekly: 8, maxWeekly: 12, maxDaily: 3 });
  const [newSubject, setNewSubject] = useState({ name: '', sections: [{ type: 'نظري', count: 1 }] });
  const [newAssignment, setNewAssignment] = useState({ teacherId: '', subjectId: '', type: 'نظري' });
  const [newAvailability, setNewAvailability] = useState({ teacherId: '', days: [] });

  // حالات المودال
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  // أيام الأسبوع
  const daysOfWeek = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء'];
  const subjectTypes = ['نظري', 'عملي', 'عملي-نظري'];

  // دوال إضافة بيانات
  const handleAddTeacher = () => {
    if (!newTeacher.name.trim()) {
      alert('يرجى إدخال اسم المدرس');
      return;
    }
    
    const newId = teachers.length > 0 ? Math.max(...teachers.map(t => t.id)) + 1 : 1;
    const updatedTeachers = [...teachers, { ...newTeacher, id: newId }];
    updateTeachers(updatedTeachers);
    setNewTeacher({ name: '', minWeekly: 8, maxWeekly: 12, maxDaily: 3 });
    setShowTeacherModal(false);
  };

  const handleAddSubject = () => {
    if (!newSubject.name.trim()) {
      alert('يرجى إدخال اسم المادة');
      return;
    }
    
    const newId = subjects.length > 0 ? Math.max(...subjects.map(s => s.id)) + 1 : 1;
    const updatedSubjects = [...subjects, { ...newSubject, id: newId }];
    updateSubjects(updatedSubjects);
    setNewSubject({ name: '', sections: [{ type: 'نظري', count: 1 }] });
    setShowSubjectModal(false);
  };

  const handleAddAssignment = () => {
    if (!newAssignment.teacherId || !newAssignment.subjectId || !newAssignment.type) {
      alert('يرجى تعبئة جميع الحقول');
      return;
    }
    
    const updatedAssignments = [...assignments, { ...newAssignment }];
    updateAssignments(updatedAssignments);
    setNewAssignment({ teacherId: '', subjectId: '', type: 'نظري' });
    setShowAssignmentModal(false);
  };

  const handleAddAvailability = () => {
    if (!newAvailability.teacherId || newAvailability.days.length === 0) {
      alert('يرجى اختيار المدرس والأيام');
      return;
    }
    
    const updatedAvailability = [...availability, { ...newAvailability }];
    updateAvailability(updatedAvailability);
    setNewAvailability({ teacherId: '', days: [] });
    setShowAvailabilityModal(false);
  };

  // دالة إضافة قسم جديد للمادة
  const addSectionToSubject = () => {
    setNewSubject({
      ...newSubject,
      sections: [...newSubject.sections, { type: 'نظري', count: 1 }]
    });
  };

  // تحديث قسم معين
  const updateSection = (index, field, value) => {
    const updatedSections = [...newSubject.sections];
    updatedSections[index] = { ...updatedSections[index], [field]: value };
    setNewSubject({ ...newSubject, sections: updatedSections });
  };

  // إزالة قسم
  const removeSection = (index) => {
    const updatedSections = newSubject.sections.filter((_, i) => i !== index);
    setNewSubject({ ...newSubject, sections: updatedSections });
  };

  // تبديل اختيار اليوم
  const toggleDaySelection = (day) => {
    const updatedDays = newAvailability.days.includes(day)
      ? newAvailability.days.filter(d => d !== day)
      : [...newAvailability.days, day];
    setNewAvailability({ ...newAvailability, days: updatedDays });
  };

  // حذف بيانات
  const handleDeleteTeacher = (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المدرس؟')) {
      const updatedTeachers = teachers.filter(t => t.id !== id);
      updateTeachers(updatedTeachers);
      
      // حذف التعيينات المرتبطة بهذا المدرس
      const updatedAssignments = assignments.filter(a => a.teacherId !== id);
      updateAssignments(updatedAssignments);
      
      // حذف أيام الدوام المرتبطة بهذا المدرس
      const updatedAvailability = availability.filter(a => a.teacherId !== id);
      updateAvailability(updatedAvailability);
    }
  };

  const handleDeleteSubject = (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذه المادة؟')) {
      const updatedSubjects = subjects.filter(s => s.id !== id);
      updateSubjects(updatedSubjects);
      
      // حذف التعيينات المرتبطة بهذه المادة
      const updatedAssignments = assignments.filter(a => a.subjectId !== id);
      updateAssignments(updatedAssignments);
    }
  };

  const handleDeleteAssignment = (index) => {
    const updatedAssignments = [...assignments];
    updatedAssignments.splice(index, 1);
    updateAssignments(updatedAssignments);
  };

  const handleDeleteAvailability = (index) => {
    const updatedAvailability = [...availability];
    updatedAvailability.splice(index, 1);
    updateAvailability(updatedAvailability);
  };

  // تحويل البيانات للتنسيق النصي للخادم
  const convertDataToTextFormat = () => {
    // تحويل المدرسين
    const teachersText = teachers.map(t => 
      `${t.name}:${t.minWeekly}-${t.maxWeekly}-${t.maxDaily}`
    ).join('\n');

    // تحويل المواد
    const subjectsText = subjects.map(s => {
      const sectionsText = s.sections.map(sec => 
        `${sec.type}-${sec.count}`
      ).join(',');
      return `${s.name}:${sectionsText}`;
    }).join('\n');

    // تحويل التعيينات
    const assignmentsByTeacher = {};
    assignments.forEach(assignment => {
      const teacher = teachers.find(t => t.id === assignment.teacherId);
      const subject = subjects.find(s => s.id === assignment.subjectId);
      
      if (teacher && subject) {
        if (!assignmentsByTeacher[teacher.name]) {
          assignmentsByTeacher[teacher.name] = {};
        }
        if (!assignmentsByTeacher[teacher.name][subject.name]) {
          assignmentsByTeacher[teacher.name][subject.name] = [];
        }
        assignmentsByTeacher[teacher.name][subject.name].push(assignment.type);
      }
    });

    const assignmentsText = Object.entries(assignmentsByTeacher).map(([teacherName, subjectsMap]) => {
      const subjectsText = Object.entries(subjectsMap).map(([subjectName, types]) => {
        return `${subjectName}:${types.join('/')}`;
      }).join(',');
      return `${teacherName}:${subjectsText}`;
    }).join('\n');

    // تحويل أيام الدوام
    const availabilityText = availability.map(a => {
      const teacher = teachers.find(t => t.id === a.teacherId);
      return teacher ? `${teacher.name}:${a.days.join('/')}` : '';
    }).filter(text => text).join('\n');

    return { teachersText, subjectsText, assignmentsText, availabilityText };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // التحقق من البيانات
    if (teachers.length === 0) {
      setErrors({ general: 'يرجى إضافة مدرس واحد على الأقل' });
      return;
    }
    
    if (subjects.length === 0) {
      setErrors({ general: 'يرجى إضافة مادة واحدة على الأقل' });
      return;
    }
    
    if (assignments.length === 0) {
      setErrors({ general: 'يرجى إضافة تعيين واحد على الأقل' });
      return;
    }

    setLoading(true);
    setSuccess('');
    setErrors({});

    try {
      const dataToSend = convertDataToTextFormat();
      const result = await generateSchedule(dataToSend);
      onScheduleGenerated(result);
      
      if (!result.error) {
        setSuccess('تم توليد الجدول بنجاح!');
      }
    } catch (error) {
      console.error('Error:', error);
      onScheduleGenerated({ error: 'حدث خطأ أثناء الاتصال بالخادم' });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    // إعادة تعيين البيانات الافتراضية
    updateTeachers(defaultData.teachers);
    updateSubjects(defaultData.subjects);
    updateAssignments(defaultData.assignments);
    updateAvailability(defaultData.availability);

    setSuccess('تم إعادة تعيين النموذج بنجاح');
    setErrors({});
  };

  // دالة لمسح جميع البيانات المحفوظة
  const handleClearAll = () => {
    if (window.confirm('هل أنت متأكد من مسح جميع البيانات؟ سيتم حذف جميع المدرسين والمواد والتعيينات.')) {
      localStorage.removeItem(STORAGE_KEY);
      updateTeachers([]);
      updateSubjects([]);
      updateAssignments([]);
      updateAvailability([]);
      setSuccess('تم مسح جميع البيانات بنجاح');
    }
  };

  // جلب أسماء المدرسين والمواد للعرض
  const getTeacherName = (id) => {
    const teacher = teachers.find(t => t.id === id);
    return teacher ? teacher.name : 'غير معروف';
  };

  const getSubjectName = (id) => {
    const subject = subjects.find(s => s.id === id);
    return subject ? subject.name : 'غير معروف';
  };

  return (
    <Card className="glass-card p-4 " style={{
  background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
  border: '1px solid rgba(21, 37, 91, 0.1)',
  borderRadius: '15px',
  boxShadow: '0 10px 30px rgba(21, 37, 91, 0.1)',
  direction: 'rtl'
}}>
  {errors.general && (
    <Alert variant="danger" className="mb-4" style={{
      backgroundColor: 'rgba(131, 43, 44, 0.1)',
      borderColor: '#832b2c',
      color: '#832b2c',
      borderLeft: '4px solid #832b2c'
    }}>
      <i className="fas fa-exclamation-triangle me-2"></i>
      {errors.general}
    </Alert>
  )}

  <div className="d-flex justify-content-between align-items-center mb-4">
    <h4 className="mb-0" style={{ color: '#15255b' }}>
      <i className="fas fa-database me-2" style={{ color: '#832b2c' }}></i>
      إدارة بيانات الجدول
    </h4>
    <div>
      <Button 
        variant="outline" 
        size="sm"
        onClick={handleClearAll}
        className="me-2"
        style={{
          borderColor: '#832b2c',
          color: '#832b2c',
          borderWidth: '2px'
        }}
      >
        <i className="fas fa-trash me-2"></i>
        مسح الكل
      </Button>
      <small style={{ color: '#6c757d' }}>يتم حفظ البيانات تلقائياً</small>
    </div>
  </div>

  <Form onSubmit={handleSubmit}>
    {/* قسم المدرسين */}
    <div className="mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0" style={{ color: '#15255b' }}>
          <i className="fas fa-user-tie me-2" style={{ color: '#832b2c' }}></i>
          الأساتذة والنصاب
        </h5>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setShowTeacherModal(true)}
          style={{
            borderColor: '#15255b',
            color: '#15255b',
            borderWidth: '2px'
          }}
        >
          <i className="fas fa-plus me-2"></i>
          إضافة مدرس
        </Button>
      </div>

      {teachers.length === 0 ? (
        <Alert variant="info" style={{
          backgroundColor: 'rgba(21, 37, 91, 0.1)',
          borderColor: '#15255b',
          color: '#15255b',
          borderLeft: '4px solid #15255b'
        }}>
          <i className="fas fa-info-circle me-2"></i>
          لا يوجد مدرسون مضافون. الرجاء إضافة مدرس واحد على الأقل.
        </Alert>
      ) : (
        <Table responsive bordered hover className="bg-white" style={{
          borderColor: '#e9ecef',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <thead style={{
            backgroundColor: '#15255b',
            color: '#ffffff'
          }}>
            <tr>
              <th>الاسم</th>
              <th>الحد الأدنى الأسبوعي</th>
              <th>الحد الأقصى الأسبوعي</th>
              <th>الحد الأقصى اليومي</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher, index) => (
              <tr key={teacher.id} style={{ borderBottom: '1px solid #e9ecef' }}>
                <td>
                  <span className="me-2" style={{
                    display: 'inline-block',
                    backgroundColor: '#15255b',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {index + 1}
                  </span>
                  <span style={{ color: '#15255b', fontWeight: '500' }}>
                    {teacher.name}
                  </span>
                </td>
                <td style={{ color: '#832b2c', fontWeight: '500' }}>{teacher.minWeekly}</td>
                <td style={{ color: '#832b2c', fontWeight: '500' }}>{teacher.maxWeekly}</td>
                <td style={{ color: '#832b2c', fontWeight: '500' }}>{teacher.maxDaily}</td>
                <td>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteTeacher(teacher.id)}
                    style={{
                      borderColor: '#832b2c',
                      color: '#832b2c',
                      borderWidth: '1px'
                    }}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>

    {/* قسم المواد */}
    <div className="mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0" style={{ color: '#15255b' }}>
          <i className="fas fa-book me-2" style={{ color: '#832b2c' }}></i>
          المواد والشعب
        </h5>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setShowSubjectModal(true)}
          style={{
            borderColor: '#15255b',
            color: '#15255b',
            borderWidth: '2px'
          }}
        >
          <i className="fas fa-plus me-2"></i>
          إضافة مادة
        </Button>
      </div>

      {subjects.length === 0 ? (
        <Alert variant="info" style={{
          backgroundColor: 'rgba(21, 37, 91, 0.1)',
          borderColor: '#15255b',
          color: '#15255b',
          borderLeft: '4px solid #15255b'
        }}>
          <i className="fas fa-info-circle me-2"></i>
          لا يوجد مواد مضاف. الرجاء إضافة مادة واحدة على الأقل.
        </Alert>
      ) : (
        <Table responsive bordered hover className="bg-white" style={{
          borderColor: '#e9ecef',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <thead style={{
            backgroundColor: '#15255b',
            color: '#ffffff'
          }}>
            <tr>
              <th>المادة</th>
              <th>الشعب</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject, index) => (
              <tr key={subject.id} style={{ borderBottom: '1px solid #e9ecef' }}>
                <td>
                  <span className="me-2" style={{
                    display: 'inline-block',
                    backgroundColor: '#832b2c',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {index + 1}
                  </span>
                  <span style={{ color: '#15255b', fontWeight: '500' }}>
                    {subject.name}
                  </span>
                </td>
                <td>
                  {subject.sections.map((section, secIndex) => (
                    <span key={secIndex} className="me-2">
                      <span style={{
                        display: 'inline-block',
                        backgroundColor: section.type === 'نظري' ? '#15255b' : 
                                      section.type === 'عملي' ? '#28a745' : 
                                      '#ffc107',
                        color: '#ffffff',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '500',
                        marginBottom: '4px'
                      }}>
                        {section.type} ({section.count} شعبة)
                      </span>
                    </span>
                  ))}
                </td>
                <td>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteSubject(subject.id)}
                    style={{
                      borderColor: '#832b2c',
                      color: '#832b2c',
                      borderWidth: '1px'
                    }}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>

    {/* قسم التعيينات */}
    <div className="mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0" style={{ color: '#15255b' }}>
          <i className="fas fa-tasks me-2" style={{ color: '#832b2c' }}></i>
          تعيين المدرسين
        </h5>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setShowAssignmentModal(true)}
          style={{
            borderColor: '#15255b',
            color: '#15255b',
            borderWidth: '2px'
          }}
        >
          <i className="fas fa-plus me-2"></i>
          إضافة تعيين
        </Button>
      </div>

      {assignments.length === 0 ? (
        <Alert variant="info" style={{
          backgroundColor: 'rgba(21, 37, 91, 0.1)',
          borderColor: '#15255b',
          color: '#15255b',
          borderLeft: '4px solid #15255b'
        }}>
          <i className="fas fa-info-circle me-2"></i>
          لا يوجد تعيينات مضاف. الرجاء إضافة تعيين واحد على الأقل.
        </Alert>
      ) : (
        <Table responsive bordered hover className="bg-white" style={{
          borderColor: '#e9ecef',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <thead style={{
            backgroundColor: '#15255b',
            color: '#ffffff'
          }}>
            <tr>
              <th>المدرس</th>
              <th>المادة</th>
              <th>النوع</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #e9ecef' }}>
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
                    {getTeacherName(assignment.teacherId)}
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
                    {getSubjectName(assignment.subjectId)}
                  </span>
                </td>
                <td>
                  <span style={{
                    display: 'inline-block',
                    backgroundColor: assignment.type === 'نظري' ? '#15255b' : 
                                   assignment.type === 'عملي' ? '#28a745' : 
                                   '#ffc107',
                    color: '#ffffff',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500'
                  }}>
                    {assignment.type}
                  </span>
                </td>
                <td>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteAssignment(index)}
                    style={{
                      borderColor: '#832b2c',
                      color: '#832b2c',
                      borderWidth: '1px'
                    }}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>

    {/* قسم أيام الدوام */}
    <div className="mb-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0" style={{ color: '#15255b' }}>
          <i className="fas fa-calendar-day me-2" style={{ color: '#832b2c' }}></i>
          أيام الدوام المسموحة
        </h5>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => setShowAvailabilityModal(true)}
          style={{
            borderColor: '#15255b',
            color: '#15255b',
            borderWidth: '2px'
          }}
        >
          <i className="fas fa-plus me-2"></i>
          إضافة أيام دوام
        </Button>
      </div>

      {availability.length === 0 ? (
        <Alert variant="info" style={{
          backgroundColor: 'rgba(21, 37, 91, 0.1)',
          borderColor: '#15255b',
          color: '#15255b',
          borderLeft: '4px solid #15255b'
        }}>
          <i className="fas fa-info-circle me-2"></i>
          لا يوجد أيام دوام مضاف. الرجاء إضافة أيام دوام للمدرسين.
        </Alert>
      ) : (
        <Table responsive bordered hover className="bg-white" style={{
          borderColor: '#e9ecef',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <thead style={{
            backgroundColor: '#15255b',
            color: '#ffffff'
          }}>
            <tr>
              <th>المدرس</th>
              <th>الأيام المسموحة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {availability.map((item, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #e9ecef' }}>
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
                    {getTeacherName(item.teacherId)}
                  </span>
                </td>
                <td>
                  {item.days.map((day, dayIndex) => (
                    <span key={dayIndex} className="me-2">
                      <span style={{
                        display: 'inline-block',
                        backgroundColor: '#6c757d',
                        color: '#ffffff',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '500',
                        marginBottom: '4px'
                      }}>
                        {day}
                      </span>
                    </span>
                  ))}
                </td>
                <td>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteAvailability(index)}
                    style={{
                      borderColor: '#832b2c',
                      color: '#832b2c',
                      borderWidth: '1px'
                    }}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>

    {success && (
      <Alert variant="success" className="mt-3" style={{
        backgroundColor: 'rgba(40, 167, 69, 0.1)',
        borderColor: '#28a745',
        color: '#155724',
        borderLeft: '4px solid #28a745'
      }}>
        <i className="fas fa-check-circle me-2"></i>
        {success}
      </Alert>
    )}

    <div className="text-center mt-4">
      <Button 
        variant="primary" 
        type="submit" 
        disabled={loading || teachers.length === 0 || subjects.length === 0 || assignments.length === 0}
        className="me-3 px-5"
        style={{
          backgroundColor: '#15255b',
          borderColor: '#15255b',
          padding: '10px 30px',
          fontWeight: '600'
        }}
      >
        {loading ? (
          <>
            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
            جارٍ التوليد...
          </>
        ) : (
          <>
            <i className="fas fa-bolt me-2"></i>
            توليد الجدول
          </>
        )}
      </Button>
      
      <Button 
        variant="secondary" 
        onClick={handleReset}
        disabled={loading}
        className="px-5 me-2"
        style={{
          backgroundColor: '#832b2c',
          borderColor: '#832b2c',
          padding: '10px 30px',
          fontWeight: '600'
        }}
      >
        <i className="fas fa-redo me-2"></i>
        إعادة تعيين
      </Button>
    </div>
  </Form>

  {/* مودال إضافة مدرس */}
  <Modal show={showTeacherModal} onHide={() => setShowTeacherModal(false)}>
    <Modal.Header closeButton style={{ 
      backgroundColor: '#15255b',
      color: '#ffffff',
      borderBottom: '2px solid #832b2c'
    }}>
      <Modal.Title>إضافة مدرس جديد</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form.Group className="mb-3">
        <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>اسم المدرس</Form.Label>
        <Form.Control
          type="text"
          value={newTeacher.name}
          onChange={(e) => setNewTeacher({...newTeacher, name: e.target.value})}
          placeholder="أدخل اسم المدرس"
          style={{
            borderColor: '#e9ecef',
            borderWidth: '2px',
            borderRadius: '8px'
          }}
        />
      </Form.Group>
      
      <Row>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>الحد الأدنى الأسبوعي</Form.Label>
            <Form.Control
              type="number"
              value={newTeacher.minWeekly}
              onChange={(e) => setNewTeacher({...newTeacher, minWeekly: parseInt(e.target.value) || 0})}
              style={{
                borderColor: '#e9ecef',
                borderWidth: '2px',
                borderRadius: '8px'
              }}
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>الحد الأقصى الأسبوعي</Form.Label>
            <Form.Control
              type="number"
              value={newTeacher.maxWeekly}
              onChange={(e) => setNewTeacher({...newTeacher, maxWeekly: parseInt(e.target.value) || 0})}
              style={{
                borderColor: '#e9ecef',
                borderWidth: '2px',
                borderRadius: '8px'
              }}
            />
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group className="mb-3">
            <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>الحد الأقصى اليومي</Form.Label>
            <Form.Control
              type="number"
              value={newTeacher.maxDaily}
              onChange={(e) => setNewTeacher({...newTeacher, maxDaily: parseInt(e.target.value) || 0})}
              style={{
                borderColor: '#e9ecef',
                borderWidth: '2px',
                borderRadius: '8px'
              }}
            />
          </Form.Group>
        </Col>
      </Row>
    </Modal.Body>
    <Modal.Footer style={{ borderTop: '1px solid #e9ecef' }}>
      <Button variant="outline" onClick={() => setShowTeacherModal(false)}
        style={{
          borderColor: '#832b2c',
          color: '#832b2c',
          borderWidth: '2px'
        }}>
        إلغاء
      </Button>
      <Button variant="primary" onClick={handleAddTeacher}
        style={{
          backgroundColor: '#15255b',
          borderColor: '#15255b'
        }}>
        إضافة
      </Button>
    </Modal.Footer>
  </Modal>

  {/* مودال إضافة مادة */}
  <Modal show={showSubjectModal} onHide={() => setShowSubjectModal(false)} size="lg">
    <Modal.Header closeButton style={{ 
      backgroundColor: '#15255b',
      color: '#ffffff',
      borderBottom: '2px solid #832b2c'
    }}>
      <Modal.Title>إضافة مادة جديدة</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form.Group className="mb-3">
        <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>اسم المادة</Form.Label>
        <Form.Control
          type="text"
          value={newSubject.name}
          onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
          placeholder="أدخل اسم المادة"
          style={{
            borderColor: '#e9ecef',
            borderWidth: '2px',
            borderRadius: '8px'
          }}
        />
      </Form.Group>

      <h6 className="mb-3" style={{ color: '#15255b' }}>الشعب</h6>
      {newSubject.sections.map((section, index) => (
        <Row key={index} className="mb-3 align-items-center">
          <Col md={6}>
            <Form.Select
              value={section.type}
              onChange={(e) => updateSection(index, 'type', e.target.value)}
              style={{
                borderColor: '#e9ecef',
                borderWidth: '2px',
                borderRadius: '8px'
              }}
            >
              {subjectTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Control
              type="number"
              value={section.count}
              onChange={(e) => updateSection(index, 'count', parseInt(e.target.value) || 1)}
              placeholder="عدد الشعب"
              min="1"
              style={{
                borderColor: '#e9ecef',
                borderWidth: '2px',
                borderRadius: '8px'
              }}
            />
          </Col>
          <Col md={2}>
            {newSubject.sections.length > 1 && (
              <Button
                variant="outline"
                onClick={() => removeSection(index)}
                size="sm"
                style={{
                  borderColor: '#832b2c',
                  color: '#832b2c',
                  borderWidth: '1px'
                }}
              >
                <i className="fas fa-times"></i>
              </Button>
            )}
          </Col>
        </Row>
      ))}
      
      <Button variant="outline" onClick={addSectionToSubject}
        style={{
          borderColor: '#15255b',
          color: '#15255b',
          borderWidth: '2px'
        }}>
        <i className="fas fa-plus me-2"></i>
        إضافة نوع آخر
      </Button>
    </Modal.Body>
    <Modal.Footer style={{ borderTop: '1px solid #e9ecef' }}>
      <Button variant="outline" onClick={() => setShowSubjectModal(false)}
        style={{
          borderColor: '#832b2c',
          color: '#832b2c',
          borderWidth: '2px'
        }}>
        إلغاء
      </Button>
      <Button variant="primary" onClick={handleAddSubject}
        style={{
          backgroundColor: '#15255b',
          borderColor: '#15255b'
        }}>
        إضافة
      </Button>
    </Modal.Footer>
  </Modal>

  {/* مودال إضافة تعيين */}
  <Modal show={showAssignmentModal} onHide={() => setShowAssignmentModal(false)}>
    <Modal.Header closeButton style={{ 
      backgroundColor: '#15255b',
      color: '#ffffff',
      borderBottom: '2px solid #832b2c'
    }}>
      <Modal.Title>إضافة تعيين جديد</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form.Group className="mb-3">
        <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>المدرس</Form.Label>
        <Form.Select
          value={newAssignment.teacherId}
          onChange={(e) => setNewAssignment({...newAssignment, teacherId: parseInt(e.target.value)})}
          style={{
            borderColor: '#e9ecef',
            borderWidth: '2px',
            borderRadius: '8px'
          }}
        >
          <option value="">اختر المدرس</option>
          {teachers.map(teacher => (
            <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>المادة</Form.Label>
        <Form.Select
          value={newAssignment.subjectId}
          onChange={(e) => setNewAssignment({...newAssignment, subjectId: parseInt(e.target.value)})}
          style={{
            borderColor: '#e9ecef',
            borderWidth: '2px',
            borderRadius: '8px'
          }}
        >
          <option value="">اختر المادة</option>
          {subjects.map(subject => (
            <option key={subject.id} value={subject.id}>{subject.name}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>النوع</Form.Label>
        <Form.Select
          value={newAssignment.type}
          onChange={(e) => setNewAssignment({...newAssignment, type: e.target.value})}
          style={{
            borderColor: '#e9ecef',
            borderWidth: '2px',
            borderRadius: '8px'
          }}
        >
          {subjectTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </Form.Select>
      </Form.Group>
    </Modal.Body>
    <Modal.Footer style={{ borderTop: '1px solid #e9ecef' }}>
      <Button variant="outline" onClick={() => setShowAssignmentModal(false)}
        style={{
          borderColor: '#832b2c',
          color: '#832b2c',
          borderWidth: '2px'
        }}>
        إلغاء
      </Button>
      <Button variant="primary" onClick={handleAddAssignment}
        style={{
          backgroundColor: '#15255b',
          borderColor: '#15255b'
        }}>
        إضافة
      </Button>
    </Modal.Footer>
  </Modal>

  {/* مودال إضافة أيام دوام */}
  <Modal show={showAvailabilityModal} onHide={() => setShowAvailabilityModal(false)}>
    <Modal.Header closeButton style={{ 
      backgroundColor: '#15255b',
      color: '#ffffff',
      borderBottom: '2px solid #832b2c'
    }}>
      <Modal.Title>إضافة أيام دوام</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      <Form.Group className="mb-4">
        <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>المدرس</Form.Label>
        <Form.Select
          value={newAvailability.teacherId}
          onChange={(e) => setNewAvailability({...newAvailability, teacherId: parseInt(e.target.value)})}
          style={{
            borderColor: '#e9ecef',
            borderWidth: '2px',
            borderRadius: '8px'
          }}
        >
          <option value="">اختر المدرس</option>
          {teachers.map(teacher => (
            <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group>
        <Form.Label style={{ color: '#15255b', fontWeight: '500' }}>الأيام المسموحة</Form.Label>
        <div className="d-flex flex-wrap gap-2 mt-2">
          {daysOfWeek.map(day => (
            <Button
              key={day}
              variant={newAvailability.days.includes(day) ? "primary" : "outline"}
              onClick={() => toggleDaySelection(day)}
              className="mb-2"
              style={newAvailability.days.includes(day) ? {
                backgroundColor: '#15255b',
                borderColor: '#15255b'
              } : {
                borderColor: '#15255b',
                color: '#15255b',
                borderWidth: '2px'
              }}
            >
              {day}
            </Button>
          ))}
        </div>
        {newAvailability.days.length > 0 && (
          <div className="mt-3">
            <small style={{ color: '#6c757d' }}>الأيام المختارة: {newAvailability.days.join('، ')}</small>
          </div>
        )}
      </Form.Group>
    </Modal.Body>
    <Modal.Footer style={{ borderTop: '1px solid #e9ecef' }}>
      <Button variant="outline" onClick={() => setShowAvailabilityModal(false)}
        style={{
          borderColor: '#832b2c',
          color: '#832b2c',
          borderWidth: '2px'
        }}>
        إلغاء
      </Button>
      <Button variant="primary" onClick={handleAddAvailability}
        style={{
          backgroundColor: '#15255b',
          borderColor: '#15255b'
        }}>
        إضافة
      </Button>
    </Modal.Footer>
  </Modal>
</Card>
  );
};

export default InputForm;