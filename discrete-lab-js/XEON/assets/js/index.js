// 
// References
// 

const avatar = document.getElementById('avatar')
const lemon = document.getElementById('lemon')
const bomb = document.getElementById('bomb')
const workspace = document.getElementById('screen')
const resetButton = document.getElementById('resetGame')
const scoreLayout = document.getElementById('scoreLayout')
const modal = document.getElementById('modal')
const gameOM = document.getElementById('game-over-message')

const span = document.getElementsByClassName("close")[0]


let workspaceHeight = (screen.height / 8) * 5

let controller = 0 // 1 => Left, 2 => Right, 3 => Up, 4 => Down, 0 => Off
let score = 0

let index_top = 50
let index_left = 50

//
// Functions
//

const heightChanger = () => {
    document.getElementById('screen').style.height = workspaceHeight + 'px'
    workspaceHeight = (screen.height / 8) * 5
}

const elementsOverlap = (el1, el2) => {
    const domRect1 = el1.getBoundingClientRect()
    const domRect2 = el2.getBoundingClientRect()

    return !(
        domRect1.top > domRect2.bottom ||
        domRect1.right < domRect2.left ||
        domRect1.bottom < domRect2.top ||
        domRect1.left > domRect2.right
    )
}

const randomize = (min, max) => {
    return Math.floor(Math.random() * (max - min)) + min
}

const lemonChangePosition = () => {

    lx = workspace.offsetWidth - 40
    lx = randomize(10, lx)

    ly = workspaceHeight - 40
    ly = randomize(10, ly)

    lemon.style.left = lx + 'px'
    lemon.style.top = ly + 'px'

    bombChangePosition(lx, ly)
}

const bombChangePosition = (lx, ly) => {

    s = randomize(40, 100)

    bx = workspace.offsetWidth - s
    by = workspaceHeight - s

    if (lx <= (bx / 2))
        bx = randomize(lx + 10, bx)
    else
        bx = randomize(10, bx)

    if (ly <= (by / 2))
        by = randomize(ly + 10, by)
    else
        by = randomize(10, by)

    bomb.style.left = bx + 'px'
    bomb.style.top = by + 'px'

    bomb.style.width = s + 'px'
    bomb.style.height = s + 'px'
}

const updateScore = (value) => {
    document.getElementById('score').innerText = value
}

const gameOver = (message = '') => {
    scoreLayout.style.color = '#e82430'
    gameOM.innerText = message
    modal.style.display = 'block'
}

const loop = (restart = false) => {

    if (restart) clearInterval(process)

    const process = setInterval(() => {

        if (controller === 1) index_left -= 10

        if (controller === 2) index_left += 10

        if (controller === 3) index_top -= 10

        if (controller === 4) index_top += 10

        if ((index_left < 1 || index_left >= workspace.offsetWidth - 40) || (index_top < 1 || index_top >= workspaceHeight - 40)) {
            clearInterval(process)
            gameOver('You hit the wall, be more careful')
        }

        if (elementsOverlap(avatar, bomb)) {
            clearInterval(process)
            gameOver('You hit a cube bomb, be more careful next time')
        }

        if (elementsOverlap(avatar, lemon)) {
            lemonChangePosition()

            score++
            updateScore(score)

            clearInterval(process)
            loop()
        }

        avatar.style.top = (index_top + 'px')
        avatar.style.left = (index_left + 'px')

    }, 60 - (score > 50 ? 50 : score))
}

const reset = (method = false) => {
    heightChanger()

    modal.style.display = 'none'
    scoreLayout.style.color = 'whitesmoke'

    index_top = 50
    index_left = 50
    controller = 0

    score = 0
    updateScore(score)

    lemonChangePosition()
    loop(method)
}

//
// Initialize
//

heightChanger()
lemonChangePosition()
loop()

//
// Events
//

addEventListener('resize', () => heightChanger())

addEventListener('keydown', event => {

    switch (event.key) {
        case 'ArrowLeft':
        case 'a':
            controller = 1
            break

        case 'ArrowRight':
        case 'd':
            controller = 2
            break

        case 'ArrowUp':
        case 'w':
            controller = 3
            break

        case 'ArrowDown':
        case 's':
            controller = 4
            break
    }
})

resetButton.addEventListener('click', () => reset(true))
span.addEventListener('click', () => reset(false))

addEventListener('click', event => {
    if (event.target == modal) reset(false)
})
