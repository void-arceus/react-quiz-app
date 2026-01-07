import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="h-screen w-full">
      <div className="w-full sm:w-3xl p-2 absolute transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 flex flex-col items-center gap-5">
        <div className="w-full flex flex-col items-center gap-5">
          <h2 className="text-4xl font-semibold text-center">
            Void's Mini Quiz
          </h2>
          <p className="text-md font-regular text-center">
            A simple, interactive quiz app built to test your knowledge of
            <strong> basic coding concepts</strong>. The quiz contains
            multiple-choice questions on fundamental programming topics and is
            designed for beginners who want to practice and reinforce their
            understanding.
          </p>
        </div>
        <div className="w-full p-2">
          <h3 className="w-full text-left text-xl font-semibold">Note:</h3>
          <ul className="list-disc pl-4 text-md text-semibold">
            <li>The quiz consists of 10 questions, each carrying 5 points.</li>
            <li>For each correct answer, you will be awarded 5 points.</li>
            <li>For each wrong answer, 2 points will be deducted.</li>
            <li>
              If you don't select any option and the time runs out, 0 points
              will be awarded.
            </li>
            <li>Good Luck!</li>
          </ul>
        </div>
        <div>
          <button
            onClick={() => navigate("/quiz")}
            className="bg-purple-300 text-gray-900 border-2 border-purple-800 px-10 py-2 rounded-xl hover:cursor-pointer hover:shadow-lg"
          >
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
