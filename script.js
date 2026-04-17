console.log("jai shree ram");


let foodPositionX = 16, foodPositionY = 20;  // Declare and set default food position.
let snakePositionX = 5, snakePositionY = 5;   // Declare and set default snake position.
let snakeVelosityX = 0, snakeVelosityY = 0;   // Declare and set default snake moving direction.
const snakeBody = [];   // array to store snake body position
let intervalId = 0;
let currentScore = 0;

const playSection = document.querySelector(".play-section");
const score = document.querySelector(".score");
const highScore = document.querySelector(".high-score");
const controls = document.querySelectorAll(".controls span");

score.innerText = `Score:${currentScore}`;  // Displaying current score which is 0 in starting
highScore.innerText = `High score:${localStorage.getItem("gameHighScore") || 0}`;   // Feaching and Displaying the highScore from localstorage( if highScore is not in local storage the display 0)


// Function to display game over and relode the page and reset highScore if needed.
const displayGameOver = () => {
    if ((localStorage.getItem("gameHighScore") || 0) < currentScore) {
        localStorage.setItem("gameHighScore", currentScore);
    }
    alert("Game Over. Click ok to Start Again...")
    clearInterval(intervalId);  // stop the interval when game end.
    location.reload();
    console.log("dobara start ho gya h")

}


// function to add setInterval on addFoodAndSnaketoDocument() function so snake can move continue in every 150 miliSecound. 
const continueSnakeMove = () => {
    intervalId = setInterval(addFoodAndSnaketoDocument, 150);
}


// Function to change the snake direction according to the keyBord button is clicked ( according to the passed object) 
   // and this function also stope the snake to move 180 degree.
const changeDirection = (event) => {
    let keyCode = event.code;

    if (keyCode == "ArrowUp" && snakeVelosityX != 1) {
        snakeVelosityX = -1;
        snakeVelosityY = 0;
    }
    else if (keyCode == "ArrowDown" && snakeVelosityX != -1) {
        snakeVelosityX = 1;
        snakeVelosityY = 0;
    }
    else if (keyCode == "ArrowLeft" && snakeVelosityY != 1) {
        snakeVelosityX = 0;
        snakeVelosityY = -1;
    }
    else if (keyCode == "ArrowRight" && snakeVelosityY != -1) {
        snakeVelosityX = 0;
        snakeVelosityY = 1;
    }
    else {
        console.log("you press Wrong key.")
    }

    addFoodAndSnaketoDocument();
}


// this Function add an event listener to document to handle key press on keyBord. and pass an object to changeDirection() function.
const keyPressEventHandler = () => {
    document.addEventListener("keydown", (e) => {
        changeDirection(e); // passing an object to changeDirection() function.
    })
}

//  function to change the food position randomely. 
const changeFoodPosition = () => {
    foodPositionX = Math.floor((Math.random() * 30) + 1);
    foodPositionY = Math.floor((Math.random() * 30) + 1);
}


// *********** Main Function ************
  // this is first function which call. this function add snake and food on the screen and store snake body and also mainpulate it.
const addFoodAndSnaketoDocument = () => {
    let html = `<div class="food" style="grid-area:${foodPositionX}/${foodPositionY}"></div>` // add food to the screen.

    snakePositionX += snakeVelosityX; // update the snake position according to the snakeVelosityX, snakeVelosityY every time.
    snakePositionY += snakeVelosityY; 

    // check if snake cross the screen line if yes the call displayGameOver() function and game will be over.
    if (snakePositionX <= 0 || snakePositionX > 30 || snakePositionY <= 0 || snakePositionY > 30) {
        displayGameOver();
    }

    // check if snake current position is equal to the food position. if yes then change the food position, update snake body, and increase score.
    if (snakePositionX === foodPositionX && snakePositionY === foodPositionY) {
        changeFoodPosition();
        snakeBody.push([foodPositionX, foodPositionY])  // push food position to snakeBody array.
        currentScore++;
        score.innerText = `Score:${currentScore}`;
        // console.log(snakeBody)
    }

    // update the snakeBody array on snake's every movement. ( and move every position one stape forword and remove (snakeBody.length - 1) position because this is the snake tal position which is alredy left the snake)
    for (i = snakeBody.length - 1; i > 0; i--) {
        snakeBody[i] = snakeBody[i - 1];
    }

    snakeBody[0] = [snakePositionX, snakePositionY]; // adding snake next position because snake is moving ( 0 indix show head of the snake)

    // Display snake full body on the screen one by one. from the snakeBody array.
    for (i = 0; i <= snakeBody.length - 1; i++) {
        html += `<div class="snake-head" style="grid-area:${snakeBody[i][0]}/${snakeBody[i][1]}"></div>`

        // Check if snakes current head position(indix 0) is present in snakebody array do not consider 0 indix if yes then gameOver and call displayGameOver() function. ( check if snake bite himself if yes the gameOver)
        if (i !== 0 && snakeBody[0][0] === snakeBody[i][0] && snakeBody[0][1] === snakeBody[i][1]) {
            displayGameOver();
        }
    }

    playSection.innerHTML = html; // add html variable value in HTML document so they can be displayed.
}
// ********** END **********


// adding event listner to kays(buttons)(tuch buttons) on the screen to make them work.
controls.forEach(key => {
    key.addEventListener("click", () => {
        changeDirection({ code: key.dataset.key }) // passing an object to changeDirection() function. ( that object only contain one key and value)
    })
})

changeFoodPosition();         // function calling to change food position
addFoodAndSnaketoDocument();  // addFoodAndSnaketoDocument() function calling to set snake and food fist time.
continueSnakeMove();          // calling this function to add setInterval() so snake can move continuly
keyPressEventHandler();       // function to handle tuch key.