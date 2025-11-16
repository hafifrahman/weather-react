import { useRef, useState } from 'react'

import './weather.css'

import clear_icon from '../../assets/clear.png'
import cloud_icon from '../../assets/cloud.png'
import drizzle_icon from '../../assets/drizzle.png'
import humidity_icon from '../../assets/humidity.png'
import rain_icon from '../../assets/rain.png'
import search_icon from '../../assets/search.png'
import snow_icon from '../../assets/snow.png'
import wind_icon from '../../assets/wind.png'

type WeatherData = {
  humidity: number
  wind_speed: number
  temprature: number
  location: string
  icon: string
}

const ICONS: Record<string, string> = {
  '01d': clear_icon,
  '01n': clear_icon,
  '02d': cloud_icon,
  '02n': cloud_icon,
  '03d': cloud_icon,
  '03n': cloud_icon,
  '04d': drizzle_icon,
  '04n': drizzle_icon,
  '09d': rain_icon,
  '09n': rain_icon,
  '10d': rain_icon,
  '10n': rain_icon,
  '13d': snow_icon,
  '13n': snow_icon,
}

export const Weather = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const search = async () => {
    const city = inputRef.current?.value?.trim()
    if (!city) {
      alert('Please enter a city name first.')
      inputRef.current?.focus()
      return
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_API_KEY}`

      const response = await fetch(url)
      const data = await response.json()

      if (!response.ok) {
        alert(data.message)
        return
      }

      const icon = ICONS[data.weather?.[0]?.icon] || clear_icon

      setWeatherData({
        humidity: data.main.humidity,
        wind_speed: data.wind.speed,
        temprature: Math.floor(data.main.temp),
        location: data.name,
        icon,
      })
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='weather'>
      <div className='search-bar'>
        <input
          ref={inputRef}
          type='text'
          autoFocus
          placeholder='Search'
          onKeyDown={e => {
            if (e.key === 'Enter') {
              search()
            }
          }}
        />
        <img src={search_icon} alt='Search Icon' onClick={search} />
      </div>

      {weatherData && (
        <>
          <img
            src={weatherData.icon}
            alt='Weather Icon'
            className='weather-icon'
          />
          <p className='temprature'>{weatherData.temprature}°C</p>
          <p className='location'>{weatherData.location}</p>
          <div className='weather-data'>
            <div className='col'>
              <img src={humidity_icon} alt='Humidity Icon' />
              <div>
                <p>{weatherData.humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className='col'>
              <img src={wind_icon} alt='Wind Icon' />
              <div>
                <p>{weatherData.wind_speed} Km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
