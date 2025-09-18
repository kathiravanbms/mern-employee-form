import React, { useEffect, useState } from "react";
import axios from "axios";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);

  // Fetch employees from backend
  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/employees");
      setEmployees(res.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Add new employee
  const addEmployee = async (employee) => {
    try {
      await axios.post("http://localhost:5001/api/employees", employee);
      fetchEmployees(); // refresh list
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <h1>Employee Form</h1>
      <EmployeeForm onAdd={addEmployee} />
      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;
