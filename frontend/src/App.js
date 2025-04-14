import './App.css';
import Student from './pages/Student';
import { Routes, Route } from "react-router"
import { BrowserRouter as Router } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <Routes>
      
        <Route path="student" element={<Student />} />
      
      </Routes>
      </Router>
  );
}

export default App;
