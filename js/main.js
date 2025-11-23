var ball1Size = 100

var ball4Size = 100
var ball4StepSize = 50

var isEnabled = false

var clickCount1 = 0
var clickCount2 = 0
var clickCount3 = 0
var clickCount4 = 0

function onBall1Click() {
    if (!isEnabled) return

	var elBall1 = document.querySelector('.ball1')
	var elBall1Text = document.querySelector('.ball1 .ball-text')

    clickCount1++
    updateClickCount(elBall1, clickCount1)

	ball1Size = ball1Size + 50
	if (ball1Size > 400) {
		ball1Size = 100
	}
	elBall1Text.innerText = ball1Size
	elBall1.style.width = ball1Size + 'px'
	elBall1.style.height = ball1Size + 'px'

	if (ball1Size === 250) {
		elBall1.style.color = 'orange'
	} else {
		elBall1.style.color = 'black'
	}

	if (ball1Size === 400) {
		elBall1.style.backgroundColor = 'red'
	} else {
		elBall1.style.backgroundColor = 'yellow'
	}
}

function onBall2Click() {
	var elBall2 = document.querySelector('.ball2')
	var elBall2Text = document.querySelector('.ball2 .ball-text')

    clickCount2++
    updateClickCount(elBall2, clickCount2)    

    if (isEnabled) {
        elBall2.style.backgroundColor = 'gray'
		elBall2Text.innerText = 'OFF'
	} else {
        elBall2.style.backgroundColor = 'yellow'
		elBall2Text.innerText = 'ON'
	}
	isEnabled = !isEnabled
}

function onBall3Click() {
    if (!isEnabled) return

    var elBall3 = document.querySelector('.ball3')
	var ballSize = +prompt('Enter size')

    clickCount3++
    updateClickCount(elBall3, clickCount3)    

    if (!ballSize || isNaN(ballSize)) {
        alert('Bad input')
        return
    }    
    
	if (ballSize > 600) {
		ballSize = 600
	} else if (ballSize < 100) {
		ballSize = 100
    }

    elBall3.style.width = ballSize + 'px'
    elBall3.style.height = ballSize + 'px'
}

function onBall4Click() {
    if (!isEnabled) return

	var elBall4 = document.querySelector('.ball4')

    clickCount4++
    updateClickCount(elBall4, clickCount4)    
    
    if (ball4Size >= 400 || ball4Size < 100) {
        ball4StepSize *= -1
    }
    
    ball4Size += ball4StepSize

    elBall4.style.width = ball4Size + 'px'
    elBall4.style.height = ball4Size + 'px'
    
    if (ball4StepSize > 0) {
        elBall4.style.backgroundColor = 'green'
    } else {
        elBall4.style.backgroundColor = 'purple'
    }
}

function updateClickCount(elBall, val) {
    var elClickCount = elBall.querySelector('.click-count')
    elClickCount.innerText = val
}

function onSetStepSize() {
    const elStepSize = document.querySelector('.step-size')
    const stepSize = +prompt('Enter step size')

    if (!stepSize || stepSize < 0 || isNaN(stepSize)) {
        alert('Bad input')
        return
    }    
    elStepSize.innerText = stepSize
    ball4StepSize = stepSize
}