import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/$/, '');

function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '123',
    role: 'student',
    department: 'CSE',
    className: '',
    semester: '6',
    enrollmentNo: '',
    designation: 'Assistant Professor',
    assignedClasses: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [successData, setSuccessData] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleSelect = (role) => {
    setFormData({ ...formData, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await axios.post(`${API}/auth/signup`, formData);
      setSuccessData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page-container" style={{ minHeight: '100vh', padding: '30px 15px' }}>
      <div className="glass-card" style={{ maxWidth: '580px', width: '100%' }}>
        <h2 className="login-title mb-1">Create Account</h2>
        <p className="text-center text-muted small mb-4">
          Register as a Student or Faculty. The Admin will review and approve your request.
        </p>

        {error && (
          <div className="alert alert-danger d-flex align-items-center mb-4" role="alert" style={{ borderRadius: '12px', fontSize: '0.9rem' }}>
            <span className="me-2">⚠️</span>
            <div>{error}</div>
          </div>
        )}

        {successData ? (
          <div className="text-center py-4">
            <div style={{ fontSize: '3.5rem', marginBottom: '15px' }}>⏳</div>
            <h4 style={{ fontWeight: 700, color: '#1e293b' }}>Request Submitted!</h4>
            <div className="alert alert-warning my-3 text-start" style={{ borderRadius: '12px', fontSize: '0.92rem', lineHeight: '1.5' }}>
              <strong>Next Steps:</strong>
              <ul className="mb-0 mt-2 ps-3">
                <li>Your account request has been routed to the <strong>Admin (HOD)</strong> for review.</li>
                <li>Role Requested: <strong className="text-capitalize">{formData.role}</strong></li>
                <li>Registered Email: <strong>{formData.email}</strong></li>
                <li>Your default password is: <strong>{formData.password || '123'}</strong></li>
                <li>Once the Admin approves your request, you can immediately sign in.</li>
              </ul>
            </div>
            <button
              onClick={() => navigate('/')}
              className="btn custom-btn w-100 mt-2"
              style={{ fontWeight: 600 }}
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Role Selection Tabs */}
            <div className="mb-4">
              <label className="input-label mb-2">I am registering as:</label>
              <div className="row g-2">
                <div className="col-6">
                  <button
                    type="button"
                    onClick={() => handleRoleSelect('student')}
                    className={`btn w-100 py-3 ${formData.role === 'student' ? 'btn-primary shadow-sm' : 'btn-outline-secondary'}`}
                    style={{
                      borderRadius: '14px',
                      fontWeight: 600,
                      borderColor: formData.role === 'student' ? '#4f46e5' : '#cbd5e1',
                      background: formData.role === 'student' ? 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)' : '#ffffff',
                      color: formData.role === 'student' ? '#ffffff' : '#475569',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ fontSize: '1.4rem' }}>🎓</div>
                    Student
                  </button>
                </div>
                <div className="col-6">
                  <button
                    type="button"
                    onClick={() => handleRoleSelect('teacher')}
                    className={`btn w-100 py-3 ${formData.role === 'teacher' ? 'btn-primary shadow-sm' : 'btn-outline-secondary'}`}
                    style={{
                      borderRadius: '14px',
                      fontWeight: 600,
                      borderColor: formData.role === 'teacher' ? '#4f46e5' : '#cbd5e1',
                      background: formData.role === 'teacher' ? 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)' : '#ffffff',
                      color: formData.role === 'teacher' ? '#ffffff' : '#475569',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ fontSize: '1.4rem' }}>👨‍🏫</div>
                    Faculty / Teacher
                  </button>
                </div>
              </div>
            </div>

            {/* Basic Info */}
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="input-label">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control custom-input"
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="input-label">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  className="form-control custom-input"
                  placeholder="e.g. user@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="input-label">Department *</label>
                <select
                  name="department"
                  className="form-select custom-input"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="CSE">Computer Science (CSE)</option>
                  <option value="IT">Information Technology (IT)</option>
                  <option value="AI&DS">AI & Data Science (AI&DS)</option>
                  <option value="ECE">Electronics (ECE)</option>
                  <option value="ME">Mechanical (ME)</option>
                  <option value="Civil">Civil Engineering</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="input-label">Password (Default is 123) *</label>
                <input
                  type="text"
                  name="password"
                  className="form-control custom-input"
                  placeholder="123"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Role-Specific Fields */}
            {formData.role === 'student' ? (
              <div className="row g-3 mb-4 p-3" style={{ background: 'rgba(79, 70, 229, 0.05)', borderRadius: '16px', border: '1px solid rgba(79, 70, 229, 0.15)' }}>
                <div className="col-12">
                  <span className="badge bg-primary mb-1">Student Details</span>
                </div>
                <div className="col-md-6">
                  <label className="input-label">Enrollment / Roll No *</label>
                  <input
                    type="text"
                    name="enrollmentNo"
                    className="form-control custom-input"
                    placeholder="e.g. CSE2024015"
                    value={formData.enrollmentNo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="input-label">Class & Section *</label>
                  <input
                    type="text"
                    name="className"
                    className="form-control custom-input"
                    placeholder="e.g. Semester 6 - Section A"
                    value={formData.className}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            ) : (
              <div className="row g-3 mb-4 p-3" style={{ background: 'rgba(147, 51, 234, 0.05)', borderRadius: '16px', border: '1px solid rgba(147, 51, 234, 0.15)' }}>
                <div className="col-12">
                  <span className="badge bg-purple text-white mb-1" style={{ background: '#7c3aed' }}>Faculty Details</span>
                </div>
                <div className="col-md-6">
                  <label className="input-label">Designation *</label>
                  <select
                    name="designation"
                    className="form-select custom-input"
                    value={formData.designation}
                    onChange={handleChange}
                    required
                  >
                    <option value="Assistant Professor">Assistant Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                    <option value="Professor">Professor</option>
                    <option value="Guest Lecturer">Guest Lecturer</option>
                    <option value="Lab Instructor">Lab Instructor</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="input-label">Classes / Subjects Handled *</label>
                  <input
                    type="text"
                    name="assignedClasses"
                    className="form-control custom-input"
                    placeholder="e.g. Semester 6 (DBMS & OS)"
                    value={formData.assignedClasses}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn w-100 custom-btn d-flex align-items-center justify-content-center"
              disabled={isLoading}
              style={{ padding: '14px', fontSize: '1rem' }}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Submitting Request...
                </>
              ) : (
                'Submit Registration Request'
              )}
            </button>

            <div className="text-center mt-3 pt-2">
              <span className="text-muted small">Already registered? </span>
              <Link to="/" style={{ color: '#4f46e5', fontWeight: 600, textDecoration: 'none' }}>
                Sign In here
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default Signup;

