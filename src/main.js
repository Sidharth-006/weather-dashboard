import "./style.css";
import { getWeather, loadOtherCities } from "./weather.js";

const btn = document.getElementById("searchBtn");
const input = document.getElementById("cityInput");

btn.addEventListener("click", () => {

const city = input.value.trim();

if(city){
getWeather(city);
}

});

loadOtherCities();