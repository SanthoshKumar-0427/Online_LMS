import { useEffect, useState } from "react";
import axios from "axios";

function Recommendations({ category }) {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    axios
      .get(`http://localhost:5000/api/recommendations/${category}`)
      .then((response) => {
        setCourses(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [category]);

  return (
    <div>

      <h2>Recommended Courses</h2>

      {courses.map((course) => (

        <div key={course._id}>

          <h3>{course.title}</h3>
          <p>₹{course.price}</p>

        </div>

      ))}

    </div>
  );
}

export default Recommendations;