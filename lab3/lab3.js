//defines '$'
jQuery(($) => {
    // "$.getJSON" allows us to access the json that the API returns through using variable "data"
    $.getJSON('https://api.openweathermap.org/data/2.5/weather?q=troy&appid=bae3ad30f731357015517b95df6647b7', (data) => {
      // created javaScipt "Date" objects to translate in the epoch dates that the API gives
      const sunrise = new Date(data.sys.sunrise * 1000);
      const sunset = new Date(data.sys.sunset * 1000);
  
      let out = `<h2>${data.name}<br></h2>`;
  
      // put the png into readable terms for html (so that it prints an image)
      out += `<img src ="https://openweathermap.org/img/wn/${data.weather[0].icon}.png">`;
  
      out += `<h4>${data.weather[0].description}</h4>`;
      out += `<h3>${'Longitude:'}${data.coord.lon}<br> Latitude: ${data.coord.lat}<br>`;
      out += `Sunrise: ${sunrise.getHours()}:${sunrise.getMinutes()}:${sunrise.getSeconds()} AM<br>`;
      out += `Sunset: ${sunset.getHours() - 12}:${sunset.getMinutes()}:${sunset.getSeconds()} PM`;
      out += `<br>${' Humidity: '}${data.main.humidity}</h3>`;
  
      // returns a div "data" to use in the html code
      $('#data').html(out);
    });
  
    // "$.getJSON" allows us to access the json that the API returns through using variable "data2"
    $.getJSON('https://api.songof.today/v2/today', (data2) => {
      let out = `<h2>${'Music of the Day'}</h2>`;
      out += `<img src ="${data2.thumbnail}">`; // put the img into readable terms for html
      out += `<h4>${data2.date}</h4>`;
      out += `<h3> "${data2.title}" by ${data2.artist}<br></h3>`;
      
      // made the spotify linkinto a hyperlink for stylistic purposes
      out += `${'<h3><a href ="'}${data2.url}">Link to Spotify</a></h3>`;
  
      // returns a div "data2" to use in the html code
      $('#data2').html(out);
    });
  });