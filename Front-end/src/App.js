import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Modal from "react-modal";
import "./App.css";
import Footer from "./components/footer";
import Nav from "./components/nav";
import Login from "./components/Login";
import AdminLogin from "./components/AdminLogin";
import AddEm from "./components/AddEm";
import AddRH from "./components/AddRH";
import PrivateComponents from "./components/PrivateComponents";
import EmployeeList from "./components/Employeelist";
import UpdateEmployee from "./components/UpdateEmploye";
import CongeList from "./components/CongeList";
import Dashboard from "./components/Dashboard";
Modal.setAppElement("#root");

function App() {
  return (
    <div className="App">
      <Router>
        <Nav />
        <div className="main-content">
          <Routes>
            <Route element={<PrivateComponents />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/boite" element={<CongeList />} />
              <Route path="/employee" element={<EmployeeList />} />
              <Route path="/update/:id" element={<UpdateEmployee />} />
           
              <Route path="/logout" element={<h1>Logout</h1>} />
              <Route path="/addem" element={<AddEm />} />
              <Route path="/addrh" element={<AddRH />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="/Adminlogin" element={<AdminLogin />} />
          </Routes>
          
        </div>
      </Router>
     
    </div>
  );
}

export default App;
