import  { useState } from 'react';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import {  Alert } from 'react-bootstrap';
import Header from './component/Header';
import Hero from './component/Hero/Hero';
import InputForm from './component/InputForm';
import ScheduleTable from './component/ScheduleTable';
import Statistics from './component/Statistics/Statistics';
import Instructions from './component/Instructions';
import './App.css';
import Footer from './component/Footer';


function App() {
  const [scheduleData, setScheduleData] = useState(null);
  const [fitnessScore, setFitnessScore] = useState(null);
  const [generations, setGenerations] = useState(null);
  const [timestamp, setTimestamp] = useState(null);
  const [error, setError] = useState(null);
  const [statistics, setStatistics] = useState(null);
  const navigate = useNavigate();

  const handleScheduleGenerated = (data) => {
    if (data.error) {
      setError(data.error);
      navigate('/input');
    } else {
      setScheduleData(data.schedule);
      setFitnessScore(data.fitness_score);
      setGenerations(data.generations);
      setTimestamp(data.timestamp);
      setError(null);
      navigate('/results');
    }
  };

  const handleStatisticsLoaded = (stats) => {
    setStatistics(stats);
  };

  return (
    <div className="App">
      <Header />
      
      <div className="">
        {error && (
          <Alert variant="danger" className="mb-3">
            <i className="fas fa-exclamation-circle me-2"></i>
            {error}
          </Alert>
        )}
        
        <Routes>
          {/* الصفحة الرئيسية */}
          <Route path="/" element={<Hero />} />
          
          {/* صفحة إدخال البيانات */}
          <Route 
            path="/input" 
            element={<InputForm onScheduleGenerated={handleScheduleGenerated} />} 
          />
          
          {/* صفحة النتائج */}
          <Route 
            path="/results" 
            element={
              <ScheduleTable 
                scheduleData={scheduleData}
                fitnessScore={fitnessScore}
                generations={generations}
                timestamp={timestamp}
                onStatisticsLoaded={handleStatisticsLoaded}
                onViewStatistics={() => navigate('/statistics')}
              />
            } 
          />
          
          {/* صفحة الإحصائيات */}
          <Route 
            path="/statistics" 
            element={<Statistics statistics={statistics} />} 
          />
          
          {/* صفحة التعليمات */}
          <Route path="/instructions" element={<Instructions />} />
          
          {/* إعادة التوجيه */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      
       <Footer/>
    </div>
  );
}

export default App;