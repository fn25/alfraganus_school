// App functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the app
    showSection('today');
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});

// Navigation functionality
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.today-section, .tasks-section, .chat-section, .leaderboard-section, .shop-section');
    sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    // Show selected section
    const selectedSection = document.querySelector(`.${sectionName}-section`);
    if (selectedSection) {
        selectedSection.style.display = 'block';
        selectedSection.classList.add('active');
    }
    
    // Update navigation active state
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    // Find and activate the corresponding nav item
    const activeNavItem = document.querySelector(`[onclick="showSection('${sectionName}')"]`);
    if (activeNavItem) {
        activeNavItem.classList.add('active');
    }
}

// Task detail modal functionality
function openTaskDetail(taskType) {
    const modal = document.getElementById('taskModal');
    const modalContent = document.getElementById('modalContent');
    
    let content = '';
    
    switch(taskType) {
        case 'homework':
            content = `
                <h2>📚 Homework - English Lesson 4</h2>
                <div style="margin: 20px 0;">
                    <div style="background: linear-gradient(45deg, #ff6b35, #ff8500); color: white; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h3>📖 Reading Exercise</h3>
                        <p>Read the passage about "Technology in Education" and answer 10 questions.</p>
                        <div style="margin-top: 10px;">
                            <strong>Progress: 40% Complete</strong>
                        </div>
                    </div>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h4>✅ Completed Tasks:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>✓ Read paragraphs 1-2</li>
                            <li>✓ Answer questions 1-4</li>
                        </ul>
                    </div>
                    <div style="background: #fff3cd; padding: 15px; border-radius: 10px;">
                        <h4>⏳ Remaining Tasks:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>• Read paragraphs 3-4</li>
                            <li>• Answer questions 5-10</li>
                            <li>• Write a summary (100 words)</li>
                        </ul>
                    </div>
                    <button onclick="continueTask('homework')" style="background: #ff6b35; color: white; border: none; padding: 12px 25px; border-radius: 25px; cursor: pointer; margin-top: 15px; width: 100%; font-size: 16px; font-weight: 600;">Continue Homework</button>
                </div>
            `;
            break;
        case 'grammar':
            content = `
                <h2>📝 Grammar - Present Perfect Tense</h2>
                <div style="margin: 20px 0;">
                    <div style="background: linear-gradient(45deg, #667eea, #764ba2); color: white; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h3>🎯 Learning Objective</h3>
                        <p>Master the Present Perfect Tense with practical exercises and real-life examples.</p>
                        <div style="margin-top: 10px;">
                            <strong>Progress: 80% Complete</strong>
                        </div>
                    </div>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h4>✅ Mastered:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>✓ Formation rules (have/has + past participle)</li>
                            <li>✓ Usage with "already", "yet", "just"</li>
                            <li>✓ Exercises 1-8</li>
                        </ul>
                    </div>
                    <div style="background: #fff3cd; padding: 15px; border-radius: 10px;">
                        <h4>⏳ Next Steps:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>• Practice with "since" and "for"</li>
                            <li>• Complete exercises 9-10</li>
                        </ul>
                    </div>
                    <button onclick="continueTask('grammar')" style="background: #667eea; color: white; border: none; padding: 12px 25px; border-radius: 25px; cursor: pointer; margin-top: 15px; width: 100%; font-size: 16px; font-weight: 600;">Continue Grammar</button>
                </div>
            `;
            break;
        case 'vocabulary':
            content = `
                <h2>📚 Vocabulary - 10 New Words</h2>
                <div style="margin: 20px 0;">
                    <div style="background: linear-gradient(45deg, #f093fb, #f5576c); color: white; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h3>🌟 Today's Word List</h3>
                        <p>Learn essential vocabulary for academic and professional communication.</p>
                        <div style="margin-top: 10px;">
                            <strong>Progress: 60% Complete (6/10 words)</strong>
                        </div>
                    </div>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h4>✅ Learned Words:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>✓ Achieve - to successfully complete something</li>
                            <li>✓ Analyze - to examine in detail</li>
                            <li>✓ Contribute - to give or add something</li>
                            <li>✓ Develop - to grow or create</li>
                            <li>✓ Establish - to set up or create</li>
                            <li>✓ Fundamental - basic and essential</li>
                        </ul>
                    </div>
                    <div style="background: #fff3cd; padding: 15px; border-radius: 10px;">
                        <h4>⏳ Remaining Words:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>• Generate</li>
                            <li>• Implement</li>
                            <li>• Maintain</li>
                            <li>• Recognize</li>
                        </ul>
                    </div>
                    <button onclick="continueTask('vocabulary')" style="background: #f093fb; color: white; border: none; padding: 12px 25px; border-radius: 25px; cursor: pointer; margin-top: 15px; width: 100%; font-size: 16px; font-weight: 600;">Continue Vocabulary</button>
                </div>
            `;
            break;
        case 'extra':
            content = `
                <h2>🎧 Extra Tasks - Listening Practice</h2>
                <div style="margin: 20px 0;">
                    <div style="background: linear-gradient(45deg, #4facfe, #00f2fe); color: white; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h3>🎵 Audio Content</h3>
                        <p>Improve your listening skills with authentic English conversations and lectures.</p>
                        <div style="margin-top: 10px;">
                            <strong>Progress: 20% Complete</strong>
                        </div>
                    </div>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 10px; margin-bottom: 15px;">
                        <h4>🎯 Available Content:</h4>
                        <ul style="margin-left: 20px; margin-top: 10px;">
                            <li>📻 Daily News (5 min)</li>
                            <li>🎙️ Podcast: Tech Trends (15 min)</li>
                            <li>🎬 TED Talk: Future of Learning (20 min)</li>
                            <li>💬 Conversation Practice (10 min)</li>
                        </ul>
                    </div>
                    <div style="background: #d1ecf1; padding: 15px; border-radius: 10px;">
                        <h4>💡 Tips:</h4>
                        <p>Listen first without subtitles, then with subtitles to check understanding.</p>
                    </div>
                    <button onclick="continueTask('extra')" style="background: #4facfe; color: white; border: none; padding: 12px 25px; border-radius: 25px; cursor: pointer; margin-top: 15px; width: 100%; font-size: 16px; font-weight: 600;">Start Listening</button>
                </div>
            `;
            break;
    }
    
    modalContent.innerHTML = content;
    modal.style.display = 'block';
    
    // Add click outside to close
    modal.onclick = function(event) {
        if (event.target === modal) {
            closeModal();
        }
    };
}

