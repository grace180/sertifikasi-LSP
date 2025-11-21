import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function CreateStudent() {
    const [formData, setFormData] = useState({
        full_name: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        
        try {
            await axios.post('http://localhost:3001/students', formData);
            navigate('/');
        } catch (err) {
            console.log(err);
            alert('Error creating student');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='container-fluid min-vh-100 bg-light py-4'>
            <div className='container' style={{ maxWidth: '500px' }}>
                <div className='card shadow border-0 rounded'>
                    <div className='card-header bg-white py-3 border-bottom'>
                        <h5 className='mb-0 fw-bold text-dark'>Add New Student</h5>
                    </div>
                    
                    <div className='card-body p-4'>
                        <form onSubmit={handleSubmit}>
                            <div className='mb-3'>
                                <label htmlFor='full_name' className='form-label fw-semibold'>
                                    Name
                                </label>
                                <input 
                                    type="text" 
                                    name="full_name"
                                    placeholder='Enter Name'
                                    className='form-control'
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            
                            <div className='mb-4'>
                                <label htmlFor='email' className='form-label fw-semibold'>
                                    Email
                                </label>
                                <input 
                                    type="email" 
                                    name="email"
                                    placeholder='Enter Email'
                                    className='form-control'
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            
                            <div className='d-flex gap-2'>
                                <button 
                                    type='button'
                                    className='btn btn-secondary flex-fill'
                                    onClick={() => navigate('/')}
                                >
                                    Cancel
                                </button>
                                <button 
                                    type='submit' 
                                    className='btn btn-success flex-fill'
                                    disabled={loading}
                                >
                                    {loading ? 'Submitting...' : 'Submit'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateStudent;