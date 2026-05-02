var dogImage = document.querySelector(".dog-image");
var dogButton = document.querySelector(".dog");

dogButton.addEventListener("mouseover", function () {
  fetch("https://dog.ceo/api/breeds/image/random")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      dogImage.src = data.message;
    })
    .catch(function (error) {
      console.log("Error fetching dog image:", error);
    });
});