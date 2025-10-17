import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
      const [weatherInfo, setWeatherInfo] = useState({   
      city:"Delhi",
      feelsLike: 23.94,
      humidity:78,
      temp:23.5,
      tempMax:23.5,
      tempMin:23.5,
      weather:"light rain"
      });

      let updateInfo = (newInfo) => {
          setWeatherInfo(newInfo);
      }

    return (
        <div style={{ textAlign: "center" }}>
            <h1> Weather App by Delta </h1>
             <SearchBox updateInfo={updateInfo}/>
             <InfoBox info={weatherInfo}/>
        </div>
    );
}