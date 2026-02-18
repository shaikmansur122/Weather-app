import "./WeatherInfo.css";

export default function WeatherInfo({ info }) {

    if (!info) return null;

    const iconUrl = `https://openweathermap.org/img/wn/${info.icon}@4x.png`;

    return (
        <div className="WeatherCardPro">

            <div className="WeatherTop">
                <h3>{info.city}</h3>
                <img src={iconUrl} alt="weather icon" />
            </div>

            <div className="WeatherTemp">
                {info.temp}°C
            </div>

            <div className="WeatherDesc">
                {info.weather}
            </div>

            <div className="WeatherDetails">
                <div>
                    <span>Feels Like</span>
                    <p>{info.feelsLike}°C</p>
                </div>
                <div>
                    <span>Humidity</span>
                    <p>{info.humidity}%</p>
                </div>
                <div>
                    <span>Min / Max</span>
                    <p>{info.tempMin}° / {info.tempMax}°</p>
                </div>
            </div>

        </div>
    );
}
