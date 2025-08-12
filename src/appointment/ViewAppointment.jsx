import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function UserTable() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async()=>{
    const result = await axios.get("http://localhost:8080/appointments");
    console.log(result.data);
    setUsers(result.data);
  }

  return (
    <>
    <div>
        <div className='py-4'>
        <table className="table boarder shadow">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Id</th>
      <th scope="col">Appointment Time</th>
      <th scope="col">Notes</th>
      <th scope='col'>Confirmed</th>
   
    </tr>
  </thead>
  <tbody>
      {
        users.map((appointment)=>(
          <tr>
            <td>{appointment.id}</td>
            <td>{appointment.appointmentTime}</td>
            <td>{appointment.notes}</td>
            <td>{appointment.confirmed ? "Yes" : "No"}</td>
            <td>
         
              <button className='btn btn-outline-primary mx-2'>Edit</button>
              <button className='btn btn-danger mx-2'>Delete</button>
            </td>
          </tr>
        ))
      }
  </tbody>
</table>
        </div>
    </div>
{/* <a href='/' className='btn '  style={{ color:'white', textAlign: 'left', backgroundColor:'#FF1414' }} >LOGOUT</a> */}
</>
  )
}
