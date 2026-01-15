import { useParams, NavLink } from "react-router-dom";
import { getCategory } from "../api"; 

export default function Category() {
  const { diplomaId } = useParams(); 
  const diploma = getCategory(diplomaId);

  return (
    <div className="container">
      <h2>{diploma.name} Modules</h2>
      <ul>
        {diploma.modules.map(module => (
          <li key={module.id}>
            {/* Ensure that the path is correct */}
            <NavLink to={`/categories/${diplomaId}/${module.id}`}>
              {module.code} | {module.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
