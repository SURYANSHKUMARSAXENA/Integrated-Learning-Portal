import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/$/, '');
const bloomsLabels = {
  K1: 'K1 (Remember)', K2: 'K2 (Understand)', K3: 'K3 (Apply)',
  K4: 'K4 (Analyze)', K5: 'K5 (Evaluate)', K6: 'K6 (Create)'
};

function TeacherDashboard() {
  const [exams, setExams] = useState([]);
  const [mainTab, setMainTab] = useState('assessments'); // 'assessments' | 'college'
  const [activeTab, setActiveTab] = useState('create'); // 'create' | 'notifications'
  const [myCourses, setMyCourses] = useState([]);
  const [uploadedMaterials, setUploadedMaterials] = useState([]);
  const [newMaterial, setNewMaterial] = useState({ title: '', course: '', subject: '', type: 'document', fileUrl: '', fileName: '', fileSize: '' });
  const [isUploading, setIsUploading] = useState(false);
  const [attendanceData, setAttendanceData] = useState({ course: '', subject: '', date: new Date().toISOString().split('T')[0], students: [] });
  const [newExam, setNewExam] = useState({ 
    title: '', 
    description: '', 
    subject: 'DBMS', 
    duration: 60, 
    negativeMarking: 0, 
    questions: [
      {
        questionText: '',
        options: ['', '', '', ''],
        correctOptionIndex: 0,
        co: 'CO1',
        poBloomsLevel: 'K1',
        marks: 4,
        topic: '',
        explanation: ''
      }
    ] 
  });
  const [notificationCourse, setNotificationCourse] = useState('');
  const [notificationType, setNotificationType] = useState('announcement');
  const [notificationTitle, setNotificationTitle] = useState('');
  const [notificationMessage, setNotificationMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || (user.role !== 'teacher' && user.role !== 'admin')) {
      navigate('/');
    } else {
      setCurrentUser(user);
      fetchExams();
      fetchCollegeData();
    }
  }, []);

  const getToken = () => localStorage.getItem('token');

  const fetchExams = async () => {
    try {
      const res = await axios.get(`${API}/exams`, { headers: { Authorization: `Bearer ${getToken()}` } });
      setExams(res.data);
    } catch (error) { 
      console.error(error); 
    }
  };

  const fetchCollegeData = async () => {
    try {
      const [coursesRes, matRes] = await Promise.all([
        axios.get(`${API}/courses/teacher`, { headers: { Authorization: `Bearer ${getToken()}` } }),
        axios.get(`${API}/study-materials/teacher`, { headers: { Authorization: `Bearer ${getToken()}` } })
      ]);
      setMyCourses(coursesRes.data);
      setUploadedMaterials(matRes.data);

      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const assigned = [];
      (coursesRes.data || []).forEach(c => {
        (c.subjects || []).forEach(s => {
          const tId = s.teacher?._id || s.teacher;
          const uId = user._id;
          if (tId && uId && tId.toString() === uId.toString()) {
            assigned.push(s.name);
          }
        });
      });
      if (assigned.length > 0) {
        setNewExam(prev => ({ ...prev, subject: prev.subject === 'DBMS' ? assigned[0] : prev.subject }));
      }
    } catch (error) { 
      console.error(error); 
    }
  };

  useEffect(() => {
    if (mainTab === 'college' || activeTab === 'notifications') {
      fetchCollegeData();
    }
  }, [mainTab, activeTab]);

  // Compute all subjects specifically assigned to this teacher across courses
  const myAssignedSubjects = [];
  myCourses.forEach(c => {
    (c.subjects || []).forEach(s => {
      const tId = s.teacher?._id || s.teacher;
      const curId = currentUser?._id;
      if (tId && curId && tId.toString() === curId.toString()) {
        myAssignedSubjects.push({
          ...s,
          courseName: c.name,
          courseCode: c.code,
          courseId: c._id
        });
      }
    });
  });

  const availableSubjectsForCourse = (courseId) => {
    const c = myCourses.find(course => course._id === courseId);
    if (!c) return myAssignedSubjects;
    const specificallyAssigned = (c.subjects || []).filter(s => {
      const tId = s.teacher?._id || s.teacher;
      const curId = currentUser?._id;
      return tId && curId && tId.toString() === curId.toString();
    });
    if (specificallyAssigned.length > 0) return specificallyAssigned;
    const isLead = c.teacher && (c.teacher._id === currentUser?._id || c.teacher === currentUser?._id);
    if (isLead) return c.subjects || [];
    return [];
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit. Please choose a smaller file.');
      e.target.value = '';
      return;
    }

    let detectedType = 'document';
    if (file.type.includes('video')) detectedType = 'video';
    else if (file.type.includes('presentation') || file.name.endsWith('.ppt') || file.name.endsWith('.pptx')) detectedType = 'document';

    const reader = new FileReader();
    reader.onload = () => {
      setNewMaterial(prev => ({
        ...prev,
        fileUrl: reader.result,
        fileName: file.name,
        fileSize: (file.size / 1024).toFixed(1) + ' KB',
        type: detectedType,
        title: prev.title || file.name.replace(/\.[^/.]+$/, '')
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleUploadMaterial = async (e) => {
    e.preventDefault();
    if (!newMaterial.fileUrl) {
      alert('Please choose a file to upload from your device.');
      return;
    }
    setIsUploading(true);
    try {
      await axios.post(`${API}/study-materials`, newMaterial, { headers: { Authorization: `Bearer ${getToken()}` } });
      alert('✅ Material uploaded successfully from your device!');
      setNewMaterial({ title: '', course: '', subject: '', type: 'document', fileUrl: '', fileName: '', fileSize: '' });
      const fileInput = document.getElementById('materialFileInput');
      if (fileInput) fileInput.value = '';
      fetchCollegeData();
    } catch (err) { 
      alert(err.response?.data?.message || 'Error uploading material'); 
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteMaterial = async (id, title) => {
    if (!window.confirm(`Delete material "${title}"?`)) return;
    try {
      await axios.delete(`${API}/study-materials/${id}`, { headers: { Authorization: `Bearer ${getToken()}` } });
      setUploadedMaterials(prev => prev.filter(m => m._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting material');
    }
  };

  const loadStudentsForAttendance = async () => {
    if (!attendanceData.course) return;
    try {
      const res = await axios.get(`${API}/courses`, { headers: { Authorization: `Bearer ${getToken()}` } });
      const c = res.data.find(x => x._id === attendanceData.course);
      if (c && c.students) {
        setAttendanceData({ ...attendanceData, students: c.students.map(s => ({ student: s, status: 'present' })) });
      }
    } catch (err) { 
      console.error(err); 
    }
  };

  const submitAttendance = async () => {
    try {
      await axios.post(`${API}/attendance`, {
        course: attendanceData.course,
        subject: attendanceData.subject,
        date: attendanceData.date,
        records: attendanceData.students
      }, { headers: { Authorization: `Bearer ${getToken()}` } });
      alert('Attendance saved successfully');
    } catch (err) { 
      alert('Error saving attendance'); 
    }
  };

  const handleSendNotification = async () => {
    if (!notificationCourse || !notificationTitle || !notificationMessage) {
      alert('Please fill out course, title and message.');
      return;
    }
    try {
      await axios.post(`${API}/notifications`, {
        course: notificationCourse,
        title: notificationTitle,
        message: notificationMessage,
        type: notificationType
      }, { headers: { Authorization: `Bearer ${getToken()}` } });
      alert('Notification sent to students successfully!');
      setNotificationTitle('');
      setNotificationMessage('');
    } catch (err) { 
      alert('Error sending notification'); 
    }
  };

  // ── Manual Exam Form Handlers ─────────────────────────
  const addQuestion = () => {
    setNewExam({
      ...newExam,
      questions: [
        ...newExam.questions,
        { 
          questionText: '', 
          options: ['', '', '', ''], 
          correctOptionIndex: 0, 
          co: 'CO1', 
          poBloomsLevel: 'K1', 
          marks: 4, 
          topic: '', 
          explanation: '' 
        }
      ]
    });
  };

  const updateQuestion = (index, field, value) => {
    const updated = [...newExam.questions];
    updated[index][field] = value;
    setNewExam({ ...newExam, questions: updated });
  };

  const updateOption = (qIndex, oIndex, value) => {
    const updated = [...newExam.questions];
    updated[qIndex].options[oIndex] = value;
    setNewExam({ ...newExam, questions: updated });
  };

  const removeQuestion = (index) => {
    const updated = [...newExam.questions];
    updated.splice(index, 1);
    setNewExam({ ...newExam, questions: updated });
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (newExam.questions.length === 0) { 
      alert('Please add at least one question.'); 
      return; 
    }
    // Check questions validity
    for (let i = 0; i < newExam.questions.length; i++) {
      const q = newExam.questions[i];
      if (!q.questionText.trim()) {
        alert(`Question ${i + 1} is missing question text.`);
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].trim()) {
          alert(`Question ${i + 1}, Option ${j + 1} cannot be empty.`);
          return;
        }
      }
    }

    try {
      await axios.post(`${API}/exams`, newExam, { headers: { Authorization: `Bearer ${getToken()}` } });
      alert('✅ Exam Paper Published Successfully!');
      setNewExam({ 
        title: '', 
        description: '', 
        subject: myAssignedSubjects[0]?.name || 'Database Management Systems', 
        duration: 60, 
        negativeMarking: 0, 
        questions: [
          {
            questionText: '',
            options: ['', '', '', ''],
            correctOptionIndex: 0,
            co: 'CO1',
            poBloomsLevel: 'K1',
            marks: 4,
            topic: '',
            explanation: ''
          }
        ] 
      });
      fetchExams();
    } catch (error) {
      alert(error.response?.data?.message || 'Error publishing exam paper');
    }
  };

  const deleteExam = async (id) => {
    if (!window.confirm('Are you sure you want to delete this exam paper?')) return;
    try {
      await axios.delete(`${API}/exams/${id}`, { headers: { Authorization: `Bearer ${getToken()}` } });
      fetchExams();
    } catch (error) { 
      alert('Error deleting exam paper'); 
    }
  };

  const totalMarks = newExam.questions.reduce((s, q) => s + (q.marks || 0), 0);

  return (
    <div className="dashboard-container pb-5">
      <div className="dashboard-header d-flex justify-content-between align-items-start mb-4">
        <div style={{ minWidth: 0, flex: 1, marginRight: '1rem' }}>
          <h2 className="dashboard-title mb-1">Faculty Portal</h2>
          {currentUser && (
            <div>
              <div className="text-muted small">
                <strong>{currentUser.name}</strong> • <strong>{currentUser.designation || 'Faculty'}</strong> • Dept: <strong>{currentUser.department || 'CSE'}</strong>
                {currentUser.assignedClasses && <span> • Assigned: <strong>{currentUser.assignedClasses}</strong></span>}
              </div>
              <div className="d-flex flex-wrap gap-2 mt-2 align-items-center">
                {myCourses.length > 0 ? (
                  myCourses.map(c => {
                    const isCoord = c.teacher && (c.teacher._id === currentUser._id || c.teacher === currentUser._id);
                    return (
                      <span 
                        key={c._id} 
                        className="badge bg-primary text-white" 
                        style={{ fontSize: '0.8rem', padding: '5px 10px', whiteSpace: 'normal', textAlign: 'left' }}
                      >
                        📚 Program: {c.name} {isCoord ? '(Coordinator)' : ''}
                      </span>
                    );
                  })
                ) : (
                  <span className="badge bg-primary text-white" style={{ fontSize: '0.8rem', padding: '5px 10px' }}>
                    📚 Program: B.Tech
                  </span>
                )}
              </div>
              <div className="d-flex flex-wrap gap-1 mt-2 align-items-center">
                <span className="text-muted small fw-bold me-1">👨‍🏫 Teaching Subjects:</span>
                {myAssignedSubjects.length > 0 ? (
                  myAssignedSubjects.map(s => (
                    <span 
                      key={s._id || s.code} 
                      className="badge bg-info-subtle text-dark border" 
                      style={{ fontSize: '0.78rem', padding: '4px 8px', whiteSpace: 'normal', textAlign: 'left' }}
                    >
                      {s.name} ({s.code})
                    </span>
                  ))
                ) : (
                  <span className="badge bg-light text-muted border" style={{ fontSize: '0.78rem' }}>
                    No specific subjects assigned yet
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
        <button 
          className="btn-logout" 
          style={{ flexShrink: 0, marginTop: '4px' }} 
          onClick={() => { localStorage.clear(); navigate('/'); }}
        >
          Sign Out
        </button>
      </div>

      <div className="tab-switcher mb-4">
        <button className={`tab-btn ${mainTab === 'assessments' ? 'active' : ''}`} onClick={() => setMainTab('assessments')}>
          📝 Make Exam Paper
        </button>
        <button className={`tab-btn ${mainTab === 'college' ? 'active' : ''}`} onClick={() => setMainTab('college')}>
          🏛️ College Features
        </button>
      </div>

      {/* ── TAB: COLLEGE FEATURES ───────────────────────────── */}
      {mainTab === 'college' && (
        <div className="row g-4">
          {/* Left Column: Upload Material from Device */}
          <div className="col-md-6">
            <div className="premium-card mb-4 p-4">
              <h4 className="card-header-title mb-1">Upload Study Material</h4>
              <p className="text-muted small mb-3">Choose a file from your device (PDF, PPT, Word, Video) to share with students.</p>

              <form onSubmit={handleUploadMaterial}>
                <div className="mb-3">
                  <label className="input-label">Select Course *</label>
                  <select 
                    className="form-select custom-input" 
                    value={newMaterial.course} 
                    onChange={e => {
                      const selCourseId = e.target.value;
                      const subs = availableSubjectsForCourse(selCourseId);
                      setNewMaterial({
                        ...newMaterial, 
                        course: selCourseId, 
                        subject: subs[0]?.name || ''
                      });
                    }} 
                    required
                  >
                    <option value="">Choose Course...</option>
                    {myCourses.map(c => <option key={c._id} value={c._id}>{c.code} - {c.name}</option>)}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="input-label">Select Assigned Subject *</label>
                  <select 
                    className="form-select custom-input" 
                    value={newMaterial.subject} 
                    onChange={e => setNewMaterial({...newMaterial, subject: e.target.value})}
                    required
                  >
                    <option value="">Choose Subject...</option>
                    {availableSubjectsForCourse(newMaterial.course).map(s => (
                      <option key={s._id} value={s.name}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="input-label">Material / Document Title *</label>
                  <input type="text" className="form-control custom-input" placeholder="e.g. Unit 1 Lecture Notes - ER Model" value={newMaterial.title} onChange={e => setNewMaterial({...newMaterial, title: e.target.value})} required />
                </div>

                {/* File Upload from Device HTML tag */}
                <div className="mb-3">
                  <label className="input-label">Choose File from Device *</label>
                  <input 
                    id="materialFileInput"
                    type="file" 
                    className="form-control custom-input" 
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.zip,.png,.jpg,.jpeg,.mp4"
                    required 
                  />
                  {newMaterial.fileName ? (
                    <div className="mt-2 p-2 rounded bg-light border d-flex align-items-center justify-content-between small">
                      <div>
                        <strong>📄 {newMaterial.fileName}</strong>
                        <span className="text-muted ms-2">({newMaterial.fileSize})</span>
                      </div>
                      <span className="badge bg-success">Ready to upload</span>
                    </div>
                  ) : (
                    <span className="text-muted small mt-1 d-block">Supported formats: PDF, PPTX, DOCX, TXT, MP4 (Max 10MB)</span>
                  )}
                </div>

                <button type="submit" className="btn-action w-100" disabled={isUploading || !newMaterial.fileUrl}>
                  {isUploading ? 'Uploading File...' : 'Upload Material from Device 📤'}
                </button>
              </form>
            </div>

            {/* Uploaded Materials List */}
            <div className="premium-card p-4">
              <h5 className="card-header-title mb-2">My Uploaded Files ({uploadedMaterials.length})</h5>
              {uploadedMaterials.length === 0 ? (
                <div className="text-center py-4 text-muted small">
                  No materials uploaded yet. Use the form above to upload documents from your computer.
                </div>
              ) : (
                <div className="d-flex flex-column gap-2">
                  {uploadedMaterials.map(mat => (
                    <div key={mat._id} className="p-2 border rounded d-flex justify-content-between align-items-center bg-white">
                      <div>
                        <div className="d-flex align-items-center gap-1">
                          <span>📄</span>
                          <strong className="small">{mat.title}</strong>
                          <span className="badge bg-light text-dark border ms-1" style={{ fontSize: '0.75rem' }}>{mat.course?.code}</span>
                          {mat.subject && (
                            <span className="badge bg-primary-subtle text-primary border ms-1" style={{ fontSize: '0.75rem' }}>
                              {mat.subject}
                            </span>
                          )}
                        </div>
                        <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                          {mat.fileName} {mat.fileSize && `(${mat.fileSize})`}
                        </div>
                      </div>
                      <div className="d-flex gap-1">
                        <a 
                          href={mat.fileUrl} 
                          download={mat.fileName || `${mat.title}.pdf`}
                          className="btn btn-sm btn-outline-primary"
                          style={{ fontSize: '0.8rem', padding: '2px 8px' }}
                        >
                          ⬇️
                        </a>
                        <button 
                          type="button" 
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteMaterial(mat._id, mat.title)}
                          style={{ fontSize: '0.8rem', padding: '2px 8px' }}
                          title="Delete material"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="col-md-6">
            <div className="premium-card h-100">
              <h4 className="card-header-title">Mark Attendance</h4>
              <div className="row g-2 mb-3 align-items-end">
                <div className="col-md-5">
                  <label className="input-label">Course</label>
                  <select 
                    className="form-select custom-input" 
                    value={attendanceData.course} 
                    onChange={e => {
                      const cId = e.target.value;
                      const subs = availableSubjectsForCourse(cId);
                      setAttendanceData({
                        ...attendanceData, 
                        course: cId, 
                        subject: subs[0]?.name || ''
                      });
                    }}
                  >
                    <option value="">Select Course...</option>
                    {myCourses.map(c => <option key={c._id} value={c._id}>{c.code} - {c.name}</option>)}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="input-label">Subject</label>
                  <select 
                    className="form-select custom-input" 
                    value={attendanceData.subject} 
                    onChange={e => setAttendanceData({...attendanceData, subject: e.target.value})}
                  >
                    <option value="">Choose Subject...</option>
                    {availableSubjectsForCourse(attendanceData.course).map(s => (
                      <option key={s._id} value={s.name}>
                        {s.name} ({s.code})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="input-label">Date</label>
                  <input type="date" className="form-control custom-input" value={attendanceData.date} onChange={e => setAttendanceData({...attendanceData, date: e.target.value})} />
                </div>
                <div className="col-12 mt-2">
                  <button className="btn-action w-100" onClick={loadStudentsForAttendance}>Load Enrolled Students</button>
                </div>
              </div>

              {attendanceData.students.length > 0 && (
                <div className="table-responsive">
                  <table className="table custom-table align-middle">
                    <thead>
                      <tr>
                        <th>Student Name / Roll</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {attendanceData.students.map((s, idx) => (
                        <tr key={idx}>
                          <td>
                            <strong>{s.student?.name || 'Student'}</strong>
                            <div className="text-muted small">{s.student?.enrollmentNo || ''}</div>
                          </td>
                          <td>
                            <select 
                              className={`form-select form-select-sm fw-bold ${s.status === 'present' ? 'text-success' : s.status === 'absent' ? 'text-danger' : 'text-warning'}`}
                              value={s.status}
                              onChange={e => {
                                const newSt = [...attendanceData.students];
                                newSt[idx].status = e.target.value;
                                setAttendanceData({...attendanceData, students: newSt});
                              }}
                            >
                              <option value="present">Present</option>
                              <option value="absent">Absent</option>
                              <option value="late">Late</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button className="btn-action w-100 mt-3" onClick={submitAttendance}>Save Attendance</button>
                </div>
              )}
              {attendanceData.students.length === 0 && (
                <div className="text-center p-5 text-muted">
                  Select a course and click "Load" to mark attendance.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB: MAKE EXAM PAPER ─────────────────────────── */}
      {mainTab === 'assessments' && (
        <>
          <div className="tab-switcher mb-4">
            <button 
              className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`} 
              onClick={() => setActiveTab('create')}
            >
              ✍️ Make Exam Paper
            </button>
            <button 
              className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`} 
              onClick={() => setActiveTab('notifications')}
            >
              📢 Class Announcements
            </button>
          </div>

          {/* ── Announcements Panel ───────────────────────────── */}
          {activeTab === 'notifications' && (
            <div className="premium-card mb-4">
              <h4 className="card-header-title">📢 Send Class Notification / Announcement</h4>
              <p className="text-muted small mb-4">Send notice, assignment brief, or tutorial link directly to enrolled students.</p>

              <div className="row g-3 mb-3">
                <div className="col-md-4">
                  <label className="input-label">Select Course *</label>
                  <select 
                    className="form-select custom-input" 
                    value={notificationCourse} 
                    onChange={e => setNotificationCourse(e.target.value)}
                  >
                    <option value="">Choose Course...</option>
                    {myCourses.map(c => <option key={c._id} value={c._id}>{c.code} - {c.name}</option>)}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="input-label">Notice Type</label>
                  <select 
                    className="form-select custom-input" 
                    value={notificationType} 
                    onChange={e => setNotificationType(e.target.value)}
                  >
                    <option value="announcement">Announcement</option>
                    <option value="tutorial">Tutorial</option>
                    <option value="assignment">Assignment</option>
                    <option value="exam">Exam Alert</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="input-label">Notice Title *</label>
                  <input 
                    type="text" 
                    className="form-control custom-input" 
                    placeholder="e.g. Mid-term Assessment Date" 
                    value={notificationTitle} 
                    onChange={e => setNotificationTitle(e.target.value)} 
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="input-label">Message Details *</label>
                <textarea 
                  className="form-control custom-input" 
                  rows={4} 
                  placeholder="Enter announcement details for students..."
                  value={notificationMessage} 
                  onChange={e => setNotificationMessage(e.target.value)} 
                />
              </div>

              <button 
                type="button" 
                className="btn-action w-100" 
                onClick={handleSendNotification}
              >
                Send Notification to Students 📤
              </button>
            </div>
          )}

          {/* ── Make Exam Paper Builder ─────────────────────────── */}
          {activeTab === 'create' && (
            <div className="premium-card mb-5">
              <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                <div>
                  <h4 className="card-header-title mb-0">📝 Make Exam Paper</h4>
                  <span className="text-muted small">Design questions, multiple-choice options, Bloom's levels, and marks</span>
                </div>
                <div className="d-flex gap-2">
                  <button type="button" className="btn btn-sm btn-outline-primary" onClick={addQuestion}>
                    + Add Question
                  </button>
                </div>
              </div>

              <form onSubmit={handlePublish}>
                <div className="row g-3 mb-4">
                  <div className="col-md-4">
                    <label className="input-label">Exam Paper Title *</label>
                    <input 
                      type="text" 
                      className="form-control custom-input" 
                      placeholder="e.g. Unit 1 Quiz - Relational Algebra" 
                      value={newExam.title} 
                      onChange={e => setNewExam({...newExam, title: e.target.value})} 
                      required 
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="input-label">Subject *</label>
                    <select 
                      className="form-select custom-input" 
                      value={newExam.subject} 
                      onChange={e => setNewExam({...newExam, subject: e.target.value})}
                    >
                      {myAssignedSubjects.length > 0 ? (
                        myAssignedSubjects.map(s => (
                          <option key={s._id} value={s.name}>
                            {s.name} ({s.code})
                          </option>
                        ))
                      ) : (
                        <>
                          <option value="Database Management Systems">Database Management Systems (CS601)</option>
                          <option value="Operating Systems">Operating Systems (CS602)</option>
                          <option value="Computer Networks">Computer Networks (CS603)</option>
                          <option value="Data Structures & Algorithms">Data Structures & Algorithms (CS301)</option>
                          <option value="General">General Engineering</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div className="col-md-2">
                    <label className="input-label">Duration (mins) *</label>
                    <input 
                      type="number" 
                      className="form-control custom-input" 
                      value={newExam.duration} 
                      onChange={e => setNewExam({...newExam, duration: Number(e.target.value)})} 
                      required 
                    />
                  </div>
                  <div className="col-md-3 d-flex align-items-end">
                    <div className="stats-pill w-100 p-2" style={{ borderRadius: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                      <span className="fw-bold text-primary">{newExam.questions.length}</span> Questions • <span className="fw-bold text-success">{totalMarks}</span> Total Marks
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="m-0 text-primary fw-bold">Questions List</h5>
                  <button type="button" className="btn btn-sm btn-primary" onClick={addQuestion}>
                    + Add Question
                  </button>
                </div>

                {newExam.questions.map((q, qIndex) => (
                  <div key={qIndex} className="question-card mb-4 p-4" style={{ borderRadius: '16px', border: '1px solid #e2e8f0', background: '#ffffff' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                      <span className="badge bg-primary fs-6 px-3 py-2" style={{ borderRadius: '10px' }}>
                        Question {qIndex + 1}
                      </span>
                      {newExam.questions.length > 1 && (
                        <button 
                          type="button" 
                          className="btn btn-sm btn-outline-danger" 
                          onClick={() => removeQuestion(qIndex)} 
                          title="Remove question"
                        >
                          ✕ Delete Question
                        </button>
                      )}
                    </div>

                    <div className="row g-3 mb-3">
                      <div className="col-md-7">
                        <label className="input-label">Question Text *</label>
                        <input 
                          type="text" 
                          className="form-control custom-input" 
                          placeholder="e.g. Which normal form eliminates partial functional dependency?" 
                          value={q.questionText} 
                          onChange={e => updateQuestion(qIndex, 'questionText', e.target.value)} 
                          required 
                        />
                      </div>
                      <div className="col-md-2">
                        <label className="input-label">Topic</label>
                        <input 
                          type="text" 
                          className="form-control custom-input" 
                          placeholder="e.g. Normalization" 
                          value={q.topic || ''} 
                          onChange={e => updateQuestion(qIndex, 'topic', e.target.value)} 
                        />
                      </div>
                      <div className="col-md-2">
                        <label className="input-label">Bloom's Taxonomy</label>
                        <select 
                          className="form-select custom-input" 
                          value={q.poBloomsLevel} 
                          onChange={e => updateQuestion(qIndex, 'poBloomsLevel', e.target.value)}
                        >
                          {Object.entries(bloomsLabels).map(([k,v]) => <option key={k} value={k}>{v}</option>)}
                        </select>
                      </div>
                      <div className="col-md-1">
                        <label className="input-label">Marks</label>
                        <input 
                          type="number" 
                          className="form-control custom-input text-center" 
                          value={q.marks} 
                          onChange={e => updateQuestion(qIndex, 'marks', Number(e.target.value))} 
                        />
                      </div>
                    </div>

                    <label className="input-label mt-2 mb-2">Options (Select the correct answer radio button) *</label>
                    <div className="row g-3">
                      {q.options.map((opt, oIndex) => (
                        <div key={oIndex} className="col-md-6">
                          <div className="input-group">
                            <div className="input-group-text bg-light border-end-0">
                              <input 
                                className="form-check-input mt-0" 
                                type="radio" 
                                name={`correctOption_${qIndex}`} 
                                checked={q.correctOptionIndex === oIndex} 
                                onChange={() => updateQuestion(qIndex, 'correctOptionIndex', oIndex)} 
                                title="Mark as correct answer"
                              />
                            </div>
                            <input 
                              type="text" 
                              className="form-control custom-input border-start-0" 
                              placeholder={`Option ${String.fromCharCode(65 + oIndex)}`} 
                              value={opt} 
                              onChange={e => updateOption(qIndex, oIndex, e.target.value)} 
                              required 
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3">
                      <label className="input-label">Explanation (displayed to student after submission)</label>
                      <textarea 
                        className="form-control custom-input" 
                        rows={2} 
                        placeholder="e.g. Second Normal Form (2NF) enforces full functional dependency..." 
                        value={q.explanation || ''} 
                        onChange={e => updateQuestion(qIndex, 'explanation', e.target.value)} 
                      />
                    </div>
                  </div>
                ))}

                <button type="submit" className="btn-action w-100 py-3 fs-5 shadow-sm">
                  🚀 Publish Exam Paper ({newExam.questions.length} Questions • {totalMarks} Marks)
                </button>
              </form>
            </div>
          )}

          {/* ── Published Exam Papers ──────────────────────────── */}
          <div className="d-flex justify-content-between align-items-center mt-5 mb-3">
            <h4 className="card-header-title mb-0">Published Exam Papers ({exams.length})</h4>
          </div>
          
          <div className="row g-4">
            {exams.map(ex => (
              <div key={ex._id} className="col-md-4">
                <div className="premium-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="fw-bold mb-0 text-dark">{ex.title}</h5>
                      <button 
                        className="btn btn-sm btn-outline-danger" 
                        onClick={() => deleteExam(ex._id)} 
                        title="Delete exam"
                        style={{ borderRadius: '8px', padding: '2px 8px' }}
                      >
                        ✕
                      </button>
                    </div>
                    {ex.subject && <span className="premium-badge badge-purple mb-2 d-inline-block">{ex.subject}</span>}
                    <div className="d-flex justify-content-between text-muted small mb-3">
                      <span>{ex.questions?.length || 0} Questions</span>
                      <span>{ex.duration} mins</span>
                    </div>
                  </div>
                  <span className="premium-badge badge-blue w-100 text-center d-block">
                    Published {ex.date ? new Date(ex.date).toLocaleDateString() : 'Active'}
                  </span>
                </div>
              </div>
            ))}
            {exams.length === 0 && (
              <div className="col-12 text-muted">No assessments published yet. Create one above!</div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default TeacherDashboard;
