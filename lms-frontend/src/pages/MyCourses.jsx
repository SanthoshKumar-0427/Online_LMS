import { useEffect, useState } from "react";
import axios from "axios";

function MyCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    const fetchCourses = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/enrollment/my-courses",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setCourses(response.data);

      } catch (error) {
        console.log(error);
      }

    };

    fetchCourses();

  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>My Courses</h1>

      {courses.length === 0 ? (
        <h3>No courses enrolled</h3>
      ) : (
        courses.map((item) => (
          <div key={item._id}>
            <h2>{item.courseId.title}</h2>
            <p>₹{item.courseId.price}</p>
            <p>{item.courseId.description}</p>
            <hr />
          </div>
        ))
      )}

    </div>
  );
}

export default MyCourses;