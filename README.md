# Anagram Game
This is a Capstone Project for the online course [The Complete Full-Stack Web Development Bootcamp](https://www.udemy.com/course/the-complete-web-development-bootcamp/).

## Objectives
- Use a public API
- Create a website that follows client-server model using Node.js and Express for back-end server, and EJS and JQuery as the front-end

## Components
### Back-end server
File index.js stores codes on how the client side and server side communicate with each other.

Once the GET route is hit properly, the server will communicate with external API from [Shadify Anagram](https://shadify.yurace.pro/modules/anagram.html) to retrieve a word and a list of possible answers.

Knowledge applied:
- node.js
- express
- axios for API

### Front-end
File views/index.ejs stores html codes for the front site, public/styles/main.css stores codes for the styling, while file public/js/game.js stores codes for game's logics.

Knowledge applied:
- Basic HTML, CSS
- EJS
- Jquery and Javascript

## Demo
### Start game

Click on button "Start" will execute the GET request to the external API.

![Start Game](public/images/Start%20Game.png)

### Play game

Once the data is back from the external API, a word and a list of answers will be stored in variables within public/js/game.js. The word will be displayed on the screen, along with a timer counting down from 30, and a textarea element to type in your answer.

![Playing Game](public/images/Playing%20Game.png)

### End game

After the timer reaches 0, the textarea will disappear and final results are calculated in public/js/game.js

Limitation: the list of answers from Shadify does not include all possible words, thus the score might not be correct.

![End Game](public/images/End%20Game.png)