import { useParams } from "react-router-dom";

export default function Session() {
  const { diplomaId, moduleId } = useParams();

  return (
    <div className="container">
      <h3>{moduleId} Details</h3>
      <p>More details about {moduleId} of {diplomaId}.</p>
    </div>
  );
}
