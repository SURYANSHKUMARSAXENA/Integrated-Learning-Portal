import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<div className="container mt-4"><AdminDashboard /></div>} />
        <Route path="/teacher" element={<div className="container mt-4"><TeacherDashboard /></div>} />
        <Route path="/student" element={<div className="container mt-4"><StudentDashboard /></div>} />
      </Routes>
    </Router>
  );
}

export default App;
