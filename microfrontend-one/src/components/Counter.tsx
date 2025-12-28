import React, { useState } from 'react';
import './Counter.css';

interface CounterProps {
  initialValue?: number;
  step?: number;
}

const Counter: React.FC<CounterProps> = ({ initialValue = 0, step = 1 }) => {
  const [count, setCount] = useState<number>(initialValue);

  const increment = () => setCount((prev) => prev + step);
  const decrement = () => setCount((prev) => prev - step);
  const reset = () => setCount(initialValue);

  return (
    <div className="counter">
      <div className="counter-display">
        <span className="counter-label">Счетчик:</span>
        <span className="counter-value">{count}</span>
      </div>
      <div className="counter-buttons">
        <button className="counter-btn counter-btn-decrement" onClick={decrement}>
          -{step}
        </button>
        <button className="counter-btn counter-btn-reset" onClick={reset}>
          Сброс
        </button>
        <button className="counter-btn counter-btn-increment" onClick={increment}>
          +{step}
        </button>
      </div>
    </div>
  );
};

export default Counter;

