const API_KEY = "65ac19caea06dfd46763ba25d23a87bc"

const API_URL = "https://api.openweathermap.org/data/2.5/weather"

const cityInput = document.getElementById("city-input")
const searchBtn = document.getElementById("search-btn")
const weatherDisplay = document.getElementById("weather-display")

searchBtn.addEventListener("click", function(){

const city = cityInput.value.trim()

if(!city){
showError("Please enter a city name")
return
}

getWeather(city)

})

cityInput.addEventListener("keypress", function(event){

if(event.key === "Enter"){
searchBtn.click()
}

})

function showLoading(){

weatherDisplay.innerHTML = `
<div class="loading">
<div class="spinner"></div>
<p>Loading weather...</p>
</div>
`

}

function showError(message){

weatherDisplay.innerHTML = `
<div class="error">
❌ ${message}
</div>
`

}

function displayWeather(data){

const html = `
<div class="weather-card">

<h2>${data.name}</h2>

<p>🌡 Temperature: ${data.main.temp} °C</p>

<p>🌤 Weather: ${data.weather[0].description}</p>

<p>💧 Humidity: ${data.main.humidity}%</p>

</div>
`

weatherDisplay.innerHTML = html

}

async function getWeather(city){

showLoading()

const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`

try{

const response = await axios.get(url)

displayWeather(response.data)

}
catch(error){

if(error.response && error.response.status === 404){
showError("City not found")
}
else{
showError("Something went wrong")
}

}

}