import { useState, useEffect } from 'react';
import { LoadingSpinner } from './LoadingSpinner.jsx';
import { Alert } from './Alert.jsx';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export function WeatherCard({ location = "minsk", unit = "metric" }) {
    const [weather, setWeather] = useState(null)
    const [load, setLoad] = useState(true)
    const [err, setErr] = useState(null)

    useEffect(() => {
        let cancelled = false

        const fetchWeather = async () => {
            try {
                setLoad(true)
                setErr(null)
                const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${API_KEY}&units=${unit}`);
                if (!res.ok) throw new Error('Ошибка загрузки')
                const data = await res.json()
                if (!cancelled) setWeather(data)
            } catch (err) {
                if (!cancelled) setErr(err.message);
            } finally {
                if (!cancelled) setLoad(false);
            }
        }

        fetchWeather()

        return () => {
            cancelled = true
        }
    }, [location, unit])

    if (load) return <LoadingSpinner />;
    if (err) return <Alert>Не удалось загрузить погоду: {err}</Alert>;
    if (!weather) return null;

    const degree = unit === 'imperial' ? '°F' : '°C'
    const windUnit = unit === 'imperial' ? 'миль/ч' : 'м/с'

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
