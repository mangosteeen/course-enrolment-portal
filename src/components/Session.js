import { useParams } from "react-router-dom";
import { getSession } from "../api"; // Import the getSession function from api.js

export default function Session() {
  const { diplomaId, moduleId } = useParams(); // Get diplomaId and moduleId from URL
  const module = getSession({ catId: diplomaId, sessionId: moduleId }); // Get the module details

  // If the module doesn't exist, show an error message
  if (!module) {
    return <p>Module not found</p>;
  }

  return (
    <div className="container">
      <h3>{module.code} | {module.name}</h3>
      <p>{module.desc}</p>
      <p><strong>Lecturer:</strong> {module.lecturer.name} ({module.lecturer.role})</p>
    </div>
  );
}
