import './App.css'
import "./index.css";
import { Router } from 'express';
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import AddAppointmentPage from './pages/AddAppointmentPage';
import EditAppointmentPage from './pages/EditAppointmentPage';
import ViewAppointmentPage from './pages/ViewAppointmentPage';

function App() {

  return (
    <div className='App'>

     <Router>
      <Navbar/>

      <Routes>
        <Route exact path = "/" element={<Home />} />
        <Route path = "/add-appointment" element={<AddAppointmentPage />} 
        />
        <Route path = "/edit-appointment" element={<EditAppointmentPage />} 
        />
        <Route path = "/view-appointment" element={<ViewAppointmentPage />} 
        />

      </Routes>
     </Router>

    </div>
  );
}

export default App;
