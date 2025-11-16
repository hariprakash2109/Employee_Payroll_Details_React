import React, { useState } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import './App.css';
function App() {
  const [employees, setEmployees] = useState([]);
  const addEmployee = (employee) => {
    setEmployees([...employees, { ...employee, id: Date.now() }]);
  };
  const updateEmployee = (updatedEmployee) => {
    setEmployees(
      employees.map(emp => (emp.id === updatedEmployee.id ? updatedEmployee : emp))
    );
  };
  const deleteEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.id !== id));
  };
  return (
    <div className="container">
      <h1>Employee Payroll System</h1>
      <EmployeeForm addEmployee={addEmployee} />
      <EmployeeList 
        employees={employees} 
        updateEmployee={updateEmployee}
        deleteEmployee={deleteEmployee}
      />
    </div>
  );
}
export default App;
