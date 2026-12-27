fetch('https://api.jamendo.com/v3.0/tracks/?client_id=YOUR_CLIENT_ID&format=json&limit=5')
  .then(res => res.json())
  .then(data => {
    console.log(data.results[0].audio); // direct stream link
  });
