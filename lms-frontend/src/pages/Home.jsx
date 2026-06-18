import "../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">

      <h1>Welcome to LMS</h1>

      <p>
        Learn programming, web development, and many more skills online.
      </p>

      <Link to="/course">
        <button>Explore Courses</button>
      </Link>

    </div>
  );
}

export default Home;