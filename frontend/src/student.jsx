import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Student() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:3001/students');
      setStudents(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) {
      return;
    }

    try {
      await axios.delete(`http://localhost:3001/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.log(err);
      alert('Error deleting student');
    }
  };

  return (
    <div className='container-fluid min-vh-100 bg-light py-4'>
      <div className='container'>
        <div className='card shadow border-0 rounded'>
          <div className='card-header bg-white py-3 border-bottom'>
            <div className='row align-items-center'>
              <div className='col'>
                <h4 className='mb-0 fw-bold text-dark'>Student Management</h4>
                <small className='text-muted'>Manage your student data efficiently</small>
              </div>
              <div className='col-auto'>
                <Link to="/create" className='btn btn-success btn-sm px-3 py-2'>
                  Add New
                </Link>
              </div>
            </div>
          </div>
          
          <div className='card-body p-0'>
            <div className='table-responsive'>
              <table className='table table-hover align-middle mb-0'>
                <thead className='table-light'>
                  <tr>
                    <th width="10%" className='py-3 border-end text-center'>No</th>
                    <th width="30%" className='py-3 border-end'>Name</th>
                    <th width="40%" className='py-3 border-end'>Email</th>
                    <th width="20%" className='py-3 text-center'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4" className='text-center py-4'>
                        <div className="spinner-border spinner-border-sm text-primary me-2" role="status"></div>
                        <span className="text-muted">Loading students data...</span>
                      </td>
                    </tr>
                  ) : students.length > 0 ? (
                    students.map((data, i) => (
                      <tr key={data.student_id}>
                        <td className='text-center py-3 border-end'>
                          <strong>{i + 1}</strong>
                        </td>
                        <td className='py-3 border-end'>
                          <div className='text-dark'>{data.full_name}</div>
                        </td>
                        <td className='py-3 border-end'>
                          <div className='text-muted'>{data.email}</div>
                        </td>
                        <td className='py-3 text-center'>
                          <div className='d-flex justify-content-center gap-2'>
                            <Link 
                              to={`update/${data.student_id}`} 
                              className='btn btn-primary btn-sm px-3'
                            >
                              Edit
                            </Link>
                            <button 
                              className='btn btn-danger btn-sm px-3'
                              onClick={() => handleDelete(data.student_id, data.full_name)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className='text-center py-4 text-muted'>
                        No students found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          {students.length > 0 && (
            <div className='card-footer bg-white py-3 border-top'>
              <div className='row align-items-center'>
                <div className='col'>
                  <small className='text-muted'>
                    Showing <strong>{students.length}</strong> student{students.length !== 1 ? 's' : ''}
                  </small>
                </div>
                <div className='col-auto'>
                  <small className='text-muted'>
                    Last updated: {new Date().toLocaleTimeString()}
                  </small>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Student;