const courses = [
    { id: 1, title: 'Python Full Course', subtitle: 'Master Python for Data Science & AI', tag: 'Full Tutorial 2026', image: 'python', video: 'https://www.youtube.com/watch?v=rfscVS0vtbw', price: '$15.99', category: 'Programming' },
    { id: 2, title: 'Java Mastery', subtitle: 'Advanced Java Programming Patterns', tag: 'Advanced', image: 'java', video: 'https://www.youtube.com/watch?v=A74TOX803D0', price: '$19.99', category: 'Programming' },
    { id: 3, title: 'Modern JavaScript', subtitle: 'ES6+ and Modern Development', tag: 'Core', image: 'js', video: 'https://www.youtube.com/watch?v=PkZNo7MFNFg', price: '$12.99', category: 'Programming' },
    { id: 4, title: 'SQL in 4 Hours', subtitle: 'Database Management for Beginners', tag: 'Data', image: 'sql', video: 'https://www.youtube.com/watch?v=HXV3zeQKqGY', price: '$9.99', category: 'Data' },
    { id: 5, title: 'React Framework', subtitle: 'Building Premium Web Interfaces', tag: 'Frontend', image: 'react', video: 'https://www.youtube.com/watch?v=bMknfKXIFA8', price: '$14.99', category: 'Web' },
    { id: 6, title: 'Node.js Backend', subtitle: 'Server-side JS with Express', tag: 'Backend', image: 'node', video: 'https://www.youtube.com/watch?v=TlB_eWDSMt4', price: '$14.99', category: 'Web' },
    { id: 7, title: 'Data Science Roadmap', subtitle: 'Your Path to becoming a Scientist', tag: 'Career', image: 'science', video: 'https://www.youtube.com/watch?v=ua-CiDNNj30', price: '$24.99', category: 'Data' },
    { id: 8, title: 'Web Development 2026', subtitle: 'The Ultimate Guide to Full Stack', tag: 'Updated', image: 'web', video: 'https://www.youtube.com/watch?v=mU6anWqZJcc', price: '$29.99', category: 'Web' },
    { id: 9, title: 'Docker & Kubernetes', subtitle: 'Containerize and Orchestrate', tag: 'DevOps', image: 'docker', video: 'https://www.youtube.com/watch?v=3c-iBn73dDE', price: '$18.99', category: 'Cloud' },
    { id: 10, title: 'AWS Cloud Practitioner', subtitle: 'Master the Cloud Architecture', tag: 'Cloud', image: 'aws', video: 'https://www.youtube.com/watch?v=3hLmDS179YE', price: '$22.99', category: 'Cloud' },
    { id: 11, title: 'Machine Learning A-Z', subtitle: 'Algorithms and Models in Python', tag: 'AI', image: 'ai', video: 'https://www.youtube.com/watch?v=GwIo3gDZCVQ', price: '$34.99', category: 'Data' },
    { id: 12, title: 'Cybersecurity Basics', subtitle: 'Protect Your Applications', tag: 'Security', image: 'security', video: 'https://www.youtube.com/watch?v=inWWhr5tnEA', price: '$16.99', category: 'Programming' }
];
const courseGrid = document.getElementById('courseGrid');
const searchInput = document.getElementById('courseSearch');

let selectedCourse = null;

let currentCategory = 'all';
let currentSort = 'default';

function renderCourses(filter = '') {
    courseGrid.innerHTML = '';
    let filtered = courses.filter(c => {
        const matchesSearch = c.title.toLowerCase().includes(filter.toLowerCase()) || c.subtitle.toLowerCase().includes(filter.toLowerCase());
        const matchesCategory = currentCategory === 'all' || c.category === currentCategory;
        return matchesSearch && matchesCategory;
    });

    if (currentSort === 'price-low') {
        filtered.sort((a, b) => parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', '')));
    } else if (currentSort === 'price-high') {
        filtered.sort((a, b) => parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', '')));
    } else if (currentSort === 'name-a') {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    filtered.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.onclick = () => openPayment(course);
        card.innerHTML = `
            <div class="course-image">
                <span class="course-tag">${course.tag}</span>
                <div style="font-size: 3rem;">${getEmoji(course.image)}</div>
            </div>
            <div class="course-info">
                <h3>${course.title}</h3>
                <p>${course.subtitle}</p>
            </div>
        `;
        courseGrid.appendChild(card);
    });
}

function getEmoji(type) {
    const emojis = {
        python: '🐍',
        java: '☕',
        js: '🟨',
        sql: '🗄️',
        react: '⚛️',
        node: '🟢',
        science: '📊',
        web: '🌐',
        docker: '🐳',
        aws: '☁️',
        ai: '🧠',
        security: '🔒'
    };
    return emojis[type] || '📚';
}

searchInput.addEventListener('input', (e) => {
    renderCourses(e.target.value);
});

const sortSelect = document.getElementById('courseSort');
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderCourses(searchInput.value);
    });
}

const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.getAttribute('data-filter');
            renderCourses(searchInput.value);
        });
    });
}

// Theme Toggle
const themeToggleBtn = document.getElementById('themeToggle');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeToggleBtn.innerText = '🌙';
        } else {
            themeToggleBtn.innerText = '☀️';
        }
    });
}

