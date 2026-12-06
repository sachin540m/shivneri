let leadData = {
    requirement: '',
    configuration: '',
    budget: '',
    name: '',
    mobile: ''
};
let currentState = 'STATE_INIT';
let chatInitialized = false;

// Sound System (Web Audio API)
class ChatAudio {
    constructor() {
        this.ctx = null;
    }
    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }
    playReceive() {
        try {
            this.init();
            if (!this.ctx) return;
            let osc = this.ctx.createOscillator();
            let gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            let now = this.ctx.currentTime;
            osc.frequency.setValueAtTime(587.33, now); // D5
            osc.frequency.setValueAtTime(698.46, now + 0.08); // F5
            
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            
            osc.start(now);
            osc.stop(now + 0.35);
        } catch (e) {
            console.log("Audio playReceive failed:", e);
        }
    }
    playSend() {
        try {
            this.init();
            if (!this.ctx) return;
            let osc = this.ctx.createOscillator();
            let gain = this.ctx.createGain();
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            let now = this.ctx.currentTime;
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(320, now + 0.12);
            
            gain.gain.setValueAtTime(0.03, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
            
            osc.start(now);
            osc.stop(now + 0.12);
        } catch (e) {
            console.log("Audio playSend failed:", e);
        }
    }
}
const chatAudio = new ChatAudio();

function scrollChat() {
    let chatBody = document.getElementById("chatBody");
    if (chatBody) {
        chatBody.scrollTop = chatBody.scrollHeight;
    }
}

function showTypingIndicator() {
    $("#typingIndicator").remove();
    $("#chatBody").append(`
        <div class="typing-indicator" id="typingIndicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `);
    scrollChat();
}

function hideTypingIndicator() {
    $("#typingIndicator").remove();
}

function renderOptions(optionsHtml) {
    $("#chatOptions").remove();
    if (optionsHtml) {
        $("#chatBody").append(`
            <div class="chat-options" id="chatOptions">
                ${optionsHtml}
            </div>
        `);
    }
    scrollChat();
}

function openChat() {
    $("#realestateChat").css("display", "flex").hide().fadeIn(400, function() {
        initChat();
    });
}

$("#chatToggleBtn").click(function () {
    openChat();
});

$("#closeChat").click(function () {
    $("#realestateChat").fadeOut();
});

function initChat() {
    if (chatInitialized) return;
    chatInitialized = true;
    
    $("#chatBody").html('');
    showTypingIndicator();
    
    setTimeout(function() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        $("#chatBody").append(`
            <div class="bot-msg">
                Hey, I'm Sonakshi 👋<br>How can I help you understand this project?
            </div>
        `);
        
        renderOptions(`
            <button class="option-btn" onclick="selectRequirement('Pricing On WhatsApp ✅')">Pricing On WhatsApp ✅</button>
            <button class="option-btn" onclick="selectRequirement('Request Brochure')">Request Brochure</button>
            <button class="option-btn" onclick="selectRequirement('Schedule Site Visit')">Schedule Site Visit</button>
        `);
        
        $("#chatInput").prop("disabled", false).attr("placeholder", "Type a message or select above...");
        $("#sendChatBtn").prop("disabled", false);
    }, 1200);
}

function selectRequirement(requirement) {
    $("#chatOptions").remove();
    
    $("#chatBody").append(`<div class="user-msg">${requirement}</div>`);
    chatAudio.playSend();
    scrollChat();
    
    leadData.requirement = requirement;
    currentState = 'STATE_CONFIG';
    
    $("#chatInput").prop("disabled", true).attr("placeholder", "Sonakshi is typing...");
    $("#sendChatBtn").prop("disabled", true);
    
    showTypingIndicator();
    
    setTimeout(function() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        $("#chatBody").append(`
            <div class="bot-msg">
                Sure 😊<br>Which configuration are you looking for?
            </div>
        `);
        
        renderOptions(`
            <button class="option-btn" onclick="selectConfiguration('3 BHK (1,788 Sq.ft)')">3 BHK (1,788 Sq.ft)</button>
            <button class="option-btn" onclick="selectConfiguration('3 BHK (2,005 Sq.ft)')">3 BHK (2,005 Sq.ft)</button>
            <button class="option-btn" onclick="selectConfiguration('3 BHK (2,041 Sq.ft)')">3 BHK (2,041 Sq.ft)</button>
        `);
        
        $("#chatInput").prop("disabled", false).attr("placeholder", "Type or select configuration...");
        $("#sendChatBtn").prop("disabled", false);
    }, 1200);
}

