import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    async function fetchEmployees() {
      const res = await api.get('/employees');
      setEmployees(res.data);
    }
    fetchEmployees();
  }, []);

  return (
    <>
      <Navbar />
      <h1>Employees</h1>
      <Link to="/employees/add">Add Employee</Link>
      <ul>
        {employees.map(emp => (
          <li key={emp._id}>
            {emp.name} - {emp.department} - {emp.position} 
            <Link to={`/employees/${emp._id}`}>Details</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default EmployeeList;