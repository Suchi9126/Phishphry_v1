// Game State
const gameState = {
    currentUser: null,
    currentAvatar: null,
    currentLevel: 0,
    score: 0,
    reputation: 0,
    avatarLevel: 1,
    completedLevels: [],
    answers: {}
};

// Avatar Data
const avatars = {
    hacker: { icon: '🧑‍💻', name: 'The Hacker', desc: 'Tech-savvy and cunning', stats: 'Speed: ⚡⚡⚡ | Skill: ⚡⚡⚡⚡' },
    detective: { icon: '🕵️', name: 'The Detective', desc: 'Sharp and observant', stats: 'Speed: ⚡⚡ | Skill: ⚡⚡⚡⚡⚡' },
    agent: { icon: '🕵️‍♂️', name: 'The Agent', desc: 'Brave and determined', stats: 'Speed: ⚡⚡⚡⚡ | Skill: ⚡⚡⚡' },
    engineer: { icon: '👨‍🔬', name: 'The Engineer', desc: 'Analytical and precise', stats: 'Speed: ⚡⚡ | Skill: ⚡⚡⚡⚡' }
};

// Display Animated Walking Avatars
function displayAnimatedAvatars() {
    const container = document.getElementById('animatedAvatarDisplay');
    if (!container) return;
    
    container.innerHTML = '';
    const avatarKeys = Object.keys(avatars);
    
    avatarKeys.forEach((key, index) => {
        const avatar = avatars[key];
        const walkingChar = document.createElement('div');
        walkingChar.className = `walking-character character-${index}`;
        
        // Alternate direction for visual interest
        const isReverse = index % 2 === 1;
        const animationDelay = index * 0.5;
        
        walkingChar.innerHTML = `
            <div class="character-head">${avatar.icon}</div>
            <div class="character-label">${avatar.name}</div>
        `;
        
        walkingChar.style.animation = `${isReverse ? 'walk-right' : 'walk-left'} ${8 + index}s linear infinite`;
        walkingChar.style.animationDelay = `${animationDelay}s`;
        
        container.appendChild(walkingChar);
    });
}

// Game Levels with Quiz Questions
const levels = [
    {
        id: 1,
        title: 'Mission 1: Email Basics',
        description: 'Learn to identify phishing emails and suspicious email characteristics.',
        content: 'You\'ve received an email claiming to be from your bank. It asks you to verify your account information by clicking a link. What should you do?',
        quiz: {
            type: 'radio',
            question: 'You received an email from "your-bank-security@update-account.com" asking to verify your account. What\'s wrong?',
            options: [
                { text: 'Nothing, banks always send security emails', correct: false },
                { text: 'The sender email domain looks suspicious (not the official bank domain)', correct: true },
                { text: 'It has too many words', correct: false },
                { text: 'Email addresses can never be fake', correct: false }
            ]
        },
        rewards: { points: 10, reputation: 15 }
    },
    {
        id: 2,
        title: 'Mission 2: Password Security',
        description: 'Master the art of creating and protecting strong passwords.',
        content: 'Creating strong passwords is crucial for your digital security. A strong password should be complex, unique, and hard to guess.',
        quiz: {
            type: 'radio',
            question: 'Which password is the STRONGEST?',
            options: [
                { text: '123456', correct: false },
                { text: 'password', correct: false },
                { text: 'MyP@ssw0rd!2024#Secure', correct: true },
                { text: 'abcdef', correct: false }
            ]
        },
        rewards: { points: 10, reputation: 15 }
    },
    {
        id: 3,
        title: 'Mission 3: Social Engineering',
        description: 'Understand how hackers manipulate people to gain access.',
        content: 'Social engineering is when attackers use psychological manipulation to trick you into revealing confidential information or performing actions that compromise security.',
        quiz: {
            type: 'radio',
            question: 'A stranger calls claiming to be from IT support and asks for your password to "fix a problem." What do you do?',
            options: [
                { text: 'Give them your password immediately', correct: false },
                { text: 'Hang up and contact IT directly using a known number', correct: true },
                { text: 'Ask for their manager\'s name but give the password', correct: false },
                { text: 'Tell them to email you instead', correct: false }
            ]
        },
        rewards: { points: 10, reputation: 15 }
    },
    {
        id: 4,
        title: 'Mission 4: Malware Detection',
        description: 'Learn to spot and avoid malicious software.',
        content: 'Malware is software designed to damage, disable, or gain unauthorized access to your computer. It can be hidden in downloads, emails, or compromised websites.',
        quiz: {
            type: 'radio',
            question: 'Which of these is NOT a common way malware spreads?',
            options: [
                { text: 'Suspicious email attachments', correct: false },
                { text: 'Untrustworthy downloads from unknown websites', correct: false },
                { text: 'Sending an official company email with a standard greeting', correct: true },
                { text: 'Infected USB devices', correct: false }
            ]
        },
        rewards: { points: 10, reputation: 15 }
    },
    {
        id: 5,
        title: 'Mission 5: Two-Factor Authentication',
        description: 'Master the ultimate security layer with 2FA.',
        content: 'Two-factor authentication (2FA) adds an extra layer of security by requiring something you know (password) and something you have (phone, security key).',
        quiz: {
            type: 'radio',
            question: 'Why is two-factor authentication important?',
            options: [
                { text: 'It makes login faster', correct: false },
                { text: 'It prevents hackers from accessing your account even if they have your password', correct: true },
                { text: 'It eliminates the need for passwords', correct: false },
                { text: 'It makes your email prettier', correct: false }
            ]
        },
        rewards: { points: 15, reputation: 20 }
    },
    {
        id: 6,
        title: 'Mission 6: Phishing Simulation',
        description: 'Analyze a real-world phishing email and identify red flags.',
        content: 'You\'ve intercepted a suspicious email. Carefully read and identify all the phishing indicators in this message.',
        quiz: {
            type: 'radio',
            question: 'Email received: "Dear Customer, Your account has been compromised! Click here immediately to secure it: http://update-my-account-security.xyz/verify" - What\'s the main red flag?',
            options: [
                { text: 'The word "compromised" is misspelled', correct: false },
                { text: 'The sender uses a suspicious URL domain instead of official company domain', correct: true },
                { text: 'The email has an exclamation mark', correct: false },
                { text: 'There\'s no issue, click the link', correct: false }
            ]
        },
        rewards: { points: 20, reputation: 25 }
    }
];

// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username && password) {
        gameState.currentUser = username;
        showPage('avatarPage');
    }
});

// Avatar Selection
function selectAvatar(avatarType) {
    gameState.currentAvatar = avatarType;
    gameState.reputation = 0;
    gameState.score = 0;
    gameState.avatarLevel = 1;
    gameState.completedLevels = [];
    gameState.answers = {};
    
    showPage('gamePage');
    initializeGame();
}

// Show Page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
    
    // Display animated avatars when avatar page is shown
    if (pageId === 'avatarPage') {
        displayAnimatedAvatars();
    }
}

// Initialize Game
function initializeGame() {
    updateGameDisplay();
    renderLevels();
}

// Update Game Display
function updateGameDisplay() {
    document.getElementById('agentName').textContent = gameState.currentUser;
    document.getElementById('avatarDisplay').textContent = avatars[gameState.currentAvatar].icon;
    document.getElementById('avatarAnimated').textContent = avatars[gameState.currentAvatar].icon;
    document.getElementById('avatarLevel').textContent = `Level ${gameState.avatarLevel}`;
    
    const reputationPercentage = Math.min(gameState.reputation, 100);
    document.getElementById('reputationFill').style.width = reputationPercentage + '%';
    document.getElementById('reputationScore').textContent = `${gameState.reputation}/100`;
}

// Render Levels
function renderLevels() {
    const levelsGrid = document.getElementById('levelsGrid');
    levelsGrid.innerHTML = '';
    
    levels.forEach((level, index) => {
        const isCompleted = gameState.completedLevels.includes(level.id);
        const isAvailable = index === 0 || gameState.completedLevels.includes(levels[index - 1].id);
        
        const levelCard = document.createElement('div');
        levelCard.className = `level-card ${isCompleted ? 'completed' : ''} ${!isAvailable ? 'locked' : ''}`;
        
        levelCard.innerHTML = `
            <div class="level-number">${level.id}</div>
            <h3>${level.title}</h3>
            <p>${level.description}</p>
            <span class="level-status ${isCompleted ? 'completed' : isAvailable ? 'available' : 'locked'}">
                ${isCompleted ? '✓ Completed' : isAvailable ? 'Available' : 'Locked'}
            </span>
            <br><br>
            <button class="btn btn-select" onclick="startLevel(${level.id})" ${!isAvailable ? 'disabled' : ''}>
                ${isCompleted ? 'Play Again' : 'Start'}
            </button>
        `;
        
        levelsGrid.appendChild(levelCard);
    });
}

