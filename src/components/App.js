import { Routes, Route } from "react-router-dom";
import Home from "./Home"; 
import About from "./About"; 
import Categories from "./Categories"; 
import Category from "./Category"; 
import Session from "./Session"; 
import Register from "./Register"; 
import Confirmation from "./Confirmation"; 
import Header from "./Header"; 

function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home title="Course Enrolment Portal" />} />
        <Route path="about" element={<About />} />
        <Route path="categories" element={<Categories />}>
          <Route path=":diplomaId" element={<Category />} />
          <Route path=":diplomaId/:moduleId" element={<Session />} />
        </Route>
        <Route path="register" element={<Register />} />
        <Route path="confirmed" element={<Confirmation />} />
        <Route path="*" element={<h1 className="not-found">Page not found</h1>} />
      </Routes>
      <footer className="container"> &copy;2025 | <a href="https://www.rp.edu.sg/schools-courses">Republic Polytechnic</a></footer>
    </div>
  );
}

export default App;
