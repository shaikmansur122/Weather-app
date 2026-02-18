import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import WeatherInfo from "./WeatherInfo";
import "./SearchBox.css";

export default function SearchBox() {

    let [city, setCity] = useState("");
    let [weatherInfo, setWeatherInfo] = useState(null);
    let [error, setError] = useState("");

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY =import.meta.env.VITE_API_KEY;

    let getWeatherInfo = async (cityName) => {
        try {
            let response = await fetch(
                `${API_URL}?q=${cityName}&appid=${API_KEY}&units=metric`
            );

            let jsonResponse = await response.json();

            // If API error
            if (!response.ok) {
                setError(jsonResponse.message);
                setWeatherInfo(null);
                return;
            }

            let result = {
                city: cityName,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                weather: jsonResponse.weather[0].description,
                icon: jsonResponse.weather[0].icon 
            };

            setWeatherInfo(result);
            setError("");

        } catch (err) {
            setError("Something went wrong");
            setWeatherInfo(null);
        }
    };

    let handleSubmit = (evt) => {
        evt.preventDefault();
        getWeatherInfo(city);
        setCity("");
    };

    return (
    <div className="AppContainer">

        <div className="Clouds"></div>

        <div className="MainCard">

            <h2 className="AppTitle">Weather App</h2>

            <form className="SearchForm" onSubmit={handleSubmit}>
                <TextField
                    label="Enter City"
                    variant="outlined"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    fullWidth
                />

                <Button
                    variant="contained"
                    type="submit"
                >
                    Search
                </Button>
            </form>

            {weatherInfo && <WeatherInfo info={weatherInfo} />}

        </div>
    </div>
);

}
