export default function AppointmentList() {
  const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  return (
    <div>
      <h3>Appointments</h3>
      {appointments.map((a, index) => (
        <div key={index} className="card">
          <p><b>{a.name}</b></p>
          <p>{a.doctor}</p>
          <p>{a.date} | {a.time}</p>
        </div>
      ))}
    </div>
  );
}