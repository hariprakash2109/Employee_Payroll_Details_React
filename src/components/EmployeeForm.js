import React, { useState } from 'react';
import './EmployeeForm.css';
function EmployeeForm({ addEmployee }) {
  const [form, setForm] = useState({ name: '', position: '', basicPay: '' });
  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (form.name && form.position && form.basicPay) {
      const basic = parseFloat(form.basicPay);
      if (isNaN(basic)) {
        alert('Basic Pay must be a valid number');
        return;
      }
      const hra = 0.4 * basic; 
      const da = 0.1 * basic;   
      const tax = 0.05 * (basic + hra + da);
      const gross = basic + hra + da;
      const netPay = gross - tax; 
      const employee = {
        name: form.name,
        position: form.position,
        basicPay: basic.toFixed(2),
        hra: hra.toFixed(2),
        da: da.toFixed(2),
        tax: tax.toFixed(2),
        grossSalary: gross.toFixed(2),
        netPay: netPay.toFixed(2), 
      };
      addEmployee(employee);
      setForm({ name: '', position: '', basicPay: '' });
    }
  };
  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="position"
        placeholder="Position"
        value={form.position}
        onChange={handleChange}
        required
      />
      <input
        name="basicPay"
        placeholder="Basic Pay"
        value={form.basicPay}
        onChange={handleChange}
        required
        type="number"
        min="0"
      />
      <button type="submit">Add</button>
    </form>
  );
}
export default EmployeeForm;
