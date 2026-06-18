import { useState } from "react";
import axios from "axios";

function AddCourse() {

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    const token = localStorage.getItem("token");

    try {

      await axios.post(
        "http://localhost:5000/api/courses/add",
        {
          title,
          price,
          description
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Course added successfully!");

      setTitle("");
      setPrice("");
      setDescription("");

    } catch (error) {

      alert(error.response?.data?.message || "Error adding course");

    }

  };

  return (
    <div>
      <h1>Add Course</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Add Course
        </button>

      </form>
    </div>
  );
}

export default AddCourse;