function continueTask(taskType) {
    closeModal();
    // Simulate task progress update
    setTimeout(() => {
        alert(`✅ ${taskType.charAt(0).toUpperCase() + taskType.slice(1)} task continued! Keep up the great work! 🎉`);
        updateTaskProgress(taskType);
    }, 500);
}

function updateTaskProgress(taskType) {
    // Simulate progress update in the UI
    const progressBars = document.querySelectorAll('.progress-fill');
    const progressTexts = document.querySelectorAll('.progress-percentage');
    
    // Add some visual feedback
    document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    setTimeout(() => {
        document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }, 1000);
}

function closeModal() {
    const modal = document.getElementById('taskModal');
    modal.style.display = 'none';
}

// Chat functionality
function openChat(chatType) {
    const chatModal = document.getElementById('chatModal');
    const chatTitle = document.getElementById('chatTitle');
    const chatMessages = document.getElementById('chatMessages');
    
    // Set chat title and initial messages based on chat type
    let title = '';
    let initialMessages = [];
    
    switch(chatType) {
        case 'teacher':
            title = '👨‍🏫 Support Teacher';
            initialMessages = [
                { type: 'other', text: 'Hello! I\'m here to help you with your English learning journey. How can I assist you today?' },
                { type: 'other', text: 'Feel free to ask me about grammar, vocabulary, or any lesson you\'re working on! 📚' }
            ];
            break;
        case 'friend':
            title = '🤖 AI Friend';
            initialMessages = [
                { type: 'other', text: 'Hey there! Ready for some English practice? 😊' },
                { type: 'other', text: 'Let\'s have a conversation! Tell me about your day or ask me anything!' }
            ];
            break;
        case 'assistant':
            title = '🤖 AI Assistant';
            initialMessages = [
                { type: 'other', text: 'Hi! I\'m your AI English Assistant. I can help you with:' },
                { type: 'other', text: '• Grammar explanations\n• Vocabulary definitions\n• Pronunciation tips\n• Writing corrections\n• Practice exercises' },
                { type: 'other', text: 'What would you like to learn today? 🎯' }
            ];
            break;
        case 'cambridge':
            title = '🎓 Cambridge Support';
            initialMessages = [
                { type: 'other', text: 'Welcome to Cambridge IELTS Support! 🏆' },
                { type: 'other', text: 'I can help you with:\n• IELTS exam strategies\n• Practice tests\n• Band score improvement\n• Writing task feedback' },
                { type: 'other', text: 'What aspect of IELTS would you like to work on? 📊' }
            ];
            break;
    }
    
    chatTitle.textContent = title;
    
    // Clear and populate chat messages
    chatMessages.innerHTML = '';
    initialMessages.forEach(message => {
        addMessage(message.text, message.type);
    });
    
    chatModal.style.display = 'block';
    
    // Focus on input
    document.getElementById('messageInput').focus();
    
    // Add click outside to close
    chatModal.onclick = function(event) {
        if (event.target === chatModal) {
            closeChatModal();
        }
    };
}

