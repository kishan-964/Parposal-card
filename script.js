
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebration = document.getElementById('celebration');
const sad = document.getElementById('sad');
const proposal = document.querySelector('.proposal');
const boySpeech = document.querySelector('.boy .speech-bubble');


yesBtn.addEventListener('click', () => {
   
    proposal.style.display = 'none';

    
    celebration.classList.remove('hidden');
    createConfetti();
});

noBtn.addEventListener('click', () => {
  
    proposal.style.display = 'none';

   
    sad.classList.remove('hidden');
    sad.innerHTML = `
        <h2>NO... 💔</h2>
        <p>But please be mine! I'll keep trying! 💕</p>
    `;

    
    setTimeout(() => {
        sad.classList.add('hidden');
        proposal.style.display = 'block';
        
        boySpeech.innerHTML = '<p>Will you marry me, my love? 💍</p>';
        startProposalLoop();
    }, 4000);

   
    noBtn.addEventListener('mouseenter', startMoving);
    noBtn.addEventListener('mouseleave', stopMoving);
});

function moveButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);

    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}

let moveInterval;
let angle = 0;

function startMoving() {
    moveInterval = setInterval(() => {
        moveInLoop();
    }, 50);
}

function stopMoving() {
    clearInterval(moveInterval);
    setTimeout(() => {
        startMoving();
    }, 500); 
}

function moveInLoop() {
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;
    
    const container = document.querySelector('.container');
    const containerRect = container.getBoundingClientRect();
    
    const centerX = containerRect.left + containerRect.width / 2;
    const centerY = containerRect.top + containerRect.height / 2;
    
    const radius = Math.min(containerRect.width, containerRect.height) * 0.3;
    
    const x = centerX + Math.cos(angle) * radius - btnWidth / 2;
    const y = centerY + Math.sin(angle) * radius - btnHeight / 2;
    
    const maxX = window.innerWidth - btnWidth;
    const maxY = window.innerHeight - btnHeight;
    
    const finalX = Math.max(0, Math.min(x, maxX));
    const finalY = Math.max(0, Math.min(y, maxY));
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = finalX + 'px';
    noBtn.style.top = finalY + 'px';
    
    angle += 0.1; 
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = Math.random() > 0.5 ? '🎉' : '💍';
        confetti.style.position = 'absolute';
        confetti.style.fontSize = Math.random() * 20 + 10 + 'px';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear infinite`;
        confetti.style.zIndex = '1000';

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        heart.style.animationDelay = index * 0.2 + 's';
    });

    proposal.style.opacity = '0';
    proposal.style.transform = 'translateY(20px)';
    proposal.style.transition = 'opacity 1s ease, transform 1s ease';

    setTimeout(() => {
        proposal.style.opacity = '1';
        proposal.style.transform = 'translateY(0)';
        
        startMoving();
    }, 500);

    startProposalLoop();
});

function startProposalLoop() {
    let loopCount = 0;
    const maxLoops = 5; 
    const messages = [
        "Will you marry me, my love? 💍",
        "Please be mine! 💕",
        "I can't stop thinking about you! 💖",
        "Say yes and make me the happiest! 💑",
        "My heart belongs to you! 💘"
    ];

    const loopInterval = setInterval(() => {
        if (loopCount >= maxLoops) {
            clearInterval(loopInterval);
            return;
        }

        boySpeech.innerHTML = `<p>${messages[loopCount % messages.length]}</p>`;

        boySpeech.style.animation = 'pulse 1s ease-in-out';

        setTimeout(() => {
            boySpeech.style.animation = '';
        }, 1000);

        loopCount++;
    }, 3000); 
}


const pulseStyle = document.createElement('style');
pulseStyle.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(pulseStyle);