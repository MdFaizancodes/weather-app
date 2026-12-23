import "./style.css"
import {getWeather} from "./weather.js"



const celsiusBt=document.querySelector(".celsiusBt");
const fahrenheitBt=document.querySelector(".fahrenheitBt")
const form=document.querySelector(".searchItems");

form.addEventListener("submit",Weather)

celsiusBt.addEventListener("click",()=>{setUnit("C")})
fahrenheitBt.addEventListener("click",()=>{setUnit("F")})

let weatherData;

async function loadWeather(location) {
  try {
    weatherData = await getWeather(location);
    showWeather(weatherData);
  } catch (error) {
    alert("Couldn't get weather for that location");
  }
}

function Weather(event) {
  event.preventDefault();
  const location = document.querySelector("#place").value.trim();
  if (location) loadWeather(location);
}

loadWeather("malda,westbengal,india");


function showWeather(weatherData)
{
 
const dateTime=document.querySelector(".dateTime");

dateTime.textContent= weatherData.longDate;

const locationName=document.querySelector(".locationName");
 locationName.textContent=weatherData.resolvedAddress;

 const currentTempImg=document.querySelector(".currentTempImg");
 const iconType=weatherData.currentIcon;
 import(`./icons/weather/${iconType}.png`)
 .then((module)=>{
          currentTempImg.src=module.default
        })
.catch((error)=> console.error("Icon not found:", day.icon, error))
  
 const Condition=document.querySelector(".current-condition");
 Condition.textContent=weatherData.currentConditions;




const windSpeed=document.querySelector(".Wind-speed-value");
windSpeed.textContent=weatherData.currentWindSpeed+" km/h";

const humidity=document.querySelector(".Humidity-value");
humidity.textContent=weatherData.currentHumidity+" %";

const pressure=document.querySelector(".Pressure-value");
pressure.textContent=weatherData.currentPressure+" hPa";
const rainProbability=document.querySelector(".Rain-probability-value");
rainProbability.textContent=weatherData.currentPrecipprob +" %";
const sunrise=document.querySelector(".Sunrise-value");
sunrise.textContent=weatherData.currentSunrise;
const sunset=document.querySelector(".Sunset-value");
sunset.textContent=weatherData.currentSunset;

showCurrentTemp()
showCards();


}


let unit="C";
const temp = c=> unit==="C"?c:(c*9/5+32).toFixed(1);

function showCurrentTemp()
{
    const currentDayTemp=document.querySelector(".temp-today h1");

    currentDayTemp.textContent=temp(weatherData.currentTemp);

    const feelsLike=document.querySelector(".feelsLike");
    feelsLike.textContent="Feels like: "+temp(weatherData.currentFeelsLike)+"°";

    const currentDayTempMax= document.querySelector(".temp-max");
    currentDayTempMax.textContent="Max: "+temp(weatherData.currentDayMaxTemp)+"°";
    const currentDayTempMin=document.querySelector(".temp-min");
    currentDayTempMin.textContent="Min: "+temp(weatherData.currentDayMinTemp)+"°";
}

function setUnit(newUnit)
{
    if (!weatherData) return;
     unit=newUnit;
    celsiusBt.classList.toggle("active", unit=="C");
    fahrenheitBt.classList.toggle("active", unit=="F");
    showCurrentTemp() 
    showCards()
}

function showCards()
{
    
    
    const cards=weatherData.weekData.map((day,i)=>{
        const card=document.createElement("div");
        card.classList.add("card");
        
        const img=document.createElement("img");
        import(`./icons/weather/${day.icon}.png`)
        .then((module)=>{
          img.src=module.default
        })
        .catch((error)=> console.error("Icon not found:", day.icon, error))
  
        img.alt=day.conditions;

        card.append(createElement("p",weatherData.weekDays[i]),
        img,
        createElement("div",`Max: ${temp(day.tempmax)}° Min: ${temp(day.tempmin)}°` ),
        createElement("div",`Rain: ${day.precipprob}%`)
        )
        return card;
    })
    
    document.querySelector(".cardContainer").replaceChildren(...cards);
}

function createElement(tag,text)
{
    const element=document.createElement(tag);
    element.textContent=text;
    return element
}



