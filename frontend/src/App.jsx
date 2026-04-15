import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Roles from './pages/Roles';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container animate-fade-in" style={{ paddingTop: '2rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/roles" element={<Roles />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
