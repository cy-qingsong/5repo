function getGeolocation() {
  const output = document.getElementById("geolocation");

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showGeolocation, showError);
  } else {
    output.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function showGeolocation(position) {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;

  document.getElementById("geolocation").innerHTML =
    "Latitude: " + latitude + "<br>Longitude: " + longitude;
}

function showError(error) {
  const output = document.getElementById("geolocation");
  switch (error.code) {
    case error.PERMISSION_DENIED:
      output.innerHTML = "User denied the request for Geolocation.";
      break;
    case error.POSITION_UNAVAILABLE:
      output.innerHTML = "Location information is unavailable.";
      break;
    case error.TIMEOUT:
      output.innerHTML = "The request to get user location timed out.";
      break;
    case error.UNKNOWN_ERROR:
      output.innerHTML = "An unknown error occurred.";
      break;
  }
}