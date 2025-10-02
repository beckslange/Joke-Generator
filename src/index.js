let apiKey = "tfo33b89af42954f2d60430a801e1b3c";

// Base API URL
let apiURL = "https://api.shecodes.io/ai/v1/generate";

let button = document.querySelector("#joke-button");
let jokeDiv = document.querySelector("#joke");

function getJoke() {
  let prompt = "Tell me a funny, and short joke";
  let context = "Keep it light, simple, and suitable for all ages";

  axios
    .get(
      `${apiURL}?prompt=${encodeURIComponent(
        prompt
      )}&context=${encodeURIComponent(context)}&key=${apiKey}`
    )
    .then((response) => {
      let joke = response.data.answer;

      jokeDiv.innerHTML = "";

      let typewriter = new Typewriter(jokeDiv, {
        loop: false,
        delay: 40,
      });

      typewriter.typeString(joke).start();
    })
    .catch((error) => {
      console.error("Error fetching joke:", error);
      jokeDiv.innerHTML = "⚠️ Oops! Couldn't load a joke right now.";
    });
}

button.addEventListener("click", getJoke);