// Auth Logic
const authModal = document.getElementById('authModal');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const closeAuth = document.getElementById('closeAuth');
const authForm = document.getElementById('authForm');
const modalTitle = document.getElementById('modalTitle');
const authMessage = document.getElementById('authMessage');
const toggleAuth = document.getElementById('toggleAuth');
const toggleText = document.getElementById('toggleText');
const submitBtn = document.getElementById('submitBtn');

const authLinks = document.getElementById('authLinks');
const userProfile = document.getElementById('userProfile');
const logoutBtn = document.getElementById('logoutBtn');

let isLoginMode = true;
let isLoggedIn = false;

function updateModalMode() {
    if (isLoginMode) {
        modalTitle.innerText = 'Login';
        submitBtn.innerText = 'Login';
        toggleText.innerText = "Don't have an account?";
        toggleAuth.innerText = 'Sign up';
        authMessage.classList.add('hidden');
    } else {
        modalTitle.innerText = 'Create Account';
        submitBtn.innerText = 'Sign up';
        toggleText.innerText = "Already have an account?";
        toggleAuth.innerText = 'Log in';
    }
}

loginBtn.onclick = () => {
    isLoginMode = true;
    updateModalMode();
    authModal.style.display = 'flex';
};

signupBtn.onclick = () => {
    isLoginMode = false;
    updateModalMode();
    authModal.style.display = 'flex';
};

toggleAuth.onclick = (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    updateModalMode();
};

closeAuth.onclick = () => authModal.style.display = 'none';

authForm.onsubmit = (e) => {
    e.preventDefault();
    if (isLoginMode) {
        authModal.style.display = 'none';
        authLinks.classList.add('hidden');
        userProfile.classList.remove('hidden');
        isLoggedIn = true;
    } else {
        // Sign up flow: show success and switch to login
        authMessage.classList.remove('hidden');
        submitBtn.disabled = true;
        isLoginMode = true;
        setTimeout(() => {
            updateModalMode();
            submitBtn.disabled = false;
        }, 2000);
    }
};

logoutBtn.onclick = () => {
    authLinks.classList.remove('hidden');
    userProfile.classList.add('hidden');
    isLoggedIn = false;
};

// Payment Logic
const paymentModal = document.getElementById('paymentModal');
const closePayment = document.getElementById('closePayment');
const payGpay = document.getElementById('payGpay');
const payPhonePe = document.getElementById('payPhonePe');
const selectedCourseName = document.getElementById('selectedCourseName');

function openPayment(course) {
    if (!isLoggedIn) {
        alert("Please log in or sign up to enroll in this course.");
        isLoginMode = true;
        updateModalMode();
        authModal.style.display = 'flex';
        return;
    }
    selectedCourse = course;
    selectedCourseName.innerText = `Enrolling in: ${course.title}`;
    document.getElementById('displayCoursePrice').innerText = `Total Amount: ${course.price}`;
    document.getElementById('paymentPhone').value = '';
    paymentModal.style.display = 'flex';
}

closePayment.onclick = () => paymentModal.style.display = 'none';

function simulatePayment() {
    const btnContent = this.innerHTML;
    this.innerHTML = "Processing...";
    this.disabled = true;
    
    setTimeout(() => {
        window.open(selectedCourse.video, '_blank');
        paymentModal.style.display = 'none';
        this.innerHTML = btnContent;
        this.disabled = false;
    }, 1500);
}

payGpay.onclick = simulatePayment;
payPhonePe.onclick = simulatePayment;

window.onclick = (e) => { 
    if(e.target == authModal) authModal.style.display = 'none'; 
    if(e.target == paymentModal) paymentModal.style.display = 'none';
};

// AI Assistant Logic
const aiWidget = document.getElementById('aiWidget');
const aiChatWindow = document.getElementById('aiChatWindow');
const closeChat = document.getElementById('closeChat');
const aiInput = document.getElementById('aiInput');
const sendAiBtn = document.getElementById('sendAiBtn');
const aiMessages = document.getElementById('aiMessages');

aiWidget.onclick = () => aiChatWindow.classList.toggle('hidden');
closeChat.onclick = () => aiChatWindow.classList.add('hidden');

function addMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `message ${type}`;
    msg.innerText = text;
    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}

function handleAiResponse(userMsg) {
    const input = userMsg.toLowerCase();
    let response = "I'm not sure about that. Try asking about specific skills like Python, Node, React, or Docker!";
    
    if (input.match(/\b(hello|hi|hey|greetings)\b/)) {
        response = "Hello! Looking to level up your skills today?";
    } else if (input.includes('price') || input.includes('cost')) {
        response = "Our premium courses range from $9.99 to $34.99 for lifetime access!";
    } else {
        const foundCourse = courses.find(c => {
            const titleWords = c.title.toLowerCase().split(/[\s&]+/);
            return titleWords.some(word => word.length > 2 && input.includes(word)) ||
                   input.includes(c.tag.toLowerCase()) ||
                   input.includes(c.category.toLowerCase());
        });
        
        if (foundCourse) {
            response = `Yes! We offer an excellent course called "${foundCourse.title}". It focuses on "${foundCourse.subtitle}" and is currently available for ${foundCourse.price}.`;
        }
    }

    setTimeout(() => {
        addMessage(response, 'ai');
    }, 1000);
}

sendAiBtn.onclick = () => {
    const text = aiInput.value.trim();
    if (text) {
        addMessage(text, 'user');
        aiInput.value = '';
        handleAiResponse(text);
    }
};

aiInput.onkeypress = (e) => {
    if (e.key === 'Enter') sendAiBtn.click();
};

// Initial Render
renderCourses();
