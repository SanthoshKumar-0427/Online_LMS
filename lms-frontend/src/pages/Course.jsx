import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../styles/Course.css";

function Course() {

  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/courses")
      .then((response) => {
        setCourses(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  return (
    <div className="courses">

      <h1>Available Courses</h1>
      <input
  type="text"
  placeholder="Search courses..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

      <div className="course-container">

       {courses
  .filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  )
  .map((course) => (
          <div className="card" key={course._id}>
<img
  src={course.image}
  alt={course.title}
  width="150"
/>
            <h2>{course.title}</h2>

            <p>₹{course.price}</p>

            <Link to={`/course/${course._id}`}>
              <button>View Course</button>
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Course;