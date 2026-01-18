        // Chatbot responses based on company business information
        const responses = {
            greetings: [
                "Hello! 👋 How can I assist you today?",
                "Hi there! 😊 What can I help you with?",
                "Greetings! I'm here to help with your shopping needs."
            ],
            farewell: [
                "Goodbye! Have a great day!",
                "Thank you for chatting with us!",
                "Feel free to return if you have more questions. Bye!"
            ],
            orderStatus: [
                "To check your order status, please provide your order number. Most orders ship within 1-2 business days.",
                "I can help you track your order. Do you have your order number? Standard shipping takes 3-5 business days.",
                "For order status, please share your order number. Express shipping options are also available."
            ],
            returnPolicy: [
                "We have a 30-day return policy. Items must be unused with original tags. Visit our returns page to start the process.",
                "You can return most items within 30 days of delivery. Please note that electronics must be returned within 14 days.",
                "Returns are easy! Just visit any of our physical stores or initiate a return online through your account."
            ],
            paymentMethods: [
                "We accept Visa, Mastercard, American Express, PayPal, and Abdullahi's Corporation gift cards.",
                "You can pay using major credit cards, PayPal, Apple Pay, Google Pay, or our store credit program.",
                "Payment options include all major credit cards, digital wallets, and installment plans through our partners."
            ],
            shippingInfo: [
                "Standard shipping is free for orders over $50 and takes 3-5 business days. Express shipping is available for $9.99.",
                "We offer free standard shipping on orders above $50. International shipping takes 7-14 business days.",
                "Shipping options: Standard (3-5 days), Express (2 days), Overnight (next business day)."
            ],
            productInfo: [
                "We offer a wide range of electronics, clothing, home goods, and beauty products. What category are you interested in?",
                "Our product catalog includes the latest tech gadgets, fashionable apparel, home essentials, and wellness products. How can I help?",
                "I can provide details on any product in our inventory. Could you tell me the product name or category?"
            ],
            storeLocations: [
                "We have stores in New York, Los Angeles, Chicago, Miami, and Houston, Abuja, Lagos, Port Harcourt and Kano. Visit our store locator for addresses and hours.",
                "Our flagship stores are located in major cities across Nigeria and US. Where are you located? I can find the nearest store for you.",
                "You can shop at any of our 25 locations nationwide. Our stores are open Monday-Saturday 9AM-9PM, Sunday 10AM-7PM."
            ],
            contactInfo: [
                "You can reach us at support@abdullahicorp.com or call +234 902 199 6048. Our team is available 9AM-8PM Monday-Saturday.",
                "Contact our support team at +234 800-123-4567 or email support@abdullahicorp.com. Live chat is also available on our website.",
                "For assistance, call our customer service at +234 800 123-4567 or email support@abdullahicorp.com."
            ],
            default: [
                "I'm here to help with Abdullahi's Corporation. Could you clarify your question?",
                "I'm still learning! Could you rephrase that? I can help with orders, products, returns, and more.",
                "I didn't quite understand. Try asking about orders, products, shipping, returns, or store information."
            ]
        };

        // DOM Elements
        const chatMessages = document.getElementById('chatMessages');
        const userInput = document.getElementById('userInput');
        const typingIndicator = document.getElementById('typingIndicator');
        const quickReplies = document.getElementById('quickReplies');

        // Send user message when Enter key is pressed
        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                sendUserMessage();
            }
        }

        // Send user message
        function sendUserMessage() {
            const message = userInput.value.trim();
            if (message) {
                displayMessage(message, 'user');
                userInput.value = '';
                setTimeout(processUserMessage, 500, message);
            }
        }

        // Send message from quick reply
        function sendMessage(message) {
            displayMessage(message, 'user');
            setTimeout(processUserMessage, 500, message);
        }

        // Display message in chat
        function displayMessage(message, sender) {
            const messageElement = document.createElement('div');
            messageElement.classList.add('message');
            messageElement.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
            messageElement.textContent = message;
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // Process user message and generate bot response
        function processUserMessage(message) {
            // Show typing indicator
            typingIndicator.style.display = 'flex';
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Simulate processing delay
            setTimeout(() => {
                typingIndicator.style.display = 'none';
                
                // Convert message to lowercase for easier matching
                const lowerMessage = message.toLowerCase();
                
                // Determine response based on keywords
                let response;
                
                if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
                    response = getRandomResponse(responses.greetings);
                } 
                else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('see you')) {
                    response = getRandomResponse(responses.farewell);
                }
                else if (lowerMessage.includes('order') || lowerMessage.includes('track') || lowerMessage.includes('status')) {
                    response = getRandomResponse(responses.orderStatus);
                }
                else if (lowerMessage.includes('return') || lowerMessage.includes('exchange') || lowerMessage.includes('refund')) {
                    response = getRandomResponse(responses.returnPolicy);
                }
                else if (lowerMessage.includes('pay') || lowerMessage.includes('credit') || lowerMessage.includes('card')) {
                    response = getRandomResponse(responses.paymentMethods);
                }
                else if (lowerMessage.includes('ship') || lowerMessage.includes('delivery') || lowerMessage.includes('arrive')) {
                    response = getRandomResponse(responses.shippingInfo);
                }
                else if (lowerMessage.includes('product') || lowerMessage.includes('item') || lowerMessage.includes('catalog')) {
                    response = getRandomResponse(responses.productInfo);
                }
                else if (lowerMessage.includes('store') || lowerMessage.includes('location') || lowerMessage.includes('physical')) {
                    response = getRandomResponse(responses.storeLocations);
                }
                else if (lowerMessage.includes('contact') || lowerMessage.includes('call') || lowerMessage.includes('email')) {
                    response = getRandomResponse(responses.contactInfo);
                }
                else {
                    response = getRandomResponse(responses.default);
                }
                
                displayMessage(response, 'bot');
            }, 1500);
        }

        // Get random response from array
        function getRandomResponse(responseArray) {
            return responseArray[Math.floor(Math.random() * responseArray.length)];
        }

        // Initial bot greeting
        setTimeout(() => {
            displayMessage("You can ask me about orders, products, returns, or anything about Abdullahi's Corporation!", 'bot');
        }, 1000);