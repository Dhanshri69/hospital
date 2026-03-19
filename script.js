// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Video Modal Logistics (Now rewired to open native Product pages)
const titleToId = {
    'Telemedicine Software': 'telemedicine',
    'Appointment Booking with IVR': 'ivr',
    'Appointment Scheduling Software': 'scheduling',
    'Medical Billing Software': 'billing',
    'Electronic Medical/Health Records': 'emr',
    'Electronic Medical Records': 'emr',
    'LIMS Software': 'lims',
    'Patient Appointment Reminders': 'reminders',
    'Hospital Stock And Inventory': 'inventory',
    'Pharmacy Management System': 'pharmacy',
    'Patient Management System': 'pms',
    'Vaccination Management': 'vaccination',
    'Doctor Appointment App': 'doctor_app'
};

function openVideoModal(title) {
    const pid = titleToId[title];
    if (pid) {
        openProductPage(pid);
    }
}

function closeVideoModal(e) {
    // Deprecated
}

function forceCloseVideoModal() {
    // Deprecated
}

// GSAP Animations
document.addEventListener("DOMContentLoaded", (event) => {

    // Remove product images completely & map clicks globally to the cards
    document.querySelectorAll('.product-card').forEach(card => {
        const media = card.querySelector('.product-media');
        if (media && media.hasAttribute('onclick')) {
            const onclickStr = media.getAttribute('onclick');
            card.setAttribute('onclick', onclickStr);
            card.style.cursor = 'pointer';
            media.style.display = 'none';
        }
    });

    // Mobile Dropdown Toggle
    const mobileDropBtn = document.getElementById('mobileDropBtn');
    const mobileDropContent = document.getElementById('mobileDropContent');
    if (mobileDropBtn && mobileDropContent) {
        mobileDropBtn.addEventListener('click', (e) => {
            e.preventDefault();
            mobileDropContent.classList.toggle('show');
            const icon = mobileDropBtn.querySelector('i');
            if (mobileDropContent.classList.contains('show')) {
                icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
            } else {
                icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
            }
        });
    }

    // Mobile Menu Toggle
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', toggleMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });

    gsap.registerPlugin(ScrollTrigger);
    // Refresh ScrollTrigger after layout to prevent animation sticking
    window.addEventListener('load', () => ScrollTrigger.refresh());

    // Hero Animations
    const heroTl = gsap.timeline();

    heroTl.from(".badge", { y: -20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(".hero-title", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.3")
        .from(".hero-desc", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.5")
        .from(".hero-actions", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
        .from(".trust-badges", { opacity: 0, duration: 0.6 }, "-=0.2")
        .from(".hero-image-wrapper", { x: 50, opacity: 0, duration: 1, ease: "power2.out" }, "-=1");

    // Chatbot Animation
    gsap.from(".chatbot-trigger", {
        y: 100,
        opacity: 0,
        duration: 1,
        delay: 1,
        ease: "back.out(1.7)"
    });

    // Feature Cards Animation
    gsap.fromTo(".feature-card",
        { y: 50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".features-grid",
                start: "top 85%"
            },
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
        }
    );

    // Product Cards Animation
    gsap.fromTo(".product-card",
        { y: 50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".products-grid",
                start: "top 85%"
            },
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
        }
    );

    // Steps animations
    gsap.utils.toArray(".step-card").forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.2, // Stagger effect
            ease: "back.out(1.7)"
        });
    });

    // Doctor Copilot Animations
    gsap.fromTo(".doctor-glass-card",
        { y: 100, opacity: 0 },
        {
            scrollTrigger: {
                trigger: "#doctor-copilot",
                start: "top 85%",
            },
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        }
    );

    // Command Center Animations
    gsap.fromTo(".command-dashboard",
        { y: 60, opacity: 0, scale: 0.95 },
        {
            scrollTrigger: {
                trigger: "#command-center",
                start: "top 85%",
            },
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "expo.out"
        }
    );

    // Command Center Number Counters
    gsap.utils.toArray(".cmd-counter").forEach(counter => {
        const target = parseFloat(counter.getAttribute("data-target"));
        gsap.to(counter, {
            scrollTrigger: {
                trigger: "#command-center",
                start: "top 80%",
            },
            innerText: target,
            duration: 2.5,
            ease: "power2.out",
            snap: { innerText: 1 },
            onUpdate: function () {
                counter.innerText = Math.round(this.targets()[0].innerText);
            }
        });
    });

    // Modules Animation
    gsap.fromTo(".module-card",
        { x: -30, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".modules-grid",
                start: "top 85%"
            },
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: "power2.out"
        }
    );

    // AI Section Animation
    gsap.fromTo(".ai-content",
        { x: -50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".ai-section",
                start: "top 85%"
            },
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
        }
    );

    gsap.fromTo(".ai-visual",
        { x: 50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".ai-section",
                start: "top 85%"
            },
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: 0.2
        }
    );

    // Operations & Telemedicine Animations
    gsap.utils.toArray(".split-layout").forEach(split => {
        const content = split.querySelector(".split-content");
        const visual = split.querySelector(".split-visual");

        gsap.fromTo(content,
            { x: split.classList.contains("reverse") ? 50 : -50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: split,
                    start: "top 85%"
                },
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out"
            }
        );

        gsap.fromTo(visual,
            { x: split.classList.contains("reverse") ? -50 : 50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: split,
                    start: "top 85%"
                },
                x: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                delay: 0.2
            }
        );
    });

    gsap.fromTo(".ops-card",
        { y: 50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".two-col-grid",
                start: "top 85%"
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        }
    );

    // Pricing Cards Animation
    gsap.fromTo(".pricing-card",
        { y: 50, opacity: 0 },
        {
            scrollTrigger: {
                trigger: ".pricing-cards-container",
                start: "top 85%"
            },
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        }
    );

    // Number counters
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    let hasCounted = false;

    ScrollTrigger.create({
        trigger: "#stats-counter",
        start: "top 80%",
        onEnter: () => {
            if (!hasCounted) {
                hasCounted = true;
                statNumbers.forEach(stat => {
                    const target = parseFloat(stat.getAttribute('data-target'));
                    const isDecimal = target % 1 !== 0;
                    gsap.to(stat, {
                        innerHTML: target,
                        duration: 2,
                        snap: { innerHTML: isDecimal ? 0.1 : 1 },
                        onUpdate: function () {
                            stat.innerHTML = isDecimal ? Number(this.targets()[0].innerHTML).toFixed(1) : Math.round(this.targets()[0].innerHTML);
                        }
                    });
                });
            }
        }
    });

    // Live counter mock updates
    const liveCounterEl = document.querySelector('.live-updates');
    if (liveCounterEl) {
        setInterval(() => {
            let currentStr = liveCounterEl.innerText.replace(/,/g, '');
            let current = parseInt(currentStr);
            if (isNaN(current)) return;
            let direction = Math.random() > 0.5 ? 1 : -1;
            let change = Math.floor(Math.random() * 3);
            current += (direction * change);
            liveCounterEl.innerText = current.toLocaleString();
        }, 3000);
    }

    // Voice Chat AI Setup
    const voiceWidgetContainer = document.getElementById('voiceWidgetContainer');
    const voiceOrb = document.getElementById('voiceOrb');
    const voiceChatBtn = document.getElementById('voiceChatBtn');
    const voiceIcon = document.getElementById('voiceIcon');
    const voiceText = document.getElementById('voiceText');

    let recognition = null;
    let synth = window.speechSynthesis;
    let isCallActive = false;
    let isCurrentlySpeaking = false;

    function speak(text, callback) {
        if (synth.speaking) {
            synth.cancel();
        }
        isCurrentlySpeaking = true;

        // Pause recognition while speaking so it doesn't hear itself
        if (recognition && isCallActive) {
            try { recognition.stop(); } catch (e) { }
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.1;
        const voices = synth.getVoices();
        const googleVoice = voices.find(v => v.name.includes('Google US English') || v.name.includes('Female'));
        if (googleVoice) utterance.voice = googleVoice;

        utterance.onend = function () {
            isCurrentlySpeaking = false;
            // Only resume if the call was not manually ended during speech
            if (isCallActive) {
                if (callback) callback();
                // Resume listening after speaking
                try { recognition.start(); } catch (e) { }
                voiceText.innerText = "Listening...";
                voiceOrb.classList.add('active');
            }
        };

        voiceText.innerText = "Speaking...";
        voiceOrb.classList.remove('active'); // Stop glowing while speaking
        synth.speak(utterance);
    }

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = false;

        recognition.onstart = function () {
            if (isCallActive && !isCurrentlySpeaking) {
                voiceText.innerText = "Listening...";
                voiceOrb.classList.add('active');
            }
        };

        recognition.onresult = function (event) {
            if (!isCallActive || isCurrentlySpeaking) return;
            const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
            console.log("Heard:", transcript);

            let responseText = "I understand. Our HIMS platform provides comprehensive solutions for that. Can I help with anything else?";

            if (transcript.includes("hello") || transcript.includes("hi")) {
                responseText = "Hello there! How can I assist you with the hospital system today?";
            } else if (transcript.includes("appointment") || transcript.includes("book")) {
                responseText = "To book an appointment, please check out our patient portal demo module. Should I take you there?";
                document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
            } else if (transcript.includes("doctor") || transcript.includes("staff")) {
                responseText = "Our HR management module easily schedules and tracks staff shifts and doctor availability.";
            } else if (transcript.includes("feature") || transcript.includes("choose")) {
                responseText = "Let me show you our features.";
                document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
            } else if (transcript.includes("module") || transcript.includes("system")) {
                responseText = "Here are the core modules of our hospital information system.";
                document.getElementById('modules').scrollIntoView({ behavior: 'smooth' });
            } else if (transcript.includes("price") || transcript.includes("cost")) {
                responseText = "Our system is very cost-effective. Please fill the demo form to get a personalized quote.";
            } else if (transcript.includes("end") || transcript.includes("stop") || transcript.includes("bye")) {
                endCall("Goodbye! Have a great day.");
                return;
            }

            speak(responseText);
        };

        recognition.onerror = function (event) {
            if (isCallActive && event.error !== 'no-speech') {
                voiceText.innerText = "Error...";
                setTimeout(() => {
                    if (isCallActive) voiceText.innerText = "Listening...";
                }, 2000);
            }
        };

        recognition.onend = function () {
            if (isCallActive && !isCurrentlySpeaking) {
                try { recognition.start(); } catch (e) { }
            }
        };

        function endCall(finalWords) {
            isCallActive = false;
            isCurrentlySpeaking = false;
            voiceWidgetContainer.classList.remove('active');
            voiceOrb.classList.remove('active');
            voiceButtonUI(false);
            if (synth.speaking) synth.cancel();
            if (finalWords) {
                speak(finalWords);
            }
            try { recognition.stop(); } catch (e) { }
        }

        function voiceButtonUI(active) {
            if (active) {
                voiceChatBtn.classList.add('active');
                voiceIcon.classList.replace('fa-phone', 'fa-phone-slash');
                voiceText.innerText = "Connecting...";
            } else {
                voiceChatBtn.classList.remove('active');
                voiceIcon.classList.replace('fa-phone-slash', 'fa-phone');
                voiceText.innerText = "Voice Chat";
            }
        }

        voiceChatBtn.addEventListener('click', () => {
            if (isCallActive) {
                endCall("Call ended.");
            } else {
                isCallActive = true;
                voiceWidgetContainer.classList.add('active');
                voiceButtonUI(true);
                speak("Voice Chat connected. I am ready to answer your questions.");
            }
        });
    } else {
        voiceChatBtn.addEventListener('click', () => {
            alert("Your browser does not support Voice Recognition.");
        });
    }

    // Scroll to Top Button Logic
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// Dynamic SPA Product Pages Logic
const productsData = {
    telemedicine: {
        title: "Telemedicine Software",
        subtitle: "Allow your patients to book appointments, request video consultations. Act smartly through Telemedicine Software in India. Secure and PCI compliant solutions to care for health anytime and everywhere!",
        videoId: "mov_bbb.mp4",
        poster: "https://placehold.co/1600x900/1c1917/f97316?text=Software+Demo+Video+Plays+Here",
        features: [
            {
                title: "Request E-Consultation",
                desc: "HIMS patients can request a new online session instantly. Especially useful for follow-ups, post-surgery consultations, regular diabetic dosage adjustments, etc.",
                img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=80",
                reverse: false
            },
            {
                title: "Video Consultation",
                desc: "Let your patients book a video appointment just the same as normal. Now you do not have to be at your clinic to practice.",
                img: "https://images.unsplash.com/photo-1588196749597-9ff0463949ce?w=1000&q=80",
                reverse: true
            },
            {
                title: "Integration with EMR",
                desc: "While you are in a video call, you can pull up the EMR of the patient, refer medical history just like a normal face to face consultation.",
                img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
                reverse: false
            }
        ],
        showDiagram: true
    },
    ivr: {
        title: "Appointment Booking With IVR Solutions",
        subtitle: "Get a dedicated number for your clinic! Patients can call 24x7 and book/cancel appointments automatically without you having to answer the call.",
        videoId: "mov_bbb.mp4",
        poster: "https://placehold.co/1600x900/1c1917/f97316?text=IVR+Demo+Video+Plays+Here",
        features: [
            {
                title: "Dedicated 24x7 Automated Schedule",
                desc: "Provide your patients with a dedicated phone number to call and instantly interact with a voice assistant to manage their bookings.",
                img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=1000&q=80",
                reverse: false
            },
            {
                title: "Real-Time Calendar Sync",
                desc: "You can easily setup your availability in a calendar and in real-time, it will be updated across all platforms preventing double bookings.",
                img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1000&q=80",
                reverse: true
            },
            {
                title: "SMS & Email Reminders",
                desc: "Reduce patient no-shows significantly by instantly communicating with them. Send booking confirmations, reschedule links and pre-visit reminders.",
                img: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=1000&q=80",
                reverse: false
            }
        ],
        showDiagram: false
    }
};

