import { useParams, NavLink } from "react-router-dom";

export default function Category() {
  const { diplomaId } = useParams();
  
  // Example modules for a diploma
  const modules = [
    { id: "module1", name: "Introduction to Programming" },
    { id: "module2", name: "Web Development" }
  ];

  return (
    <div className="container">
      <h2>{diplomaId} Modules</h2>
      <ul>
        {modules.map(module => (
          <li key={module.id}>
            <NavLink to={`/categories/${diplomaId}/${module.id}`}>
              {module.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
