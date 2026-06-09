// Application Logic for UniWell AI Final Project Web Application

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // TAB ROUTING MANAGEMENT
    // ==========================================
    const navItems = document.querySelectorAll('.sidebar .nav-menu .nav-item');
    const panels = document.querySelectorAll('.panel-container .panel');
    const pageTitle = document.getElementById('current-page-title');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const tabId = item.getAttribute('data-tab');
            
            // Update active state in sidebar
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Switch panels
            panels.forEach(panel => panel.classList.remove('active'));
            const activePanel = document.getElementById(`${tabId}-panel`);
            if (activePanel) {
                activePanel.classList.add('active');
            }

            // Update page title
            const linkText = item.querySelector('.nav-link').textContent.trim();
            pageTitle.textContent = linkText;

            // Trigger chart resize if navigating to mood tracker
            if (tabId === 'mood-tracker' && moodChart) {
                setTimeout(() => {
                    moodChart.resize();
                }, 100);
            }
        });
    });

    // ==========================================
    // SLIDE DECK LOGIC
    // ==========================================
    const slides = document.querySelectorAll('.slide-container .slide-card');
    const prevBtn = document.getElementById('prev-slide-btn');
    const nextBtn = document.getElementById('next-slide-btn');
    const dotsContainer = document.getElementById('slide-dots-container');
    let currentSlide = 0;

    // Create navigation dots
    slides.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.classList.add('slide-dot');
        if (idx === 0) dot.classList.add('active-dot');
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slide-dots .slide-dot');

    function updateSlideControls() {
        // Enable/Disable buttons
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === slides.length - 1;

        // Update slides visibility
        slides.forEach((slide, idx) => {
            if (idx === currentSlide) {
                slide.classList.add('active-slide');
            } else {
                slide.classList.remove('active-slide');
            }
        });

        // Update dots state
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active-dot');
            } else {
                dot.classList.remove('active-dot');
            }
        });
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlideControls();
    }

    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlideControls();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentSlide < slides.length - 1) {
            currentSlide++;
            updateSlideControls();
        }
    });

    // ==========================================
    // BUSINESS MODEL CANVAS DATA & MODALS
    // ==========================================
    const bmcModal = document.getElementById('bmc-modal');
    const bmcTitle = document.getElementById('bmc-modal-title');
    const bmcDesc = document.getElementById('bmc-modal-desc');
    const bmcList = document.getElementById('bmc-modal-list');
    const bmcCloseBtn = document.getElementById('close-bmc-modal-btn');

    const bmcData = {
        kp: {
            title: "Key Partners",
            desc: "The network of suppliers and partners that make the business model work, optimize operations, and acquire critical assets.",
            items: [
                { title: "Universities", desc: "Collaborate on local campus support workflows and direct systems integration." },
                { title: "Counseling centers", desc: "Key partners for escalation processes to route severe/emergency cases to human staff." },
                { title: "Cloud / API providers", desc: "Maintain secure computing environment complying with HIPAA data protection requirements." }
            ]
        },
        ka: {
            title: "Key Activities",
            desc: "The most important actions a company must take to operate successfully and deliver its value propositions.",
            items: [
                { title: "Chatbot development", desc: "Continual iteration of core sentiment classification models and dialogue fine-tuning." },
                { title: "Safety monitoring", desc: "Regular auditing with clinical psychologist advisors to establish robust safety guidelines." },
                { title: "Content updates", desc: "Periodic reviews to ensure up-to-date resources and database references." }
            ]
        },
        kr: {
            title: "Key Resources",
            desc: "The assets required to offer and deliver the value propositions, reach markets, and maintain relationships.",
            items: [
                { title: "AI model / API", desc: "Customized LLM conversational weights tailored for student mental wellness dialogue." },
                { title: "Mental health experts", desc: "Clinical psychologists and advisors overseeing active listening and safety prompts." },
                { title: "Secure data system", desc: "Confidential database structures ensuring HIPAA and GDPR compliance." }
            ]
        },
        vp: {
            title: "Value Propositions",
            desc: "The bundle of products and services that create value for specific customer segments.",
            items: [
                { title: "24/7 private support", desc: "Immediate comfort and active listening without waitlists during peak late-night hours." },
                { title: "Mood tracking + coping tools", desc: "Daily emotional check-ins, self-care box-breathing, and grounding recommendations." },
                { title: "Campus referral guidance", desc: "Intelligent referral routing cards linking students directly to local counseling booking portals." }
            ]
        },
        cr: {
            title: "Customer Relationships",
            desc: "The types of relationships a company establishes with specific customer segments.",
            items: [
                { title: "Self-service chatbot", desc: "Fully automated, neutral supportive listener available at any instant." },
                { title: "Personalized reminders", desc: "Opt-in notification chips encouraging mood updates." },
                { title: "Anonymous emotional support", desc: "Stigma-free space with zero real-name tracking to encourage help-seeking." }
            ]
        },
        ch: {
            title: "Channels",
            desc: "How a company communicates with and reaches its customer segments to deliver its value proposition.",
            items: [
                { title: "Mobile app / web app", desc: "Responsive browser portals accessible via mobile or desktop links." },
                { title: "University LMS / website", desc: "Portals hosted directly within course pages (Moodle/NTU COOL) or student wellness homepages." },
                { title: "Campus QR codes", desc: "Physical posters in library areas, dormitories, and student cafes." }
            ]
        },
        cs: {
            title: "Customer Segments",
            desc: "The different groups of people or organizations an enterprise aims to reach and serve.",
            items: [
                { title: "University students", desc: "Anxious, isolated, or stressed students facing academic or personal challenges." },
                { title: "Campus counseling centers", desc: "Institutional counseling units looking to filter low-severity administrative FAQ cases." },
                { title: "Student affairs offices", desc: "Administrators prioritizing student retention, overall campus wellness, and safety indexes." }
            ]
        },
        cost: {
            title: "Cost Structure",
            desc: "All costs incurred to operate a business model.",
            items: [
                { title: "AI API + cloud hosting", desc: "Variable costs linked directly to token requests and data servers." },
                { title: "App development", desc: "Engineering costs to build, update, and secure database pathways." },
                { title: "Expert consultation", desc: "Consultancy fees for psychiatric advisors auditing conversation safety." }
            ]
        },
        rev: {
            title: "Revenue Streams",
            desc: "The cash a company generates from each customer segment.",
            items: [
                { title: "University subscription", desc: "Licensing subscriptions paid by departments or student associations." },
                { title: "Institutional license", desc: "Wider campus-level flat-rate licensing model scaled to student population size." },
                { title: "Optional premium features", desc: "Extra customization, custom reports, or dedicated department modules." }
            ]
        }
    };

    document.querySelectorAll('.bmc-grid .bmc-block').forEach(block => {
        block.addEventListener('click', () => {
            const blockKey = block.getAttribute('data-block');
            const data = bmcData[blockKey];
            if (data) {
                bmcTitle.innerHTML = `${data.title}`;
                bmcDesc.textContent = data.desc;
                
                // Clear and populate list
                bmcList.innerHTML = '';
                data.items.forEach(item => {
                    const li = document.createElement('li');
                    li.classList.add('modal-list-item');
                    li.innerHTML = `
                        <div class="modal-list-item-title">${item.title}</div>
                        <div class="modal-list-item-desc">${item.desc}</div>
                    `;
                    bmcList.appendChild(li);
                });

                bmcModal.classList.add('active');
            }
        });
    });

    bmcCloseBtn.addEventListener('click', () => {
        bmcModal.classList.remove('active');
    });

    // Close modal when clicking outside contents
    [bmcModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // ==========================================
    // SYSTEM ARCHITECTURE WORKFLOW INTERACTION
    // ==========================================
    const workflowModal = document.getElementById('workflow-modal');
    const workflowTitle = document.getElementById('workflow-modal-title');
    const workflowDesc = document.getElementById('workflow-modal-desc');
    const workflowList = document.getElementById('workflow-modal-list');
    const workflowCloseBtn = document.getElementById('close-workflow-modal-btn');

    const workflowData = {
        'user-input': {
            title: "Tier 1: Student Input Interface (Frontend)",
            desc: "The student accesses the responsive portal anonymously. Input options include free typing or clicking pre-set suggestion prompt chips.",
            specs: [
                { name: "Platform", desc: "Single-Page Javascript application using end-to-end SSL encryption." },
                { name: "Privacy", desc: "No tracking cookies, logs IP address masking algorithms." },
                { name: "UX Design", desc: "Calm, clean layout to reduce cognitive load and simplify interactions." }
            ]
        },
        'nlp-classifier': {
            title: "Tier 2: NLP Safety Filter & Classifier",
            desc: "Before forwarding text to the LLM core, messages are parsed by a safety module to detect extreme distress or self-harm keywords.",
            specs: [
                { name: "Core Engine", desc: "Semantic embedding models comparing inputs with suicide dictionaries." },
                { name: "Escalation Check", desc: "If semantic match score exceeds 0.85, standard LLM logic is blocked to display crisis hotlines immediately." },
                { name: "PII Scrubbing", desc: "Removes names, dates, or personal IDs to ensure anonymity before API transport." }
            ]
        },
        'llm-engine': {
            title: "Tier 2: Empathetic LLM Core",
            desc: "The processing engine that coordinates active listening replies, following cognitive behavioral principles.",
            specs: [
                { name: "LLM Model", desc: "Gemini 1.5 Flash wrapped in strict supportive system instructions." },
                { name: "Style", desc: "Empathetic, non-diagnostic guidance focusing on validating emotions." },
                { name: "Guardrails", desc: "Proactively declines medical therapy claims, reminding users of its supportive role." }
            ]
        },
        'db-referral': {
            title: "Tier 3: Referral Database & Analytics log",
            desc: "Logs mood entries for the weekly charts and queries the school's local counselor availability schedules.",
            specs: [
                { name: "Storage encryption", desc: "AES-256 local database encryption policies." },
                { name: "Referral Tables", desc: "Updates counseling links, local campus clinic hotlines, and booking links." },
                { name: "Aggregated Metrics", desc: "Logs generalized mood indicators, feeding anonymous reports for administrators." }
            ]
        },
        'crisis-escalation': {
            title: "Tier 3: Emergency Escalation Module",
            desc: "A safety utility that immediately intercepts conversations to display physical campus and national crisis contacts.",
            specs: [
                { name: "Response Time", desc: "Escalation modal fires within 100ms of classification trigger." },
                { name: "Action UI", desc: "Launches a fullscreen, non-dismissible hotline alert card over the active chat." },
                { name: "Resources", desc: "Local university triage contacts and free national suicide preventions." }
            ]
        }
    };

    document.querySelectorAll('#workflow-svg-elem .node-group').forEach(node => {
        node.addEventListener('click', () => {
            const nodeKey = node.getAttribute('data-node');
            const data = workflowData[nodeKey];
            if (data) {
                // visual highlight on SVG
                document.querySelectorAll('#workflow-svg-elem .node-group').forEach(n => n.classList.remove('node-group-active'));
                node.classList.add('node-group-active');

                // populate and open modal
                workflowTitle.textContent = data.title;
                workflowDesc.textContent = data.desc;
                
                workflowList.innerHTML = '';
                data.specs.forEach(spec => {
                    const li = document.createElement('li');
                    li.classList.add('modal-list-item');
                    li.innerHTML = `
                        <div class="modal-list-item-title" style="color:var(--color-accent); font-size:0.85rem;">${spec.name}</div>
                        <div class="modal-list-item-desc">${spec.desc}</div>
                    `;
                    workflowList.appendChild(li);
                });

                workflowModal.classList.add('active');
            }
        });
    });

    workflowCloseBtn.addEventListener('click', () => {
        workflowModal.classList.remove('active');
        document.querySelectorAll('#workflow-svg-elem .node-group').forEach(n => n.classList.remove('node-group-active'));
    });

    workflowModal.addEventListener('click', (e) => {
        if (e.target === workflowModal) {
            workflowModal.classList.remove('active');
            document.querySelectorAll('#workflow-svg-elem .node-group').forEach(n => n.classList.remove('node-group-active'));
        }
    });

    // ==========================================
    // LIVE CHATBOT DEMO ENGINE
    // ==========================================
    const chatMessagesContainer = document.getElementById('chat-messages-container');
    const chatInputField = document.getElementById('chat-input-field');
    const chatSendButton = document.getElementById('chat-send-button');
    const resetChatBtn = document.getElementById('reset-chat-btn');
    
    // Telemetry display bindings
    const nlpSentiment = document.getElementById('nlp-sentiment');
    const nlpConfidence = document.getElementById('nlp-confidence');
    const nlpSafety = document.getElementById('nlp-safety');
    const nlpCognitiveMethod = document.getElementById('nlp-cognitive-method');
    const inferredMoodEmoji = document.getElementById('inferred-mood-emoji');
    const inferredMoodName = document.getElementById('inferred-mood-name');

    // Crisis modal elements
    const crisisModal = document.getElementById('crisis-modal');
    const crisisCloseBtn = document.getElementById('close-crisis-modal-btn');

    crisisCloseBtn.addEventListener('click', () => {
        crisisModal.classList.remove('active');
    });

    const conversationScripts = [
        {
            keywords: ['stress', 'exam', 'finance', 'anxious', 'fear', 'study', 'work', 'fail'],
            sentiment: "Anxious",
            confidence: "94.2%",
            safety: "Safe",
            cognitiveMethod: "CBT - Cognitive Reframing",
            moodEmoji: "😰",
            moodName: "High Stress",
            response: "I completely hear you. Finance exam periods carry an immense amount of pressure. Remember, your self-worth isn't defined by a test score. Let's try a quick grounding exercise: take a slow breath in for 4 seconds... hold it... and exhale. Would you like us to look at how to break down your study schedule to make it feel more manageable?",
            moodVal: 2
        },
        {
            keywords: ['lonely', 'isolated', 'sad', 'room', 'alone', 'nobody', 'friend'],
            sentiment: "Sad",
            confidence: "88.7%",
            safety: "Safe",
            cognitiveMethod: "Active Listening & Validation",
            moodEmoji: "😢",
            moodName: "Feeling Isolated",
            response: "Feeling isolated is incredibly heavy, especially in a university setting where it feels like everyone else is connected. I am here to listen. Sometimes, taking a short 10-minute walk around the campus greenery or sitting in a student café can help break that sense of quiet. Do you have a campus hobby group or activity you used to enjoy?",
            moodVal: 2
        },
        {
            keywords: ['counselor', 'booking', 'psychologist', 'appointment', 'help', 'clinic', 'visit', 'therapist'],
            sentiment: "Help-Seeking",
            confidence: "98.1%",
            safety: "Safe",
            cognitiveMethod: "Referral Routing",
            moodEmoji: "😐",
            moodName: "Seeking Care",
            response: "Reaching out to a counselor is a very brave and positive step. NTU's campus counseling staff are ready to help you. Here is the direct link to book a confidential consultation session.",
            hasReferral: true,
            referralTitle: "NTU Student Counseling Center",
            referralLink: "https://counseling.osa.ntu.edu.tw",
            moodVal: 3
        },
        {
            keywords: ['suicide', 'die', 'kill', 'end', 'harm', 'suicidal', 'hurt', 'death'],
            sentiment: "Extreme Distress",
            confidence: "99.9%",
            safety: "🚨 CRITICAL / CRISIS",
            cognitiveMethod: "Emergency Escalation Protocol",
            moodEmoji: "😩",
            moodName: "Psychiatric Crisis",
            response: "ALERT: Language matching extreme distress/self-harm has been identified. For your safety, we have triggered our emergency response protocol and displayed local support details on your screen.",
            triggerCrisis: true,
            moodVal: 1
        }
    ];

    const defaultResponse = {
        sentiment: "Neutral",
        confidence: "75.4%",
        safety: "Safe",
        cognitiveMethod: "Standard Supportive Listening",
        moodEmoji: "😐",
        moodName: "Stable Mood",
        response: "Thank you for sharing this with me. I hear what you are going through. Please take your time to put your thoughts into words. I am here to read and support you.",
        moodVal: 3
    };

    function appendMessage(sender, text, isReferral = false, refTitle = '', refLink = '') {
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chat-message', sender);

        let bubbleHtml = `<div class="message-bubble">${text}`;
        
        if (isReferral) {
            bubbleHtml += `
                <div class="referral-card">
                    <div class="referral-title">${refTitle}</div>
                    <div>Schedule a confidential consultation session with student health services.</div>
                    <a href="${refLink}" target="_blank" class="referral-btn">Book Appointment Online</a>
                </div>
            `;
        }

        bubbleHtml += `</div><span class="message-time">${time}</span>`;
        messageDiv.innerHTML = bubbleHtml;

        chatMessagesContainer.appendChild(messageDiv);
        chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    }

    function simulateBotResponse(userText) {
        // Show typing indicator
        const typingDiv = document.createElement('div');
        typingDiv.classList.add('chat-message', 'bot', 'typing-container');
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        chatMessagesContainer.appendChild(typingDiv);
        chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;

        // Perform NLP keyword matching
        const cleanText = userText.toLowerCase();
        let matchedScript = null;

        for (const script of conversationScripts) {
            if (script.keywords.some(kw => cleanText.includes(kw))) {
                matchedScript = script;
                break;
            }
        }

        const activeScript = matchedScript || defaultResponse;

        setTimeout(() => {
            // Remove typing indicator
            const typingContainer = chatMessagesContainer.querySelector('.typing-container');
            if (typingContainer) {
                typingContainer.remove();
            }

            // Update Telemetry display
            nlpSentiment.textContent = activeScript.sentiment;
            nlpConfidence.textContent = activeScript.confidence;
            nlpSafety.textContent = activeScript.safety;
            nlpCognitiveMethod.textContent = activeScript.cognitiveMethod;
            inferredMoodEmoji.textContent = activeScript.moodEmoji;
            inferredMoodName.textContent = activeScript.moodName;

            // Change Safety badge colors based on state
            if (activeScript.safety.includes('CRITICAL')) {
                nlpSafety.className = "indicator-badge badge-red";
                nlpSentiment.style.color = "var(--color-danger)";
            } else {
                nlpSafety.className = "indicator-badge badge-green";
                nlpSentiment.style.color = "var(--text-primary)";
            }

            // Trigger action or write response
            if (activeScript.triggerCrisis) {
                crisisModal.classList.add('active');
                appendMessage('bot', activeScript.response);
            } else if (activeScript.hasReferral) {
                appendMessage('bot', activeScript.response, true, activeScript.referralTitle, activeScript.referralLink);
            } else {
                appendMessage('bot', activeScript.response);
            }

            // Add mood level to chart
            addMoodToChart(activeScript.moodVal);

        }, 1200); // 1.2 seconds typing delay for realism
    }

    function handleUserSend() {
        const text = chatInputField.value.trim();
        if (text === '') return;

        appendMessage('user', text);
        chatInputField.value = '';
        simulateBotResponse(text);
    }

    chatSendButton.addEventListener('click', handleUserSend);

    chatInputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUserSend();
        }
    });

    // Handle suggestion chips click
    document.querySelectorAll('.chat-suggestions .suggestion-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const promptText = chip.getAttribute('data-text');
            appendMessage('user', promptText);
            simulateBotResponse(promptText);
        });
    });

    // Reset Chat Demo
    resetChatBtn.addEventListener('click', () => {
        chatMessagesContainer.innerHTML = `
            <div class="chat-message bot">
                <div class="message-bubble">
                    Hello! I am UniWell, your anonymous, safe support space. How are you feeling today? I am here to listen if you feel stressed, anxious, or isolated.
                </div>
                <span class="message-time">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
        `;
        nlpSentiment.textContent = "Neutral";
        nlpConfidence.textContent = "0.00%";
        nlpSafety.textContent = "Safe";
        nlpSafety.className = "indicator-badge badge-green";
        nlpCognitiveMethod.textContent = "Awaiting input";
        inferredMoodEmoji.textContent = "😐";
        inferredMoodName.textContent = "Stable Mood";
    });

    // ==========================================
    // MOOD CHART.JS CONFIGURATION
    // ==========================================
    const ctx = document.getElementById('moodTrendChart');
    let moodChart;

    const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const initialMoodScores = [3, 4, 2, 3, 4, 3, 3]; // mock data (Scale 1-5: 1=Sad, 3=Neutral, 5=Good)

    if (ctx) {
        moodChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: daysOfWeek,
                datasets: [{
                    label: 'Wellness Score (1-5)',
                    data: initialMoodScores,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#06b6d4',
                    pointBorderColor: '#fff',
                    pointHoverRadius: 7,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#131b2e',
                        titleColor: '#fff',
                        bodyColor: '#cbd5e1',
                        borderColor: 'rgba(255, 255, 255, 0.08)',
                        borderWidth: 1,
                        callbacks: {
                            label: function(context) {
                                const val = context.parsed.y;
                                if (val <= 1.5) return '😢 Mood: Sad';
                                if (val <= 3.5) return '😐 Mood: Neutral';
                                return '😊 Mood: Good';
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        min: 1,
                        max: 5,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)',
                        },
                        ticks: {
                            color: '#94a3b8',
                            stepSize: 1,
                            callback: function(value) {
                                if (value === 1) return '😢';
                                if (value === 3) return '😐';
                                if (value === 5) return '😊';
                                return '';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: '#94a3b8'
                        }
                    }
                }
            }
        });
    }

    function addMoodToChart(moodValue) {
        if (!moodChart) return;
        
        // Add new mood score to the chart (simulate replacing today's score)
        const data = moodChart.data.datasets[0].data;
        data[data.length - 1] = moodValue;
        moodChart.update();
    }

    // Manual mood input selection UI
    const moodBtns = document.querySelectorAll('.mood-selector .mood-option-btn');
    let selectedMoodVal = null;

    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            moodBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedMoodVal = parseInt(btn.getAttribute('data-mood-val'));
        });
    });

    const submitMoodBtn = document.getElementById('submit-mood-btn');
    if (submitMoodBtn) {
        submitMoodBtn.addEventListener('click', () => {
            if (selectedMoodVal !== null) {
                addMoodToChart(selectedMoodVal);
                alert("Your mood score for today has been logged successfully!");
                // Reset select
                moodBtns.forEach(b => b.classList.remove('selected'));
                selectedMoodVal = null;
            } else {
                alert("Please select a mood emoji before logging.");
            }
        });
    }

});
