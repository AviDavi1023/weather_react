// libraries
import { useState } from "react"
//css
import "./App.css"
// components
import Search from "./Components/Search"
import Results from "./Components/Results"
import DisplayWeather from "./Components/DisplayWeather"

function App() {

  const [searchQuery, setSearchQuery] = useState('')
  const [city, setCity] = useState('')
  const [bg, setBg] = useState('')

  console.log(bg)
  return (
    <div className={bg}>
      {/* Search bar */}
      <Search setSearchQ={setSearchQuery} setCity={setCity}/>

      {
        searchQuery ?
        <div id="container">
        {/* Search results */}
        {searchQuery && !city ? <Results query={searchQuery} setCity={setCity}/> : ''}
        {/* Weather display */}
        {city? <DisplayWeather city={city} setBg={setBg}/> : ''}
        </div>

        :

        <></>
      }
      
      


    </div>
  )
}

export default App