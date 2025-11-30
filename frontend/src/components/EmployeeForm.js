import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Navbar from './Navbar';

function EmployeeForm({ isEdit = false }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [position, setPosition] = useState('');
  const [profilePic, setProfilePic] = useState(null);

  useEffect(() => {
    if (isEdit && id) {
      api.get(`/employees/${id}`)
        .then(res => {
          const emp = res.data;
          setName(emp.name);
          setEmail(emp.email);
          setDepartment(emp.department);
          setPosition(emp.position);
        })
        .catch(err => console.error(err));
    }
  }, [isEdit, id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('department', department);
    formData.append('position', position);
    if (profilePic) formData.append('profilePic', profilePic);

    try {
      if (isEdit) {
        await api.put(`/employees/${id}`, formData);
      } else {
        await api.post('/employees', formData);
      }
      navigate('/employees');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Navbar />
      <h1>{isEdit ? 'Update Employee' : 'Add Employee'}</h1>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} required />
        <input placeholder="Position" value={position} onChange={e => setPosition(e.target.value)} required />
        <input type="file" onChange={e => setProfilePic(e.target.files[0])} />
        <button type="submit">{isEdit ? 'Update' : 'Add'}</button>
      </form>
    </>
  );
}

export default EmployeeForm;