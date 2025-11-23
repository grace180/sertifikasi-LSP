import axios from 'axios';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function UpdateCourse() {
    const [formData, setFormData] = useState({
        course_name: '',
        course_desc: ''
    });
    const [loading, setLoading] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchCourseData();
    }, [id]);

    const fetchCourseData = async () => {
        try {
            const res = await axios.get(`http://localhost:3001/courses/${id}`);
            setFormData({
                course_name: res.data.course_name,
                course_desc: res.data.course_desc || ''
            });
        } catch (err) {
            console.log(err);
            alert('Error loading course data');
            navigate('/courses');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        
        // Validation
        if (!formData.course_name.trim()) {
            alert('Course name is required');
            return;
        }

        setLoading(true);
        
        try {
            await axios.put(`http://localhost:3001/courses/${id}`, formData);
            navigate('/courses');
        } catch (err) {
            console.error('Error updating course:', err);
            alert('Error updating course: ' + (err.response?.data?.error || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/courses');
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            backgroundColor: '#f8f9fa',
            padding: '24px 16px'
        }}>
            <div style={{ 
                maxWidth: '500px', 
                margin: '0 auto' 
            }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    overflow: 'hidden'
                }}>
                    {/* Header */}
                    <div style={{
                        padding: '20px 24px',
                        backgroundColor: 'white',
                        borderBottom: '1px solid #dee2e6'
                    }}>
                        <h5 style={{ 
                            margin: 0, 
                            color: '#212529',
                            fontSize: '18px',
                            fontWeight: '600'
                        }}>
                            Update Course
                        </h5>
                    </div>
                    
                    {/* Form Body */}
                    <div style={{ padding: '24px' }}>
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <label htmlFor='course_name' style={{
                                    display: 'block',
                                    marginBottom: '8px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#212529'
                                }}>
                                    Course Name
                                </label>
                                <input 
                                    type="text" 
                                    name="course_name"
                                    value={formData.course_name}
                                    onChange={handleChange}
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
                                />
                            </div>
                            
                            <div style={{ marginBottom: '24px' }}>
                                <label htmlFor='course_desc' style={{
                                    display: 'block',
                                    marginBottom: '8px',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: '#212529'
                                }}>
                                    Description
                                </label>
                                <textarea 
                                    name="course_desc"
                                    rows="4"
                                    value={formData.course_desc}
                                    onChange={handleChange}
                                    style={{
                                        width: '100%',
                                        padding: '10px 14px',
                                        border: '1px solid #dee2e6',
                                        borderRadius: '6px',
                                        fontSize: '14px',
                                        outline: 'none',
                                        resize: 'vertical',
                                        boxSizing: 'border-box',
                                        fontFamily: 'inherit'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#0d6efd'}
                                    onBlur={(e) => e.target.style.borderColor = '#dee2e6'}
                                />
                            </div>
                            
                            <div style={{ 
                                display: 'flex', 
                                gap: '12px'
                            }}>
                                <button 
                                    type='button'
                                    onClick={handleCancel}
                                    disabled={loading}
                                    style={{
                                        flex: 1,
                                        padding: '12px',
                                        backgroundColor: '#6c757d',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        cursor: 'pointer',
                                        opacity: loading ? 0.6 : 1
                                    }}
                                >
                                    Cancel
                                </button>
                                <button 
                                    type='submit' 
                                    disabled={loading}
                                    style={{
                                        flex: 1,
                                        padding: '12px',
                                        backgroundColor: loading ? '#ccc' : '#0d6efd',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontSize: '14px',
                                        fontWeight: '500',
                                        cursor: loading ? 'not-allowed' : 'pointer'
                                    }}
                                >
                                    {loading ? 'Updating...' : 'Update'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UpdateCourse;