import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Recommendations from "../components/Recommendations";

function CourseDetails() {

  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {

    // Fetch course details
    axios
      .get(`http://localhost:5000/api/courses/${id}`)
      .then((response) => {
        setCourse(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    // Fetch reviews
    axios
      .get(`http://localhost:5000/api/reviews/${id}`)
      .then((response) => {
        setReviews(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

    // Check enrollment
    const token = localStorage.getItem("token");

    axios.get(
      "http://localhost:5000/api/enrollments/my-courses",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    .then((response) => {

      const enrolled = response.data.some(
        item => item.courseId._id === id
      );

      setIsEnrolled(enrolled);

    })
    .catch((error) => {
      console.log(error);
    });

  }, [id]);

  const handleEnroll = async () => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/enrollments/enroll",
        {
          courseId: id
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setIsEnrolled(true);

      alert("Enrollment Successful!");

    } catch (error) {

      alert(
        error.response?.data?.message || "Enrollment Failed"
      );

    }

  };

  const downloadCertificate = () => {

    const token = localStorage.getItem("token");

    window.open(
      `http://localhost:5000/api/certificates/generate/${course.title}?token=${token}`,
      "_blank"
    );

  };

  if (!course) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>{course.title}</h1>

      <h2>₹{course.price}</h2>

      <p>{course.description}</p>

      {!isEnrolled && (
        <button onClick={handleEnroll}>
          Enroll Now
        </button>
      )}

      {isEnrolled && (
        <button onClick={downloadCertificate}>
          Download Certificate
        </button>
      )}

      <h2>Videos</h2>

      {isEnrolled ? (

        course.videos?.length > 0 ? (

          course.videos.map((video, index) => (

            <div key={index}>

              <h4>{video.title}</h4>

              <video width="500" controls>
                <source src={video.url} type="video/mp4" />
              </video>

              <br /><br />

            </div>

          ))

        ) : (

          <h3>No videos uploaded yet.</h3>

        )

      ) : (

        <h3>Please enroll to access videos.</h3>

      )}

      <hr />

      <h2>Reviews</h2>

      {reviews.length > 0 ? (

        reviews.map((review) => (

          <div key={review._id}>

            <h4>{review.userName}</h4>

            <p>⭐ {review.rating}/5</p>

            <p>{review.comment}</p>

            <hr />

          </div>

        ))

      ) : (

        <h3>No reviews yet.</h3>

      )}

      <hr />

      <Recommendations category={course.category} />

    </div>
  );
}

export default CourseDetails;