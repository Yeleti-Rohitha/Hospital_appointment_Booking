import AppointmentList from "../components/AppointmentList";

export default function Dashboard() {
  return (
    <div className="container">
      <h2>Admin Dashboard</h2>
      <AppointmentList />
    </div>
  );
}