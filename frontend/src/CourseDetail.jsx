import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function CourseDetail() {
  const [course, setCourse] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourseDetail();
    fetchEnrolledStudents();
  }, [id]);

  const fetchCourseDetail = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/courses/${id}`);
      setCourse(res.data);
    } catch (err) {
      console.log(err);
      alert('Error loading course');
      navigate('/courses');
    }
  };

  const fetchEnrolledStudents = async () => {
    try {
      const res = await axios.get(`http://localhost:3001/enrollments/course/${id}`);
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUnenroll = async (enrollmentId, studentName) => {
    if (!window.confirm(`Remove ${studentName} from this course?`)) {
      return;
    }

    try {
      await axios.delete(`http://localhost:3001/enrollments/${enrollmentId}`);
      fetchEnrolledStudents();
    } catch (err) {
      console.log(err);
      alert('Error removing student');
    }
  };

  if (!course) return (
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
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        {/* Course Info Card */}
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
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div style={{ flex: 1 }}>
              <h4 style={{ 
                margin: '0 0 8px 0',
                color: '#212529',
                fontSize: '24px',
                fontWeight: '600'
              }}>
                {course.course_name}
              </h4>
              <p style={{ 
                margin: 0,
                color: '#6c757d',
                fontSize: '16px',
                lineHeight: '1.5'
              }}>
                {course.course_desc || 'No description available'}
              </p>
            </div>
            <button 
              onClick={() => navigate('/courses')}
              style={{
                padding: '8px 16px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              Back to Courses
            </button>
          </div>
        </div>

        {/* Enrolled Students Card */}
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
              Enrolled Students ({students.length})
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
                <p style={{ margin: 0, fontSize: '14px' }}>Loading students...</p>
              </div>
            ) : students.length > 0 ? (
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
                        Student Name
                      </th>
                      <th style={{
                        padding: '14px 16px',
                        textAlign: 'left',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#495057',
                        borderBottom: '2px solid #dee2e6'
                      }}>
                        Email
                      </th>
                      <th style={{
                        padding: '14px 16px',
                        textAlign: 'center',
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#495057',
                        borderBottom: '2px solid #dee2e6',
                        width: '140px'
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
                    {students.map((student, index) => (
                      <tr 
                        key={student.enrollment_id}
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
                          {student.full_name}
                        </td>
                        <td style={{ 
                          padding: '14px 16px',
                          fontSize: '14px',
                          color: '#6c757d'
                        }}>
                          {student.email}
                        </td>
                        <td style={{ 
                          padding: '14px 16px',
                          textAlign: 'center',
                          fontSize: '14px',
                          color: '#6c757d'
                        }}>
                          {new Date(student.enrollment_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </td>
                        <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                          <button
                            onClick={() => handleUnenroll(student.enrollment_id, student.full_name)}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#dc3545',
                              color: 'white',
                              borderRadius: '4px',
                              fontSize: '13px',
                              fontWeight: '500',
                              border: 'none',
                              cursor: 'pointer',
                              transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#c82333'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#dc3545'}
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
                  No students enrolled yet
                </p>
                <p style={{ 
                  margin: 0,
                  fontSize: '14px'
                }}>
                  Students can enroll in this course from their profile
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

export default CourseDetail;