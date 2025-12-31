import axios from 'axios';
// config.js
export const config = {
  apiUrl: import.meta.env.MODE === 'development' 
    ? 'http://localhost:5000' 
    : 'https://your-app.onrender.com'
};


// تكوين API
const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
  TIMEOUT: 30000, // 30 ثانية
  RETRY_COUNT: 3, // محاولات إعادة الاتصال
  RETRY_DELAY: 1000, // تأخير بين المحاولات
};

// إنشاء نسخة مخصصة من axios
const createApiInstance = () => {
  const instance = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  });

  // إضافة معالج الطلبات
  instance.interceptors.request.use(
    (config) => {
      // يمكن إضافة token هنا إذا كان هناك مصادقة
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      // إضافة طابع زمني للطلبات
      config.headers['X-Request-Timestamp'] = new Date().toISOString();
      
      console.log(`📤 Request: ${config.method.toUpperCase()} ${config.url}`);
      return config;
    },
    (error) => {
      console.error('❌ Request Error:', error);
      return Promise.reject(error);
    }
  );

  // إضافة معالج الردود
  instance.interceptors.response.use(
    (response) => {
      console.log(`📥 Response: ${response.status} ${response.config.url}`);
      return response;
    },
    async (error) => {
      const originalRequest = error.config;
      
      // تسجيل الخطأ
      console.error('❌ API Error:', {
        url: error.config?.url,
        method: error.config?.method,
        status: error.response?.status,
        message: error.message,
        data: error.response?.data
      });

      // إعادة المحاولة تلقائياً للأخطاء الشبكية
      if (!error.response && originalRequest.retryCount < API_CONFIG.RETRY_COUNT) {
        originalRequest.retryCount = originalRequest.retryCount || 0;
        originalRequest.retryCount++;
        
        console.log(`🔄 Retrying request (${originalRequest.retryCount}/${API_CONFIG.RETRY_COUNT})`);
        
        // تأخير قبل إعادة المحاولة
        await new Promise(resolve => 
          setTimeout(resolve, API_CONFIG.RETRY_DELAY * originalRequest.retryCount)
        );
        
        return instance(originalRequest);
      }

      return Promise.reject(error);
    }
  );

  return instance;
};

// إنشاء نسخة API
const api = createApiInstance();

// مساعدات لمعالجة الأخطاء
const handleApiError = (error) => {
  let userMessage = 'حدث خطأ غير متوقع';
  let technicalMessage = '';
  let statusCode = 0;

  if (error.response) {
    // الخادم رد بخطأ
    statusCode = error.response.status;
    technicalMessage = error.response.data?.error || error.response.statusText;

    switch (statusCode) {
      case 400:
        userMessage = 'بيانات غير صحيحة. يرجى التحقق من المدخلات.';
        break;
      case 401:
        userMessage = 'غير مصرح بالدخول. يرجى تسجيل الدخول.';
        break;
      case 403:
        userMessage = 'غير مسموح لك بالوصول إلى هذا المورد.';
        break;
      case 404:
        userMessage = 'المورد غير موجود.';
        break;
      case 422:
        userMessage = 'بيانات غير صالحة. يرجى التحقق من المدخلات.';
        break;
      case 500:
        userMessage = 'حدث خطأ في الخادم. يرجى المحاولة لاحقاً.';
        break;
      case 503:
        userMessage = 'الخدمة غير متاحة حالياً. يرجى المحاولة لاحقاً.';
        break;
      default:
        userMessage = `حدث خطأ (${statusCode})`;
    }
  } else if (error.request) {
    // تم إرسال الطلب ولكن لم يتم تلقي رد
    userMessage = 'لا يمكن الاتصال بالخادم. يرجى التحقق من اتصال الشبكة.';
    technicalMessage = 'No response received from server';
  } else {
    // خطأ في إعداد الطلب
    userMessage = 'خطأ في إعداد الطلب. يرجى المحاولة مرة أخرى.';
    technicalMessage = error.message;
  }

  console.error(`API Error Details:`, {
    userMessage,
    technicalMessage,
    statusCode,
    originalError: error
  });

  return {
    error: true,
    message: userMessage,
    technicalMessage,
    statusCode,
    timestamp: new Date().toISOString()
  };
};

