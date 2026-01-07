import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Result = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const score = state.score ?? 0;

  return (
    <div className="h-screen w-full relative">
      <div className="absolute transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 flex flex-col gap-4">
        <h2 className="text-4xl font-semibold text-center">Your Score is:</h2>
        <p className="text-6xl font-semibold text-center">{score}/50</p>
        <p className="sm:text-lg text-md font-semibold text-center">
          {score <= 10
            ? "Rough Start - but every master begins here. Review, retry, rise."
            : score <= 20
            ? "You're getting there. The basics are forming - keep pushing."
            : score <= 30
            ? "Decent run! You understand more than you think."
            : score <= 40
            ? "Strong Performance! Just a few mistakes away from excellence."
            : "Excellent! You clearly know your stuff."}
        </p>
        <div className="w-full flex items-center justify-center">
          <button
            onClick={() => navigate("/")}
            className="border-2 border-purple-800 px-4 py-2 sm:px-8 sm:py-2 rounded-xl bg-purple-300 text-md font-regular hover:cursor-pointer shadow-lg hover:bg-purple-400"
          >
            Take Quiz Again ?
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;
