var ball1Size = 100
var ball4Size = 100
var ball4StepSize = 50
var isEnabled = false

function onBall1Click() {
	var elBall1 = document.querySelector('.ball1')

	ball1Size = ball1Size + 50
	if (ball1Size > 400) {
		ball1Size = 100
	}
	elBall1.innerText = ball1Size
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

	if (isEnabled) {
		elBall2.innerText = 'OFF'
		elBall2.style.backgroundColor = 'gray'
	} else {
		elBall2.innerText = 'ON'
		elBall2.style.backgroundColor = 'yellow'
	}
	isEnabled = !isEnabled
}

function onBall3Click() {
    if (!isEnabled) return

	var ballSize = prompt('Enter size')
	var elBall3 = document.querySelector('.ball3')

	if (ballSize > 600) {
		alert('Too big')
	} else {
		elBall3.style.width = ballSize + 'px'
		elBall3.style.height = ballSize + 'px'
	}
}

function onBall4Click() {
	var elBall4 = document.querySelector('.ball4')
    
    if (ball4Size === 400) {
        ball4StepSize = -50
    } else if (ball4Size === 100) {
        ball4StepSize = 50
    }
    
    ball4Size += ball4StepSize

    elBall4.style.width = ball4Size + 'px'
    elBall4.style.height = ball4Size + 'px'
}
