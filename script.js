validMoves = ["r", "p", "s"]


function userInput() {
    while (true) {
        userMove = prompt("Please Enter: 'R/P/S'").trim().split(" ")[0].toLowerCase()
        if (!validMoves.includes(userMove)) {
            console.log("User Move isn't recognized: R/P/S")
            continue
        }
        break
    }
    return userMove
}

function getComputerChoice() {
    computerMove = validMoves[Math.floor((Math.random() * 3))]
    return listMoves
}