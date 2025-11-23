import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Student from './student';
import CreateStudent from './CreateStudent';
import UpdateStudent from './updateStudent';
import StudentDetail from './StudentDetail';

import Course from './Course';
import CreateCourse from './CreateCourse';
import UpdateCourse from './UpdateCourse';
import CourseDetail from './CourseDetail';

import Enrollment from './Enrollment';

function App() {
  // Navigation button styles
  const navButtonStyle = {
    padding: '8px 16px',
    backgroundColor: 'white',
    color: '#0d6efd',
    border: '1px solid #dee2e6',
    borderRadius: '6px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
    transition: 'all 0.2s ease-in-out',
    cursor: 'pointer',
    display: 'inline-block',
    textAlign: 'center'
  };

  const navButtonHoverStyle = {
    backgroundColor: '#0d6efd',
    color: 'white',
    borderColor: '#0d6efd'
  };

  return (
    <div className="App">
      <BrowserRouter>

        {/* Navigation Menu */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
          <div className="container">
            <Link 
              className="navbar-brand fw-bold" 
              to="/"
              style={{ 
                textDecoration: 'none',
                color: 'white'
              }}
            >
              SkillHub
            </Link>

            {/* Boxed Buttons Menu */}
            <div className="navbar-nav ms-auto d-flex gap-2">
              <Link 
                to="/" 
                style={navButtonStyle}
                onMouseEnter={(e) => {
                  Object.assign(e.target.style, navButtonHoverStyle);
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.target.style, navButtonStyle);
                }}
              >
                Students
              </Link>
              <Link 
                to="/courses" 
                style={navButtonStyle}
                onMouseEnter={(e) => {
                  Object.assign(e.target.style, navButtonHoverStyle);
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.target.style, navButtonStyle);
                }}
              >
                Courses
              </Link>
              <Link 
                to="/enrollments" 
                style={navButtonStyle}
                onMouseEnter={(e) => {
                  Object.assign(e.target.style, navButtonHoverStyle);
                }}
                onMouseLeave={(e) => {
                  Object.assign(e.target.style, navButtonStyle);
                }}
              >
                Enrollments
              </Link>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <Routes>

          {/* Student Routes */}
          <Route path="/" element={<Student />} />
          <Route path="/create" element={<CreateStudent />} />
          <Route path="/update/:id" element={<UpdateStudent />} />
          <Route path="/student/detail/:id" element={<StudentDetail />} />

          {/* Course Routes */}
          <Route path="/courses" element={<Course />} />
          <Route path="/courses/create" element={<CreateCourse />} />
          <Route path="/courses/update/:id" element={<UpdateCourse />} />
          <Route path="/courses/detail/:id" element={<CourseDetail />} />

          {/* Enrollment Routes */}
          <Route path="/enrollments" element={<Enrollment />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;