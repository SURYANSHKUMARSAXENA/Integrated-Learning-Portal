import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/$/, '');

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('requests'); // 'requests' | 'accounts' | 'courses' | 'reports'
  const [requests, setRequests] = useState([]);
  const [requestFilter, setRequestFilter] = useState('pending'); // 'all' | 'pending' | 'approved' | 'rejected'
  
  // All Accounts State
  const [allUsers, setAllUsers] = useState([]);
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('all');
  const [userStatusFilter, setUserStatusFilter] = useState('all');
  const [editingUser, setEditingUser] = useState(null);
  const [showCreateAccount, setShowCreateAccount] = useState(false);

  // Courses & Subjects State
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({ name: '', code: '', department: 'CSE', credits: 160, teacher: '' });
  const [addingSubjectCourseId, setAddingSubjectCourseId] = useState(null);
  const [newSubject, setNewSubject] = useState({ name: '', code: '', semester: 'Semester 1', credits: 4, teacher: '' });
  const [enrollData, setEnrollData] = useState({ courseId: '', studentId: '' });

  // Reports
  const [overallReport, setOverallReport] = useState([]);
  const [newUser, setNewUser] = useState({ 
    name: '', 
    email: '', 
    password: '123', 
    role: 'student', 
    department: 'CSE', 
    className: '', 
    enrollmentNo: '', 
    designation: '' 
  });

  const [isLoading, setIsLoading] = useState(false);
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'admin') {
      navigate('/');
    } else {
      fetchRequests();
      fetchAllUsers();
      fetchCourses();
      fetchOverallReport();
    }
  }, []);

  const getToken = () => localStorage.getItem('token');

  const fetchRequests = async () => {
    try {
      const res = await axios.get(`${API}/auth/requests`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setRequests(res.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    }
  };

  const fetchAllUsers = async () => {
    try {
      const res = await axios.get(`${API}/auth/users`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setAllUsers(res.data);
    } catch (error) {
      console.error('Error fetching all users:', error);
    }
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API}/courses`, { 
        headers: { Authorization: `Bearer ${getToken()}` } 
      });
      setCourses(res.data);
    } catch (error) { 
      console.error(error); 
    }
  };

  const fetchOverallReport = async () => {
    try {
      const res = await axios.get(`${API}/reports/overall`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setOverallReport(res.data);
    } catch (error) { 
      console.error(error); 
    }
  };

  // ── Registration Requests Actions ─────────────────────
  const handleApprove = async (id, name) => {
    setActionLoadingId(id);
    try {
      await axios.put(`${API}/auth/requests/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setRequests(prev => prev.map(r => r._id === id ? { ...r, status: 'approved', rejectionReason: '' } : r));
      fetchAllUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Error approving request');
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleReject = async (id, name) => {
    const reason = prompt(`Enter rejection reason for ${name} (or leave blank):`, 'Registration requirements not met');
    if (reason === null) return;

    setActionLoadingId(id);
    try {
      await axios.put(`${API}/auth/requests/${id}/reject`, { reason }, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setRequests(prev => prev.map(r => r._id === id ? { ...r, status: 'rejected', rejectionReason: reason } : r));
      fetchAllUsers();
    } catch (error) {
      alert(error.response?.data?.message || 'Error rejecting request');
    } finally {
      setActionLoadingId(null);
    }
  };

  // ── Account Management Actions ────────────────────────
  const handleDeleteUser = async (id, name) => {
    if (!window.confirm(`Are you sure you want to permanently delete the account of ${name}?`)) return;
    try {
      await axios.delete(`${API}/auth/users/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setAllUsers(prev => prev.filter(u => u._id !== id));
      setRequests(prev => prev.filter(r => r._id !== id));
      alert(`Account for ${name} removed successfully.`);
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting user');
    }
  };

  const handleResetPassword = async (id, name, email) => {
    if (!window.confirm(`Reset password for ${name} (${email}) to default "123"?`)) return;
    try {
      const res = await axios.put(`${API}/auth/users/${id}/reset-password`, { password: '123' }, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      alert(res.data.message || `Password reset to 123 for ${email}`);
    } catch (error) {
      alert(error.response?.data?.message || 'Error resetting password');
    }
  };

  const handleSaveUserEdit = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    try {
      const res = await axios.put(`${API}/auth/users/${editingUser._id}`, editingUser, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      alert('User details updated successfully!');
      setAllUsers(prev => prev.map(u => u._id === editingUser._id ? res.data.user : u));
      setEditingUser(null);
    } catch (error) {
      alert(error.response?.data?.message || 'Error updating user');
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await axios.post(`${API}/auth/register`, newUser, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      alert('Account created and approved successfully!');
      setNewUser({ 
        name: '', 
        email: '', 
        password: '123', 
        role: 'student', 
        department: 'CSE', 
        className: '', 
        enrollmentNo: '', 
        designation: '' 
      });
      setShowCreateAccount(false);
      fetchAllUsers();
      fetchRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating user');
    } finally { 
      setIsLoading(false); 
    }
  };

  // ── Course & Subjects Actions ─────────────────────────
  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/courses`, newCourse, { 
        headers: { Authorization: `Bearer ${getToken()}` } 
      });
      alert(`Course "${newCourse.name}" created successfully!`);
      fetchCourses();
      setNewCourse({ name: '', code: '', department: 'CSE', credits: 160 });
    } catch (error) { 
      alert(error.response?.data?.message || 'Error creating course'); 
    }
  };

  const handleDeleteCourse = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete course "${name}" and all its subjects?`)) return;
    try {
      await axios.delete(`${API}/courses/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      alert('Course deleted successfully');
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || 'Error deleting course');
    }
  };

  const handleAddSubject = async (e, courseId) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/courses/${courseId}/subjects`, newSubject, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      alert(`Subject "${newSubject.name}" added successfully!`);
      setNewSubject({ name: '', code: '', semester: 'Semester 1', credits: 4, teacher: '' });
      setAddingSubjectCourseId(null);
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding subject');
    }
  };

  const handleDeleteSubject = async (courseId, subjectId, subjectName) => {
    if (!window.confirm(`Are you sure you want to remove subject "${subjectName}"?`)) return;
    try {
      await axios.delete(`${API}/courses/${courseId}/subjects/${subjectId}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || 'Error removing subject');
    }
  };

  const handleAssignCoordinator = async (courseId, teacherId) => {
    try {
      await axios.put(`${API}/courses/${courseId}/coordinator`, { teacherId }, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || 'Error assigning course coordinator');
    }
  };

  const handleAssignSubjectTeacher = async (courseId, subjectId, teacherId) => {
    try {
      await axios.put(`${API}/courses/${courseId}/subjects/${subjectId}/assign-teacher`, { teacherId }, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || 'Error assigning faculty to subject');
    }
  };

  const handleEnrollStudent = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/courses/${enrollData.courseId}/enroll`, 
        { studentId: enrollData.studentId }, 
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      alert('Student enrolled successfully');
      fetchCourses();
      setEnrollData({ courseId: '', studentId: '' });
    } catch (err) { 
      alert('Error enrolling student'); 
    }
  };

  const pendingCount = requests.filter(r => r.status === 'pending').length;
  const filteredRequests = requests.filter(r => {
    if (requestFilter === 'all') return true;
    return r.status === requestFilter;
  });

  const filteredUsers = allUsers.filter(u => {
    if (userRoleFilter !== 'all' && u.role !== userRoleFilter) return false;
    if (userStatusFilter !== 'all' && u.status !== userStatusFilter) return false;
    if (userSearch.trim()) {
      const q = userSearch.toLowerCase();
      const matchName = u.name?.toLowerCase().includes(q);
      const matchEmail = u.email?.toLowerCase().includes(q);
      const matchDept = u.department?.toLowerCase().includes(q);
      const matchRoll = u.enrollmentNo?.toLowerCase().includes(q);
      const matchClass = u.className?.toLowerCase().includes(q);
      return matchName || matchEmail || matchDept || matchRoll || matchClass;
    }
    return true;
  });

  const studentsList = allUsers.filter(u => u.role === 'student');
  const facultyList = allUsers.filter(u => u.role === 'teacher' && u.status === 'approved');

  return (
    <div className="dashboard-container pb-5">
      {/* Header */}
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="dashboard-title mb-0">HOD / Admin Portal</h2>
          <span className="text-muted small">Manage registrations, all accounts, courses, subjects, and department records</span>
        </div>
        <button className="btn-logout" onClick={() => { localStorage.clear(); navigate('/'); }}>
          Sign Out
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="tab-switcher mb-4">
        <button 
          className={`tab-btn position-relative ${activeTab === 'requests' ? 'active' : ''}`} 
          onClick={() => setActiveTab('requests')}
        >
          Registration Requests
          {pendingCount > 0 && (
            <span className="badge rounded-pill bg-danger ms-2 px-2 py-1" style={{ fontSize: '0.75rem' }}>
              {pendingCount}
            </span>
          )}
        </button>
        <button 
          className={`tab-btn ${activeTab === 'accounts' ? 'active' : ''}`} 
          onClick={() => setActiveTab('accounts')}
        >
          👥 Manage All Accounts ({allUsers.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`} 
          onClick={() => setActiveTab('courses')}
        >
          📚 Courses & Subjects ({courses.length})
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reports' ? 'active' : ''}`} 
          onClick={() => setActiveTab('reports')}
        >
          📊 Performance Reports
        </button>
      </div>

      {/* ── TAB 1: REGISTRATION REQUESTS ───────────────────────────── */}
      {activeTab === 'requests' && (
        <div className="premium-card mb-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <h4 className="card-header-title mb-1">User Registration Approvals</h4>
              <p className="text-muted small mb-0">
                Review signup requests submitted by students and faculty. Approve or reject to grant access.
              </p>
            </div>

            <div className="btn-group" role="group">
              <button
                type="button"
                className={`btn btn-sm ${requestFilter === 'pending' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setRequestFilter('pending')}
              >
                Pending ({pendingCount})
              </button>
              <button
                type="button"
                className={`btn btn-sm ${requestFilter === 'approved' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setRequestFilter('approved')}
              >
                Approved ({requests.filter(r => r.status === 'approved').length})
              </button>
              <button
                type="button"
                className={`btn btn-sm ${requestFilter === 'rejected' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setRequestFilter('rejected')}
              >
                Rejected ({requests.filter(r => r.status === 'rejected').length})
              </button>
              <button
                type="button"
                className={`btn btn-sm ${requestFilter === 'all' ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setRequestFilter('all')}
              >
                All ({requests.length})
              </button>
            </div>
          </div>

          {filteredRequests.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <div style={{ fontSize: '2.5rem' }}>📋</div>
              <div className="mt-2 fw-medium">No {requestFilter !== 'all' ? requestFilter : ''} registration requests found.</div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table custom-table align-middle">
                <thead>
                  <tr>
                    <th>Applicant Details</th>
                    <th>Role</th>
                    <th>Class / Department</th>
                    <th>Identifiers / Details</th>
                    <th>Status</th>
                    <th>Submitted On</th>
                    <th className="text-end">Privilege Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.map(req => (
                    <tr key={req._id}>
                      <td>
                        <strong>{req.name}</strong>
                        <div className="text-muted small">{req.email}</div>
                      </td>
                      <td>
                        <span className={`badge ${req.role === 'teacher' ? 'bg-info text-dark' : 'bg-primary'}`}>
                          {req.role === 'teacher' ? '👨‍🏫 Faculty' : '🎓 Student'}
                        </span>
                      </td>
                      <td>
                        <div><strong>{req.department}</strong></div>
                        {req.className && <div className="text-muted small">Class: {req.className}</div>}
                        {req.assignedClasses && <div className="text-muted small">Handles: {req.assignedClasses}</div>}
                      </td>
                      <td>
                        {req.role === 'student' ? (
                          <div>
                            <span className="small text-muted">Roll: </span>
                            <strong>{req.enrollmentNo || 'N/A'}</strong>
                          </div>
                        ) : (
                          <div>
                            <span className="small text-muted">Designation: </span>
                            <strong>{req.designation || 'Faculty'}</strong>
                          </div>
                        )}
                        {req.rejectionReason && (
                          <div className="text-danger small mt-1">Reason: {req.rejectionReason}</div>
                        )}
                      </td>
                      <td>
                        {req.status === 'pending' && <span className="badge bg-warning text-dark px-2 py-1">⏳ Pending</span>}
                        {req.status === 'approved' && <span className="badge bg-success px-2 py-1">✅ Approved</span>}
                        {req.status === 'rejected' && <span className="badge bg-danger px-2 py-1">❌ Rejected</span>}
                      </td>
                      <td className="small text-muted">
                        {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'Recent'}
                      </td>
                      <td className="text-end">
                        <div className="d-inline-flex gap-2">
                          {req.status === 'pending' && (
                            <>
                              <button
                                className="btn btn-sm btn-success px-3"
                                onClick={() => handleApprove(req._id, req.name)}
                                disabled={actionLoadingId === req._id}
                              >
                                {actionLoadingId === req._id ? '...' : '✓ Approve'}
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger px-2"
                                onClick={() => handleReject(req._id, req.name)}
                                disabled={actionLoadingId === req._id}
                              >
                                ✕ Reject
                              </button>
                            </>
                          )}
                          {req.status === 'rejected' && (
                            <button
                              className="btn btn-sm btn-outline-success px-3"
                              onClick={() => handleApprove(req._id, req.name)}
                              disabled={actionLoadingId === req._id}
                            >
                              Re-Approve
                            </button>
                          )}
                          {req.status === 'approved' && (
                            <button
                              className="btn btn-sm btn-outline-warning px-2"
                              onClick={() => handleReject(req._id, req.name)}
                              disabled={actionLoadingId === req._id}
                              title="Revoke Approval"
                            >
                              Revoke
                            </button>
                          )}
                          <button
                            className="btn btn-sm btn-light border text-danger px-2"
                            onClick={() => handleDeleteUser(req._id, req.name)}
                            title="Delete request"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── TAB 2: MANAGE ALL ACCOUNTS (Requested Section) ────────── */}
      {activeTab === 'accounts' && (
        <div>
          {/* Summary Stats */}
          <div className="row g-3 mb-4">
            <div className="col-md-3">
              <div className="premium-card p-3 d-flex align-items-center justify-content-between">
                <div>
                  <span className="text-muted small">Total Accounts</span>
                  <h3 className="mb-0 fw-bold">{allUsers.length}</h3>
                </div>
                <div style={{ fontSize: '2rem' }}>👥</div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="premium-card p-3 d-flex align-items-center justify-content-between">
                <div>
                  <span className="text-muted small">Faculty Members</span>
                  <h3 className="mb-0 fw-bold text-info">
                    {allUsers.filter(u => u.role === 'teacher').length}
                  </h3>
                </div>
                <div style={{ fontSize: '2rem' }}>👨‍🏫</div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="premium-card p-3 d-flex align-items-center justify-content-between">
                <div>
                  <span className="text-muted small">Enrolled Students</span>
                  <h3 className="mb-0 fw-bold text-primary">
                    {allUsers.filter(u => u.role === 'student').length}
                  </h3>
                </div>
                <div style={{ fontSize: '2rem' }}>🎓</div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="premium-card p-3 d-flex align-items-center justify-content-between">
                <div>
                  <span className="text-muted small">Pending Approvals</span>
                  <h3 className="mb-0 fw-bold text-warning">
                    {allUsers.filter(u => u.status === 'pending').length}
                  </h3>
                </div>
                <div style={{ fontSize: '2rem' }}>⏳</div>
              </div>
            </div>
          </div>

          {/* Search, Filter & Create Bar */}
          <div className="premium-card mb-4 p-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
              <div>
                <h4 className="card-header-title mb-0">Platform User Accounts</h4>
                <span className="text-muted small">View, edit, reset passwords, or delete any student, faculty, or administrator account.</span>
              </div>
              <button 
                className="btn btn-primary"
                onClick={() => setShowCreateAccount(!showCreateAccount)}
              >
                {showCreateAccount ? '✕ Close Form' : '+ Issue New Account'}
              </button>
            </div>

            {/* Collapsible Create User Form */}
            {showCreateAccount && (
              <div className="p-4 mb-4 border rounded" style={{ background: '#f8fafc' }}>
                <h5 className="fw-bold text-primary mb-3">Issue New Access Account (Pre-Approved)</h5>
                <form onSubmit={handleCreateUser} className="row g-3">
                  <div className="col-md-3">
                    <label className="input-label">Full Name *</label>
                    <input type="text" className="form-control custom-input" placeholder="e.g. John Doe" value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} required />
                  </div>
                  <div className="col-md-3">
                    <label className="input-label">Email Address *</label>
                    <input type="email" className="form-control custom-input" placeholder="e.g. user@gmail.com" value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} required />
                  </div>
                  <div className="col-md-2">
                    <label className="input-label">Password</label>
                    <input type="text" className="form-control custom-input" placeholder="123" value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} required />
                  </div>
                  <div className="col-md-2">
                    <label className="input-label">Role</label>
                    <select className="form-select custom-input" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                      <option value="student">Student</option>
                      <option value="teacher">Faculty / Teacher</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="col-md-2">
                    <label className="input-label">Department</label>
                    <input type="text" className="form-control custom-input" value={newUser.department} onChange={e => setNewUser({...newUser, department: e.target.value})} required />
                  </div>
                  {newUser.role === 'student' && (
                    <>
                      <div className="col-md-3">
                        <label className="input-label">Class & Section</label>
                        <input type="text" className="form-control custom-input" placeholder="e.g. Semester 6 - Section A" value={newUser.className} onChange={e => setNewUser({...newUser, className: e.target.value})} />
                      </div>
                      <div className="col-md-3">
                        <label className="input-label">Enrollment / Roll No.</label>
                        <input type="text" className="form-control custom-input" placeholder="e.g. CSE2024010" value={newUser.enrollmentNo} onChange={e => setNewUser({...newUser, enrollmentNo: e.target.value})} />
                      </div>
                    </>
                  )}
                  {newUser.role === 'teacher' && (
                    <div className="col-md-4">
                      <label className="input-label">Designation</label>
                      <input type="text" className="form-control custom-input" placeholder="e.g. Assistant Professor" value={newUser.designation} onChange={e => setNewUser({...newUser, designation: e.target.value})} />
                    </div>
                  )}
                  <div className="col-12 text-end">
                    <button type="submit" className="btn btn-success px-4" disabled={isLoading}>
                      {isLoading ? 'Creating...' : 'Create & Approve Account'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Filter Controls */}
            <div className="row g-2 align-items-center">
              <div className="col-md-5">
                <input 
                  type="text" 
                  className="form-control custom-input" 
                  placeholder="🔍 Search by name, email, roll number, class, or department..." 
                  value={userSearch} 
                  onChange={e => setUserSearch(e.target.value)} 
                />
              </div>
              <div className="col-md-3">
                <select 
                  className="form-select custom-input" 
                  value={userRoleFilter} 
                  onChange={e => setUserRoleFilter(e.target.value)}
                >
                  <option value="all">All Roles (Students, Faculty, Admin)</option>
                  <option value="student">🎓 Students Only</option>
                  <option value="teacher">👨‍🏫 Faculty Only</option>
                  <option value="admin">🛡️ Admins Only</option>
                </select>
              </div>
              <div className="col-md-2">
                <select 
                  className="form-select custom-input" 
                  value={userStatusFilter} 
                  onChange={e => setUserStatusFilter(e.target.value)}
                >
                  <option value="all">All Statuses</option>
                  <option value="approved">Approved</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="col-md-2 text-end text-muted small">
                Showing <strong>{filteredUsers.length}</strong> of {allUsers.length}
              </div>
            </div>

            {/* Accounts Table */}
            <div className="table-responsive mt-3">
              <table className="table custom-table align-middle">
                <thead>
                  <tr>
                    <th>User Details</th>
                    <th>Role</th>
                    <th>Department / Class</th>
                    <th>Identifiers</th>
                    <th>Status</th>
                    <th className="text-end">Account Management Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(u => (
                    <tr key={u._id}>
                      <td>
                        <strong>{u.name}</strong>
                        <div className="text-muted small">{u.email}</div>
                      </td>
                      <td>
                        <span className={`badge ${
                          u.role === 'admin' ? 'bg-dark' :
                          u.role === 'teacher' ? 'bg-info text-dark' : 'bg-primary'
                        }`}>
                          {u.role === 'admin' ? '🛡️ Admin' :
                           u.role === 'teacher' ? '👨‍🏫 Faculty' : '🎓 Student'}
                        </span>
                      </td>
                      <td>
                        <div><strong>{u.department}</strong></div>
                        {u.className && <div className="text-muted small">Class: {u.className}</div>}
                        {u.assignedClasses && <div className="text-muted small">Handles: {u.assignedClasses}</div>}
                      </td>
                      <td>
                        {u.role === 'student' ? (
                          <div>
                            <span className="small text-muted">Roll: </span>
                            <strong>{u.enrollmentNo || 'N/A'}</strong>
                          </div>
                        ) : (
                          <div>
                            <span className="small text-muted">Title: </span>
                            <strong>{u.designation || 'Staff'}</strong>
                          </div>
                        )}
                      </td>
                      <td>
                        {u.status === 'approved' && <span className="badge bg-success px-2 py-1">Active / Approved</span>}
                        {u.status === 'pending' && <span className="badge bg-warning text-dark px-2 py-1">Pending Approval</span>}
                        {u.status === 'rejected' && <span className="badge bg-danger px-2 py-1">Rejected</span>}
                      </td>
                      <td className="text-end">
                        <div className="d-inline-flex gap-2">
                          {/* Reset Password Button */}
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() => handleResetPassword(u._id, u.name, u.email)}
                            title="Reset password to 123"
                          >
                            🔑 Reset Password
                          </button>

                          {/* Edit Details Button */}
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => setEditingUser({ ...u })}
                            title="Edit user details"
                          >
                            ✏️ Edit
                          </button>

                          {/* Delete Account Button (disallow deleting admin) */}
                          {u.role !== 'admin' && (
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDeleteUser(u._id, u.name)}
                              title="Delete account"
                            >
                              🗑️
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        No accounts match the current filter or search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Edit User Modal / Drawer */}
          {editingUser && (
            <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content" style={{ borderRadius: '16px' }}>
                  <div className="modal-header">
                    <h5 className="modal-title fw-bold">Edit Account: {editingUser.name}</h5>
                    <button type="button" className="btn-close" onClick={() => setEditingUser(null)}></button>
                  </div>
                  <form onSubmit={handleSaveUserEdit}>
                    <div className="modal-body">
                      <div className="mb-3">
                        <label className="input-label">Full Name</label>
                        <input 
                          type="text" 
                          className="form-control custom-input" 
                          value={editingUser.name || ''} 
                          onChange={e => setEditingUser({...editingUser, name: e.target.value})} 
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="input-label">Email Address</label>
                        <input 
                          type="email" 
                          className="form-control custom-input" 
                          value={editingUser.email || ''} 
                          onChange={e => setEditingUser({...editingUser, email: e.target.value})} 
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="input-label">Department</label>
                        <input 
                          type="text" 
                          className="form-control custom-input" 
                          value={editingUser.department || ''} 
                          onChange={e => setEditingUser({...editingUser, department: e.target.value})} 
                          required 
                        />
                      </div>
                      {editingUser.role === 'student' && (
                        <>
                          <div className="mb-3">
                            <label className="input-label">Class & Section</label>
                            <input 
                              type="text" 
                              className="form-control custom-input" 
                              value={editingUser.className || ''} 
                              onChange={e => setEditingUser({...editingUser, className: e.target.value})} 
                            />
                          </div>
                          <div className="mb-3">
                            <label className="input-label">Enrollment No.</label>
                            <input 
                              type="text" 
                              className="form-control custom-input" 
                              value={editingUser.enrollmentNo || ''} 
                              onChange={e => setEditingUser({...editingUser, enrollmentNo: e.target.value})} 
                            />
                          </div>
                        </>
                      )}
                      {editingUser.role === 'teacher' && (
                        <>
                          <div className="mb-3">
                            <label className="input-label">Designation</label>
                            <input 
                              type="text" 
                              className="form-control custom-input" 
                              value={editingUser.designation || ''} 
                              onChange={e => setEditingUser({...editingUser, designation: e.target.value})} 
                            />
                          </div>
                          <div className="mb-3">
                            <label className="input-label">Classes Handled</label>
                            <input 
                              type="text" 
                              className="form-control custom-input" 
                              value={editingUser.assignedClasses || ''} 
                              onChange={e => setEditingUser({...editingUser, assignedClasses: e.target.value})} 
                            />
                          </div>
                        </>
                      )}
                      {editingUser.role !== 'admin' && (
                        <div className="mb-3">
                          <label className="input-label">Account Status</label>
                          <select 
                            className="form-select custom-input" 
                            value={editingUser.status || 'approved'} 
                            onChange={e => setEditingUser({...editingUser, status: e.target.value})}
                          >
                            <option value="approved">Approved / Active</option>
                            <option value="pending">Pending</option>
                            <option value="rejected">Rejected / Suspended</option>
                          </select>
                        </div>
                      )}
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setEditingUser(null)}>Cancel</button>
                      <button type="submit" className="btn btn-primary">Save Changes</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── TAB 3: COURSES & SUBJECTS (Admin Only Management) ─────── */}
      {activeTab === 'courses' && (
        <div className="row g-4">
          {/* Left Column: Create Course & Enroll Student */}
          <div className="col-md-4">
            <div className="premium-card mb-4 p-4">
              <h4 className="card-header-title mb-1">Create Course / Program</h4>
              <p className="text-muted small mb-3">Add academic programs (e.g. B.Tech, M.Tech, BCA) under which subjects will be managed.</p>
              
              <form onSubmit={handleCreateCourse}>
                <div className="mb-3">
                  <label className="input-label">Course / Program Name *</label>
                  <input 
                    type="text" 
                    className="form-control custom-input" 
                    placeholder="e.g. B.Tech" 
                    value={newCourse.name} 
                    onChange={e => setNewCourse({...newCourse, name: e.target.value})} 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label className="input-label">Program Code *</label>
                  <input 
                    type="text" 
                    className="form-control custom-input" 
                    placeholder="e.g. BTECH or 010" 
                    value={newCourse.code} 
                    onChange={e => setNewCourse({...newCourse, code: e.target.value})} 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label className="input-label">Department *</label>
                  <input 
                    type="text" 
                    className="form-control custom-input" 
                    value={newCourse.department} 
                    onChange={e => setNewCourse({...newCourse, department: e.target.value})} 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label className="input-label">Total Credits</label>
                  <input 
                    type="number" 
                    className="form-control custom-input" 
                    value={newCourse.credits} 
                    onChange={e => setNewCourse({...newCourse, credits: Number(e.target.value)})} 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label className="input-label">Course Coordinator (Faculty Lead)</label>
                  <select 
                    className="form-select custom-input" 
                    value={newCourse.teacher} 
                    onChange={e => setNewCourse({...newCourse, teacher: e.target.value})}
                  >
                    <option value="">-- Select Coordinator (Optional) --</option>
                    {facultyList.map(f => (
                      <option key={f._id} value={f._id}>
                        👨‍🏫 {f.name} ({f.email})
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn-action w-100">Create Course</button>
              </form>
            </div>

            {/* Enroll Student Card */}
            <div className="premium-card p-4">
              <h4 className="card-header-title mb-1">Enroll Student</h4>
              <p className="text-muted small mb-3">Assign a student to a registered course / program.</p>
              
              <form onSubmit={handleEnrollStudent}>
                <div className="mb-3">
                  <label className="input-label">Select Course *</label>
                  <select 
                    className="form-select custom-input" 
                    value={enrollData.courseId} 
                    onChange={e => setEnrollData({...enrollData, courseId: e.target.value})} 
                    required
                  >
                    <option value="">Choose Course...</option>
                    {courses.map(c => (
                      <option key={c._id} value={c._id}>
                        {c.name} ({c.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="input-label">Select Student *</label>
                  <select 
                    className="form-select custom-input" 
                    value={enrollData.studentId} 
                    onChange={e => setEnrollData({...enrollData, studentId: e.target.value})} 
                    required
                  >
                    <option value="">Choose Student...</option>
                    {studentsList.map(s => (
                      <option key={s._id} value={s._id}>
                        {s.name} ({s.enrollmentNo || s.email})
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn-action w-100">Enroll Student</button>
              </form>
            </div>
          </div>

          {/* Right Column: Courses Hierarchy & Subjects List */}
          <div className="col-md-8">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h4 className="card-header-title mb-0">Courses & Subjects Directory</h4>
                <span className="text-muted small">Managed exclusively by Admin. Add subjects under each course.</span>
              </div>
            </div>

            {courses.length === 0 ? (
              <div className="premium-card text-center p-5 text-muted">
                <div style={{ fontSize: '2.5rem' }}>📚</div>
                <div className="mt-2 fw-bold">No courses available.</div>
                <p className="small">Use the form on the left to create B.Tech or other academic programs.</p>
              </div>
            ) : (
              <div className="d-flex flex-column gap-4">
                {courses.map(course => (
                  <div key={course._id} className="premium-card p-4">
                    {/* Course Header */}
                    <div className="d-flex flex-wrap justify-content-between align-items-center pb-3 border-bottom mb-3">
                      <div>
                        <div className="d-flex align-items-center gap-2">
                          <h4 className="fw-bold mb-0 text-dark">{course.name}</h4>
                          <span className="premium-badge badge-blue">{course.code}</span>
                          <span className="badge bg-secondary">{course.department}</span>
                        </div>
                        <div className="text-muted small mt-1">
                          Credits: <strong>{course.credits || 160}</strong> • Enrolled Students: <strong>{course.students?.length || 0}</strong> • Subjects: <strong>{course.subjects?.length || 0}</strong>
                        </div>
                        <div className="d-flex align-items-center gap-2 mt-2">
                          <span className="badge bg-light text-dark border">
                            👨‍🏫 Course Coordinator:
                          </span>
                          <select 
                            className="form-select form-select-sm"
                            style={{ width: 'auto', display: 'inline-block', fontSize: '0.85rem' }}
                            value={course.teacher?._id || course.teacher || ''}
                            onChange={(e) => handleAssignCoordinator(course._id, e.target.value)}
                          >
                            <option value="">-- No Coordinator Assigned --</option>
                            {facultyList.map(f => (
                              <option key={f._id} value={f._id}>
                                👨‍🏫 {f.name} ({f.email})
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="d-flex gap-2 mt-2 mt-sm-0">
                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          onClick={() => {
                            if (addingSubjectCourseId === course._id) {
                              setAddingSubjectCourseId(null);
                            } else {
                              setAddingSubjectCourseId(course._id);
                              setNewSubject({ name: '', code: '', semester: 'Semester 1', credits: 4, teacher: '' });
                            }
                          }}
                        >
                          {addingSubjectCourseId === course._id ? '✕ Cancel' : '+ Add Subject'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteCourse(course._id, course.name)}
                          title="Delete this course"
                        >
                          🗑️ Delete Course
                        </button>
                      </div>
                    </div>

                    {/* Inline Add Subject Form under this Course */}
                    {addingSubjectCourseId === course._id && (
                      <div className="p-3 mb-3 border rounded" style={{ background: '#f0fdf4', borderColor: '#bbf7d0' }}>
                        <h6 className="fw-bold text-success mb-2">➕ Add New Subject under {course.name}</h6>
                        <form onSubmit={(e) => handleAddSubject(e, course._id)} className="row g-2 align-items-end">
                          <div className="col-md-3">
                            <label className="input-label small">Subject Name *</label>
                            <input 
                              type="text" 
                              className="form-control form-control-sm custom-input" 
                              placeholder="e.g. Operating Systems" 
                              value={newSubject.name} 
                              onChange={e => setNewSubject({...newSubject, name: e.target.value})} 
                              required 
                            />
                          </div>
                          <div className="col-md-2">
                            <label className="input-label small">Subject Code *</label>
                            <input 
                              type="text" 
                              className="form-control form-control-sm custom-input" 
                              placeholder="e.g. CS602" 
                              value={newSubject.code} 
                              onChange={e => setNewSubject({...newSubject, code: e.target.value})} 
                              required 
                            />
                          </div>
                          <div className="col-md-2">
                            <label className="input-label small">Semester</label>
                            <select 
                              className="form-select form-select-sm custom-input" 
                              value={newSubject.semester} 
                              onChange={e => setNewSubject({...newSubject, semester: e.target.value})}
                            >
                              {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
                                <option key={s} value={`Semester ${s}`}>Semester {s}</option>
                              ))}
                            </select>
                          </div>
                          <div className="col-md-3">
                            <label className="input-label small">Assign Faculty</label>
                            <select 
                              className="form-select form-select-sm custom-input" 
                              value={newSubject.teacher} 
                              onChange={e => setNewSubject({...newSubject, teacher: e.target.value})}
                            >
                              <option value="">-- Select Faculty --</option>
                              {facultyList.map(f => (
                                <option key={f._id} value={f._id}>
                                  👨‍🏫 {f.name} ({f.email})
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-md-2">
                            <button type="submit" className="btn btn-sm btn-success w-100">Add Subject</button>
                          </div>
                        </form>
                      </div>
                    )}

                    {/* Subjects Table */}
                    <div>
                      <h6 className="fw-bold text-muted small text-uppercase mb-2">
                        Subjects under {course.name} ({course.subjects?.length || 0})
                      </h6>
                      
                      {(!course.subjects || course.subjects.length === 0) ? (
                        <div className="p-3 border rounded text-center text-muted small" style={{ background: '#f8fafc' }}>
                          No subjects added yet under this course. Click <strong>"+ Add Subject"</strong> above to add curriculum subjects.
                        </div>
                      ) : (
                        <div className="table-responsive">
                          <table className="table table-sm custom-table align-middle mb-0">
                            <thead>
                              <tr>
                                <th>Subject Code</th>
                                <th>Subject Name</th>
                                <th>Semester</th>
                                <th>Credits</th>
                                <th>Assigned Faculty</th>
                                <th className="text-end">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {course.subjects.map(sub => (
                                <tr key={sub._id}>
                                  <td><span className="premium-badge badge-purple">{sub.code}</span></td>
                                  <td><strong>{sub.name}</strong></td>
                                  <td><span className="badge bg-light text-dark border">{sub.semester || 'Semester 1'}</span></td>
                                  <td>{sub.credits || 4}</td>
                                  <td>
                                    <select 
                                      className="form-select form-select-sm"
                                      style={{ fontSize: '0.82rem', padding: '3px 8px', minWidth: '190px' }}
                                      value={sub.teacher?._id || sub.teacher || ''}
                                      onChange={(e) => handleAssignSubjectTeacher(course._id, sub._id, e.target.value)}
                                    >
                                      <option value="">-- Not Assigned --</option>
                                      {facultyList.map(f => (
                                        <option key={f._id} value={f._id}>
                                          👨‍🏫 {f.name} ({f.email})
                                        </option>
                                      ))}
                                    </select>
                                  </td>
                                  <td className="text-end">
                                    <button
                                      type="button"
                                      className="btn btn-sm btn-light text-danger border"
                                      onClick={() => handleDeleteSubject(course._id, sub._id, sub.name)}
                                      title="Remove subject from course"
                                      style={{ padding: '2px 8px', fontSize: '0.8rem' }}
                                    >
                                      ✕ Delete
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 4: PERFORMANCE REPORTS ─────────────────────────────── */}
      {activeTab === 'reports' && (
        <div className="premium-card p-4">
          <h4 className="card-header-title">Overall Performance Leaderboard</h4>
          <p className="text-muted small mb-4">Real-time ranking based on average scores across all exam papers.</p>
          
          {overallReport.length === 0 ? (
            <div className="text-center p-5 text-muted">
              No exam attempts data available yet.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table custom-table">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Student Details</th>
                    <th>Exams Taken</th>
                    <th>Avg Score</th>
                    <th>Highest Score</th>
                  </tr>
                </thead>
                <tbody>
                  {overallReport.map((rep, index) => (
                    <tr key={rep._id}>
                      <td>
                        <span className={`premium-badge ${index === 0 ? 'badge-blue' : index === 1 ? 'badge-green' : 'badge-purple'}`}>
                          #{index + 1}
                        </span>
                      </td>
                      <td>
                        <strong>{rep.studentInfo.name}</strong><br/>
                        <span className="text-muted small">{rep.studentInfo.enrollmentNo || 'N/A'}</span>
                      </td>
                      <td>{rep.totalExamsTaken}</td>
                      <td><strong>{rep.averageScore.toFixed(2)}</strong></td>
                      <td>{rep.highestScore}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
