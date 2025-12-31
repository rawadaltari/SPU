import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#15245a] text-white py-8 no-underline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* الشعار والجامعة - محاذاة لليمين */}
        <div className="flex justify-end mb-10">
          <div className="flex items-center">
            <img 
              src="/assets/img/logo.png" 
              alt="Logo" 
              className="h-16 w-auto" 
            />
            
          </div>
        </div>

        {/* الروابط - تحسين التباعد والتنسيق */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* العمود الأول */}
          <div className="text-right">
            <h4 className="text-xl font-bold mb-6 pb-2 border-b border-white/30">الروابط الرئيسية</h4>
            <div className="space-y-4">
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                الرئيسية
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                توليد الجدول
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                النتائج
              </a>
            </div>
          </div>

          {/* العمود الثاني */}
          <div className="text-right">
            <h4 className="text-xl font-bold mb-6 pb-2 border-b border-white/30">روابط الجامعة</h4>
            <div className="space-y-4">
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                الجامعة الرئيسية
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                جداول الامتحانات
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                قرارات مجلس التعليم العالي
              </a>
            </div>
          </div>

          {/* العمود الثالث - إضافة للمزيد من التوازن */}
          <div className="text-right">
            <h4 className="text-xl font-bold mb-6 pb-2 border-b border-white/30">الخدمات الأكاديمية</h4>
            <div className="space-y-4">
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                التسجيل الإلكتروني
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                البريد الجامعي
              </a>
              <a
                href="#"
                className="text-white hover:text-blue-400 transition-colors duration-300 block text-lg font-medium hover:pr-2"
              >
                المكتبة الإلكترونية
              </a>
            </div>
          </div>

          {/* العمود الرابع - معلومات التواصل */}
          <div className="text-right">
            <h4 className="text-xl font-bold mb-6 pb-2 border-b border-white/30">معلومات التواصل</h4>
            <div className="space-y-4">
              <p className="text-white text-lg font-medium">
                دمشق، سوريا
              </p>
              <p className="text-white text-lg font-medium">
                هاتف: 011-1234567
              </p>
              <p className="text-white text-lg font-medium">
                البريد الإلكتروني: info@university.edu
              </p>
            </div>
          </div>
        </div>

        {/* حقوق النشر */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-right mb-4 md:mb-0">
              <div className="text-gray-300 text-base mb-1">
                © 2025 جميع الحقوق محفوظة
              </div>
              <div className="text-white font-medium">
                دعم وتطوير قسم تكنولوجيا المعلومات @ disgato
              </div>
            </div>

            <div className="text-center md:text-left">
              <div className="text-gray-300">
                الجامعة السورية الخاصة - نظام إدارة الجداول الدراسية
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}