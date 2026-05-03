document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled'); // Force styling or implement logic
            // Let's implement transparent top navbar
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Fix for the initial load
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    // --- Dashboard Modal Logic ---
    const modal = document.getElementById('dashboard-modal');
    const trackerBtn = document.getElementById('tracker-btn');
    const closeBtn = document.querySelector('.close-btn');

    trackerBtn.addEventListener('click', () => {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    });

    // --- Mood Tracker Logic ---
    const moodBtns = document.querySelectorAll('.mood-btn');
    const moodText = document.querySelector('.dash-card p:nth-of-type(1)'); // Target "Current Mood:" text

    const moodMap = {
        '😊': 'Happy',
        '😐': 'Neutral',
        '😔': 'Sad',
        '😌': 'Calm'
    };

    moodBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all
            moodBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            this.classList.add('active');

            // Update text
            const emoji = this.textContent.trim();
            const mood = moodMap[emoji];

            // Find the specific p tag to update, it's the next sibling of mood-selector
            const pTag = this.parentElement.nextElementSibling;
            pTag.textContent = `Current Mood: ${mood}`;
        });
    });

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Adjust for navbar height
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Simple Audio Player Mock Logic ---
    const playBtn = document.querySelector('.play-btn');
    const progressBar = document.querySelector('.progress');
    const timeDisplay = document.querySelector('.time');
    let isPlaying = false;
    let progressInterval;
    let currentProgress = 30; // Starts at 30%

    playBtn.addEventListener('click', () => {
        const icon = playBtn.querySelector('i');

        if (isPlaying) {
            // Pause
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
            clearInterval(progressInterval);
        } else {
            // Play
            icon.classList.remove('fa-play');
            icon.classList.add('fa-pause');

            progressInterval = setInterval(() => {
                if (currentProgress >= 100) {
                    currentProgress = 0;
                    clearInterval(progressInterval);
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                    timeDisplay.textContent = '00:00 / 05:00';
                } else {
                    currentProgress += 1;
                    progressBar.style.width = `${currentProgress}%`;

                    // Mock time calculation
                    const totalSeconds = 300; // 5 mins
                    const currentSeconds = Math.floor((currentProgress / 100) * totalSeconds);
                    const mins = Math.floor(currentSeconds / 60);
                    const secs = currentSeconds % 60;
                    timeDisplay.textContent = `0${mins}:${secs < 10 ? '0' : ''}${secs} / 05:00`;
                }
            }, 1000); // Update every second
        }
        isPlaying = !isPlaying;
    });

    // --- Reveal Elements on Scroll (Simple implementation) ---
    const revealElements = document.querySelectorAll('.slide-in-left, .slide-in-right, .card');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                // If it's not already visible, add logic to slide it in
                // Currently handled mostly by CSS transforms in a more advanced setup, 
                // but we can add a 'visible' class if we want to trigger CSS animations.
                el.style.opacity = '1';
                el.style.transform = 'translateY(0) translateX(0)';
            }
        });
    };

    // Initial setup for reveal elements
    revealElements.forEach(el => {
        el.style.transition = 'all 0.8s ease-out';
        if (el.classList.contains('slide-in-left')) {
            el.style.opacity = '0';
            el.style.transform = 'translateX(-50px)';
        } else if (el.classList.contains('slide-in-right')) {
            el.style.opacity = '0';
            el.style.transform = 'translateX(50px)';
        } else if (el.classList.contains('card')) {
            // Let cards use their normal hover transitions but fade in initially
        }
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger on load
    // --- AI Chatbot Logic (State Machine) ---
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatContainer = document.getElementById('chatbot-container');
    const chatClose = document.getElementById('chatbot-close');
    const chatMessages = document.getElementById('chatbot-messages');
    const chatInput = document.getElementById('chatbot-input');
    const chatSend = document.getElementById('chatbot-send');

    let chatState = 'GREETING';
    let hasGreeted = false;

    // Toggle Chatbot
    chatToggle.addEventListener('click', () => {
        chatContainer.classList.add('active');
        if (!hasGreeted) {
            hasGreeted = true;
            showTypingIndicator();
            setTimeout(() => {
                removeTypingIndicator();
                addMessage('Namaste! I am Aura, your virtual wellness guide. How can I assist you today? You can ask about "Yoga", "Meditation", or "Membership".', 'bot');
            }, 1000);
        }
    });

    chatClose.addEventListener('click', () => {
        chatContainer.classList.remove('active');
    });

    // Handle Messages
    const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        
        addMessage(text, 'user');
        chatInput.value = '';
        
        showTypingIndicator();
        
        // Simple State Machine
        setTimeout(() => {
            removeTypingIndicator();
            processBotResponse(text.toLowerCase());
        }, 1200);
    };

    chatSend.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', sender);
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('chat-msg', 'bot', 'typing-indicator-container');
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
                <span class="typing-dot"></span>
            </div>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    function processBotResponse(input) {
        let response = "";
        
        switch (chatState) {
            case 'GREETING':
                if (input.includes('yoga')) {
                    response = "Wonderful. We offer Vinyasa Flow, Hatha Yoga, and Power Yoga. Are you looking for a beginner or advanced class?";
                    chatState = 'YOGA_LEVEL';
                } else if (input.includes('meditat') || input.includes('mindful')) {
                    response = "Meditation is a beautiful practice. Would you prefer a guided breathwork session or a sound bath?";
                    chatState = 'MEDITATION_TYPE';
                } else if (input.includes('member') || input.includes('price') || input.includes('cost')) {
                    response = "Our most popular plan is the Monthly Unlimited for $89/month. We also have Drop-In classes for $20. Would you like a link to subscribe?";
                    chatState = 'MEMBERSHIP';
                } else {
                    response = "I'm still learning! You can ask me about our Yoga classes, Meditation sessions, or Membership plans.";
                }
                break;
                
            case 'YOGA_LEVEL':
                if (input.includes('begin')) {
                    response = "I recommend our Hatha Yoga class. It's a gentle introduction. Shall I redirect you to the booking page?";
                } else if (input.includes('advanc') || input.includes('power') || input.includes('vinyasa')) {
                    response = "Our Power Yoga and Vinyasa Flow will be perfect for you to build strength! Shall I show you the schedule?";
                } else {
                    response = "You can type 'Beginner' or 'Advanced'.";
                }
                chatState = 'BOOKING_INTENT';
                break;
                
            case 'MEDITATION_TYPE':
                if (input.includes('breath')) {
                    response = "Breathwork is excellent for anxiety. We have a 5-minute morning calm session on our dashboard! Have you checked it out?";
                } else if (input.includes('sound')) {
                    response = "Sound baths provide deep relaxation. We host them every Sunday evening.";
                } else {
                    response = "Feel free to explore both on our Meditation page!";
                }
                chatState = 'GREETING'; // Reset state
                break;
                
            case 'MEMBERSHIP':
                if (input.includes('yes') || input.includes('sure')) {
                    response = "Great! You can sign up in the Membership section just above the footer.";
                } else {
                    response = "No problem! Take your time exploring our sanctuary.";
                }
                chatState = 'GREETING'; // Reset state
                break;
                
            case 'BOOKING_INTENT':
                if (input.includes('yes') || input.includes('sure')) {
                    response = "I don't have direct access to the booking system yet, but you can click the 'Join a Session' button at the top right of the page!";
                } else {
                    response = "Alright, let me know if you need help with anything else.";
                }
                chatState = 'GREETING'; // Reset state
                break;
                
            default:
                chatState = 'GREETING';
                response = "Let's start over. How can I help you today?";
        }
        
        addMessage(response, 'bot');
    }
});
