var ball1Size = 100
var ball4Size = 100
var ball4StepSize = 50

function onBall1Click() {
    var elBall1 = document.querySelector('.ball1')

    ball1Size = ball1Size + 50
    if (ball1Size > 400) {
        ball1Size = 100
    }
    elBall1.innerText = ball1Size
    elBall1.style.width = ball1Size + 'px'
    elBall1.style.height = ball1Size + 'px'

    if (ball1Size === 400) {
        elBall1.style.backgroundColor = 'red'
    } else {
        elBall1.style.backgroundColor = 'yellow'
    }
}

function onBall2Click() {
    var elBall2 = document.querySelector('.ball2')
    alert('Ball2')
}

function onBall3Click() {
    var elBall3 = document.querySelector('.ball3')
    alert('Ball3')
}

function onBall4Click() {
    var elBall4 = document.querySelector('.ball4')
    alert('Ball4')
}