function selectConfiguration(config) {
    $("#chatOptions").remove();
    
    $("#chatBody").append(`<div class="user-msg">${config}</div>`);
    chatAudio.playSend();
    scrollChat();
    
    leadData.configuration = config;
    currentState = 'STATE_BUDGET';
    
    $("#chatInput").prop("disabled", true).attr("placeholder", "Sonakshi is typing...");
    $("#sendChatBtn").prop("disabled", true);
    
    showTypingIndicator();
    
    setTimeout(function() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        let budgetOptions = '';
        if (config.includes('1,788')) {
            budgetOptions = `
                <button class="option-btn" onclick="selectBudget('₹ 2.90 Cr - 3.00 Cr')">₹ 2.90 Cr - 3.00 Cr</button>
                <button class="option-btn" onclick="selectBudget('₹ 3.00 Cr - 3.25 Cr')">₹ 3.00 Cr - 3.25 Cr</button>
                <button class="option-btn" onclick="selectBudget('₹ 3.25 Cr+')">₹ 3.25 Cr+</button>
            `;
        } else if (config.includes('2,005')) {
            budgetOptions = `
                <button class="option-btn" onclick="selectBudget('₹ 3.20 Cr - 3.30 Cr')">₹ 3.20 Cr - 3.30 Cr</button>
                <button class="option-btn" onclick="selectBudget('₹ 3.30 Cr - 3.50 Cr')">₹ 3.30 Cr - 3.50 Cr</button>
                <button class="option-btn" onclick="selectBudget('₹ 3.50 Cr+')">₹ 3.50 Cr+</button>
            `;
        } else {
            budgetOptions = `
                <button class="option-btn" onclick="selectBudget('₹ 2.92 Cr - 3.15 Cr')">₹ 2.92 Cr - 3.15 Cr</button>
                <button class="option-btn" onclick="selectBudget('₹ 3.15 Cr - 3.35 Cr')">₹ 3.15 Cr - 3.35 Cr</button>
                <button class="option-btn" onclick="selectBudget('₹ 3.35 Cr+')">₹ 3.35 Cr+</button>
            `;
        }
        
        $("#chatBody").append(`
            <div class="bot-msg">
                Great 👍<br>What is your budget range?
            </div>
        `);
        
        renderOptions(budgetOptions);
        
        $("#chatInput").prop("disabled", false).attr("placeholder", "Type or select budget range...");
        $("#sendChatBtn").prop("disabled", false);
    }, 1200);
}

function selectBudget(budget) {
    $("#chatOptions").remove();
    
    $("#chatBody").append(`<div class="user-msg">${budget}</div>`);
    chatAudio.playSend();
    scrollChat();
    
    leadData.budget = budget;
    currentState = 'STATE_NAME';
    
    $("#chatInput").prop("disabled", true).attr("placeholder", "Sonakshi is typing...");
    $("#sendChatBtn").prop("disabled", true);
    
    showTypingIndicator();
    
    setTimeout(function() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        $("#chatBody").append(`
            <div class="bot-msg">
                Please share your Name
            </div>
        `);
        
        $("#chatInput").prop("disabled", false).attr("placeholder", "Type your name...").focus();
        $("#sendChatBtn").prop("disabled", false);
        scrollChat();
    }, 1200);
}

function submitName(name) {
    if (name.trim() === '') {
        alert("Please enter your name");
        return;
    }
    
    $("#chatBody").append(`<div class="user-msg">${name}</div>`);
    chatAudio.playSend();
    scrollChat();
    
    leadData.name = name;
    currentState = 'STATE_MOBILE';
    
    $("#chatInput").prop("disabled", true).val('').attr("placeholder", "Sonakshi is typing...");
    $("#sendChatBtn").prop("disabled", true);
    
    showTypingIndicator();
    
    setTimeout(function() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        $("#chatBody").append(`
            <div class="bot-msg">
                Please share your Mobile Number
            </div>
        `);
        
        $("#chatInput").prop("disabled", false).attr("placeholder", "Type your 10-digit number...").focus();
        $("#sendChatBtn").prop("disabled", false);
        scrollChat();
    }, 1200);
}

function submitMobile(mobile) {
    if (mobile.trim() === '') {
        alert("Please enter your mobile number");
        return;
    }
    
    let cleanMobile = mobile.replace(/[^0-9]/g, '');
    if (cleanMobile.length === 12 && cleanMobile.startsWith('91')) {
        cleanMobile = cleanMobile.slice(2);
    }
    
    if (cleanMobile.length !== 10) {
        alert("Please enter a valid 10-digit mobile number");
        return;
    }
    
    $("#chatBody").append(`<div class="user-msg">${cleanMobile}</div>`);
    chatAudio.playSend();
    scrollChat();
    
    leadData.mobile = cleanMobile;
    currentState = 'STATE_COMPLETE';
    
    $("#chatInput").prop("disabled", true).val('').attr("placeholder", "Submitting query...");
    $("#sendChatBtn").prop("disabled", true);
    
    showTypingIndicator();
    
    submitLead();
}

