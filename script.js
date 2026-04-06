const responses = {
    'hola': '¡Hola! ¿Cómo estás?',
    'hello': '¡Hola! ¿Cómo estás?',
    'adiós': '¡Adiós! Que tengas un buen día.',
    'adios': '¡Adiós! Que tengas un buen día.',
    'bye': '¡Adiós! Que tengas un buen día.',
    'cómo estás': 'Estoy bien, gracias por preguntar.',
    'como estas': 'Estoy bien, gracias por preguntar.',
    'qué puedes hacer': 'Puedo responder a tus preguntas básicas.',
    'que puedes hacer': 'Puedo responder a tus preguntas básicas.',
    'ayuda': 'Puedo ayudarte con saludos, despedidas y responder a preguntas básicas.',
    'gracias': '¡De nada! Estoy aquí para ayudarte.'
};

function getBotResponse(message) {
    const normalizedMessage = message.toLowerCase().trim();
    return responses[normalizedMessage] || 'Lo siento, no entiendo ese mensaje. Escribe "ayuda" para ver lo que puedo hacer.';
}

function addMessage(message, type) {
    const chatMessages = document.getElementById('chatMessages');
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.textContent = message;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    if (message) {
        addMessage(message, 'user');
        
        const botResponse = getBotResponse(message);
        addMessage(botResponse, 'bot');
        
        userInput.value = '';
    }
}

document.getElementById('sendButton').addEventListener('click', sendMessage);

document.getElementById('userInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});