export async function getWeather(location){

    const response= await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(location)}?unitGroup=metric&elements=add:sunrise,add:sunset`)
    if (!response.ok) {
    throw new Error("Couldn't get weather for that location");
    }
    const data =await response.json(); 
    const longDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: data.timezone, 
    })
    const resolvedAddress=data.resolvedAddress;

    const currentTemp=data.currentConditions.temp;
    const currentFeelsLike=data.currentConditions.feelslike;;
    const currentIcon=data.currentConditions.icon;

    const currentConditions=data.currentConditions.conditions;
    const currentDayMaxTemp=data.days[0].tempmax;
    const currentDayMinTemp=data.days[0].tempmin;
    const currentWindSpeed=data.currentConditions.windspeed;
    const currentHumidity=data.currentConditions.humidity;
    const currentPressure=data.currentConditions.pressure;
    const currentPrecipprob=data.currentConditions.precipprob;
    const currentSunrise=data.currentConditions.sunrise;
    const currentSunset=data.currentConditions.sunset;
     let weekData=data.days.slice(1)
     let weekDays=weekData.map(element => {
    return new Date(`${element.datetime}T00:00`).toLocaleDateString("en-US",{
        weekday:"short",
        month:"short",
        day:"numeric"
    })
 });

    return {resolvedAddress,longDate,currentTemp,currentFeelsLike,currentIcon,currentConditions,currentDayMaxTemp,currentDayMinTemp,currentWindSpeed,currentHumidity,
        currentPressure,currentPrecipprob,currentSunrise,currentSunset,weekData,weekDays};
 

}


