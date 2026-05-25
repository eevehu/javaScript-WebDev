validMoves = ["r", "p", "s"]


function getPlayerChoice() {
    while (true) {
        userMove = prompt("Please Enter: 'R/P/S'").trim().split(" ")[0].toLowerCase()
        if (!validMoves.includes(userMove)) {
            console.log("User Move isn't recognized: R/P/S")
            continue
        }
        break
    }
    console.log("Player Choice: " + userMove)
    return userMove
}

function getComputerChoice() {
    computerMove = validMoves[Math.floor((Math.random() * 3))]
    console.log("Computer Choice: " + computerMove)
    return computerMove
}

function whoWon(player, computer) {
    if (player == computer) {
        return "Draw"
    }
    else if (player == "r" && computer != "p" 
          || player == "p" && computer != "s"
          || player == "s" && computer != "r") {
        return "Won"
    }
    else {
        return "Lost"
    }
}


for (i = 0; i < 100; i++) {
    player = getPlayerChoice()
    computer = getComputerChoice()
    alert(whoWon(player, computer))
}