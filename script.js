const input = document.querySelector('.input');
const btn = document.querySelector('.btn');
const icon = document.querySelector('.icon');
const temp = document.querySelector('.temp');
const city = document.querySelector('.city');
const humidity = document.querySelector('.humidity');
const wind = document.querySelector('.wind');



// const citys = prompt('enter your city');

btn.addEventListener('click', function () {
    const cityName = input.value;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}`;

    const getFacts = async () => {
        // console.log("getting data.....");
        let response = await fetch(url);
        //console.log(response);//json format
        let data = await response.json();
        // console.log(data);

        city.innerText = data.name;
        wind.innerText = `${data.wind.speed} km/h`;
        temp.innerText = `${(data.main.temp - 273.15).toFixed(0)}°c`;
        humidity.innerText = data.weather[0].main;

        const iconCode = data.weather[0].icon;

        // Adding the image to UI
        icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}@2x.png" />`;

    };
    getFacts();
});

