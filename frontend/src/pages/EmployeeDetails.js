import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';

function EmployeeDetails() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    async function fetchEmployee() {
      const res = await api.get(`/employees/${id}`);
      setEmployee(res.data);
    }
    fetchEmployee();
  }, [id]);

  if (!employee) return <div>Loading...</div>;

  return (
    <>
      <Navbar />
      <h1>{employee.name}</h1>
      <p>Email: {employee.email}</p>
      <p>Department: {employee.department}</p>
      <p>Position: {employee.position}</p>
      {employee.profilePic && <img src={`http://localhost:5000/${employee.profilePic}`} alt="Profile" width={150} />}
    </>
  );
}

export default EmployeeDetails;