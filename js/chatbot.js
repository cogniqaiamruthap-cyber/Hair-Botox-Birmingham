// Hair Botox Birmingham - AI Chatbot

class HairBotoxChatbot {
    constructor() {
        this.apiUrl = 'https://long-wave-c9b2.cogniqaiamruthap.workers.dev/';
        this.chatWindow = document.getElementById('chatbot-window');
        this.chatToggle = document.getElementById('chatbot-toggle');
        this.chatClose = document.getElementById('chatbot-close');
        this.chatMessages = document.getElementById('chatbot-messages');
        this.chatInput = document.getElementById('chatbot-input');
        this.chatSend = document.getElementById('chatbot-send');
        this.chatBadge = document.querySelector('.chatbot-badge');

        this.conversationHistory = [];
        this.userInfo = {};
        this.currentStep = 'welcome';

        this.init();
    }

    init() {
        // Event listeners
        this.chatToggle.addEventListener('click', () => this.toggleChat());
        this.chatClose.addEventListener('click', () => this.closeChat());
        this.chatSend.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Show welcome message after a delay
        setTimeout(() => {
            this.showWelcomeMessage();
        }, 3000);
    }

    toggleChat() {
        this.chatWindow.classList.toggle('active');
        if (this.chatWindow.classList.contains('active')) {
            this.chatBadge.style.display = 'none';
            this.chatInput.focus();
        }
    }

    closeChat() {
        this.chatWindow.classList.remove('active');
    }

    showWelcomeMessage() {
        const welcomeMsg = `Welcome to Hair Botox Birmingham! 
We are the Midlands' premier Floractive Training Academy & Treatment Center. How can I help you today?`;

        this.addBotMessage(welcomeMsg);
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        this.addUserMessage(message);
        this.chatInput.value = '';

        // Show typing indicator
        this.showTyping();

        // Process message and respond
        await this.processMessage(message);
    }

    addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message user';
        messageDiv.innerHTML = `
            <div class="message-bubble">${this.escapeHtml(message)}</div>
        `;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();

        this.conversationHistory.push({ role: 'user', text: message });
    }

    addBotMessage(message, quickReplies = []) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message bot';

        let html = `<div class="message-bubble">${this.formatMessage(message)}</div>`;

        if (quickReplies.length > 0) {
            html += '<div class="quick-replies">';
            quickReplies.forEach(reply => {
                html += `<button class="quick-reply-btn" onclick="chatbot.handleQuickReply('${this.escapeHtml(reply)}')">${reply}</button>`;
            });
            html += '</div>';
        }

        messageDiv.innerHTML = html;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();

        this.conversationHistory.push({ role: 'model', text: message });
    }

    handleQuickReply(reply) {
        this.addUserMessage(reply);
        this.showTyping();
        this.processMessage(reply);
    }

    showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message bot typing-message';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTyping() {
        const typingMsg = this.chatMessages.querySelector('.typing-message');
        if (typingMsg) {
            typingMsg.remove();
        }
    }

    async processMessage(message) {
        try {
            const response = await fetch(this.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    history: this.conversationHistory,
                    business: 'Hair Botox Birmingham'
                }),
            });

            if (!response.ok) {
                throw new Error('API request failed');
            }

            const data = await response.json();
            this.hideTyping();

            if (data.success) {
                const reply = data.reply || data.message || data.response || data.text;
                this.addBotMessage(reply);
            } else {
                this.addBotMessage("I'm sorry, I'm having trouble connecting to my brain right now. Please try again or contact us via WhatsApp at +44 7366 329248.");
            }
        } catch (error) {
            console.error('Error processing message:', error);
            this.hideTyping();
            this.addBotMessage("I apologize, but I'm having some technical difficulties. Please reach out to us directly on WhatsApp for immediate assistance.");
        }
    }

    formatMessage(message) {
        // Convert markdown-style formatting to HTML
        message = message.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        message = message.replace(/\n/g, '<br>');
        return message;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    scrollToBottom() {
        requestAnimationFrame(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        });
    }
}

// Initialize chatbot when DOM is loaded
let chatbot;
document.addEventListener('DOMContentLoaded', () => {
    chatbot = new HairBotoxChatbot();
});

// Make chatbot globally accessible for quick reply buttons
window.chatbot = chatbot;
