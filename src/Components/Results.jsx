import { useEffect } from "react"
import { useState } from "react"

const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY

async function searchLocation(loc) {
  const response = await fetch(
    `http://api.openweathermap.org/geo/1.0/direct?q=${loc}&appid=${apiKey}&limit=5`
  );
  const data = await response.json();
  return data;
}

// function parseLocation(locationData) {
//   const lat = locationData[0].lat;
//   const lon = locationData[0].lon;
//   const name = locationData[0].name;
//   return { lat, lon, name };
// }

export default function Results ({query, setCity}) {

  // 1. make an api call to search the location
  // 2. make a list of results
  // 3. make the results clickable 
  // 4. send that result to app.js
  // ---
  // 5. the result from app.js sends to fetch weather for that location

  const [queryResults, setQueryResults] = useState([])

    useEffect(() => {
      async function getData() {
      const res = await searchLocation(query)
      setQueryResults(res)
    }
    if (query) {
      getData()
    }
  }, [query])

  const selectCity = cityObj => {
    setCity({lat:cityObj.lat, lon:cityObj.lon})
  }

  return (
    <>
    
      {queryResults.map(result => (
        <h1 key={result.lat + result.lon} onClick={() => selectCity(result)} >{result.name} {result?.state}</h1>
      ))}    
    </>
  )
}

// key={queryResults.indexOf(result)}