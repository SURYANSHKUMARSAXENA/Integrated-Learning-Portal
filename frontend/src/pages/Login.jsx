import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/$/, '');

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('123');
  const [errorInfo, setErrorInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorInfo(null);
    
    try {
      const res = await axios.post(`${API}/auth/login`, { 
        email: email.trim().toLowerCase(), 
        password 
      });
      const data = res.data;
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      
      if (data.role === 'admin') navigate('/admin');
      else if (data.role === 'teacher') navigate('/teacher');
      else navigate('/student');
    } catch (err) {
      const resData = err.response?.data;
      if (resData?.status === 'pending') {
        setErrorInfo({
          type: 'warning',
          title: 'Registration Pending Approval',
          message: resData.message || 'Your account request is under review by the Administrator.'
        });
      } else if (resData?.status === 'rejected') {
        setErrorInfo({
          type: 'danger',
          title: 'Registration Rejected',
          message: resData.message || 'Your registration request was rejected by the Administrator.'
        });
      } else {
        setErrorInfo({
          type: 'danger',
          title: 'Sign In Failed',
          message: resData?.message || 'Invalid email or password. Please try again.'
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const fillCredentials = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('123');
    setErrorInfo(null);
  };

  return (
    <div className="login-page-container" style={{ minHeight: '100vh', padding: '20px' }}>
      <div className="glass-card" style={{ maxWidth: '480px', width: '100%' }}>
        <h2 className="login-title mb-1">Integrated Learning Portal</h2>
        <p className="text-center text-muted small mb-4">
          Sign in to access your classroom, OBE exams & academic records
        </p>
        
        {errorInfo && (
          <div 
            className={`alert ${errorInfo.type === 'warning' ? 'alert-warning border-warning' : 'alert-danger border-danger'} mb-4`} 
            role="alert" 
            style={{ borderRadius: '14px', fontSize: '0.9rem' }}
          >
            <div className="d-flex align-items-center">
              <span className="me-2" style={{ fontSize: '1.2rem' }}>
                {errorInfo.type === 'warning' ? '⏳' : '⚠️'}
              </span>
              <div>
                <strong>{errorInfo.title}</strong>
                <div className="mt-1">{errorInfo.message}</div>
              </div>
            </div>
          </div>
        )}
        
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="input-label">Email Address</label>
            <input 
              type="email" 
              className="form-control custom-input" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="e.g. admin@ilp.com, student1@gmail.com"
              required 
            />
          </div>
          
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center">
              <label className="input-label mb-0">Password</label>
              <span className="badge bg-light text-dark border"></span>
            </div>
            <input 
              type="password" 
              className="form-control custom-input mt-2" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="Enter password  "
              required 
            />
          </div>
          
          <button 
            type="submit" 
            className="btn w-100 custom-btn d-flex align-items-center justify-content-center mb-3"
            disabled={isLoading}
            style={{ padding: '14px', fontSize: '1.05rem' }}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Signing In...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="text-center p-3 mb-3" style={{ background: 'rgba(79, 70, 229, 0.05)', borderRadius: '12px' }}>
          <span className="text-muted small">New here? </span>
          <Link to="/signup" style={{ color: '#4f46e5', fontWeight: 700, textDecoration: 'none' }}>
            Register here for Approval →
          </Link>
        </div>

        {/* Quick Demo Credentials Bar */}
        <div className="border-top pt-3 mt-2">
          <div className="text-muted small fw-bold mb-2 text-center"></div>
          <div className="d-flex flex-wrap gap-2 justify-content-center">
            <button
              type="button"
              onClick={() => fillCredentials('admin@ilp.com')}
              className="btn btn-sm btn-outline-dark"
              style={{ borderRadius: '20px', fontSize: '0.8rem' }}
            >
              🛡️ Admin
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('faculty1@gmail.com')}
              className="btn btn-sm btn-outline-primary"
              style={{ borderRadius: '20px', fontSize: '0.8rem' }}
            >
              👨‍🏫 Faculty
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('student1@gmail.com')}
              className="btn btn-sm btn-outline-success"
              style={{ borderRadius: '20px', fontSize: '0.8rem' }}
            >
              🎓 Student
            </button>
            <button
              type="button"
              onClick={() => fillCredentials('pending.student@gmail.com')}
              className="btn btn-sm btn-outline-warning"
              style={{ borderRadius: '20px', fontSize: '0.8rem' }}
              title="Click to test pending approval login"
            >
              ⏳ Pending Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
