import './App.css'
import { useState } from 'react'
import { Footer, UnitSelect, WeatherCard, SearchBar, DateDisplay, ErrorBoundary } from './components/index.js'

export function App() {
  const [unit, setUnit] = useState('metric')
  const [location, setLocation] = useState('minsk')

  return (
    <>
      <div className='unBlock absolute top-2 left-2'>
        <UnitSelect onValueChange={setUnit} unit={unit} />
      </div>
      <div id='main-box' className='flex flex-col gap-2 justify-center max-w-100 mx-auto'>
        <SearchBar onSearch={setLocation} />
        <DateDisplay />
        <ErrorBoundary key={`${location}-${unit}`}>
          <WeatherCard location={location} unit={unit} />
        </ErrorBoundary>
      </div>
      <div className='absolute bottom-4 right-2'>
        <Footer />
      </div>
    </>
  )
}
