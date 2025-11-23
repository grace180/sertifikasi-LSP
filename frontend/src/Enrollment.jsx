import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Enrollment() {
  const [enrollments, setEnrollments] = useState([]);
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [formData, setFormData] = useState({
    student_id: '',
    course_id: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    fetchEnrollments();
    fetchStudents();
    fetchCourses();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const res = await axios.get('http://localhost:3001/enrollments');
      setEnrollments(res.data);
    } catch (err) {
      console.error('Error fetching enrollments:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:3001/students');
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students:', err);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get('http://localhost:3001/courses');
      setCourses(res.data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    }
  };

  const handleDelete = async (id, studentName, courseName) => {
    if (!window.confirm(`Are you sure you want to remove "${studentName}" from "${courseName}"?`)) {
      return;
    }

    setDeleteLoading(id);
    try {
      await axios.delete(`http://localhost:3001/enrollments/${id}`);
      await fetchEnrollments();
    } catch (err) {
      console.error('Error deleting enrollment:', err);
      alert('Failed to remove enrollment. Please try again.');
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    
    if (!formData.student_id || !formData.course_id) {
      alert('Please select both student and course');
      return;
    }

    setSubmitLoading(true);
    
    try {
      await axios.post('http://localhost:3001/enrollments', formData);
      await fetchEnrollments();
      setFormData({ student_id: '', course_id: '' });
      setShowForm(false);
      alert('Enrollment created successfully!');
    } catch (err) {
      console.error('Error creating enrollment:', err);
      alert('Error creating enrollment: ' + (err.response?.data?.error || err.message));
    } finally {
      setSubmitLoading(false);
    }
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    if (!showForm) {
      setFormData({ student_id: '', course_id: '' });
    }
  };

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
        {/* Header */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '20px',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div>
            <h3 style={{ 
              margin: '0 0 4px 0', 
              color: '#212529',
              fontSize: '24px',
              fontWeight: '600'
            }}>
              Enrollment Management
            </h3>
            <p style={{ 
              margin: 0, 
              color: '#6c757d',
              fontSize: '14px'
            }}>
              Total: {enrollments.length} enrollment{enrollments.length !== 1 ? 's' : ''}
            </p>
          </div>
          <button 
            onClick={toggleForm}
            style={{
              backgroundColor: showForm ? '#6c757d' : '#28a745',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
          >
            {showForm ? 'Cancel' : '+ New Enrollment'}
          </button>
        </div>

        {/* Enrollment Form */}
        {showForm && (
          <div style={{
            backgroundColor: 'white',
            padding: '24px',
            borderRadius: '8px',
            marginBottom: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <h4 style={{
              margin: '0 0 20px 0',
              fontSize: '18px',
              fontWeight: '600',
              color: '#212529'
            }}>
              Enroll Student to Course
            </h4>
            <form onSubmit={handleFormSubmit}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                marginBottom: '20px'
              }}>
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#212529'
                  }}>
                    Student
                  </label>
                  <select
                    name="student_id"
                    value={formData.student_id}
                    onChange={handleFormChange}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #dee2e6',
                      borderRadius: '6px',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                    onBlur={(e) => e.target.style.borderColor = '#dee2e6'}
                  >
                    <option value="">Select Student</option>
                    {students.map(student => (
                      <option key={student.student_id} value={student.student_id}>
                        {student.full_name} ({student.email})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#212529'
                  }}>
                    Course
                  </label>
                  <select
                    name="course_id"
                    value={formData.course_id}
                    onChange={handleFormChange}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      border: '1px solid #dee2e6',
                      borderRadius: '6px',
                      fontSize: '14px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                    onBlur={(e) => e.target.style.borderColor = '#dee2e6'}
                  >
                    <option value="">Select Course</option>
                    {courses.map(course => (
                      <option key={course.course_id} value={course.course_id}>
                        {course.course_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                gap: '12px',
                justifyContent: 'flex-end'
              }}>
                <button 
                  type='button'
                  onClick={toggleForm}
                  disabled={submitLoading}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    opacity: submitLoading ? 0.6 : 1
                  }}
                >
                  Cancel
                </button>
                <button 
                  type='submit' 
                  disabled={submitLoading}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: submitLoading ? '#ccc' : '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: submitLoading ? 'not-allowed' : 'pointer'
                  }}
                >
                  {submitLoading ? 'Enrolling...' : 'Enroll Student'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Table Card */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          overflow: 'hidden'
        }}>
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
                    Student
                  </th>
                  <th style={{
                    padding: '14px 16px',
                    textAlign: 'left',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: '#495057',
                    borderBottom: '2px solid #dee2e6'
                  }}>
                    Course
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
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" style={{ 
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
                      <p style={{ margin: 0, fontSize: '14px' }}>Loading enrollments...</p>
                    </td>
                  </tr>
                ) : enrollments.length > 0 ? (
                  enrollments.map((enrollment, index) => (
                    <tr 
                      key={enrollment.enrollment_id}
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
                        <div>
                          <div style={{ fontWeight: '500' }}>{enrollment.student_name}</div>
                          <div style={{ 
                            fontSize: '13px', 
                            color: '#6c757d',
                            marginTop: '2px'
                          }}>
                            {enrollment.email}
                          </div>
                        </div>
                      </td>
                      <td style={{ 
                        padding: '14px 16px',
                        fontSize: '14px',
                        color: '#212529',
                        fontWeight: '500'
                      }}>
                        {enrollment.course_name}
                      </td>
                      <td style={{ 
                        padding: '14px 16px',
                        textAlign: 'center',
                        fontSize: '14px',
                        color: '#6c757d'
                      }}>
                        {new Date(enrollment.enrollment_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </td>
                      <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                        <button
                          onClick={() => handleDelete(
                            enrollment.enrollment_id, 
                            enrollment.student_name, 
                            enrollment.course_name
                          )}
                          disabled={deleteLoading === enrollment.enrollment_id}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: deleteLoading === enrollment.enrollment_id ? '#ccc' : '#dc3545',
                            color: 'white',
                            borderRadius: '4px',
                            fontSize: '13px',
                            fontWeight: '500',
                            border: 'none',
                            cursor: deleteLoading === enrollment.enrollment_id ? 'not-allowed' : 'pointer'
                          }}
                        >
                          {deleteLoading === enrollment.enrollment_id ? 'Removing...' : 'Remove'}
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ 
                      padding: '40px',
                      textAlign: 'center',
                      color: '#6c757d'
                    }}>
                      <p style={{ 
                        margin: '0 0 8px 0',
                        fontSize: '16px',
                        fontWeight: '500'
                      }}>
                        No enrollments yet
                      </p>
                      <p style={{ 
                        margin: 0,
                        fontSize: '14px'
                      }}>
                        Click "New Enrollment" to enroll a student to a course
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {enrollments.length > 0 && (
            <div style={{
              padding: '12px 16px',
              backgroundColor: '#f8f9fa',
              borderTop: '1px solid #dee2e6',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '13px',
              color: '#6c757d',
              flexWrap: 'wrap',
              gap: '8px'
            }}>
              <span>
                Showing <strong>{enrollments.length}</strong> enrollment{enrollments.length !== 1 ? 's' : ''}
              </span>
              <span>
                Updated: {new Date().toLocaleTimeString()}
              </span>
            </div>
          )}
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

export default Enrollment;