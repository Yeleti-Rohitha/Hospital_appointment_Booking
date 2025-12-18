import doctors from "../data/doctors";
import DoctorCard from "../components/DoctorCard";

export default function Home() {
  return (
    <div className="container">
      <h2>Available Doctors</h2>
      <div className="grid">
        {doctors.map(doc => <DoctorCard key={doc.id} doctor={doc} />)}
      </div>
    </div>
  );
}