import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Quiz = () => {
  const [idx, setIdx] = useState(0);
  const [questionTimer, setQuestionTimer] = useState(59);
  const [quizData, setQuizData] = useState([]);
  const [starting, setStarting] = useState(true);
  const [startTimer, setStartTimer] = useState(5);
  const [optionButtonDisabled, setOptionButtonDisabled] = useState(false); // for selecting options
  const [userScore, setUserScore] = useState(0);
  const [correctOption, setCorrectOption] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const timeRef = useRef(null);
  const questionTimeRef = useRef(null);
  const isFirstLoad = useRef(true);
  const navigate = useNavigate();

  // for the question timer
  useEffect(() => {
    setQuestionTimer(59);
    const startTimer = () => {
      clearInterval(questionTimeRef.current);
      questionTimeRef.current = setInterval(() => {
        setQuestionTimer((prevCount) => {
          if (prevCount <= 1) {
            setOptionButtonDisabled(true);
            clearInterval(questionTimeRef.current);
            return 0;
          }
          return prevCount - 1;
        });
      }, 1000);
    };

    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      const timeOutId = setTimeout(startTimer, 7000);
      return () => {
        clearTimeout(timeOutId);
        clearInterval(questionTimeRef.current);
      };
    } else {
      startTimer();
    }
    return () => clearInterval(questionTimeRef.current);
  }, [idx]);

  useEffect(() => {
    // fetching data from json file
    fetch("/quizData.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error, Status Code:", res.status);
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);
        setQuizData(data);
      })
      .catch((e) => {
        console.error(e);
      });

    // logic for quiz start timer
    timeRef.current = setInterval(() => {
      setStartTimer((prevCount) => {
        if (prevCount <= 1) {
          clearInterval(timeRef.current);
          setTimeout(() => {
            setStarting(false);
          }, 1000);
          return 0;
        }
        return prevCount - 1;
      });
    }, 1000);
    return () => {
      clearInterval(timeRef.current);
    };
  }, []);

  // function to navigate to result page
  function handleViewResult() {
    navigate("/result", {
      state: { score: userScore },
    });
  }

  function handleOptionSelect(e) {
    const userAnswer = e.target.textContent.slice(3).toLowerCase();
    const correctAnswer = quizData[idx].answer.toLowerCase();
    const optionNumber = e.target.textContent.slice(0, 1);

    if (userAnswer === correctAnswer) {
      setUserScore((prev) => prev + 5);
    } else {
      setUserScore((prev) => prev - 2);
      if (userScore < 0) {
        setUserScore(0);
      }
    }
    setSelectedOption(optionNumber);
    setCorrectOption(quizData[idx].correct_option);
    setOptionButtonDisabled(true);
    clearInterval(questionTimeRef.current);
    if (idx === 9) {
      setIsQuizCompleted(true);
    }
  }

  function handleNextClick() {
    if (selectedOption === null && !optionButtonDisabled) {
      alert("You need to select an option to move on to next question!");
      return;
    }
    if (idx === 9) {
      return;
    }
    setIdx(idx + 1);
    setCorrectOption(null);
    setSelectedOption(null);
    setOptionButtonDisabled(false);
  }

  return (
    <div className="relative w-full h-screen">
      {starting ? (
        <div className="h-50 w-sm absolute transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 flex flex-col gap-4">
          <h2 className="text-4xl font-semibold w-full text-center">
            Quiz Starting in:
          </h2>
          <p className="text-9xl font-regular w-full text-center">
            {startTimer}
          </p>
        </div>
      ) : (
        <>
          {quizData.length > 0 ? (
            <div className="w-full h-screen relative">
              <div className="border-2 border-purple-400 w-11/12 sm:w-2xl px-4 py-8 rounded-2xl shadow-lg absolute transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 flex flex-col gap-4">
                <div className="w-full flex items-center justify-between">
                  {/* question div */}
                  <div className="w-full px-2">
                    <h2 className="w-full flex items-start gap-2 text-lg font-semibold">
                      <span>{idx + 1}.</span>
                      {quizData[idx].question}
                    </h2>
                  </div>
                  {/* timer div */}
                  <div>
                    <p className="text-2xl">{questionTimer}</p>
                  </div>
                </div>

                {/* options */}
                <div className="w-full flex flex-col items-start gap-3">
                  <button
                    onClick={handleOptionSelect}
                    disabled={optionButtonDisabled}
                    className={`w-full border-2 border-purple-400 py-3 px-2 text-start font-regular rounded-xl text-md hover:cursor-pointer hover:shadow-lg flex items-center gap-2 hover:border-purple-500 focus:border-purple-500" ${
                      selectedOption === "a"
                        ? "a" === correctOption
                          ? "bg-emerald-400"
                          : "bg-rose-400"
                        : "bg-purple-100"
                    }`}
                  >
                    <span>a.)</span>
                    {quizData[idx].options.a}
                  </button>
                  <button
                    disabled={optionButtonDisabled}
                    onClick={handleOptionSelect}
                    className={`w-full border-2 border-purple-400 py-3 px-2 text-start font-regular rounded-xl text-md hover:cursor-pointer hover:shadow-lg flex items-center gap-2 hover:border-purple-500 focus:border-purple-500" ${
                      selectedOption === "b"
                        ? "b" === correctOption
                          ? "bg-emerald-400"
                          : "bg-rose-400"
                        : "bg-purple-100"
                    }`}
                  >
                    <span>b.)</span>
                    {quizData[idx].options.b}
                  </button>
                  <button
                    disabled={optionButtonDisabled}
                    onClick={handleOptionSelect}
                    className={`w-full border-2 border-purple-400 py-3 px-2 text-start font-regular rounded-xl text-md hover:cursor-pointer hover:shadow-lg flex items-center gap-2 hover:border-purple-500 focus:border-purple-500" ${
                      selectedOption === "c"
                        ? "c" === correctOption
                          ? "bg-emerald-400"
                          : "bg-rose-400"
                        : "bg-purple-100"
                    }`}
                  >
                    <span>c.)</span>
                    {quizData[idx].options.c}
                  </button>
                  <button
                    disabled={optionButtonDisabled}
                    onClick={handleOptionSelect}
                    className={`w-full border-2 border-purple-400 py-3 px-2 text-start font-regular rounded-xl text-md hover:cursor-pointer hover:shadow-lg flex items-center gap-2 hover:border-purple-500 focus:border-purple-500" ${
                      selectedOption === "d"
                        ? "d" === correctOption
                          ? "bg-emerald-400"
                          : "bg-rose-400"
                        : "bg-purple-100"
                    }`}
                  >
                    <span>d.)</span>
                    {quizData[idx].options.d}
                  </button>
                </div>
                <div className="w-full flex items-center justify-center">
                  <button
                    onClick={
                      isQuizCompleted ? handleViewResult : handleNextClick
                    }
                    className="border-2 border-violet-500 bg-violet-200 rounded-2xl px-8 py-2 text-md font-semibold hover:cursor-pointer hover:shadow-lg hover:bg-violet-300"
                  >
                    {isQuizCompleted ? "View Result" : "Next"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
        </>
      )}
    </div>
  );
};

export default Quiz;