// Start Level
function startLevel(levelId) {
    gameState.currentLevel = levelId;
    const level = levels.find(l => l.id === levelId);
    
    if (level) {
        document.getElementById('levelTitle').textContent = level.title;
        document.getElementById('levelDescription').textContent = level.content;
        
        renderQuiz(level.quiz, levelId);
        
        document.getElementById('levelsSection').classList.add('hidden');
        document.getElementById('levelDetailsSection').classList.remove('hidden');
    }
}

// Render Quiz
function renderQuiz(quiz, levelId) {
    const quizContainer = document.getElementById('quizContainer');
    quizContainer.innerHTML = '';
    
    const questionDiv = document.createElement('div');
    questionDiv.className = 'question';
    
    const questionText = document.createElement('p');
    questionText.textContent = quiz.question;
    questionText.style.fontWeight = 'bold';
    questionText.style.marginBottom = '20px';
    questionDiv.appendChild(questionText);
    
    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'options';
    
    quiz.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        const inputType = quiz.type === 'radio' ? 'radio' : 'checkbox';
        const inputName = `option-${levelId}`;
        
        const input = document.createElement('input');
        input.type = inputType;
        input.id = `option-${index}`;
        input.name = inputName;
        input.value = index;
        
        const label = document.createElement('label');
        label.htmlFor = `option-${index}`;
        label.textContent = option.text;
        
        optionDiv.appendChild(input);
        optionDiv.appendChild(label);
        optionsDiv.appendChild(optionDiv);
    });
    
    questionDiv.appendChild(optionsDiv);
    quizContainer.appendChild(questionDiv);
}

// Submit Quiz
function submitQuiz() {
    const levelId = gameState.currentLevel;
    const level = levels.find(l => l.id === levelId);
    
    if (!level) return;
    
    const selectedOption = document.querySelector(`input[name="option-${levelId}"]:checked`);
    
    if (!selectedOption) {
        alert('Please select an answer');
        return;
    }
    
    const selectedIndex = parseInt(selectedOption.value);
    const selectedAnswer = level.quiz.options[selectedIndex];
    const isCorrect = selectedAnswer.correct;
    
    // Store answer
    gameState.answers[levelId] = {
        selected: selectedIndex,
        correct: isCorrect,
        option: selectedAnswer.text
    };
    
    // Calculate rewards
    let pointsEarned = 0;
    let reputationEarned = 0;
    
    if (isCorrect) {
        pointsEarned = level.rewards.points;
        reputationEarned = level.rewards.reputation;
    } else {
        pointsEarned = Math.floor(level.rewards.points / 2);
        reputationEarned = Math.floor(level.rewards.reputation / 2);
    }
    
    // Update game state
    gameState.score += pointsEarned;
    gameState.reputation += reputationEarned;
    
    if (!gameState.completedLevels.includes(levelId)) {
        gameState.completedLevels.push(levelId);
        
        // Upgrade avatar every 2 levels
        if (gameState.completedLevels.length % 2 === 0) {
            gameState.avatarLevel += 1;
        }
    }
    
    // Show result
    showResult(isCorrect, pointsEarned, reputationEarned, level.quiz.options[selectedIndex]);
    
    updateGameDisplay();
}

// Show Result
function showResult(isCorrect, points, reputation, selectedOption) {
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');
    
    const resultClass = isCorrect ? 'result-correct' : 'result-incorrect';
    const resultTitle = isCorrect ? '✓ Correct!' : '✗ Incorrect';
    const resultMessage = isCorrect ? 
        'Great job! You\'ve learned to identify this security threat.' : 
        'Not quite right. Learn from this to improve your security awareness.';
    
    resultContent.innerHTML = `
        <div class="${resultClass}">
            <h3>${resultTitle}</h3>
            <p>${resultMessage}</p>
            <p style="margin-top: 10px;"><strong>Your answer:</strong> ${selectedOption.text}</p>
            <div class="points-earned">+${points} Points | +${reputation} Reputation</div>
        </div>
    `;
    
    resultSection.classList.remove('hidden');
    resultSection.classList.add('show');
    document.getElementById('submitBtn').style.display = 'none';
}

