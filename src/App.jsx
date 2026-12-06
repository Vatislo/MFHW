import './App.css'
import { useEffect, useState } from 'react'
import { Footer, UnitSelect, WeatherCard, SearchBar, DateDisplay } from './components/index.js'

function useLocalStorage(key, fallback) {
  const [value, setValue] = useState(() => localStorage.getItem(key) ?? fallback)

  useEffect(() => {
    localStorage.setItem(key, value)
  }, [key, value])

  return [value, setValue]
}

export function App() {
  const [unit, setUnit] = useLocalStorage('weather:unit', 'metric')
  const [location, setLocation] = useLocalStorage('weather:location', 'minsk')

  return (
    <>
      <div className='unBlock absolute top-2 left-2'>
        <UnitSelect value={unit} onValueChange={setUnit} />
      </div>
      <div className='not-only:flex flex-col gap-2 justify-center max-w-100 mx-auto'>
        <SearchBar onSearch={setLocation} />
        <DateDisplay />
        <WeatherCard location={location} unit={unit} />
      </div>
      <div className='absolute bottom-4 right-2'>
        <Footer />
      </div>
    </>
  )
}
