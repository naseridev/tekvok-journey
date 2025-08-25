//
// Initialize
//

let board = Array(9).fill(null)
let currentPlayer = 'X'

let yScore = 0
let cScore = 0

let message = ''

//
// Functions
//

const minimax = (board, mark) => {
    const availCellsIndexes = getAllEmptyCellsIndexes(board)

    if (checkIfWinnerFound(board, 'O')) {
        return { score: -1 }
    } else if (checkIfWinnerFound(board, 'X')) {
        return { score: 1 }
    } else if (availCellsIndexes.length === 0) {
        return { score: 0 }
    }

    const allTestPlayInfos = []

    for (let i = 0; i < availCellsIndexes.length; i++) {
        const currentTestPlayInfo = {}
        currentTestPlayInfo.index = availCellsIndexes[i]
        board[availCellsIndexes[i]] = mark

        if (mark === 'X') {
            const result = minimax(board, 'O')
            currentTestPlayInfo.score = result.score
        } else {
            const result = minimax(board, 'X')
            currentTestPlayInfo.score = result.score
        }

        board[availCellsIndexes[i]] = null
        allTestPlayInfos.push(currentTestPlayInfo)
    }

    let bestTestPlay = null

    if (mark === 'X') {
        let bestScore = -Infinity
        for (let i = 0; i < allTestPlayInfos.length; i++) {
            if (allTestPlayInfos[i].score > bestScore) {
                bestScore = allTestPlayInfos[i].score
                bestTestPlay = i
            }
        }
    } else {
        let bestScore = Infinity
        for (let i = 0; i < allTestPlayInfos.length; i++) {
            if (allTestPlayInfos[i].score < bestScore) {
                bestScore = allTestPlayInfos[i].score
                bestTestPlay = i
            }
        }
    }

    return allTestPlayInfos[bestTestPlay]
}

const checkIfWinnerFound = (board, mark) => {
    const winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ]

    for (let condition of winConditions) {
        if (board[condition[0]] === mark && board[condition[1]] === mark && board[condition[2]] === mark) {
            return true
        }
    }

    return false
}

const getAllEmptyCellsIndexes = (board) => {
    return board.reduce((indexes, cell, index) => {
        if (cell === null) {
            indexes.push(index)
        }
        return indexes
    }, [])
}

const checkForTie = (board) => {
    const allCellsFilled = board.every(cell => cell !== null)
    const noWinner = !checkIfWinnerFound(board, 'X') && !checkIfWinnerFound(board, 'O')

    return allCellsFilled && noWinner
}

const endGame = (state = 0) => {

    if (state === 0) {
        message = 'The game is a draw'
    }

    if (state === 1) {
        message = 'X is the winner'
        yScore++
    }

    if (state === -1) {
        message = 'O is the winner'
        cScore++
    }

    document.getElementById('you-score').innerText = yScore
    document.getElementById('com-score').innerText = cScore

    document.getElementById('message').innerText = message

    setTimeout(() => {
        for (let i = 0; i < board.length; i++) board[i] = null

        currentPlayer = 'X'
        document.querySelectorAll('.cell').forEach((cell) => { cell.textContent = '' })
        document.getElementById('message').innerText = null
    }, 4000)
}

//
// Events
//

document.querySelectorAll('.cell').forEach((cell, index) => {
    cell.addEventListener('click', () => {
        if (board[index] === null) {
            board[index] = currentPlayer
            cell.textContent = currentPlayer
            currentPlayer = currentPlayer === 'X' ? 'O' : 'X'

            if (checkForTie(board)) {
                endGame(0)
                return
            }

            if (currentPlayer === 'O') {
                const bestPlayInfo = minimax(board, 'O')
                board[bestPlayInfo.index] = 'O'
                document.querySelectorAll('.cell')[bestPlayInfo.index].textContent = 'O'
                currentPlayer = 'X'
            }

            if (checkIfWinnerFound(board, 'O')) {
                endGame(-1)
                return

            } else if (checkIfWinnerFound(board, 'X')) {
                endGame(1)
                return
            }
        }
    })
})
