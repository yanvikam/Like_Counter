import React, { useState, useCallBack } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  const increment = useCallBack(() => {
    setCount(prevCount => prevCount + 1);
}, []);

  return (
    <div>
      <h1>Press the like button!!!</h1>
      <p>Likes: {count}</p>
      <button onClick={increment}>Like</button>
    </div>
  );
};

export default Counter;