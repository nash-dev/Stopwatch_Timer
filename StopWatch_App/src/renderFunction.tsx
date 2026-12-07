/*
import 'bootstrap/dist/css/bootstrap.css';
import { fetchWeatherApi } from "openmeteo";
import './App';
import './App.css';

async function Coordin() {
    

//Code outside the App() function executes once not everytime the screen updates
//Variables created to store values of the current lat and long. Current not rendered from DOM or function App() return. Need to find solution for this 
let renderLat=0;
let renderLong=0;
//Interface created to set properties of Coordinates in latitude and longitude

//Meteo Weather APi code starts here.
//Parameters are set here with latitude, longitude and hourly with a 2 minute gap  change. Refer to Meteo Weather Api documentation for further customization  
const params = {
    latitude: renderLat,
    longitude: renderLong,
    hourly: "temperature_2m",
  };
//Meteo API url to get results. Tested with postman to confirm results render according to inputs. 
const url = "https://api.open-meteo.com/v1/forecast";
// DAILY MAX TEMPERATURES FIX LAT AND LONG FOR TIMEZONE IN AMERICA, UK LONDON, AFRICA AND NEW ZEALAND 
const url2 = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max&timezone=America%2FNew_York"
const url3 = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max&timezone=Europe%2FLondon"
const url4 = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max&timezone=Africa%2FCairo"
const url5 = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max&timezone=Pacific%2FAuckland"
const url6 = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=temperature_2m_max&timezone=Asia%2FSingapore"
//WIND SPEED AT 10M 
const url7 = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=wind_speed_10m_max"

// NEED TO ADJUST FOR THE CURRENT LOCATION WITH DIFFERENT TIMEZONE
// NEED TO UPDATE LAT AND LONG FOR AMERICA, UK, NEW ZEALAND  TO GIVE DAILY TEMPERATURE THROUGH THOSE 5 TIMEZONES



//fetchWeatherApi from imports 
const responses = await fetchWeatherApi(url, params);
// Process first location. Add a for-loop for multiple locations or weather models
const response = responses[0];
// Attributes for timezone and location
const utcOffsetSeconds = response.utcOffsetSeconds();
//Store hourly into a variable so hourly weather values stored
const hourly = response.hourly()!;
// Note: The order of weather variables in the URL query and the indices below need to match!
const weatherData = {
    hourly: {
        time: Array.from(
            { length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() }, 
            (_ , i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)
        ),
        temperature_2m: hourly.variables(0)!.valuesArray(),
    },
};


return(
    weatherData.hourly  
    );
}
*/