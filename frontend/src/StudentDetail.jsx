import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function StudentDetail() {
  const [student, setStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudentDetail();
    fetchEnrolledCourses();
    fetchAllCourses();
  }, [id]);

  const fetchStudentDetail = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/students/${id}`);
      setStudent(res.data);
    } catch (err) {
      console.log(err);
      alert('Error loading student');
      navigate('/');
    }
  };

  const fetchEnrolledCourses = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/enrollments/student/${id}`);
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllCourses = async () => {
    try {
      const res = await axios.get('http://localhost:3001/courses');
      setAllCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUnenroll = async (enrollmentId, courseName) => {
    if (!window.confirm(`Remove from "${courseName}"?`)) return;

    try {
      await axios.delete(`http://localhost:3001/enrollments/${enrollmentId}`);
      fetchEnrolledCourses();
    } catch (err) {
      console.log(err);
      alert('Error removing course');
    }
  };

  const handleEnroll = async () => {
    if (!selectedCourse) {
      alert('Please select a course');
      return;
    }

    setEnrollLoading(true);
    try {
      await axios.post('http://localhost:3001/enrollments', {
        student_id: id,
        course_id: selectedCourse
      });
      setSelectedCourse('');
      fetchEnrolledCourses();
      alert('Enrolled successfully!');
    } catch (err) {
      console.log(err);
      alert('Error enrolling: ' + (err.response?.data?.error || err.message));
    } finally {
      setEnrollLoading(false);
    }
  };

  // Filter out already enrolled courses
  const availableCourses = allCourses.filter(course => 
    !courses.some(enrolled => enrolled.course_id === course.course_id)
  );

  if (!student) return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8f9fa',
      padding: '24px 16px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{ 
        display: 'inline-block',
        width: '24px',
        height: '24px',
        border: '3px solid #f3f3f3',
        borderTop: '3px solid #0d6efd',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
    </div>
  );

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f8f9fa',
      padding: '24px 16px'
    }}>
      <div style={{ 
        maxWidth: '1000px', 
        margin: '0 auto' 
      }}>
        {/* Student Info Card */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          marginBottom: '20px',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '20px 24px',
            backgroundColor: 'white',
            borderBottom: '1px solid #dee2e6',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div>
              <h4 style={{ 
                margin: '0 0 4px 0',
                color: '#212529',
                fontSize: '20px',
                fontWeight: '600'
              }}>
                {student.full_name}
              </h4>
              <p style={{ 
                margin: 0,
                color: '#6c757d',
                fontSize: '14px'
              }}>
                {student.email}
              </p>
            </div>
            <button 
              onClick={() => navigate('/')}
              style={{
                padding: '8px 16px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              Back to Students
            </button>
          </div>

          {/* Quick Enroll Section */}
          <div style={{
            padding: '20px 24px',
            borderBottom: '1px solid #dee2e6',
            backgroundColor: '#f8f9fa'
          }}>
            <h5 style={{
              margin: '0 0 12px 0',
              fontSize: '16px',
              fontWeight: '600',
              color: '#212529'
            }}>
              Quick Enroll to Course
            </h5>
            <div style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'flex-end',
              flexWrap: 'wrap'
            }}>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #dee2e6',
                    borderRadius: '6px',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                >
                  <option value="">Select Course</option>
                  {availableCourses.map(course => (
                    <option key={course.course_id} value={course.course_id}>
                      {course.course_name}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleEnroll}
                disabled={enrollLoading || !selectedCourse}
                style={{
                  padding: '8px 20px',
                  backgroundColor: enrollLoading || !selectedCourse ? '#ccc' : '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: enrollLoading || !selectedCourse ? 'not-allowed' : 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {enrollLoading ? 'Enrolling...' : 'Enroll'}
              </button>
            </div>
          </div>
        </div>

        {/* Enrolled Courses Card */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '20px 24px',
            backgroundColor: 'white',
            borderBottom: '1px solid #dee2e6'
          }}>
            <h5 style={{
              margin: 0,
              fontSize: '18px',
              fontWeight: '600',
              color: '#212529'
            }}>
              Enrolled Courses ({courses.length})
            </h5>
          </div>

          <div style={{ padding: '0' }}>
            {loading ? (
              <div style={{ 
                padding: '40px', 
                textAlign: 'center',
                color: '#6c757d'
              }}>
                <div style={{ 
                  display: 'inline-block',
                  width: '24px',
                  height: '24px',
                  border: '3px solid #f3f3f3',
                  borderTop: '3px solid #0d6efd',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  marginBottom: '8px'
                }} />
                <p style={{ margin: 0, fontSize: '14px' }}>Loading courses...</p>
              </div>
            ) : courses.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ 
                  width: '100%', 
                  borderCollapse: 'collapse'
                }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa' }}>
                      <th style={{
                        padding: '14px 16px',
                        textAlign: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#495057',
                        borderBottom: '2px solid #dee2e6',
                        width: '60px'
                      }}>
                        No
                      </th>
                      <th style={{
                        padding: '14px 16px',
                        textAlign: 'left',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#495057',
                        borderBottom: '2px solid #dee2e6'
                      }}>
                        Course Name
                      </th>
                      <th style={{
                        padding: '14px 16px',
                        textAlign: 'left',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#495057',
                        borderBottom: '2px solid #dee2e6'
                      }}>
                        Description
                      </th>
                      <th style={{
                        padding: '14px 16px',
                        textAlign: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#495057',
                        borderBottom: '2px solid #dee2e6',
                        width: '120px'
                      }}>
                        Enrollment Date
                      </th>
                      <th style={{
                        padding: '14px 16px',
                        textAlign: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#495057',
                        borderBottom: '2px solid #dee2e6',
                        width: '100px'
                      }}>
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course, index) => (
                      <tr 
                        key={course.enrollment_id}
                        style={{ 
                          borderBottom: '1px solid #e9ecef',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                      >
                        <td style={{ 
                          padding: '14px 16px',
                          textAlign: 'center',
                          fontSize: '14px',
                          color: '#495057',
                          fontWeight: '500'
                        }}>
                          {index + 1}
                        </td>
                        <td style={{ 
                          padding: '14px 16px',
                          fontSize: '14px',
                          color: '#212529',
                          fontWeight: '500'
                        }}>
                          {course.course_name}
                        </td>
                        <td style={{ 
                          padding: '14px 16px',
                          fontSize: '14px',
                          color: '#6c757d'
                        }}>
                          {course.course_desc || 'No description'}
                        </td>
                        <td style={{ 
                          padding: '14px 16px',
                          textAlign: 'center',
                          fontSize: '14px',
                          color: '#6c757d'
                        }}>
                          {new Date(course.enrollment_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                          <button
                            onClick={() => handleUnenroll(course.enrollment_id, course.course_name)}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#dc3545',
                              color: 'white',
                              borderRadius: '4px',
                              fontSize: '13px',
                              fontWeight: '500',
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ 
                padding: '40px',
                textAlign: 'center',
                color: '#6c757d'
              }}>
                <p style={{ 
                  margin: '0 0 8px 0',
                  fontSize: '16px',
                  fontWeight: '500'
                }}>
                  Not enrolled in any course
                </p>
                <p style={{ 
                  margin: 0,
                  fontSize: '14px'
                }}>
                  Use the quick enroll form above to add courses
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CSS Animation for Spinner */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default StudentDetail;