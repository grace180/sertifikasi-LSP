import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Student() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:3001/students');
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) {
      return;
    }

    setDeleteLoading(id);
    try {
      await axios.delete(`http://localhost:3001/students/${id}`);
      await fetchStudents();
    } catch (err) {
      console.error('Error deleting student:', err);
      alert('Failed to delete student. Please try again.');
    } finally {
      setDeleteLoading(null);
    }
  };

  const filteredStudents = students.filter(student =>
    student.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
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
              Student Management
            </h3>
            <p style={{ 
              margin: 0, 
              color: '#6c757d',
              fontSize: '14px'
            }}>
              Total: {students.length} student{students.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Link 
            to="/create" 
            style={{
              backgroundColor: '#28a745',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              display: 'inline-block',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            + Add New Student
          </Link>
        </div>

        {/* Search Box */}
        <div style={{
          backgroundColor: 'white',
          padding: '16px',
          borderRadius: '8px',
          marginBottom: '20px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              border: '1px solid #dee2e6',
              borderRadius: '6px',
              fontSize: '14px',
              outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
            onBlur={(e) => e.target.style.borderColor = '#dee2e6'}
          />
        </div>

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
                    Name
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
                    width: '280px'
                  }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" style={{ 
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
                      <p style={{ margin: 0, fontSize: '14px' }}>Loading...</p>
                    </td>
                  </tr>
                ) : filteredStudents.length > 0 ? (
                  filteredStudents.map((student, index) => (
                    <tr 
                      key={student.student_id}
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
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ 
                          display: 'flex', 
                          gap: '8px',
                          justifyContent: 'center',
                          flexWrap: 'wrap'
                        }}>
                          <Link
                            to={`/student/detail/${student.student_id}`}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#0dcaf0',
                              color: 'white',
                              borderRadius: '4px',
                              textDecoration: 'none',
                              fontSize: '13px',
                              fontWeight: '500',
                              border: 'none',
                              cursor: 'pointer',
                              display: 'inline-block'
                            }}
                          >
                            View
                          </Link>
                          <Link
                            to={`update/${student.student_id}`}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: '#0d6efd',
                              color: 'white',
                              borderRadius: '4px',
                              textDecoration: 'none',
                              fontSize: '13px',
                              fontWeight: '500',
                              border: 'none',
                              cursor: 'pointer',
                              display: 'inline-block'
                            }}
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(student.student_id, student.full_name)}
                            disabled={deleteLoading === student.student_id}
                            style={{
                              padding: '6px 12px',
                              backgroundColor: deleteLoading === student.student_id ? '#ccc' : '#dc3545',
                              color: 'white',
                              borderRadius: '4px',
                              fontSize: '13px',
                              fontWeight: '500',
                              border: 'none',
                              cursor: deleteLoading === student.student_id ? 'not-allowed' : 'pointer'
                            }}
                          >
                            {deleteLoading === student.student_id ? 'Deleting...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ 
                      padding: '40px',
                      textAlign: 'center',
                      color: '#6c757d'
                    }}>
                      <p style={{ 
                        margin: '0 0 8px 0',
                        fontSize: '16px',
                        fontWeight: '500'
                      }}>
                        {searchTerm ? 'No students found' : 'No students yet'}
                      </p>
                      <p style={{ 
                        margin: 0,
                        fontSize: '14px'
                      }}>
                        {searchTerm ? 'Try different search terms' : 'Add your first student to get started'}
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {filteredStudents.length > 0 && (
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
                Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong>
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

export default Student;