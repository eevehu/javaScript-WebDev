function userInput() {
    validMoves = ["r", "p", "s"]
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


playerMove = userInput()