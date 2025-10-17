import React, { useState, useEffect } from 'react';
import './App.css';

function Timer() {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setCount((prevCount) => prevCount + 1);
    }, 1000);

    // Cleanup: clear interval when isRunning changes or component unmounts
    return () => clearInterval(intervalId);
  }, [isRunning]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false); // Pause: stops ticking, keeps count
  };

  const handleStop = () => {
    setIsRunning(false); // Stop: stops ticking
    setCount(0); // and resets count
  };

  const handleReset = () => {
    setCount(0); // Reset: stops and resets count
    setIsRunning(false);
  };

  return (
    <div>
      <h2>Timer: {count} seconds</h2>
      <button onClick={handleStart} disabled={isRunning}>
        Start
      </button>
      <button onClick={handlePause} disabled={!isRunning}>
        Pause
      </button>
      <button onClick={handleStop} disabled={!isRunning}>
        Stop
      </button>
      <button onClick={handleReset} disabled={count === 0 && !isRunning}>
        Reset
      </button>
    </div>
  );
}

export default Timer;