// Next Level
function nextLevel() {
    if (gameState.currentLevel === levels.length) {
        showCompletionPage();
    } else {
        document.getElementById('levelDetailsSection').classList.add('hidden');
        document.getElementById('levelsSection').classList.remove('hidden');
        document.getElementById('submitBtn').style.display = 'block';
        document.getElementById('resultSection').classList.add('hidden');
        renderLevels();
    }
}

// Back to Levels
function backToLevels() {
    document.getElementById('levelDetailsSection').classList.add('hidden');
    document.getElementById('levelsSection').classList.remove('hidden');
    document.getElementById('submitBtn').style.display = 'block';
    document.getElementById('resultSection').classList.add('hidden');
}

// Show Completion Page
function showCompletionPage() {
    // Calculate final stats
    const completedAllLevels = gameState.completedLevels.length === levels.length;
    const finalScore = gameState.score;
    const finalLevel = gameState.avatarLevel;
    const finalReputation = Math.min(gameState.reputation, 100);
    
    // Display avatar celebrating
    document.getElementById('completionAvatar').textContent = avatars[gameState.currentAvatar].icon;
    
    // Display stats
    document.getElementById('finalScore').textContent = finalScore;
    document.getElementById('finalLevel').textContent = finalLevel;
    document.getElementById('finalReputation').textContent = finalReputation + '%';
    
    // Generate achievements
    const achievements = generateAchievements();
    const achievementsList = document.getElementById('achievementsList');
    achievementsList.innerHTML = '';
    
    achievements.forEach(achievement => {
        const achievementItem = document.createElement('div');
        achievementItem.className = 'achievement-item';
        achievementItem.innerHTML = `
            <div class="icon">${achievement.icon}</div>
            <h4>${achievement.title}</h4>
            <p>${achievement.description}</p>
        `;
        achievementsList.appendChild(achievementItem);
    });
    
    // Personalized message
    let message = '';
    if (finalReputation === 100) {
        message = 'You\'ve become a Master of Cybersecurity! Your reputation is impeccable. Share your knowledge with others and keep the digital world safe!';
    } else if (finalReputation >= 80) {
        message = 'Excellent work, Agent! You\'ve demonstrated strong cybersecurity awareness. Continue practicing to become an expert!';
    } else if (finalReputation >= 60) {
        message = 'Great job! You\'ve learned valuable cybersecurity lessons. Keep improving your awareness to reach expert level!';
    } else {
        message = 'Good start! You\'ve taken the first steps in your cybersecurity journey. Keep learning to stay safe online!';
    }
    
    document.getElementById('congratsMessage').textContent = message;
    
    showPage('completionPage');
}

// Generate Achievements
function generateAchievements() {
    const achievements = [];
    
    achievements.push({
        icon: '🎮',
        title: 'Game Master',
        description: 'Completed all missions'
    });
    
    if (gameState.score >= 100) {
        achievements.push({
            icon: '⭐',
            title: 'High Scorer',
            description: `Earned ${gameState.score} points`
        });
    }
    
    if (gameState.avatarLevel >= 4) {
        achievements.push({
            icon: '🚀',
            title: 'Rapid Ascension',
            description: `Reached Agent Level ${gameState.avatarLevel}`
        });
    }
    
    const correctAnswers = Object.values(gameState.answers).filter(a => a.correct).length;
    if (correctAnswers >= 5) {
        achievements.push({
            icon: '🧠',
            title: 'Security Scholar',
            description: `Answered ${correctAnswers} questions correctly`
        });
    }
    
    achievements.push({
        icon: '🏆',
        title: 'Reputation Builder',
        description: `Achieved ${gameState.reputation} reputation points`
    });
    
    return achievements;
}

// Play Again
function playAgain() {
    // Reset game state
    gameState.currentLevel = 0;
    gameState.score = 0;
    gameState.reputation = 0;
    gameState.avatarLevel = 1;
    gameState.completedLevels = [];
    gameState.answers = {};
    
    showPage('avatarPage');
}

// Logout
function logout() {
    gameState.currentUser = null;
    gameState.currentAvatar = null;
    gameState.currentLevel = 0;
    gameState.score = 0;
    gameState.reputation = 0;
    gameState.avatarLevel = 1;
    gameState.completedLevels = [];
    gameState.answers = {};
    
    document.getElementById('loginForm').reset();
    showPage('loginPage');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    showPage('loginPage');
});
