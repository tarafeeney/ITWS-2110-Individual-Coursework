jQuery(($) => {

    $.getJSON('https://api.openweathermap.org/data/2.5/weather?q=troy&appid=bae3ad30f731357015517b95df6647b7', (data) => {
        // created javaScipt "Date" objects to translate in the epoch dates that the API gives
        const sunrise = new Date(data.sys.sunrise * 1000);
        const sunset = new Date(data.sys.sunset * 1000);
    
        let out = `<h2> ${data.name} <br> </h2>`;
    
        // put the png into readable terms for html (so that it prints an image)
        out += `<img src ="https://openweathermap.org/img/wn/${data.weather[0].icon}.png">`;
    
        out += `<h4> ${Math.floor((data.main.temp * 9) / 5 - 459.67)} &#8457; <br> ${data.weather[0].description} </h4>`;
        out += `<h3> ${'Coordinates: '}${data.coord.lon}, ${data.coord.lat} <br>`;
        out += `Sunrise: ${sunrise.getHours()}:${sunrise.getMinutes()}:${sunrise.getSeconds()} AM <br>`;
        out += `Sunset: ${sunset.getHours() - 12}:${sunset.getMinutes()}:${sunset.getSeconds()} PM`;
        out += `<br> ${' Humidity: '}${data.main.humidity} </h3>`;
    
        // returns a div "data" to use in the html code
        $('#data').html(out);
      });
    
    // "$.getJSON" allows us to access the json that the API returns through using variable "data"
    $.getJSON('https://api.frankfurter.app/latest?amount=10&from=GBP&to=USD', (data2) => {
    let out = `<h2> Frankfurter<br> </h2>`;
    out+=`<h3>${'Amount: '}$, ${data2.amount}</h3>`;
    out+=`<h3>${'Base: '}$, ${data2.base}</h3>`;
    out+=`<h3>${'Date: '}$, ${data2.date}</h3>`;
    out+=`<h3>${'Rates AUD: '.toggleInfo()}$, ${data2.rates.AUD}</h3>`;
    out+=`<h3>${'Rates BGN: '.toggleInfo()}$, ${data2.rates.BGN}</h3>`;
    out+=`<h3>${'Rates BRL: '.toggleInfo()}$, ${data2.rates.BRL}</h3>`;
    out+=`<h3>${'Rates CAD: '.toggleInfo()}$, ${data2.rates.CAD}</h3>`;
    $('#data2').html(out);
});
});

function toggleInfo() {
    var data = document.getElementById(data2.rates.AUD);
    if (data.style.display === 'none' || data.style.display === '') {
        data.style.display = 'block';
    } else {
        data.style.display = 'none';
    }
}
function toggleInfo() {
    var data = document.getElementById(data2.rates.BGN);
    if (data.style.display === 'none' || data.style.display === '') {
        data.style.display = 'block';
    } else {
        data.style.display = 'none';
    }
}
function toggleInfo() {
    var data = document.getElementById(data2.rates.BRL);
    if (data.style.display === 'none' || data.style.display === '') {
        data.style.display = 'block';
    } else {
        data.style.display = 'none';
    }
}
function toggleInfo() {
    var data = document.getElementById(data2.rates.CAN);
    if (data.style.display === 'none' || data.style.display === '') {
        data.style.display = 'block';
    } else {
        data.style.display = 'none';
    }
}