function submitLead() {
    // Local testing check
    const isLocal = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1' || 
                    window.location.hostname.startsWith('192.168.');
                    
    const successCallback = function() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        $("#chatBody").append(`
            <div class="bot-msg">
                ✅ Thank you ${leadData.name}!<br>Our team will contact you shortly.
            </div>
            <a href="https://wa.me/917900178900?text=Hi, I am interested in ${leadData.configuration} at Shivneri, Sector 3, Nerul"
               target="_blank"
               class="whatsapp-chat-direct">
                <i class="fab fa-whatsapp"></i> Continue On WhatsApp
            </a>
        `);
        
        $(".chat-footer").slideUp();
        scrollChat();
    };

    if (isLocal) {
        console.warn("Local testing: PHP mail not supported or running on local dev server. Simulating successful submission.");
        setTimeout(successCallback, 1000);
        return;
    }

    $.ajax({
        url: 'sendlead.php',
        type: 'POST',
        data: {
            name: leadData.name,
            mobile: leadData.mobile,
            requirement: leadData.requirement,
            configuration: leadData.configuration,
            budget: leadData.budget,
            form_name: 'Sticky ChatBot',
            website_url: window.location.href,
            iso_code: 'in',
            mobileExt: '+91'
        },
        success: function (response) {
            // Check if response contains "error" output from PHP mail
            if (response.trim() === 'error') {
                errorHandler();
                return;
            }
            successCallback();
        },
        error: errorHandler
    });

    function errorHandler() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        $("#chatBody").append(`
            <div class="bot-msg">
                ⚠️ Sorry, something went wrong with the submission. Please try again.
            </div>
        `);
        currentState = 'STATE_MOBILE';
        $("#chatInput").prop("disabled", false).val('').attr("placeholder", "Type your 10-digit number...").focus();
        $("#sendChatBtn").prop("disabled", false);
        scrollChat();
    }
}

function handleInputSend() {
    let val = $("#chatInput").val().trim();
    if (val === '') return;
    
    if (currentState === 'STATE_NAME') {
        submitName(val);
    } else if (currentState === 'STATE_MOBILE') {
        submitMobile(val);
    } else {
        processFreeform(val);
    }
}

function processFreeform(val) {
    $("#chatBody").append(`<div class="user-msg">${val}</div>`);
    chatAudio.playSend();
    $("#chatInput").val('');
    scrollChat();
    
    $("#chatOptions").remove();
    showTypingIndicator();
    
    let query = val.toLowerCase();
    setTimeout(function() {
        hideTypingIndicator();
        chatAudio.playReceive();
        
        if (currentState === 'STATE_INIT') {
            if (query.includes('price') || query.includes('cost') || query.includes('rate') || query.includes('pricing') || query.includes('value')) {
                leadData.requirement = 'Pricing On WhatsApp ✅';
            } else if (query.includes('brochure') || query.includes('download') || query.includes('pdf') || query.includes('booklet') || query.includes('layout')) {
                leadData.requirement = 'Request Brochure';
            } else if (query.includes('visit') || query.includes('schedule') || query.includes('site') || query.includes('location')) {
                leadData.requirement = 'Schedule Site Visit';
            } else {
                leadData.requirement = 'Inquiry: ' + val;
            }
            
            currentState = 'STATE_NAME';
            $("#chatBody").append(`
                <div class="bot-msg">
                    Got it. Please share your Name:
                </div>
            `);
            $("#chatInput").prop("disabled", false).attr("placeholder", "Type your name...").focus();
            $("#sendChatBtn").prop("disabled", false);
        } else if (currentState === 'STATE_CONFIG') {
            if (query.includes('2') || query.includes('two')) {
                selectConfiguration('2 BHK');
            } else if (query.includes('3') || query.includes('three')) {
                selectConfiguration('3 BHK (1028 - 1280 Sq.ft)');
            } else if (query.includes('4') || query.includes('four')) {
                selectConfiguration('4 BHK (1621 - 1896 Sq.ft)');
            } else {
                leadData.configuration = val;
                currentState = 'STATE_BUDGET';
                $("#chatBody").append(`
                    <div class="bot-msg">
                        Understood. What budget range do you have in mind?
                    </div>
                `);
                renderOptions(`
                    <button class="option-btn" onclick="selectBudget('₹ 1.25 Cr - 2.00 Cr')">₹ 1.25 Cr - 2.00 Cr</button>
                    <button class="option-btn" onclick="selectBudget('₹ 2.00 Cr - 3.00 Cr')">₹ 2.00 Cr - 3.00 Cr</button>
                    <button class="option-btn" onclick="selectBudget('₹ 3.00 Cr+')">₹ 3.00 Cr+</button>
                `);
                $("#chatInput").prop("disabled", false).attr("placeholder", "Type or select budget range...").focus();
                $("#sendChatBtn").prop("disabled", false);
            }
        } else if (currentState === 'STATE_BUDGET') {
            leadData.budget = val;
            currentState = 'STATE_NAME';
            $("#chatBody").append(`
                <div class="bot-msg">
                    Great! Please share your Name:
                </div>
            `);
            $("#chatInput").prop("disabled", false).attr("placeholder", "Type your name...").focus();
            $("#sendChatBtn").prop("disabled", false);
        }
    }, 1200);
}

$("#sendChatBtn").click(function() {
    handleInputSend();
});

$("#chatInput").keypress(function(e) {
    if (e.which === 13) {
        handleInputSend();
    }
});