Object.assign(productsData, {
    scheduling: {
        title: "Appointment Scheduling Software",
        subtitle: "Efficiently manage doctor appointments and clinic timings across multiple locations.",
        features: [{ title: "Calendar Sync", desc: "Real-time sync to prevent double booking.", img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=1000&q=80", reverse: false }, { title: "Automated Waitlists", desc: "Fill cancelled slots instantly.", img: "https://images.unsplash.com/photo-1516321495588-511ce2024765?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    billing: {
        title: "Medical Billing Software",
        subtitle: "Automate patient invoicing, insurance claims, and multi-gateway payments for faster revenue cycles.",
        features: [{ title: "Automated Claim Processing", desc: "Generate error-free insurance claims.", img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1000&q=80", reverse: false }, { title: "Integrated Payment Gateways", desc: "Secure online payments.", img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    emr: {
        title: "Electronic Medical/Health Records",
        subtitle: "Comprehensive patient history and clinical decision support system.",
        features: [{ title: "Complete Patient History", desc: "Access full medical background instantly.", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80", reverse: false }, { title: "Clinical Templates", desc: "Faster documentation.", img: "https://images.unsplash.com/photo-1502823403499-6e9fa2e93510?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    lims: {
        title: "LIMS Software",
        subtitle: "Automated lab workflows from sample collection to report generation.",
        features: [{ title: "Barcode Tracking", desc: "Track samples precisely.", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1000&q=80", reverse: false }, { title: "Automated Results", desc: "Instant delivery to EMR.", img: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    reminders: {
        title: "Patient Appointment Reminders",
        subtitle: "Reduce no-shows with automated SMS and Email reminders.",
        features: [{ title: "Multi-Channel Alerts", desc: "Reach patients effectively.", img: "https://images.unsplash.com/photo-1511886929837-354d827aae26?w=1000&q=80", reverse: false }, { title: "2-Way Confirmations", desc: "Patients can confirm or cancel.", img: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    inventory: {
        title: "Hospital Stock And Inventory Management",
        subtitle: "Real-time tracking of medical stock and automated procurement.",
        features: [{ title: "Real-Time Tracking", desc: "Monitor stock across departments.", img: "https://images.unsplash.com/photo-1586528116311-ad8ed7c82416?w=1000&q=80", reverse: false }, { title: "Automated Procurement", desc: "Generate POs when stock is low.", img: "https://images.unsplash.com/photo-1566421307613-2d1af7b7ab9f?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    pharmacy: {
        title: "Pharmacy Management System",
        subtitle: "Inventory control, retail billing, and e-prescription processing.",
        features: [{ title: "Seamless Dispensing", desc: "Process EMR prescriptions instantly.", img: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1000&q=80", reverse: false }, { title: "Narcotics Management", desc: "Strict compliance logs.", img: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    pms: {
        title: "Patient Management System",
        subtitle: "Manage patient lifecycle from registration to discharge.",
        features: [{ title: "Streamlined Registration", desc: "Capture demographics quickly.", img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=80", reverse: false }, { title: "Journey Tracking", desc: "Track patient movements.", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    vaccination: {
        title: "Vaccination Management",
        subtitle: "Comprehensive immunization tracking and automated reminders.",
        features: [{ title: "Auto-Scheduled Doses", desc: "Generate vaccination charts.", img: "https://images.unsplash.com/photo-1611078502334-712817293a38?w=1000&q=80", reverse: false }, { title: "Cold Chain Integration", desc: "Ensure vaccine efficacy.", img: "https://images.unsplash.com/photo-1584308666744-24d5e4b78c6e?w=1000&q=80", reverse: true }],
        showDiagram: false
    },
    doctor_app: {
        title: "Doctor Appointment App",
        subtitle: "Empower doctors to manage schedules and view patient notes on mobile.",
        features: [{ title: "On-The-Go EMR Access", desc: "View patient history securely.", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1000&q=80", reverse: false }, { title: "Virtual Consultations", desc: "Initiate video calls directly.", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=1000&q=80", reverse: true }],
        showDiagram: false
    }
});

function showLandingPage() {
    document.getElementById('dynamic-product-view').style.display = 'none';
    document.getElementById('main-landing-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu && mobileMenu.classList.contains('active')) {
        document.getElementById('hamburgerBtn').click();
    }
}

function goToLandingSection(sectionId) {
    if (sectionId === 'demo') {
        const modal = document.getElementById('demoModal');
        if (modal) modal.style.display = 'flex';
        return;
    }

    showLandingPage();
    setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    }, 50);
}

function openProductPage(productId) {
    try {
        const data = productsData[productId];
        if (!data) {
            console.error("No product data for:", productId);
            return;
        }

        let diagramHTML = data.showDiagram ? `
        <section class="diagram-section" style="padding: 40px 0 80px; background: var(--white);">
            <div class="container">
                <div class="diagram-container" style="position: relative; max-width: 800px; margin: 0 auto; height: 450px; display: flex; align-items: center; justify-content: center;">
                    <div class="diagram-center" style="position: relative; z-index: 10; background: var(--white); padding: 20px; border-radius: 50%; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08); border: 1px solid var(--light);">
                        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" alt="Dashboard" style="width: 280px; border-radius: 12px;">
                    </div>
                </div>
            </div>
        </section>
        ` : '';

        let featuresHTML = '';
        if (data.features && data.features.length > 0) {
            data.features.forEach(f => {
                featuresHTML += `
                    <div class="alt-row ${f.reverse ? 'reverse' : ''}" style="display: flex; flex-direction: ${f.reverse ? 'row-reverse' : 'row'}; gap: 60px; align-items: center; margin-bottom: 80px;">
                        <div class="alt-image" style="flex: 1;">
                            <img src="${f.img}" alt="${f.title}" style="width: 100%; border-radius: 16px; box-shadow: 0 15px 35px rgba(0,0,0,0.08); border: 1px solid rgba(0,0,0,0.05);">
                        </div>
                        <div class="alt-text" style="flex: 1;">
                            <h3 style="font-size: 2rem; color: #1e293b; margin-bottom: 20px;">${f.title}</h3>
                            <p style="color: #64748b; font-size: 1.1rem; line-height: 1.6;">${f.desc}</p>
                        </div>
                    </div>
                `;
            });
        }

        const html = `
        <div style="background: white; width: 100%; min-height: 100vh; position: relative; z-index: 9999;">
            <header class="page-header" style="background: #2563eb; position: relative; padding: 130px 0 50px; color: white; text-align: center;">
                <div class="container" style="position: relative; z-index: 2;">
                    <h1 style="font-size: 3rem; font-weight: 600; color: white; margin: 0;">${data.title}</h1>
                </div>
            </header>

            <section class="intro-section" style="padding-top: 40px; text-align: center; background: white; padding-bottom: 40px;">
                <div class="container">
                    <div class="breadcrumbs" style="text-align: left; margin-bottom: 40px; color: #64748b; font-size: 0.95rem; font-weight: 500;">
                        <a href="#" onclick="showLandingPage(); return false;" style="color: #2563eb; text-decoration: none;">Home</a> &nbsp; &gt; &nbsp; <span style="color: #0f172a;">${data.title}</span>
                    </div>
                    <h2 style="font-size: 2.2rem; color: #0f172a; margin-bottom: 16px;">${data.title}</h2>
                    <p style="color: #64748b; font-size: 1.1rem; max-width: 800px; margin: 0 auto; line-height: 1.6;">${data.subtitle}</p>
                </div>
            </section>

            ${diagramHTML}

            <section class="alternating-section" style="padding: 80px 0; background: #f8fafc;">
                <div class="container">
                    ${featuresHTML}
                </div>
            </section>

            <section class="form-section" style="padding: 80px 0; background: white;">
                <div class="container">
                    <div class="contact-box" style="background-color: #eef2ff; max-width: 800px; margin: 0 auto; padding: 50px; border-radius: 16px;">
                        <h3 style="text-align: center; font-size: 1.5rem; margin-bottom: 30px; color: #0f172a;">Contact Us for ${data.title}</h3>
                        <form action="#" method="POST" onsubmit="event.preventDefault(); alert('Demo Requested!');">
                            <div class="form-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                                <div style="grid-column: span 2; display: flex; flex-direction: column; gap: 8px;">
                                    <label style="font-size: 0.9rem; font-weight: 500; color: #64748b;">Name*</label>
                                    <input type="text" style="padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px;" required>
                                </div>
                                <div style="grid-column: span 2; display: flex; flex-direction: column; gap: 8px;">
                                    <label style="font-size: 0.9rem; font-weight: 500; color: #64748b;">Mobile Number*</label>
                                    <input type="tel" style="padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px;" required>
                                </div>
                                <div style="grid-column: span 2; margin-top: 10px;">
                                    <button type="submit" style="background: #2563eb; color: white; border: none; padding: 14px 40px; border-radius: 8px; width: 100%; cursor: pointer;">Submit Demo Request</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </div>
        `;

        document.getElementById('main-landing-view').style.display = 'none';
        const dynView = document.getElementById('dynamic-product-view');
        dynView.innerHTML = html;
        dynView.style.display = 'block';
        dynView.style.minHeight = '100vh'; // Force exact rendering
        dynView.style.visibility = 'visible';
        dynView.style.opacity = '1';

        setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 50);

        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            document.getElementById('hamburgerBtn').click();
        }
    } catch (error) {
        alert("An error occurred loading the page: " + error.message);
        console.error(error);
    }
}

// Show specific ABDM Landing Page
function showABDMPage() {
    const html = `
    <div style="background: white; width: 100%; min-height: 100vh; position: relative; z-index: 9999;">
        <!-- Hero Section -->
        <section style="position: relative; padding: 150px 0 100px; background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%); overflow: hidden;">
            <!-- Background Elements -->
            <div style="position: absolute; top: 0; right: 0; width: 60%; height: 100%; opacity: 0.15; background-image: url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000'); background-size: cover; background-position: center; mix-blend-mode: overlay;"></div>
            <div style="position: absolute; bottom: -40px; right: 5%; font-size: 10rem; font-weight: 900; color: rgba(255,255,255,0.04); line-height: 1; pointer-events: none; white-space: nowrap; font-family: sans-serif;">आयुष्मान भारत</div>
            
            <div class="container" style="position: relative; z-index: 2;">
                <!-- Breadcrumbs -->
                <div class="breadcrumbs" style="text-align: left; margin-bottom: 30px; color: #94a3b8; font-size: 0.95rem; font-weight: 500;">
                    <a href="#" onclick="showLandingPage(); return false;" style="color: #60a5fa; text-decoration: none;">Home</a> &nbsp; &gt; &nbsp; <span style="color: white;">ABDM Integration</span>
                </div>
                
                <div style="display: flex; flex-wrap: wrap; gap: 50px; align-items: center;">
                    
                    <!-- Left Column: Content + Form -->
                    <div style="flex: 1.2; min-width: 350px;">
                        <h1 style="color: white; font-size: 3.5rem; font-weight: 800; margin-bottom: 20px; line-height: 1.1;">Ayushman Bharat Digital Mission!</h1>
                        <p style="color: #cbd5e1; font-size: 1.15rem; margin-bottom: 40px; line-height: 1.6; max-width: 90%;">Ayushman Bharat's digital mission is transforming healthcare access with digital innovation. Explore here for insights into its implementation, impact, and ongoing developments shaping the nation's healthcare landscape.</p>
                        
                        <!-- Form box -->
                        <div style="background: white; padding: 30px; border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.2);">
                            <form onsubmit="event.preventDefault(); alert('Request Submitted!'); showLandingPage();" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                                <div style="grid-column: span 1;">
                                    <input type="text" placeholder="Doctor/Hospital Name" style="width: 100%; padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.95rem; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#2563eb'" onblur="this.style.borderColor='#e2e8f0'" required>
                                </div>
                                <div style="grid-column: span 1;">
                                    <select style="width: 100%; padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.95rem; color: #64748b; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#2563eb'" onblur="this.style.borderColor='#e2e8f0'" required>
                                        <option value="" disabled selected>Speciality</option>
                                        <option>Cardiology</option>
                                        <option>General Physician</option>
                                        <option>Orthopedics</option>
                                        <option>Pediatrics</option>
                                    </select>
                                </div>
                                <div style="grid-column: span 1;">
                                    <input type="tel" placeholder="🇮🇳 Mobile Number" style="width: 100%; padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.95rem; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#2563eb'" onblur="this.style.borderColor='#e2e8f0'" required>
                                </div>
                                <div style="grid-column: span 1;">
                                    <select style="width: 100%; padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.95rem; color: #64748b; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#2563eb'" onblur="this.style.borderColor='#e2e8f0'" required>
                                        <option value="" disabled selected>Business Type</option>
                                        <option>Hospital</option>
                                        <option>Clinic</option>
                                        <option>Pharmacy</option>
                                    </select>
                                </div>
                                <div style="grid-column: span 1;">
                                    <input type="email" placeholder="Email ID" style="width: 100%; padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.95rem; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#2563eb'" onblur="this.style.borderColor='#e2e8f0'" required>
                                </div>
                                <div style="grid-column: span 1;">
                                    <input type="url" placeholder="Website (If Available)" style="width: 100%; padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.95rem; outline: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#2563eb'" onblur="this.style.borderColor='#e2e8f0'">
                                </div>
                                <div style="grid-column: span 2;">
                                    <textarea placeholder="Your Message" rows="3" style="width: 100%; padding: 12px 15px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 0.95rem; outline: none; resize: none; transition: border-color 0.3s;" onfocus="this.style.borderColor='#2563eb'" onblur="this.style.borderColor='#e2e8f0'"></textarea>
                                </div>
                                <div style="grid-column: span 2; display: flex; align-items: flex-start; gap: 10px; margin-top: 5px;">
                                    <input type="checkbox" id="privacy" required style="width: 16px; height: 16px; cursor: pointer; margin-top: 3px;">
                                    <label for="privacy" style="font-size: 0.85rem; color: #64748b; cursor: pointer; line-height: 1.4;">I have read and agree to the <a href="#" style="color: #2563eb;">Privacy Policy</a>.</label>
                                </div>
                                <div style="grid-column: span 2; margin-top: 5px;">
                                    <button type="submit" style="width: 100%; background: #2563eb; color: white; border: none; padding: 14px; border-radius: 6px; font-size: 1rem; font-weight: 600; cursor: pointer; box-shadow: 0 4px 15px rgba(37,99,235,0.3); transition: transform 0.2s, background 0.3s;" onmouseover="this.style.background='#1d4ed8'; this.style.transform='translateY(-2px)';" onmouseout="this.style.background='#2563eb'; this.style.transform='translateY(0)';">Start Free Demo</button>
                                </div>
                            </form>
                        </div>
                    </div>
                    
                    <!-- Right Column: Illustration -->
                    <div style="flex: 1; min-width: 300px; display: flex; justify-content: center; position: relative;">
                        <!-- Using a relevant modern doctor illustration image matching the aesthetic -->
                        <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80" alt="Doctor Digital Health" style="max-width: 100%; height: auto; border-radius: 20px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); border: 4px solid rgba(255, 255, 255, 0.1);">
                    </div>
                    
                </div>
            </div>
        </section>
        
        <!-- Info Section -->
        <section style="padding: 80px 0; background: #f8fafc; text-align: center;">
            <div class="container">
                <h2 style="font-size: 2.2rem; color: #0f172a; margin-bottom: 20px;">Seamless Integration with ABDM</h2>
                <p style="color: #475569; font-size: 1.1rem; max-width: 800px; margin: 0 auto; line-height: 1.6;">Our platform natively connects with the Ayushman Bharat Digital Mission, allowing your facility to generate ABHA IDs, link health records, and participate in India's digital health ecosystem effortlessly.</p>
            </div>
        </section>
    </div>
    `;

    document.getElementById('main-landing-view').style.display = 'none';
    const dynView = document.getElementById('dynamic-product-view');
    dynView.innerHTML = html;
    dynView.style.display = 'block';
    dynView.style.minHeight = '100vh';
    dynView.style.visibility = 'visible';
    dynView.style.opacity = '1';

    setTimeout(() => window.scrollTo({ top: 0, behavior: 'instant' }), 50);

    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu && mobileMenu.classList.contains('active')) {
        document.getElementById('hamburgerBtn').click();
    }
}