function closeChatModal() {
    const chatModal = document.getElementById('chatModal');
    chatModal.style.display = 'none';
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (message) {
        // Add user message
        addMessage(message, 'user');
        messageInput.value = '';
        
        // Simulate AI response after a short delay
        setTimeout(() => {
            const responses = [
                "That's a great question! Let me help you with that.",
                "I understand what you're asking. Here's what I suggest...",
                "Excellent! You're making great progress. Keep it up! 🎉",
                "That's correct! Well done! Let's try something more challenging.",
                "I can help you with that. Let me explain step by step...",
                "Great job! Your English is improving every day! 💪",
                "Interesting point! Here's how we can approach this...",
                "Perfect! You're really getting the hang of this! ⭐"
            ];
            
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'other');
        }, 1500);
        
        // Show typing indicator
        showTypingIndicator();
    }
}

function addMessage(text, type) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message other typing-indicator';
    typingDiv.innerHTML = '<div class="loading"></div> Typing...';
    chatMessages.appendChild(typingDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Remove typing indicator when response comes
    setTimeout(() => {
        if (typingDiv.parentNode) {
            typingDiv.remove();
        }
    }, 1400);
}

// Shop functionality
function purchaseItem(itemType) {
    const items = {
        'tshirt': { name: 'Alfraganus T-shirt', points: 500 },
        'cap': { name: 'Branded Cap', points: 300 },
        'book': { name: 'Cambridge Book', points: 800 },
        'certificate': { name: 'Course Certificate', points: 1000 }
    };
    
    const item = items[itemType];
    if (item) {
        const confirm = window.confirm(`Purchase ${item.name} for ${item.points} points?`);
        if (confirm) {
            // Simulate purchase
            alert(`🎉 Congratulations! You've purchased ${item.name}! \n\nYour item will be delivered to your registered address within 3-5 business days. \n\nThank you for being an amazing student! 💝`);
        }
    }
}

// Handle Enter key in chat input
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && event.target.id === 'messageInput') {
        sendMessage();
    }
});

// Handle message input focus
document.getElementById('messageInput').addEventListener('focus', function() {
    this.style.borderColor = '#ff6b35';
});

document.getElementById('messageInput').addEventListener('blur', function() {
    this.style.borderColor = '#ddd';
});

// Add some interactive feedback
document.addEventListener('click', function(event) {
    // Add ripple effect to buttons
    if (event.target.tagName === 'BUTTON' || event.target.closest('.task-item') || event.target.closest('.chat-item')) {
        const element = event.target.tagName === 'BUTTON' ? event.target : event.target.closest('.task-item, .chat-item');
        
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 107, 53, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = (event.clientX - element.getBoundingClientRect().left) + 'px';
        ripple.style.top = (event.clientY - element.getBoundingClientRect().top) + 'px';
        ripple.style.width = ripple.style.height = '20px';
        ripple.style.marginLeft = ripple.style.marginTop = '-10px';
        ripple.style.pointerEvents = 'none';
        
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Simulate real-time updates
setInterval(() => {
    // Update progress circle randomly
    const progressText = document.querySelector('.progress-text');
    if (progressText && Math.random() > 0.95) {
        const currentProgress = parseInt(progressText.textContent);
        const newProgress = Math.min(100, currentProgress + 1);
        progressText.textContent = newProgress + '%';
        
        // Update the visual circle
        const circleProgress = document.querySelector('.circle-progress');
        if (circleProgress) {
            const degree = (newProgress / 100) * 360;
            circleProgress.style.background = `conic-gradient(#ff6b35 0deg ${degree}deg, rgba(255, 255, 255, 0.2) ${degree}deg)`;
        }
    }
}, 5000);

// Welcome message
setTimeout(() => {
    if (window.location.hash === '' || window.location.hash === '#') {
        console.log('🎉 Welcome to Alfraganus Learning App! Your English learning journey starts here!');
    }
}, 2000);
