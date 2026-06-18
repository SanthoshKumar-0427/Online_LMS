import { useState } from "react";
import axios from "axios";

function UploadVideo({ courseId }) {

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");

  const uploadVideo = async () => {

    const formData = new FormData();
    formData.append("video", file);
    formData.append("title", title);

    try {

      await axios.post(
        `http://localhost:5000/api/videos/upload/${courseId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Video Uploaded!");

    } catch (error) {
      console.log(error);
    }

  };

  return (
    <div>

      <input
        type="text"
        placeholder="Video Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={uploadVideo}>
        Upload Video
      </button>

    </div>
  );
}

export default UploadVideo;