import { useEffect, useState } from "react";
import axios from "axios";
import { response } from "express";

const EditAppoinment = () => {
    const [appointment, setEditAppointment]= useState({
        appointmentTime: "",
        notes: "",
        confirmed: ""  
    });

    const [successMessage, setSuccessMessage] = useState('');
    const {id} = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchAppointment();
    }, [id]);

    const onInputChange = (appointmentId) => {
        console.log("Edit clicked for appointment Id:", appointmentId);
        navigate(`/Editappointment/${appointmentId}`);
    };

    const fetchAppointment = async () => {
        try{
            const result = await axios.get(`http://localhost:8080/appointments/${id}`);
            setEditAppointment(response.data);
            console.log("Fetched appointment:", response.data);
        }
        catch (error) {
            console.error("Error fetching appointment:", error);
        }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEditAppointment((previousAppointment) => ({
            ...previousAppointment,
            [name]: value,
        }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(`http://localhost:8080/appointments/${id}`, editAppointment
            );
        if (response.status === 200) {
        setSuccessMessage('User updated successfully!');
        setTimeout(() => {
          setSuccessMessage('');
        //   navigate("/admindashboard");
        }, 2000); // Automatically navigate after 2 seconds
      }
    } catch (error) {
      console.error("Error updating appointment:", error);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div>   
        <h2>Edit Appointment</h2>

        {successMessage && (
            <div className="alert alert-success" role="alert">
                {successMessage}
            </div>
        )}
        <form onSubmit={handleSave}>
            <div className="form-group">
                <label htmlFor="appointmentTime">Appointment Time:</label>
                <input
                    type="text"
                    className="form-control"
                    id="appointmentTime"
                    name="appointmentTime"
                    value={appointment.appointmentTime}
                    onChange={handleChange}
                />
            </div>
            <div className="form-group">
                <label htmlFor="notes">Notes:</label>
                <textarea
                    className="form-control"
                    id="notes"
                    name="notes"
                    value={appointment.notes}
                    onChange={handleChange}
                ></textarea>
            </div>
            <div className="form-group">
                <label htmlFor="confirmed">Confirmed:</label>
                <input
                    type="text"
                    className="form-control"
                    id="confirmed"
                    name="confirmed"
                    value={appointment.confirmed}
                    onChange={handleChange}
                />
            </div>
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>Cancel</button>
        </form>
    </div>
  );
}
};

export default EditAppointment;
