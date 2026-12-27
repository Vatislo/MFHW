import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { LoadingSpinner } from './LoadingSpinner.jsx';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export function WeatherCard({ location = "minsk", unit = "metric" }) {
    const [weather, setWeather] = useState(null);
    const [load, setLoad] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        setErrorMsg('');
        setLoad(true); 

        const fetchWeather = async () => {
            try {
                const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=${unit}`);
                if (!res.ok) throw new Error('Ошибка загрузки');
                const data = await res.json();
                setWeather(data);
            } catch (err) {
                setErrorMsg(err.message);
            } finally {
                setLoad(false);
            }
        };

        fetchWeather();
    }, [location, unit]);

    if (errorMsg) throw new Error(errorMsg);

    if (load || !weather) {
        return document.querySelector('#main-box') ? createPortal(<LoadingSpinner />, document.querySelector('#main-box')) : <LoadingSpinner />;
    }

    const degree = unit === 'imperial' ? '°F' : '°C';
    const windUnit = unit === 'imperial' ? 'миль/ч' : 'м/с';

    return (
        <div className='unBlock flex items-center flex-col'>
            <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].main}
                width='200px'
            />
            <h2>{weather.name}</h2>
            <p>Температура: {weather.main.temp}{degree}</p>
            <p>Ощущается как: {weather.main.feels_like}{degree}</p>
            <p>Влажность: {weather.main.humidity}%</p>
            <p>Ветер: {weather.wind.speed} {windUnit}</p>
            <p>Погода: {weather.weather[0].description}</p>
        </div>
    );
}
