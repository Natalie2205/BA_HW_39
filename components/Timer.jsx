const { useState, useEffect } = React;

function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // Запускаємо інтервал, який збільшує лічильник щосекунди
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    // Обов'язково очищаємо таймер при розмонтуванні компонента
    return () => clearInterval(interval);
  }, []); // Порожній масив означає, що ефект виконається один раз при старті

  return (
    <div>
      <p>Пройшло {seconds} секунд</p>
    </div>
  );
}

const domContainer = document.querySelector('#timer');
const root = ReactDOM.createRoot(domContainer);

root.render(<Timer />);