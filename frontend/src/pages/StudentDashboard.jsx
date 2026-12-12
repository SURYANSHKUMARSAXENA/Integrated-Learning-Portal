import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API = (import.meta.env.VITE_API_URL || 'http://localhost:8000/api').replace(/\/$/, '');
const bloomsNames = { K1: 'Remember', K2: 'Understand', K3: 'Apply', K4: 'Analyze', K5: 'Evaluate', K6: 'Create' };

function StudentDashboard() {
  const [exams, setExams] = useState([]);
  const [myAttempts, setMyAttempts] = useState([]);
  const [activeExam, setActiveExam] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedStudy, setExpandedStudy] = useState({});
  const [viewSection, setViewSection] = useState('results'); // 'results' | 'weakness' | 'study'
  const [mainTab, setMainTab] = useState('assessments');
  const [myCourses, setMyCourses] = useState([]);
  const [studyMaterials, setStudyMaterials] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || user.role !== 'student') {
      navigate('/');
    } else {
      setCurrentUser(user);
      fetchExams();
    }
  }, []);

  const getToken = () => localStorage.getItem('token');

  const fetchExams = async () => {
    try {
      const [examsRes, attemptsRes] = await Promise.all([
        axios.get(`${API}/exams`, { headers: { Authorization: `Bearer ${getToken()}` } }),
        axios.get(`${API}/attempts/my`, { headers: { Authorization: `Bearer ${getToken()}` } })
      ]);
      setExams(examsRes.data);
      setMyAttempts(attemptsRes.data);
    } catch (error) { console.error(error); }
  };

  const fetchCollegeData = async () => {
    try {
      const [coursesRes, matRes, notifRes] = await Promise.all([
        axios.get(`${API}/courses/student`, { headers: { Authorization: `Bearer ${getToken()}` } }),
        axios.get(`${API}/study-materials/student`, { headers: { Authorization: `Bearer ${getToken()}` } }),
        axios.get(`${API}/notifications/student`, { headers: { Authorization: `Bearer ${getToken()}` } })
      ]);
      setMyCourses(coursesRes.data);
      setStudyMaterials(matRes.data);
      setNotifications(notifRes.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => {
    if (mainTab === 'college') {
      fetchCollegeData();
    }
  }, [mainTab]);

  const startExam = async (examId) => {
    try {
      const res = await axios.get(`${API}/exams/${examId}`, { headers: { Authorization: `Bearer ${getToken()}` } });
      setActiveExam(res.data);
      setAnswers({});
      setResult(null);
    } catch (error) { alert('Error loading exam'); }
  };

  const submitExam = async () => {
    if (!window.confirm("Are you sure you want to submit? You cannot change your answers after submission.")) return;
    setIsLoading(true);
    try {
      const formattedAnswers = activeExam.questions.map(q => ({
        questionId: q._id,
        selectedOptionIndex: answers[q._id] !== undefined ? answers[q._id] : null
      }));

      const res = await axios.post(`${API}/attempts`, {
        examId: activeExam._id,
        answers: formattedAnswers
      }, { headers: { Authorization: `Bearer ${getToken()}` } });

      setResult(res.data);
      setActiveExam(null);
      setViewSection('results');
      fetchExams();
    } catch (error) {
      alert('Error submitting exam');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleStudyMaterial = (topic) => {
    setExpandedStudy(prev => ({ ...prev, [topic]: !prev[topic] }));
  };

  const getScoreColor = (pct) => {
    if (pct >= 80) return '#10b981';
    if (pct >= 60) return '#3b82f6';
    if (pct >= 40) return '#f59e0b';
    return '#ef4444';
  };

  const getGrade = (pct) => {
    if (pct >= 90) return 'A+';
    if (pct >= 80) return 'A';
    if (pct >= 70) return 'B+';
    if (pct >= 60) return 'B';
    if (pct >= 50) return 'C';
    if (pct >= 40) return 'D';
    return 'F';
  };

  // Aggregate all wrong answers / weak topics from student's past attempts
  const allFocusItems = [];
  myAttempts.forEach(att => {
    (att.answers || []).forEach(ans => {
      if (!ans.isCorrect && ans.selectedOptionIndex !== null && ans.selectedOptionIndex !== undefined) {
        allFocusItems.push({
          examTitle: att.examId?.title || 'Exam Paper',
          examSubject: att.examId?.subject || 'Engineering Subject',
          topic: ans.topic || 'General Topic',
          questionText: ans.questionText,
          selectedAnswer: ans.options?.[ans.selectedOptionIndex],
          correctAnswer: ans.options?.[ans.correctOptionIndex],
          explanation: ans.explanation,
          attemptDate: att.submittedAt
        });
      }
    });
  });

  // ── Results View ──────────────────────────────────────────
  if (result) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2 className="dashboard-title">Student Portal</h2>
          <button className="btn-logout" onClick={() => { localStorage.clear(); navigate('/'); }}>Sign Out</button>
        </div>

        {/* Score Hero & Focus On Section (Right near the performance section) */}
        <div className="row g-4 mb-4">
          <div className="col-lg-6">
            <div className="result-hero h-100 mb-0">
              <div className="result-hero-inner">
                <div className="score-circle" style={{ borderColor: getScoreColor(result.percentage) }}>
                  <div className="score-percentage" style={{ color: getScoreColor(result.percentage) }}>{result.percentage}%</div>
                  <div className="score-grade">{getGrade(result.percentage)}</div>
                </div>
                <div className="score-details">
                  <h2 className="result-exam-title">{result.examTitle || result.examId?.title || 'Exam Paper'} — Results</h2>
                  <div className="score-stats-row">
                    <div className="score-stat">
                      <div className="score-stat-value" style={{ color: '#4f46e5' }}>{result.totalScore}/{result.maxScore}</div>
                      <div className="score-stat-label">Score</div>
                    </div>
                    <div className="score-stat">
                      <div className="score-stat-value" style={{ color: '#10b981' }}>{result.correctAnswers}</div>
                      <div className="score-stat-label">Correct</div>
                    </div>
                    <div className="score-stat">
                      <div className="score-stat-value" style={{ color: '#ef4444' }}>{result.wrongAnswers}</div>
                      <div className="score-stat-label">Wrong</div>
                    </div>
                    <div className="score-stat">
                      <div className="score-stat-value" style={{ color: '#94a3b8' }}>{result.unattempted}</div>
                      <div className="score-stat-label">Skipped</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 🎯 Focus On Section (Right near the exam performance hero) */}
          <div className="col-lg-6">
            <div className="premium-card h-100 p-4 border-0 shadow-sm" style={{ background: '#fef2f2', borderLeft: '5px solid #ef4444' }}>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <h4 className="fw-bold mb-0 text-danger d-flex align-items-center gap-2">
                  <span>🎯</span> Focus On (Topics to Improve)
                </h4>
                <span className="badge bg-danger text-white px-3 py-1">
                  {result.answers?.filter(a => !a.isCorrect && a.selectedOptionIndex !== null && a.selectedOptionIndex !== undefined).length} Topics to Revise
                </span>
              </div>
              <p className="text-muted small mb-3">
                Based on your attempt, here are the exact concepts where you lost marks. Focus your revision on these topics:
              </p>

              {result.answers?.filter(a => !a.isCorrect && a.selectedOptionIndex !== null && a.selectedOptionIndex !== undefined).length === 0 ? (
                <div className="p-3 bg-white rounded border border-success-subtle text-success d-flex align-items-center gap-3">
                  <div style={{ fontSize: '2rem' }}>🎉</div>
                  <div>
                    <strong className="d-block">Outstanding Performance!</strong>
                    <span className="small text-muted">You answered every attempted question correctly. No weak areas detected in this exam.</span>
                  </div>
                </div>
              ) : (
                <div className="d-flex flex-column gap-2" style={{ maxHeight: '230px', overflowY: 'auto' }}>
                  {result.answers?.filter(a => !a.isCorrect && a.selectedOptionIndex !== null && a.selectedOptionIndex !== undefined).map((ans, idx) => (
                    <div key={idx} className="p-3 bg-white rounded border shadow-sm">
                      <div className="d-flex justify-content-between align-items-start mb-1">
                        <span className="badge bg-danger text-white">⚠️ {ans.topic}</span>
                        <span className="badge bg-light text-muted border">{ans.bloomsLevel}</span>
                      </div>
                      <div className="small text-dark fw-bold mb-1">
                        ❌ {ans.questionText}
                      </div>
                      <div className="small text-muted mb-2">
                        Your answer: <span className="text-danger fw-bold">{ans.options?.[ans.selectedOptionIndex]}</span> • Correct: <span className="text-success fw-bold">{ans.options?.[ans.correctOptionIndex]}</span>
                      </div>
                      {ans.explanation && (
                        <div className="p-2 rounded bg-light small text-dark border-start border-3 border-warning">
                          💡 <strong>Key Concept to Master:</strong> {ans.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="result-tabs">
          <button className={`result-tab ${viewSection === 'results' ? 'active' : ''}`} onClick={() => setViewSection('results')}>
            📋 Question Breakdown
          </button>
          <button className={`result-tab ${viewSection === 'weakness' ? 'active' : ''}`} onClick={() => setViewSection('weakness')}>
            📊 Weakness Analysis {result.weakTopics?.length > 0 && <span className="weak-count">{result.weakTopics.length}</span>}
          </button>
          <button className={`result-tab ${viewSection === 'study' ? 'active' : ''}`} onClick={() => setViewSection('study')}>
            📚 Study Material
          </button>
        </div>

        {/* ── Question-by-Question Breakdown ─── */}
        {viewSection === 'results' && (
          <div className="premium-card mb-4">
            <h4 className="card-header-title">Question-by-Question Breakdown</h4>
            {result.answers?.map((ans, idx) => (
              <div key={idx} className={`result-question-card ${ans.isCorrect ? 'correct' : (ans.selectedOptionIndex !== null && ans.selectedOptionIndex !== undefined) ? 'wrong' : 'skipped'}`}>
                <div className="result-q-header">
                  <div className="result-q-badge">
                    {ans.isCorrect ? '✅' : (ans.selectedOptionIndex !== null && ans.selectedOptionIndex !== undefined) ? '❌' : '⏭️'}
                  </div>
                  <div className="result-q-info">
                    <span className="result-q-number">Q{idx + 1}</span>
                    <span className="result-q-meta">{ans.topic} • {ans.bloomsLevel} ({bloomsNames[ans.bloomsLevel] || ''}) • {ans.marks} marks</span>
                  </div>
                </div>
                <p className="result-q-text">{ans.questionText}</p>

                <div className="result-options">
                  {ans.options?.map((opt, oIdx) => {
                    let optClass = 'result-option';
                    if (oIdx === ans.correctOptionIndex) optClass += ' correct-option';
                    if (oIdx === ans.selectedOptionIndex && !ans.isCorrect) optClass += ' wrong-selected';
                    if (oIdx === ans.selectedOptionIndex && ans.isCorrect) optClass += ' correct-selected';
                    return (
                      <div key={oIdx} className={optClass}>
                        <span className="opt-letter">{String.fromCharCode(65 + oIdx)}</span>
                        <span>{opt}</span>
                        {oIdx === ans.correctOptionIndex && <span className="opt-badge correct-badge">✓ Correct</span>}
                        {oIdx === ans.selectedOptionIndex && oIdx !== ans.correctOptionIndex && <span className="opt-badge wrong-badge">✗ Your Answer</span>}
                      </div>
                    );
                  })}
                </div>

                {ans.explanation && (
                  <div className="result-explanation">
                    <strong>💡 Explanation:</strong> {ans.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── Weakness Analysis ─── */}
        {viewSection === 'weakness' && (
          <div className="premium-card mb-4">
            <h4 className="card-header-title">📊 Weakness Analysis</h4>

            {/* Topic Performance */}
            <h5 className="section-subtitle">Topic Performance</h5>
            {result.topicStats && Object.entries(result.topicStats).map(([topic, stats]) => {
              const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
              const isWeak = pct < 50;
              return (
                <div key={topic} className={`perf-bar-container ${isWeak ? 'weak' : ''}`}>
                  <div className="perf-bar-header">
                    <span className="perf-bar-topic">
                      {isWeak && <span className="weak-indicator">⚠️</span>}
                      {topic}
                    </span>
                    <span className="perf-bar-score">{stats.correct}/{stats.total} ({pct}%)</span>
                  </div>
                  <div className="perf-bar-track">
                    <div className="perf-bar-fill" style={{ width: `${pct}%`, background: isWeak ? '#ef4444' : pct >= 75 ? '#10b981' : '#3b82f6' }}></div>
                  </div>
                </div>
              );
            })}

            {/* Bloom's Level Performance */}
            <h5 className="section-subtitle mt-4">Bloom's Taxonomy Performance</h5>
            {result.bloomsStats && Object.entries(result.bloomsStats).sort().map(([level, stats]) => {
              const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
              const isWeak = pct < 50;
              return (
                <div key={level} className={`perf-bar-container ${isWeak ? 'weak' : ''}`}>
                  <div className="perf-bar-header">
                    <span className="perf-bar-topic">
                      {isWeak && <span className="weak-indicator">⚠️</span>}
                      {level} — {bloomsNames[level] || level}
                    </span>
                    <span className="perf-bar-score">{stats.correct}/{stats.total} ({pct}%)</span>
                  </div>
                  <div className="perf-bar-track">
                    <div className="perf-bar-fill" style={{ width: `${pct}%`, background: isWeak ? '#ef4444' : pct >= 75 ? '#10b981' : '#3b82f6' }}></div>
                  </div>
                </div>
              );
            })}

            {result.weakTopics?.length === 0 && result.weakBloomsLevels?.length === 0 && (
              <div className="text-center p-4 text-muted">
                <div className="fs-1 mb-2">🎉</div>
                <h5>Great job! No major weak areas detected.</h5>
                <p>You performed well across all topics and Bloom's levels.</p>
              </div>
            )}
          </div>
        )}

        {/* ── Study Material ─── */}
        {viewSection === 'study' && (
          <div className="premium-card mb-4">
            <h4 className="card-header-title">📚 Personalized Study Material</h4>

            {result.studyMaterial?.length > 0 ? (
              result.studyMaterial.map((mat, idx) => (
                <div key={idx} className="study-card">
                  <div className="study-card-header" onClick={() => toggleStudyMaterial(mat.topic)}>
                    <div>
                      <span className="premium-badge badge-purple me-2">{mat.topic}</span>
                      <span className="text-muted small">Weak area — study recommended</span>
                    </div>
                    <span className="study-toggle">{expandedStudy[mat.topic] ? '▼' : '▶'}</span>
                  </div>

                  {expandedStudy[mat.topic] && (
                    <div className="study-content">
                      <div className="study-section">
                        <h5 className="study-section-title">📖 Theory</h5>
                        <div className="study-text">
                          {mat.theory.split('\n').map((line, j) => {
                            if (line.startsWith('## ')) return <h4 key={j} className="study-h2">{line.replace('## ', '')}</h4>;
                            if (line.startsWith('### ')) return <h5 key={j} className="study-h3">{line.replace('### ', '')}</h5>;
                            if (line.startsWith('**') && line.endsWith('**')) return <p key={j}><strong>{line.replace(/\*\*/g, '')}</strong></p>;
                            if (line.startsWith('- ')) return <li key={j}>{line.replace('- ', '')}</li>;
                            if (line.startsWith('| ')) return <p key={j} className="study-table-row">{line}</p>;
                            if (line.startsWith('```')) return null;
                            if (line.trim() === '') return <br key={j} />;
                            return <p key={j}>{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
                          })}
                        </div>
                      </div>

                      {mat.numericalExample && (
                        <div className="study-section numerical">
                          <h5 className="study-section-title">🔢 Worked Examples & Practice</h5>
                          <div className="study-text">
                            {mat.numericalExample.split('\n').map((line, j) => {
                              if (line.startsWith('### ')) return <h5 key={j} className="study-h3">{line.replace('### ', '')}</h5>;
                              if (line.startsWith('**') && line.endsWith('**')) return <p key={j}><strong>{line.replace(/\*\*/g, '')}</strong></p>;
                              if (line.startsWith('- ')) return <li key={j}>{line.replace('- ', '')}</li>;
                              if (line.startsWith('```')) return null;
                              if (line.trim() === '') return <br key={j} />;
                              return <p key={j}>{line.replace(/\*\*(.*?)\*\*/g, '$1')}</p>;
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center p-5 text-muted">
                <div className="fs-1 mb-2">✨</div>
                <h5>No study material needed!</h5>
                <p>You scored well across all topics. Keep up the excellent work!</p>
              </div>
            )}
          </div>
        )}

        <div className="text-center mt-4">
          <button className="btn-action px-5 py-3" onClick={() => { setResult(null); setViewSection('results'); }}>
            ← Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // ── Exam Attempt View ──────────────────────────────────────
  if (activeExam) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2 className="dashboard-title">Student Portal</h2>
          <button className="btn-logout" onClick={() => { localStorage.clear(); navigate('/'); }}>Sign Out</button>
        </div>

        <div className="premium-card">
          <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
            <div>
              <h3 className="m-0" style={{ color: '#1e293b' }}>{activeExam.title}</h3>
              {activeExam.subject && <span className="premium-badge badge-purple mt-1 d-inline-block">{activeExam.subject}</span>}
            </div>
            <div className="text-end">
              <span className="premium-badge badge-blue fs-6 px-4 py-2 d-block mb-2">⏳ {activeExam.duration} Minutes</span>
              <span className="text-muted small">{activeExam.questions.length} Questions</span>
            </div>
          </div>

          <div className="alert alert-warning mb-5 border-0 shadow-sm" style={{ backgroundColor: '#fffbeb', color: '#b45309' }}>
            <strong>⚠️ Note:</strong> This exam has negative marking. You will lose <strong>{activeExam.negativeMarking} mark(s)</strong> for every incorrect answer. Unanswered questions carry no penalty.
          </div>

          {activeExam.questions.map((q, index) => (
            <div key={q._id} className="question-card mb-4 p-4 border-0 shadow-sm">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h5 className="lh-base" style={{ color: '#334155', fontWeight: '600' }}>
                  <span className="text-primary me-2">Q{index + 1}.</span>
                  {q.questionText}
                </h5>
                <div className="text-end text-nowrap ms-3">
                  <span className="premium-badge badge-purple">[{q.marks} Marks]</span>
                  {q.poBloomsLevel && <div className="text-muted small mt-1">{q.poBloomsLevel}</div>}
                </div>
              </div>

              <div className="row g-3">
                {q.options.map((opt, oIndex) => (
                  <div className="col-md-6" key={oIndex}>
                    <label
                      className="exam-option w-100 m-0"
                      style={{
                        borderColor: answers[q._id] === oIndex ? '#4f46e5' : '#e2e8f0',
                        backgroundColor: answers[q._id] === oIndex ? '#eef2ff' : '#ffffff'
                      }}
                    >
                      <input
                        type="radio"
                        name={q._id}
                        onChange={() => setAnswers({ ...answers, [q._id]: oIndex })}
                        checked={answers[q._id] === oIndex}
                      />
                      <span style={{ fontWeight: answers[q._id] === oIndex ? '600' : '400', color: answers[q._id] === oIndex ? '#4338ca' : '#475569' }}>
                        <span className="opt-letter-exam">{String.fromCharCode(65 + oIndex)}</span> {opt}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="d-flex justify-content-between align-items-center mt-5 border-top pt-4">
            <span className="text-muted">
              Answered: {Object.keys(answers).length} / {activeExam.questions.length}
            </span>
            <button className="btn-action px-5 py-3 fs-5" onClick={submitExam} disabled={isLoading}>
              {isLoading ? 'Submitting...' : '📤 Submit Exam Paper'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Dashboard (Exam List) ──────────────────────────────────
  return (
    <div className="dashboard-container">
      <div className="dashboard-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="dashboard-title mb-1">Student Portal</h2>
          {currentUser && (
            <div className="text-muted small">
              <strong>{currentUser.name}</strong> • Roll: <strong>{currentUser.enrollmentNo || 'N/A'}</strong> • Class: <strong>{currentUser.className || currentUser.department || 'CSE'}</strong>
            </div>
          )}
        </div>
        <button className="btn-logout" onClick={() => { localStorage.clear(); navigate('/'); }}>Sign Out</button>
      </div>

      <div className="tab-switcher mb-4">
        <button className={`tab-btn ${mainTab === 'assessments' ? 'active' : ''}`} onClick={() => setMainTab('assessments')}>📝 Exam Papers</button>
        <button className={`tab-btn ${mainTab === 'college' ? 'active' : ''}`} onClick={() => setMainTab('college')}>📚 My Courses & Materials</button>
      </div>

      {mainTab === 'college' && (
        <>
          <div className="row g-4">
            {/* Enrolled Courses */}
            <div className="col-md-6">
              <div className="premium-card h-100 p-4">
                <h4 className="card-header-title mb-1">My Enrolled Courses</h4>
                <p className="text-muted small mb-3">Academic programs and curriculum subjects you are enrolled in.</p>
                {myCourses.length === 0 ? <p className="text-muted py-4 text-center">No courses enrolled yet.</p> : (
                  <div className="d-flex flex-column gap-3">
                    {myCourses.map(c => (
                      <div key={c._id} className="p-3 border rounded bg-light">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <h6 className="fw-bold mb-0 text-primary">{c.name}</h6>
                          <span className="premium-badge badge-blue">{c.code}</span>
                        </div>
                        <div className="text-muted small">
                          Department: <strong>{c.department}</strong> • Credits: <strong>{c.credits || 160}</strong>
                          {c.teacher && (
                            <span className="ms-2 badge bg-light text-dark border">
                              👨‍🏫 Coordinator: {c.teacher.name} ({c.teacher.email})
                            </span>
                          )}
                        </div>
                        {c.subjects && c.subjects.length > 0 && (
                          <div className="mt-3 pt-2 border-top">
                            <span className="text-muted small fw-bold text-uppercase d-block mb-2">
                              Curriculum Subjects & Assigned Faculty:
                            </span>
                            <div className="d-flex flex-column gap-2">
                              {c.subjects.map(s => (
                                <div key={s._id} className="p-2 rounded bg-white border d-flex flex-wrap justify-content-between align-items-center">
                                  <div>
                                    <div className="d-flex align-items-center gap-2">
                                      <span className="premium-badge badge-purple" style={{ fontSize: '0.75rem' }}>{s.code}</span>
                                      <strong className="text-dark small">{s.name}</strong>
                                      <span className="badge bg-light text-muted border" style={{ fontSize: '0.7rem' }}>{s.semester || 'Semester 1'}</span>
                                    </div>
                                  </div>
                                  <div className="mt-1 mt-sm-0">
                                    {s.teacher ? (
                                      <span className="badge bg-info-subtle text-dark border" style={{ fontSize: '0.78rem' }}>
                                        👨‍🏫 Faculty: <strong>{s.teacher.name}</strong> ({s.teacher.email})
                                      </span>
                                    ) : (
                                      <span className="badge bg-secondary-subtle text-muted border" style={{ fontSize: '0.75rem' }}>
                                        Faculty: To be assigned
                                      </span>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Study Materials & Files Uploaded by Faculty */}
            <div className="col-md-6">
              <div className="premium-card h-100 p-4">
                <h4 className="card-header-title mb-1">📁 Course Study Materials & Files</h4>
                <p className="text-muted small mb-3">Lecture notes, syllabus, and study files uploaded from device by faculty.</p>
                {studyMaterials.length === 0 ? (
                  <div className="text-center py-5 text-muted">
                    <div style={{ fontSize: '2.5rem' }}>📂</div>
                    <div className="mt-2">No study files uploaded yet.</div>
                    <span className="small">Files uploaded by your teachers will appear here for download.</span>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {studyMaterials.map(mat => (
                      <div key={mat._id} className="p-3 border rounded d-flex justify-content-between align-items-center bg-white shadow-sm">
                        <div>
                          <div className="d-flex align-items-center gap-2">
                            <span style={{ fontSize: '1.4rem' }}>
                              {mat.type === 'video' ? '🎥' : mat.type === 'link' ? '🔗' : '📄'}
                            </span>
                            <h6 className="fw-bold mb-0 text-dark">{mat.title}</h6>
                            <span className="badge bg-light text-dark border">{mat.course?.code}</span>
                          </div>
                          <div className="text-muted small mt-1">
                            File: <strong>{mat.fileName || 'Resource Document'}</strong> {mat.fileSize && <span>({mat.fileSize})</span>}
                            {mat.teacher?.name && <span> • By {mat.teacher.name}</span>}
                          </div>
                        </div>

                        <div>
                          {mat.fileUrl?.startsWith('data:') ? (
                            <a
                              href={mat.fileUrl}
                              download={mat.fileName || `${mat.title}.pdf`}
                              className="btn btn-sm btn-outline-primary px-3"
                              style={{ borderRadius: '8px' }}
                            >
                              ⬇️ Download
                            </a>
                          ) : (
                            <a
                              href={mat.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-sm btn-outline-primary px-3"
                              style={{ borderRadius: '8px' }}
                            >
                              Open Resource ↗
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="row g-4 mt-1">
            <div className="col-12">
              <div className="premium-card p-4">
                <h4 className="card-header-title mb-3">📢 Class Announcements & Tutorials</h4>
                {notifications.length === 0 ? <p className="text-muted">No new tutorials or assignments.</p> : (
                  <div className="notifications-list">
                    {notifications.map(notif => (
                      <div key={notif._id} className="notification-card p-3 mb-3 border rounded">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <h5 className="m-0 text-primary">{notif.title}</h5>
                          <span className="premium-badge badge-green text-capitalize">{notif.type}</span>
                        </div>
                        <div className="text-muted small mb-2">
                          Course: {notif.course?.code} - {notif.course?.name} | Sent by: {notif.teacher?.name} | {new Date(notif.createdAt).toLocaleDateString()}
                        </div>
                        <div className="notification-body bg-light p-3 rounded" style={{ whiteSpace: 'pre-wrap' }}>
                          {notif.message}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {mainTab === 'assessments' && (
        <>
          {/* ── My Exam Performance & Focus On Overview Row ───────────── */}
          {myAttempts.length > 0 && (
            <div className="row g-4 mb-4">
              {/* Left Column: Exam Performance & Past Attempts */}
              <div className="col-lg-5">
                <div className="premium-card h-100 p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="card-header-title mb-0">📊 My Exam Performance</h4>
                    <span className="premium-badge badge-blue">{myAttempts.length} Exam{myAttempts.length > 1 ? 's' : ''} Taken</span>
                  </div>

                  <div className="row g-2 mb-3">
                    <div className="col-6">
                      <div className="p-3 rounded bg-light border text-center">
                        <span className="text-muted small d-block">Average Score</span>
                        <h4 className="fw-bold mb-0 text-primary">
                          {(myAttempts.reduce((s, a) => s + (a.totalScore || 0), 0) / myAttempts.length).toFixed(1)} pts
                        </h4>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-3 rounded bg-light border text-center">
                        <span className="text-muted small d-block">Average %</span>
                        <h4 className="fw-bold mb-0 text-success">
                          {Math.round(myAttempts.reduce((s, a) => s + (a.percentage || 0), 0) / myAttempts.length)}%
                        </h4>
                      </div>
                    </div>
                  </div>

                  <h6 className="fw-bold text-muted small text-uppercase mb-2">Past Attempts Record</h6>
                  <div className="d-flex flex-column gap-2" style={{ maxHeight: '230px', overflowY: 'auto' }}>
                    {myAttempts.map((att, idx) => (
                      <div key={idx} className="p-2 border rounded bg-white d-flex justify-content-between align-items-center">
                        <div>
                          <strong className="small text-dark d-block">{att.examId?.title || 'Exam Paper'}</strong>
                          <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                            {new Date(att.submittedAt).toLocaleDateString()} • {att.examId?.subject || 'Subject'}
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <span className="badge bg-light text-dark border fw-bold" style={{ fontSize: '0.8rem' }}>
                            {att.totalScore}/{att.maxScore} ({att.percentage}%)
                          </span>
                          <button 
                            className="btn btn-sm btn-outline-primary"
                            style={{ fontSize: '0.75rem', padding: '2px 8px' }}
                            onClick={() => setResult(att)}
                          >
                            Review
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: 🎯 Focus On (Topics to Improve) */}
              <div className="col-lg-7">
                <div className="premium-card h-100 p-4" style={{ background: '#fff7ed', borderLeft: '5px solid #f97316' }}>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h4 className="fw-bold mb-0 text-dark d-flex align-items-center gap-2">
                      <span>🎯</span> Focus On (Topics to Improve)
                    </h4>
                    <span className="badge bg-warning text-dark px-3 py-1">
                      {allFocusItems.length} Identified Area{allFocusItems.length > 1 ? 's' : ''}
                    </span>
                  </div>
                  <p className="text-muted small mb-3">
                    These are the exact topics and questions you attempted and answered incorrectly. Focus your revision on these concepts:
                  </p>

                  {allFocusItems.length === 0 ? (
                    <div className="p-4 bg-white rounded border border-success-subtle text-center text-success">
                      <div style={{ fontSize: '2.5rem' }}>🎉</div>
                      <h6 className="fw-bold mt-2">All Attempted Topics Mastered!</h6>
                      <p className="small text-muted mb-0">You scored 100% with no incorrect answers across your exams.</p>
                    </div>
                  ) : (
                    <div className="d-flex flex-column gap-2" style={{ maxHeight: '280px', overflowY: 'auto' }}>
                      {allFocusItems.map((item, idx) => (
                        <div key={idx} className="p-3 bg-white rounded border shadow-sm">
                          <div className="d-flex justify-content-between align-items-start mb-1">
                            <div>
                              <span className="badge bg-danger text-white me-2">⚠️ {item.topic}</span>
                              <span className="badge bg-light text-muted border">{item.examSubject}</span>
                            </div>
                            <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                              Attempted: {new Date(item.attemptDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="small fw-bold text-dark mt-1">
                            ❌ {item.questionText}
                          </div>
                          <div className="small text-muted mt-1">
                            Your answer: <span className="text-danger fw-bold">{item.selectedAnswer || 'Incorrect'}</span> • Correct: <span className="text-success fw-bold">{item.correctAnswer}</span>
                          </div>
                          {item.explanation && (
                            <div className="p-2 rounded bg-light small text-dark mt-2 border-start border-3 border-warning">
                              💡 <strong>Key Concept:</strong> {item.explanation}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ── Available Exam Papers ───────────────────────────────── */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h4 className="card-header-title mb-0">📝 Available Exam Papers</h4>
              <span className="text-muted small">Standardized curriculum assessments published by your faculty.</span>
            </div>
          </div>
          <div className="row g-4">
            {exams.map(ex => (
              <div key={ex._id} className="col-md-6">
                <div className="premium-card d-flex flex-column h-100">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h4 className="fw-bold m-0" style={{ color: '#1e293b' }}>{ex.title}</h4>
                      {ex.subject && <span className="premium-badge badge-purple mt-1 d-inline-block">{ex.subject}</span>}
                    </div>
                    <span className="premium-badge badge-blue">{ex.questions.length} Questions</span>
                  </div>

                  <p className="text-muted mb-4">{ex.description || 'OBE Mapped standard assessment.'}</p>

                  <div className="bg-light p-3 rounded mb-4 mt-auto">
                    <div className="d-flex justify-content-between mb-2">
                      <span className="text-muted">Duration:</span>
                      <strong>{ex.duration} minutes</strong>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Penalty:</span>
                      <strong className="text-danger">-{ex.negativeMarking} per wrong answer</strong>
                    </div>
                  </div>

                  <button className="btn-action w-100 py-3" onClick={() => startExam(ex._id)}>
                    🚀 Start Exam Paper
                  </button>
                </div>
              </div>
            ))}
            {exams.length === 0 && (
              <div className="col-12">
                <div className="premium-card text-center p-5 text-muted">
                  <div className="fs-1 mb-3">📚</div>
                  <h5>No exam papers available at the moment.</h5>
                  <p>Check back later or wait for your faculty to publish a new exam.</p>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default StudentDashboard;
