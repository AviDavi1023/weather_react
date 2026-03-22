import { useEffect, useState } from "react"
import './DisplayWeather.scss'

const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY

const temp_convert = (metric_temp) => (9/5) * metric_temp + 32
const speed_convert = (kmh) => 0.621371 * kmh 

async function fetchWeather(loc) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${loc.lat}&lon=${loc.lon}&units=metric&appid=${apiKey}`
  );
  const data = await response.json();

  console.log(data)

  const metric_data = {
    unit: "metric",
    description: data.weather[0].description,
    clouds: data.clouds.all,
    cloudsDescription: data.weather[0].description,
    temp: `${data.main.temp.toFixed(1)}°C`,
    pressure: data.main.pressure.toFixed(0),
    feelsLike: `${data.main.feels_like.toFixed(1)}°C`,
    windSpeed: `${data.wind.speed.toFixed(1)}KmH`,
    windDirection: data.wind.deg.toFixed(1),
    humidity: data.main.humidity.toFixed(1),
  }
  
  const imperial_data = {
    unit: "imperial",
    description: data.weather[0].description,
    clouds: data.clouds.all,
    cloudsDescription: data.weather[0].description,
    temp: `${temp_convert(data.main.temp).toFixed(1)}°F`,
    pressure: data.main.pressure.toFixed(0),
    feelsLike: `${temp_convert(data.main.feels_like).toFixed(1)}°F`,
    windSpeed: `${speed_convert(data.wind.speed).toFixed(1)}mph`,
    windDirection: data.wind.deg.toFixed(1),
    humidity: data.main.humidity.toFixed(1),
  }
  return {metric_data, imperial_data};
}



export default function DisplayWeather ({city, setBg}) {

    const [weather, setWeather] = useState('')
    const [allWeather, setAllWeather] = useState('')
    
    
    useEffect(() => {
      async function getData() {
        const res = await fetchWeather(city)
        setAllWeather(res)
        setWeather(res.metric_data)
        console.log(res.imperial_data.description);
        const desc = res.imperial_data.description
        if (desc.includes('rain')) {
          setBg('rain')
        } else if (desc.includes('snow')) {
          setBg('rain')
        } else if (desc.includes('clear')) {
          setBg('sunny')
        } else if (desc.includes('storm')) {
          setBg('stormy')
        } else if (desc.includes('cloud')) {
          setBg('cloudy')
        } else {
          setBg('sunny')
        }
        }
      
  
  
      if (city) {
          getData()
      }
      

      }, [city])

      const toggle_unit = (e) => {
          weather.unit === "metric" ? setWeather(allWeather.imperial_data) 
          : setWeather(allWeather.metric_data)
      }

    return (
        <>
            Metric <label className="switch" onChange={toggle_unit}>
                <input type="checkbox"/>
                <span className="slider round"></span>
            </label> Imperial
            <h2>Weather: {weather ? weather?.description : ''}</h2>
            <h2>Clouds Description: {weather ? weather?.cloudsDescription : ''}</h2>
            <h2>Temp: {weather ? weather?.temp : ''}</h2>
            <h2>Feels Like: {weather ? weather?.feelsLike : ''}</h2>
            <h2>Wind Speed: {weather ? weather?.windSpeed : ''}</h2>
            <h2>Wind Direction: {weather ? weather?.windDirection : ''}°</h2>
            <h2>Humidity: {weather ? weather?.humidity : ''}%</h2>
            <h2>Cloud Cover: {weather ? weather?.clouds : ''}%</h2>
            <h2>Pressure: {weather ? weather?.pressure : ''}hPa</h2>

        </>
    )
}