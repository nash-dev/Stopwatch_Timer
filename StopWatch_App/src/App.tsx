import { fetchWeatherApi } from "openmeteo";
import { useEffect, useState } from 'react';
import './App.css';
//import './renderFunction';
//Code outside the App() function executes once not everytime the screen updates
//Variables created to store values of the current lat and long. Current not rendered from DOM or function App() return. Need to find solution for this 
let renderLat=0;
let renderLong=0;


//Interface created to set properties of Coordinates in latitude and longitude
interface Coordinates {
  latitude: number;
  longitude: number;
}
//Meteo Weather APi code starts here.
//Parameters are set here with latitude, longitude and hourly with a 2 minute gap  change. Refer to Meteo Weather Api documentation for further customization  
async function getWeather(renderLat:number,renderLong:number){ 
  const params = {
	latitude: renderLat,
	longitude: renderLong,
	hourly: "temperature_2m",
  };
  /*
  const delay=(url:string,t:number)=>{
    return new Promise(resolve => setTimeout(resolve, t))
  }*/
//Meteo API url to get results. Tested with postman to confirm results render according to inputs. 
const url = "https://api.open-meteo.com/v1/forecast";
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
return weatherData;
}
//App() function is the main container for your user interface.
//Code inside the App function runs everytime the screen updates
export function App() {
  //Current state of counter set  in count and then setter in setCount
  const [count, setCount] = useState(0)
  //Current state of seconds and set in setTotalSeconds 
  const [seconds, setTotalSeconds ] = useState(0)
  //Current state isRunning and the setIsRunning set to false initially 
  const [isRunning, setIsRunning] = useState(false)
  //Hours is set based on the seconds current state values with a Math function to output result based on seconds
  const hours = Math.max(0, Math.floor(seconds / 3600));
  //Minutes is set based on the seconds current state values with a Math function to output result based on seconds
  const minutes = Math.max(0,Math.floor((seconds % 3600) / 60));
  //Displays the seconds by storing in a variable secondsDisplays
  const secondsDisplay = Math.max(0, seconds % 60);
  //Current state of lap in seconds stored in clickedLap, and then setClickedLap sets the value of laps
  const [clickedLap, setClickedLap] = useState<number | null>(null);
  //Current state of lap stored in minutes with variable clickedLap, and then setClickedLap sets the value of minutes per laps
  const [clickLapMinute, setClickedLapMinute] = useState<number | null>(null);
  //Current state of lap stored in Hours with variable clickLapHour, and then setClickedLapHour sets the value of minutes per laps
  const [clickLapHour, setClickedLapHour] = useState<number | null>(null);
  const [temperature, setTemperature] = useState<number | null>(null);
  //Use effect used to setInterval to 1 second and increments from the 1 second and store in setTotalSeconds 
  useEffect(() => {
    let interval;
    if (isRunning==true) {
      interval = setInterval(() => {
        setTotalSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    }
    return () => clearInterval(interval!);
    },[isRunning]
  );
  //Handle the start of the time as sets to true
  const handleStart = () => {
    setIsRunning(true);
  };
  //Handles the stop of the timer sets to false and then zeros the timer
  const handleStop = () => {
    setIsRunning(false);
    setTotalSeconds(0);
    hours != 0;
    minutes != 0;
    setCount(0);
  };
  //Pauses the timer and keep value of timer in same position
  const handlePause = () => {
    setIsRunning(false);
    //setIsPaused(true);
  }
  //Resumes the timer to continue to iterate
  const handleResume = () => {
    handleStart();
  };
  //Resets the timer to zero 
  const handleReset = () => {
    setIsRunning(false);
    setTotalSeconds(0);
    setCount(0);
  } 
  //Creates a lap for the timer by incrementing by one
  const handleLap = () => {
    setCount((count) => count + 1);  
    setClickedLap(secondsDisplay);  
    setClickedLapMinute(minutes);
    setClickedLapHour(hours);
  }
  // Sets coordinates in variable and uses state of the Coordinates Interface
  const [coords, setCoords] = useState<Coordinates | null>(null);
  //This line is not required though need for testing for updating current location
  useEffect(() => {
    setCoords;
  });
  //delay function to delay the async call
/*
 useEffect(() => {

      let interval2 = 0;
    if(temperature != null)
      interval2 = setInterval(() =>{
    setTemperature((p) => p);
    },1000);
      return () => clearInterval(interval2!);
    },[temperature]
  );
  */


  //Gets the current location from the user via navigator.geolocation and setTemperature from meteo api
  const getLocation = () => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position: GeolocationPosition) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        setCoords({ latitude, longitude });
        console.error("");
        setTemperature(null);
        try {
          const weatherData = await getWeather(latitude, longitude);
          const firstTemp = weatherData.hourly.temperature_2m?.[0];
          if (firstTemp !== undefined) {
            setTemperature(firstTemp);
          }
        } catch (err) {
          console.error("Unable to retrieve weather data.");
        }
      },
      (err) => {
        console.error(err.message);
      }
    );
  };
  // Clean function to clean the getlocation function 
  useEffect(()=>{
  getLocation();
  }),[];
  
  //Store the current coordinates in a variable renderLat and renderLong
  renderLat == coords?.latitude;
  renderLong == coords?.longitude;


  const [stableTemperature, setTemperatureStable] = useState<number| null>(null);
  const onClickButtonforStableTemperature = () => {
    if(temperature!==0){
      setTemperatureStable(temperature);
    }
    else{
      setTemperatureStable(0);
    }
  }
  return (
    <>
      <section id="center">
        <div className="border border-primary">
        <div className="Container" >
        
    <header>
          <h3 className='counter'>Timer Application</h3>
    </header>
        <div className='counter'>
          <colgroup>
          <button type="button" className='counter' onClick={()=>{handleLap()}}>Lap Number {count}</button>
            <button type="button" className='counter' onClick={handleStart}>Start</button>
            <button type="button" className='counter' onClick={handleResume}>Resume</button>
            <button type="button" className='counter' onClick={handlePause}>Pause</button>
            <button type="button" className='counter' onClick={handleReset}>Reset</button>
            <button type="button" className='counter' onClick={handleStop}>Stop</button>
            <button type="button" className='counter' onClick={getLocation}>Get Current Location</button>
            <button type="button" className='counter' onClick={onClickButtonforStableTemperature}>Get Temperature</button>
                            
                            <br></br>
                <br></br>
                
            <div className='circle'></div>
          <div className='circle-inner'>
          <span>Timer is<br/> {hours}:{minutes}:{secondsDisplay}<br></br></span>
          </div>
          <br></br>
          <br></br>
          <br></br>
          
 

            <label id="latId" data-user-id="latId">Latitude {coords?.latitude}   </label>
            <>   </>
            <label id="longId">{coords?.longitude}   Longitude</label>
            <br></br>
                          <p>"Current Temperature Hourly Update:"</p>
          {stableTemperature !== null && (
              <p>Forecast Temperature: {Math.round(stableTemperature *100)/100}°C</p>
            )}
          


          {temperature !== null && (
              <p hidden={true}>Forecast Temperature: {Math.fround(temperature)}°C</p>
            )}
          <ul>
            {clickedLap !== null && clickedLap !==undefined && clickLapMinute !== null && clickLapMinute !==undefined&&
            clickLapHour !== null && clickLapHour!==undefined&&(
            <li>
                <p></p>
                <p></p>
                <p></p>
                <br></br>
                <br></br>
                <br></br>
                <br></br>
                <br></br>
                <br></br>
                <br></br>
                <p>Last Lap</p>
                <p>{String(clickLapHour)} Hour/s :{String(clickLapMinute)} Minute/s :{String(clickedLap)} Second/s</p>
                
                
            </li>
            )}
          </ul>
        
          </colgroup>
        </div>
        </div>
        </div>
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
);}
export default App

