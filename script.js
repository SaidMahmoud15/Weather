const input = document.getElementById("weatherInput");
const message = document.getElementById("message");
const button = document.getElementById("changeBtn");
const img =["url('https://images.pexels.com/photos/1198507/pexels-photo-1198507.jpeg?_gl=1*nccale*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NTk4OTgkajM4JGwwJGgw')",
"url('https://images.pexels.com/photos/1250672/pexels-photo-1250672.jpeg?_gl=1*la1e0p*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NjAyMjAkajM3JGwwJGgw')",
"url('https://images.pexels.com/photos/7919/pexels-photo.jpg?_gl=1*uh7pk5*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NjAzMDMkajE1JGwwJGgw')"
];  

button.onclick = function () {
  const weather = input.value.trim().toLowerCase();

  switch (weather) {
    case "sunny":
      document.body.style.backgroundImage =
       img[0];
      message.textContent= "It's a bright and sunny day!";
      break;

    case "rainy":
      document.body.style.backgroundImage =
        img[1];
      message.textContent = "Don't forget your umbrella!";
      break;

    case "cloudy":
      document.body.style.backgroundImage =
        img[2]; 
      message.textContent = "A calm and cloudy day.";
      break;

    default:
      document.body.style.backgroundImage = "none";
      message.textContent = "Please enter sunny, rainy, or cloudy!";
  }
  input.value = "";
};
