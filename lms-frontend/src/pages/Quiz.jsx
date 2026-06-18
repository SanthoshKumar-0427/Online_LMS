import { useEffect, useState } from "react";
import axios from "axios";

function Quiz() {

  const [quizzes, setQuizzes] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState("");

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/quizzes/6a2e6687b6945b6d2a4c4017")
      .then((response) => {
        setQuizzes(response.data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  const handleSubmit = () => {

    if (selectedAnswer === quizzes[0].answer) {
      alert("Correct Answer!");
    } else {
      alert("Wrong Answer!");
    }

  };

  if (quizzes.length === 0) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>Quiz</h1>

      <h2>{quizzes[0].question}</h2>

      {quizzes[0].options.map((option, index) => (

        <div key={index}>

          <input
            type="radio"
            name="quiz"
            value={option}
            onChange={(e) => setSelectedAnswer(e.target.value)}
          />

          {option}

        </div>

      ))}

      <br />

      <button onClick={handleSubmit}>
        Submit
      </button>

    </div>
  );
}

export default Quiz;