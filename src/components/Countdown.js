import React, { useState, useEffect } from "react";

function Countdown(props) {

  const [count, setCount] = useState(10);
  const [isRunning, setIsRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {

    if (!isRunning || count === 0) {
      if (count === 0) {
        setFinished(true);
        setIsRunning(false);
      }
      return;
    }

    const timer = setTimeout(() => {
      setCount(count - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [count, isRunning]);

  // Start Button Event
  const startCountdown = () => {
    setIsRunning(true);
  };

  // Restart Button Event
  const restartCountdown = () => {
    setCount(10);
    setFinished(false);
    setIsRunning(false);
  };

  return (

    <div className="countdown-box">

      <h1>{props.title}</h1>

      {finished ? (

        <div>
          <h2>🎊 Happy New Year! 🎊</h2>
          <p>Welcome to a brand new year!</p>
        </div>

      ) : (

        <div>

          <h2>Get Ready!</h2>

          <div className="number">
            {count}
          </div>

          <p>Seconds Remaining</p>

        </div>

      )}

      {!isRunning && !finished && (

        <button onClick={startCountdown}>
          Start Countdown
        </button>

      )}

      {finished && (

        <button onClick={restartCountdown}>
          Restart
        </button>

      )}

    </div>

  );

}

export default Countdown;