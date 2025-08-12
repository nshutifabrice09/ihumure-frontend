import axios from 'axios';
import React from 'react'
import { useState} from 'react'
import { Link, useNavigate } from 'react-router-dom';

let navigate = useNavigate();
const [appointment, setAppointment] = useState({
    appointmentTime: "",
    notes: "",
    confirmed: ""
}); 

const { appointmentTime, notes, confirmed } = appointment;

const onInputChange = e => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
}

const [successMessage, setSuccessMessage] = useState("");
const onSubmit = async e => {
    e.preventDefault();
    const response = await axios.post(`http://localhost:8080/appointment/${therapistId}/${userId}`, appointment);
    if (response.status === 200) {
        setSuccessMessage("Appointment added successfully!");
        setTimeout(() => {
            navigate("/appointments");
        }, 2000);

    }
    else {
            alert("Can't be reached!");
    }

};

return (

    <div className = 'container'>
        {successMessage &&(
            <div className="alert alert-success" role="alert">
                {successMessage}
            </div>
        )}
    </div>
);
