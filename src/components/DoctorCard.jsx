export default function DoctorCard({ doctor }) {
  return (
    <div className="card">
      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
    </div>
  );
}