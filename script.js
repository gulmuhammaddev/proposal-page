
function nextStep(stepNumber) {
    
    const currentStep = document.querySelector('.step.active');
    
    
    const nextStepDiv = document.getElementById('step' + stepNumber);

    if (nextStepDiv) {
        
        currentStep.classList.remove('active');
        
        nextStepDiv.classList.add('active');
    }

    
    if (stepNumber === 7) {
        confetti({
            particleCount: 200,
            spread: 80,
            origin: { y: 0.6 }
        });
    }
}


function runButton() {
    const noBtn = document.getElementById('noBtn');
    
    
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    
    const randomX = Math.random() * (screenWidth - 100);
    const randomY = Math.random() * (screenHeight - 50);

    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}