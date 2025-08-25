// 
// References
//

let allowSelect = true

let yScore = 0
let cScore = 0

//
// Functions
//

const getID = id => {
    return document.getElementById(id)
}

const getClass = className => {
    return document.getElementsByClassName(className)
}


// add class

const addClassById = (id, property) => {
    getID(id).classList.add(property)
}

const addClassByClass = (className, property) => {
    Array.from(getClass(className)).forEach(element => {
        element.classList.add(property)
    })
}


// remove class

const removeClassById = (id, property) => {
    getID(id).classList.remove(property)
}

const removeClassByClass = (className, property) => {
    Array.from(getClass(className)).forEach(element => {
        element.classList.remove(property)
    })
}

/*
 * Arbitration main

 This function returns three states :

  *  1 => you win
  *  0 => you and computer are tied
  * -1 => you lost

*/

const arbitration = (you, computer) => {
    if (you === computer) return 0

    if ((you === 'Rock' && computer === 'Scissors')
        || (you === 'Paper' && computer === 'Rock')
        || (you === 'Scissors' && computer === 'Paper')) return 1

    if ((you === 'Rock' && computer === 'Paper')
        || (you === 'Paper' && computer === 'Scissors')
        || (you === 'Scissors' && computer === 'Rock')) return -1
}

// computer selection

const computerSelection = () => {
    let modes = ['Rock', 'Paper', 'Scissors']
    return modes[Math.round(Math.random() * 2)]
}

//
// Main
//

const process = selection => {

    let cose = computerSelection()

    switch (arbitration(selection, cose)) {
        case 0:
            addClassById('you-box', 'equal')
            addClassById('computer-box', 'equal')
            break

        case 1:
            addClassById('you-box', 'winner')
            addClassById('computer-box', 'losser')
            yScore++
            break
    
        case -1:
            addClassById('you-box', 'losser')
            addClassById('computer-box', 'winner')
            cScore++
            break
    }

    getID('you-sel').innerText = selection
    getID('computer-sel').innerText = cose

    getID('you-score').innerText = yScore
    getID('computer-score').innerText = cScore
}

const main = button => {
    allowSelect = false

    button.classList.add('selected')
    addClassByClass('selBox', 'disable')

    process(button.innerText)

    setTimeout(() => {
        button.classList.remove('selected')
        removeClassByClass('selBox', 'disable')

        let modes = ['equal', 'losser', 'winner']

        modes.forEach(mode => {
            removeClassById('you-box', mode)
            removeClassById('computer-box', mode)
        })

        allowSelect = true

    }, 2000)
}

//
// Events
//

Array.from(getClass('selBox')).forEach(button => {
    button.addEventListener('click', () => {
        if (allowSelect) main(button)
    })
})
