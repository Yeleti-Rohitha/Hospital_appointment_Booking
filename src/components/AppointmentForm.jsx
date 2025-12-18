import { useState } from "react";
import doctors from "../data/doctors";

export default function AppointmentForm() {
  const [form, setForm] = useState({
    name: "",
    doctor: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.push(form);
    localStorage.setItem("appointments", JSON.stringify(appointments));
    alert("Appointment Booked Successfully");
    setForm({ name: "", doctor: "", date: "", time: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Patient Name" value={form.name} onChange={handleChange} required />
      <select name="doctor" value={form.doctor} onChange={handleChange} required>
        <option value="">Select Doctor</option>
        {doctors.map(d => (
          <option key={d.id} value={d.name}>{d.name}</option>
        ))}
      </select>
      <input type="date" name="date" value={form.date} onChange={handleChange} required />
      <input type="time" name="time" value={form.time} onChange={handleChange} required />
      <button>Book Appointment</button>
    </form>
  );
}