// خدمات البيانات المحلية (للتجربة بدون خادم)
const mockData = {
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

// وظيفة لتحويل البيانات إلى تنسيق النص للخادم
const convertDataToTextFormat = (data) => {
  try {
    // تحويل المدرسين
    const teachersText = data.teachers.map(t => 
      `${t.name}:${t.minWeekly}-${t.maxWeekly}-${t.maxDaily}`
    ).join('\n');

    // تحويل المواد
    const subjectsText = data.subjects.map(s => {
      const sectionsText = s.sections.map(sec => 
        `${sec.type}-${sec.count}`
      ).join(',');
      return `${s.name}:${sectionsText}`;
    }).join('\n');

    // تحويل التعيينات
    const assignmentsByTeacher = {};
    data.assignments.forEach(assignment => {
      const teacher = data.teachers.find(t => t.id === assignment.teacherId);
      const subject = data.subjects.find(s => s.id === assignment.subjectId);
      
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
    const availabilityText = data.availability.map(a => {
      const teacher = data.teachers.find(t => t.id === a.teacherId);
      return teacher ? `${teacher.name}:${a.days.join('/')}` : '';
    }).filter(text => text).join('\n');

    return {
      teachersText,
      subjectsText,
      assignmentsText,
      availabilityText
    };
  } catch (error) {
    console.error('Error converting data to text format:', error);
    throw new Error('خطأ في تحويل البيانات. يرجى التحقق من المدخلات.');
  }
};

// وظائف API الرئيسية
export const generateSchedule = async (data) => {
  try {
    console.log('🔧 Processing schedule generation with data:', data);

    // إذا كان data هو البيانات التفاعلية، حولها إلى تنسيق النص
    let requestData;
    if (data.teachers && data.subjects) {
      // البيانات من النوع التفاعلي
      requestData = convertDataToTextFormat(data);
    } else {
      // البيانات بالفعل في تنسيق النص
      requestData = {
        teachers: data.teachersText || '',
        subjects: data.subjectsText || '',
        assignments: data.assignmentsText || '',
        availability: data.availabilityText || ''
      };
    }

    // التحقق من صحة البيانات الأساسية
    if (!requestData.teachers.trim() || !requestData.subjects.trim()) {
      throw new Error('الرجاء إدخال بيانات المدرسين والمواد');
    }

    // إضافة مؤقت للتتبع
    const startTime = Date.now();
    
    // إرسال الطلب
    const response = await api.post('/generate', requestData);
    
    const endTime = Date.now();
    console.log(`⏱️ Generation completed in ${endTime - startTime}ms`);
    
    return response.data;
  } catch (error) {
    const apiError = handleApiError(error);
    
    // اختبار باستخدام بيانات وهمية إذا كان الخادم غير متصل
    if (error.message.includes('لا يمكن الاتصال بالخادم')) {
      console.warn('⚠️ Using mock data for testing');
      return generateMockSchedule();
    }
    
    throw apiError;
  }
};

// توليد جدول وهمي للاختبار
const generateMockSchedule = () => {
  console.log('🧪 Generating mock schedule for testing');
  
  const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء'];
  const timeSlots = ['8:30-10:10', '10:10-11:50', '11:50-1:30', '1:30-3:10'];
  
  const mockSchedule = {};
  
  days.forEach(day => {
    mockSchedule[day] = [];
    
    // توليد 3-5 حصة لكل يوم
    const numClasses = Math.floor(Math.random() * 3) + 3;
    
    for (let i = 0; i < numClasses; i++) {
      const timeSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];
      const subject = mockData.subjects[Math.floor(Math.random() * mockData.subjects.length)];
      const teacher = mockData.teachers[Math.floor(Math.random() * mockData.teachers.length)];
      const sectionType = subject.sections[0].type;
      const room = sectionType === 'نظري' ? `قاعة ${Math.floor(Math.random() * 18) + 1}` : `مخبر ${Math.floor(Math.random() * 13) + 18}`;
      
      mockSchedule[day].push({
        time: timeSlot,
        subject: subject.name,
        type: sectionType,
        section: `ش${i + 1}`,
        teacher: teacher.name,
        room: room
      });
    }
  });

  return {
    success: true,
    fitness_score: 85,
    generations: 150,
    timestamp: new Date().toLocaleString('ar-SA'),
    schedule: mockSchedule,
    _isMock: true // علامة على أن هذه بيانات وهمية
  };
};

// تصدير إلى Excel
export const exportToExcel = async () => {
  try {
    console.log('📊 Starting Excel export...');
    
    const response = await api.get('/export', {
      responseType: 'blob',
      headers: {
        'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      }
    });
    
    // إنشاء رابط لتحميل الملف
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    
    // إنشاء اسم ملف مع التاريخ
    const timestamp = new Date().toISOString().split('T')[0];
    const fileName = `الجدول_الأسبوعي_${timestamp}.xlsx`;
    link.setAttribute('download', fileName);
    
    document.body.appendChild(link);
    link.click();
    link.remove();
    
    // تحرير الذاكرة
    setTimeout(() => {
      window.URL.revokeObjectURL(url);
    }, 100);
    
    console.log('✅ Excel file downloaded successfully');
    
    return {
      success: true,
      fileName: fileName,
      message: 'تم تحميل ملف Excel بنجاح'
    };
  } catch (error) {
    const apiError = handleApiError(error);
    
    // إذا فشل التصدير، تقديم بديل
    if (error.response?.status === 404 || error.message.includes('لا يمكن الاتصال')) {
      console.warn('⚠️ Creating mock Excel download');
      
      // إنشاء ملف Excel وهمي باستخدام sheetjs (إذا كان مثبتاً)
      try {
        await downloadMockExcel();
        return {
          success: true,
          fileName: 'الجدول_الأسبوعي_تجريبي.xlsx',
          message: 'تم تحميل ملف تجريبي (الخادم غير متصل)',
          _isMock: true
        };
      } catch (mockError) {
        apiError.message = 'تعذر تصدير الملف. يرجى التحقق من اتصال الخادم.';
      }
    }
    
    throw apiError;
  }
};

// إنشاء ملف Excel وهمي للاختبار
const downloadMockExcel = () => {
  return new Promise((resolve) => {
    // إنشاء محتوى CSV بسيط بدلاً من Excel
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    const rows = [
      ['اليوم', 'الوقت', 'المادة', 'النوع', 'الشعبة', 'الأستاذ', 'القاعة'],
      ['السبت', '8:30-10:10', 'برمجة 1', 'نظري', 'ش1', 'أحمد', 'قاعة 1'],
      ['السبت', '10:10-11:50', 'رياضيات', 'نظري', 'ش1', 'سميرة', 'قاعة 2'],
      ['الأحد', '8:30-10:10', 'فيزياء', 'عملي', 'ش1', 'ليلى', 'مخبر 18']
    ];
    
    const csv = rows.map(row => row.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent + csv);
    
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'الجدول_الأسبوعي_تجريبي.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    
    resolve();
  });
};

// الحصول على إحصائيات
export const getStatistics = async () => {
  try {
    console.log('📈 Fetching statistics...');
    
    const response = await api.get('/statistics');
    return response.data;
  } catch (error) {
    const apiError = handleApiError(error);
    
    // تقديم إحصائيات وهمية إذا فشل الاتصال
    if (error.message.includes('لا يمكن الاتصال بالخادم')) {
      console.warn('⚠️ Using mock statistics');
      return generateMockStatistics();
    }
    
    throw apiError;
  }
};

// توليد إحصائيات وهمية
const generateMockStatistics = () => {
  return {
    total_classes: 24,
    teachers_count: 3,
    rooms_used: 8,
    daily_distribution: {
      'السبت': 6,
      'الأحد': 6,
      'الاثنين': 6,
      'الثلاثاء': 6
    },
    room_usage: {
      'قاعة 1': 3,
      'قاعة 2': 2,
      'قاعة 3': 1,
      'مخبر 18': 3,
      'مخبر 19': 2,
      'مخبر 20': 1
    },
    teacher_load: {
      'أحمد': 8,
      'سميرة': 8,
      'ليلى': 8
    },
    _isMock: true
  };
};

// التحقق من حالة الخادم
export const checkHealth = async () => {
  try {
    console.log('🏥 Checking server health...');
    
    const startTime = Date.now();
    const response = await api.get('/health', { timeout: 5000 });
    const endTime = Date.now();
    
    return {
      ...response.data,
      responseTime: endTime - startTime,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.warn('⚠️ Server health check failed:', error.message);
    
    return {
      status: 'offline',
      message: 'الخادم غير متصل',
      error: error.message,
      timestamp: new Date().toISOString(),
      responseTime: null
    };
  }
};

// الحصول على بيانات المثال
export const getSampleData = () => {
  return {
    ...mockData,
    textFormat: convertDataToTextFormat(mockData)
  };
};

// إدارة التخزين المحلي
export const storageService = {
  // حفظ البيانات محلياً
  saveData: (key, data) => {
    try {
      localStorage.setItem(`schedule_generator_${key}`, JSON.stringify(data));
      console.log(`💾 Saved data to localStorage: ${key}`);
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  // تحميل البيانات محلياً
  loadData: (key) => {
    try {
      const data = localStorage.getItem(`schedule_generator_${key}`);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return null;
    }
  },

  // حذف البيانات محلياً
  removeData: (key) => {
    localStorage.removeItem(`schedule_generator_${key}`);
  },

  // مسح جميع البيانات
  clearAll: () => {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('schedule_generator_')) {
        localStorage.removeItem(key);
      }
    });
    console.log('🗑️ Cleared all schedule generator data from localStorage');
  }
};

// دالة لاختبار API
export const testApiConnection = async () => {
  const results = {
    serverHealth: null,
    endpoints: {},
    overall: 'unknown'
  };

  try {
    // اختبار حالة الخادم
    const health = await checkHealth();
    results.serverHealth = health;

    // اختبار النقاط الرئيسية
    const endpoints = ['/generate', '/export', '/statistics'];
    
    for (const endpoint of endpoints) {
      try {
        await api.head(endpoint);
        results.endpoints[endpoint] = 'working';
      } catch (error) {
        results.endpoints[endpoint] = error.response?.status === 404 ? 'exists' : 'error';
      }
    }

    // تحديد الحالة العامة
    if (health.status === 'running') {
      results.overall = 'healthy';
    } else if (Object.values(results.endpoints).some(status => status === 'exists')) {
      results.overall = 'partially_working';
    } else {
      results.overall = 'unavailable';
    }

    console.log('🔍 API Test Results:', results);
    return results;
  } catch (error) {
    console.error('❌ API Test Failed:', error);
    results.overall = 'failed';
    results.error = error.message;
    return results;
  }
};

// دالة لتحويل البيانات من النص إلى التنسيق التفاعلي
export const parseTextToData = (teachersText, subjectsText, assignmentsText, availabilityText) => {
  try {
    const data = {
      teachers: [],
      subjects: [],
      assignments: [],
      availability: []
    };

    // تحليل المدرسين
    if (teachersText) {
      teachersText.split('\n').forEach((line, index) => {
        if (line.trim()) {
          const [name, constraints] = line.split(':');
          if (name && constraints) {
            const [minWeekly, maxWeekly, maxDaily] = constraints.split('-').map(Number);
            data.teachers.push({
              id: index + 1,
              name: name.trim(),
              minWeekly,
              maxWeekly,
              maxDaily
            });
          }
        }
      });
    }

    // تحليل المواد
    if (subjectsText) {
      subjectsText.split('\n').forEach((line, index) => {
        if (line.trim()) {
          const [name, details] = line.split(':');
          if (name && details) {
            const sections = details.split(',').map(section => {
              const [type, count] = section.split('-');
              return {
                type: type.trim(),
                count: parseInt(count) || 1
              };
            });
            
            data.subjects.push({
              id: index + 1,
              name: name.trim(),
              sections
            });
          }
        }
      });
    }

    // تحليل التعيينات (هذا الجزء أكثر تعقيداً وقد يحتاج إلى تعديل)
    if (assignmentsText) {
      // تطبيق بسيط - يمكن تحسينه حسب التنسيق الدقيق
      assignmentsText.split('\n').forEach(line => {
        if (line.trim()) {
          const [teacherName, assignments] = line.split(':');
          if (teacherName && assignments) {
            assignments.split(',').forEach(assignment => {
              const [subjectName, types] = assignment.split(':');
              if (subjectName && types) {
                types.split('/').forEach(type => {
                  const teacher = data.teachers.find(t => t.name === teacherName.trim());
                  const subject = data.subjects.find(s => s.name === subjectName.trim());
                  
                  if (teacher && subject) {
                    data.assignments.push({
                      teacherId: teacher.id,
                      subjectId: subject.id,
                      type: type.trim()
                    });
                  }
                });
              }
            });
          }
        }
      });
    }

    // تحليل أيام الدوام
    if (availabilityText) {
      availabilityText.split('\n').forEach(line => {
        if (line.trim()) {
          const [teacherName, daysStr] = line.split(':');
          if (teacherName && daysStr) {
            const teacher = data.teachers.find(t => t.name === teacherName.trim());
            if (teacher) {
              data.availability.push({
                teacherId: teacher.id,
                days: daysStr.split('/').map(d => d.trim())
              });
            }
          }
        }
      });
    }

    return data;
  } catch (error) {
    console.error('Error parsing text data:', error);
    throw new Error('خطأ في تحليل البيانات النصية');
  }
};

// تصدير API ككائن موحد
const apiService = {
  generateSchedule,
  exportToExcel,
  getStatistics,
  checkHealth,
  getSampleData,
  storageService,
  testApiConnection,
  parseTextToData,
  mockData,
  config: API_CONFIG
};

export default apiService;