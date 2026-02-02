let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

function play(index) {
    if (board[index] === "" && !gameOver) {
        board[index] = currentPlayer;
        document.getElementsByTagName("button")[index].innerText = currentPlayer;

        if (checkWinner()) {
            document.getElementById("message").innerText =
                currentPlayer + " wins!";
            gameOver = true;
        } else if (!board.includes("")) {
            document.getElementById("message").innerText = "Draw!";
            gameOver = true;
        } else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
        }
    }
}

function checkWinner() {
    let winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];

    for (let pattern of winPatterns) {
        let [a, b, c] = pattern;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return true;
        }
    }
    return false;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameOver = false;
    currentPlayer = "X";
    document.getElementById("message").innerText = "";

    let buttons = document.getElementsByTagName("button");
    for (let i = 0; i < 9; i++) {
        buttons[i].innerText = "";
    }
}
