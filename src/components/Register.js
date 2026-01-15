import { useNavigate } from "react-router-dom";
import { useRef } from "react";

export default function Register() {
  const navigate = useNavigate();
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const courseRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/confirmed", { state: { name: nameRef.current.value, course: courseRef.current.value , email: emailRef.current.value } });
  }

  return (
    <div className="container">
      <h1>Register for a Course</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" ref={nameRef} />
        </label>
        <label>
          Course:
          <input type="course" ref={courseRef} />
        </label>
        <label>
          Email:
          <input type="email" ref={emailRef} />
        </label>
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}
