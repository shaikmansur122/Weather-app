import { useState } from 'react'
import SearchBox from './SearchBox'
import WeatherInfo from './WeatherInfo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SearchBox/>
      <WeatherInfo/>
    </>
  )
}

export default App
