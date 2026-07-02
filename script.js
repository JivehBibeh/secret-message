document.body.addEventListener('click', () => {
    const welcome = document.getElementById('welcome');
    const invite = document.getElementById('invite');
    if (!welcome.classList.contains('hidden')) {
        welcome.classList.add('hidden');
        invite.classList.remove('hidden');
    }
});

const noBtn = document.getElementById('no-btn');
noBtn.addEventListener('mouseover', () => {
    noBtn.style.top = Math.random() * 80 + 'vh';
    noBtn.style.left = Math.random() * 80 + 'vw';
});

document.getElementById('yes-btn').addEventListener('click', () => {
    alert("I am so excited for ECE Nights with you!");
});
