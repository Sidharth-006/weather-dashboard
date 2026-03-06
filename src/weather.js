const API_KEY = "fbd25d50d993af02e71a1253156dda42";

const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("icon");

const windBox = document.getElementById("windBox");
const humidityBox = document.getElementById("humidityBox");
const pressureBox = document.getElementById("pressureBox");
const visibilityBox = document.getElementById("visibilityBox");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const hourly = document.getElementById("hourly");

const error = document.getElementById("error");

export async function getWeather(city){

try{

const res = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

if(!res.ok) throw new Error("City not found");

const data = await res.json();

cityName.textContent = data.name;
temp.textContent = Math.round(data.main.temp)+"°C";
condition.textContent = data.weather[0].main;

humidity.textContent = data.main.humidity;
wind.textContent = data.wind.speed;

icon.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

windBox.textContent = data.wind.speed+" km/h";
humidityBox.textContent = data.main.humidity+"%";
pressureBox.textContent = data.main.pressure+" hPa";
visibilityBox.textContent = data.visibility+" m";

sunrise.textContent =
new Date(data.sys.sunrise*1000).toLocaleTimeString();

sunset.textContent =
new Date(data.sys.sunset*1000).toLocaleTimeString();

loadHourly(city);

}catch(err){

error.textContent = err.message;

}

}


async function loadHourly(city){

const res = await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
);

const data = await res.json();

hourly.innerHTML="";

data.list.slice(0,6).forEach(item=>{

const div=document.createElement("div");

div.className="hour";

div.innerHTML=`
<p>${item.dt_txt.split(" ")[1].slice(0,5)}</p>
<p>${Math.round(item.main.temp)}°C</p>
`;

hourly.appendChild(div);

});

}


export async function loadOtherCities(){

const cities=["London","Tokyo"];

for(let city of cities){

const res=await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

const data=await res.json();

document.getElementById(
city.toLowerCase()+"Temp"
).textContent=Math.round(data.main.temp)+"°C";

}

}