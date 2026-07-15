document.addEventListener('DOMContentLoaded', () => {
    // FETCH DATA FROM YOUR BACKEND API
    fetch('/api/stats')
        .then(response => response.json())
        .then(data => {
            console.log("Data received from backend:", data);
            
            // Update the Progress Bar
            const progressBar = document.getElementById('progress-bar-inner');
            if (progressBar) {
                progressBar.style.width = data.progressPercent + '%';
            }

            // Update the Stats Numbers
            const statElements = document.querySelectorAll('.stat-number');
            // Assuming the order matches: Quizzes, Practice, Wins
            if(statElements.length >= 3) {
                statElements[0].innerText = data.quizzesCompleted;
                statElements[1].innerText = data.practiceSessions;
                statElements[2].innerText = data.gamesWon;
            }
        })
        .catch(error => console.error('Error fetching stats:', error));
});
document.addEventListener('DOMContentLoaded', () => {

    // 1. INITIALIZE PARTICLES
    tsParticles.load("particles-js", {
        particles: {
            number: { value: 60 },
            color: { value: "#1fdd9a" },
            links: { enable: true, distance: 150, color: "#1fdd9a", opacity: 0.2 },
            move: { enable: true, speed: 1.5 }
        },
        interactivity: { events: { onHover: { enable: true, mode: "repulse" } } }
    });

    // 2. AVATAR DROPDOWN
    const avatarBtn = document.getElementById('avatar-button');
    const profileContainer = document.querySelector('.profile-avatar');
    avatarBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        profileContainer.classList.toggle('active');
    });
    window.addEventListener('click', () => profileContainer.classList.remove('active'));

    // 3. THEME SWITCHER
    const themeSelector = document.getElementById('theme-selector');
    const applyTheme = (theme) => {
        document.body.classList.remove('light-mode');
        if (theme === 'light') document.body.classList.add('light-mode');
        else if (theme === 'default' && window.matchMedia('(prefers-color-scheme: light)').matches) {
            document.body.classList.add('light-mode');
        }
    };
    themeSelector.addEventListener('change', (e) => {
        localStorage.setItem('theme', e.target.value);
        applyTheme(e.target.value);
    });
    applyTheme(localStorage.getItem('theme') || 'default');

    // 4. PROGRESS BAR ANIMATION
    setTimeout(() => {
        const bar = document.getElementById('progress-bar-inner');
        bar.style.width = '78%';
    }, 500);

    // 5. STATS COUNT-UP
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(s => {
        const target = +s.getAttribute('data-target');
        let count = 0;
        const timer = setInterval(() => {
            count++;
            s.innerText = count;
            if (count >= target) clearInterval(timer);
        }, 50);
    });

    // 6. WELCOME MESSAGE
    const user = "CyberHero";
    document.getElementById('welcome-message').innerText = `Welcome back, ${user}!`;
});