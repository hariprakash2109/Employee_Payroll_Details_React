import React from 'react';
import './EmployeeList.css';
function EmployeeList({ employees, deleteEmployee }) {
  const calculateSalaryDetails = (emp) => {
    const basicPay = parseFloat(emp.basicPay); 
    const hra = parseFloat(emp.hra);           
    const da = parseFloat(emp.da);             
    const tax = parseFloat(emp.tax);      
    if (isNaN(basicPay) || isNaN(hra) || isNaN(da) || isNaN(tax)) {
      return { grossSalary: 0, deductions: 0, netPay: 0 }; 
    }
    const grossSalary = basicPay + hra + da; 
    const deductions = tax;                  
    const netPay = grossSalary - deductions;
    return { grossSalary, deductions, netPay };
  };
  return (
    <div className="employee-list">
      <h2>Employee Payroll Details</h2>
      <ul>
        {employees.map(emp => {
          const { grossSalary, deductions, netPay } = calculateSalaryDetails(emp);
          return (
            <li key={emp.id}>
              <div className="record">
                <span><strong>{emp.name}</strong> ({emp.position})</span>
                <span>Basic Pay: ₹{emp.basicPay}</span>
                <span>HRA: ₹{emp.hra}</span>
                <span>DA: ₹{emp.da}</span>
                <span>Tax: ₹{emp.tax}</span>
                <span><strong>Gross Salary: ₹{grossSalary}</strong></span>
                <span><strong>Deductions: ₹{deductions}</strong></span>
                <span><strong>Net Pay: ₹{netPay}</strong></span>
                <button className="delete" onClick={() => deleteEmployee(emp.id)}>Delete</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
export default EmployeeList;