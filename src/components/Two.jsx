import { useState, useCallback } from 'react';

const LogButton = ({ onClick }) => {
    console.log('Отрисовка LogButton');
    return <button onClick={onClick}>Добавить лог</button>;
};

export function Two() {
    const [count, setCount] = useState(0);
    const [logs, setLogs] = useState([]);

    // Функция создается заново при каждом рендере
    const handleAddLog = useCallback(() =>{
        const newLog = `Лог создан в ${new Date().toLocaleTimeString()}`;
        setLogs((prevLogs) => [...prevLogs, newLog]);
    },[]);

    const handleIncrement = () => {
        setCount(count + 1);
    };

    return (
        <div>
            <h2>Счетчик: {count}</h2>
            <button onClick={handleIncrement}>Увеличить</button>
            <hr />
            {/* LogButton перерисовывается, когда меняется count */}
            <LogButton onClick={handleAddLog} />

            <ul>
                {
                    logs.map((log, index) => (
                        <li key={index}>{log}</li>
                    ))
                }
            </ul>
        </div>
    );
}