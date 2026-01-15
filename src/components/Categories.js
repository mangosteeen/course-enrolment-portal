import { NavLink } from "react-router-dom";

export default function Categories() {
  // Example categories (diplomas)
  const diplomas = [
    { id: "diploma1", name: "Diploma in Computer Science" },
    { id: "diploma2", name: "Diploma in Information Technology" }
  ];

  return (
    <div className="container">
      <h1>Diplomas Offered</h1>
      <ul>
        {diplomas.map(diploma => (
          <li key={diploma.id}>
            <NavLink to={`/categories/${diploma.id}`}>{diploma.name}</NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
