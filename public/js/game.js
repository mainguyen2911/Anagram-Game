var start = false;
var task = "";
var responses = [];
var answers = [];
var checks = [];
var maxScore = 0;
var personalScore = 0;
var message = "";
var timeLeft = 30;

$(document).ready(function(){

    //Function to start a new game
    async function startGame(){
        if (!start) {
            start = true;
            resetFields();
            resetFrontEnd();

            try {
                const data = await $.get("/newgame");
                
                task = data.task;
                answers = data.words;
                maxScore = calculateMaxScore();

                $("#game-content").show();
                $("h1").text(`Your word is "${task}".`);
                
                startTimer();

            } catch (error) {
                console.log("Failed to load game data: " + error.message);
            }

        }
    }

    //function to stop game
    function stopGame(){
        if (start) {
            start = false;
            $("#game-content").hide();
            
            //store the player's response in array
            responses = $("#game-response").val().trim().toLowerCase().split(/\s+/);
            responses.forEach(element => {
                checks.push(answers.includes(element));
                personalScore = personalScore + answers.includes(element);
            });
            
            message = gameFeedback();
            $("#game-message").html(`<p>For the word "${task}", your score is: ${personalScore}/${maxScore}.</p> <p>${message}</p>`);
            $("#game-result").show();
        }
    }

    //function to reset all fields for a new game
    function resetFields(){
        task = "";
        responses = [];
        answers = [];
        checks = [];
        maxScore = 0;
        personalScore = 0;
        message = "";
        timeLeft = 30;
    }

    //function to reset front-end's elements
    function resetFrontEnd(){
        $("#game-start").hide();
        $("#timer").text(timeLeft);
        $("h1, #timer").removeClass("urgent");
        $("h1, timer").addClass("neutral");
        $("h1").text("Preparing...")
        $("#game-response").val("");
        $("#game-result").hide();
    }

    //function to start countdown
    function startTimer(){
        $("#game-timer").show();
        var timer = setInterval(function() {
            timeLeft--;
            $("#timer").text(timeLeft);

            //if there are 5 seconds left, change the timer text to red
            if (timeLeft == 5){
                $("#timer").removeClass("neutral");
                $("#timer").addClass("urgent");
            }

            //if countdown is done, warn the user that time's up and call function to stop game
            if (timeLeft <= 0){
                clearInterval(timer);
                $("h1").text("Time's up!");
                $("h1").removeClass("neutral");
                $("h1").addClass("urgent");
                $("#game-timer").hide();
                stopGame();
            }
        }, 1000);
    }

    //function to calculate the maximum score for a task depening on the number of answers provided by API
    function calculateMaxScore(){
        if (answers.length < 5) {
            return answers.length;
        } else {
            return 5;
        }
    }

    //function to return feedback based on personal score and maximum score
    function gameFeedback(){
        if (personalScore > maxScore){
            return "Wow! You're better than me!";
        } else if (personalScore === maxScore) {
            return "Your answers match mine perfectly.";
        } else if (personalScore < maxScore && personalScore > 0){
            return "Honestly, you can do better.";
        } else {
            return "Are you okay...?";
        }
    }

    //jquery call function to start game when buttons are clicked
    $("#start-btn").on("click", function() {
        startGame();
    });

    $("#restart-btn").on("click", function() {
        startGame();
    })
});
