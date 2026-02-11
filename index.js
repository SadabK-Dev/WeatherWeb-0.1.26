const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".usr-inputBox");
const card = document.querySelector(".card");
const apiKey = "6e7a5280917da562e6793cad6b8df46b";

weatherForm.addEventListener("submit", async event=>{
  event.preventDefault();

  const city = cityInput.value;
  cityInput.value ="";
  
  if(city){
    try{
      const weatherData =  await getWeatherData(city);
      displayWeatherInfo(weatherData);
    }
    catch(error){
      throw new Error(error);
    }
  }
  else{
    // card.textContent = "";
    displayError("Couldn't found a city");
  }
})

async function getWeatherData(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  const response = await fetch(apiUrl);
  if(!response.ok){
    throw new Error(error);
  }
  return await response.json();

};

function displayWeatherInfo(data) {

  const {name: city,
        main:{humidity,temp,feels_like},
        weather:[{description,id}],
        wind:{speed}} = data;

card.textContent = "";

const newCity = document.createElement("h1");
const newTemp = document.createElement("p");
const newEmoji = document.createElement("h1");
const newconditon = document.createElement("p");
const newFeel = document.createElement("p");
const newSpeed = document.createElement("p");
const newHumidity = document.createElement("p");

newCity.textContent = city;
newCity.classList.add("cityCard");
newTemp.textContent = `${(temp-273.15).toFixed(1)}°C`;
newTemp.classList.add("tempCard");
newconditon.textContent = description,newEmoji;
newconditon.classList.add("conditionCard")
newEmoji.textContent = getWeatherEmoji(id);
newFeel.textContent = `Feels: ${(feels_like-273.15).toFixed(1)}`;
newSpeed.classList.add("feelsCard");
newHumidity.textContent = `Humidity: ${humidity}%`;
newHumidity.classList.add("humidityCard")
newFeel.classList.add("windCard");
newSpeed.textContent = `${speed} Km/h`;


card.style.display = "flex";

card.appendChild(newCity);
card.appendChild(newTemp);
card.appendChild(newconditon);
card.appendChild(newFeel);
card.appendChild(newHumidity);
card.appendChild(newSpeed);


};

function getWeatherEmoji(weatherId) {
  const id = weatherId;
  return "🚮";
};
function displayError(message) {
    const errorDsiplay = document.createElement("p");
    errorDsiplay.textContent = message;
    card.style.display = "block";
    card.classList.add("card");
    card.appendChild(errorDsiplay);
};