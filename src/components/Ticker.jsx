// 2
import { useState, useEffect } from 'react';

export function Ticker() {
  const [state, setState] = useState(true);

  const onClickHandler = () => {
    setState(!state)
  }

  const [tick, setTick] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log('тик');
      setTick(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <>
    <br />
      {state && <div>прошло секунд: {tick}</div>}
      <button onClick={onClickHandler}> скрыть тикер </button>
    </>
  )
}