let users = JSON.parse(localStorage.getItem('quizUsers')) || { b: 'b' }; // Preseed user 'b' so login b succeeds for quick test
let currentUser = null;
let currentSubject = "";
let currentLevel = "";
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];

function persistUsers() {
    localStorage.setItem('quizUsers', JSON.stringify(users));
}

function clearLoginFields() {
    document.getElementById('login-username').value = '';
    document.getElementById('login-password').value = '';
}

function clearRegisterFields() {
    document.getElementById('register-username').value = '';
    document.getElementById('register-password').value = '';
}

persistUsers();

const questions = {
    "Cloud Computing": {
        "Simple": [
            { q: "What is cloud computing?", options: ["Storing data on local servers", "Using internet-based computing resources", "Building physical data centers"], answer: "Using internet-based computing resources" },
            { q: "Which of the following is a major cloud provider?", options: ["Microsoft", "Amazon Web Services (AWS)", "Google"], answer: "Amazon Web Services (AWS)" },
            { q: "What does 'IaaS' stand for?", options: ["Infrastructure as a Service", "Internet as a Service", "Information as a Service"], answer: "Infrastructure as a Service" },
            { q: "Which service allows you to run virtual machines in the cloud?", options: ["EC2", "S3", "RDS"], answer: "EC2" },
            { q: "What is the benefit of cloud computing?", options: ["Higher costs", "Scalability and flexibility", "Limited access"], answer: "Scalability and flexibility" },
            { q: "What does 'PaaS' stand for?", options: ["Platform as a Service", "Personal as a Service", "Process as a Service"], answer: "Platform as a Service" },
            { q: "Which cloud model is entirely on the internet?", options: ["Private cloud", "Public cloud", "Hybrid cloud"], answer: "Public cloud" },
            { q: "What is 'SaaS'?", options: ["Software as a Service", "Storage as a Service", "Security as a Service"], answer: "Software as a Service" },
            { q: "Which AWS service is used for object storage?", options: ["EC2", "S3", "Lambda"], answer: "S3" },
            { q: "What is a virtual machine?", options: ["Physical computer", "Software emulation of a computer", "Network device"], answer: "Software emulation of a computer" }
        ],
        "Moderate": [
            { q: "What is the difference between public and private cloud?", options: ["Public is free, private is paid", "Public is shared, private is dedicated", "Public is local, private is remote"], answer: "Public is shared, private is dedicated" },
            { q: "Which AWS service is used for serverless computing?", options: ["EC2", "S3", "Lambda"], answer: "Lambda" },
            { q: "What is 'hybrid cloud'?", options: ["Combination of public and private clouds", "Only public clouds", "Only private clouds"], answer: "Combination of public and private clouds" },
            { q: "What is 'elasticity' in cloud computing?", options: ["Fixed resources", "Ability to scale resources up and down", "Data compression"], answer: "Ability to scale resources up and down" },
            { q: "Which service provides managed databases?", options: ["EC2", "S3", "RDS"], answer: "RDS" },
            { q: "What is 'CDN'?", options: ["Content Delivery Network", "Cloud Data Node", "Central Data Network"], answer: "Content Delivery Network" },
            { q: "Which cloud provider offers Azure?", options: ["Amazon", "Microsoft", "Google"], answer: "Microsoft" },
            { q: "What is 'multi-cloud' strategy?", options: ["Using multiple clouds from same provider", "Using clouds from different providers", "Using only one cloud"], answer: "Using clouds from different providers" },
            { q: "What is 'cloud migration'?", options: ["Moving data to cloud", "Moving cloud to data", "Deleting data"], answer: "Moving data to cloud" },
            { q: "Which service is used for load balancing?", options: ["ELB", "S3", "RDS"], answer: "ELB" }
        ],
        "Hard": [
            { q: "What is 'serverless architecture'?", options: ["No servers used", "Servers managed by provider", "User manages servers"], answer: "Servers managed by provider" },
            { q: "What is 'cloud bursting'?", options: ["Cloud explosion", "Using public cloud when private is full", "Data backup"], answer: "Using public cloud when private is full" },
            { q: "What is 'fog computing'?", options: ["Computing near data source", "Cloud computing in fog", "Weather prediction"], answer: "Computing near data source" },
            { q: "What is 'edge computing'?", options: ["Computing at network edge", "Central computing", "Mobile computing"], answer: "Computing at network edge" },
            { q: "What is 'containerization' in cloud?", options: ["Packing applications", "Storing containers", "Shipping goods"], answer: "Packing applications" },
            { q: "What is 'Kubernetes'?", options: ["Container orchestration", "Database", "Storage"], answer: "Container orchestration" },
            { q: "What is 'microservices'?", options: ["Small services", "Large monolithic apps", "Hardware"], answer: "Small services" },
            { q: "What is 'DevOps' in cloud?", options: ["Development and Operations", "Device Operations", "Data Operations"], answer: "Development and Operations" },
            { q: "What is 'CI/CD'?", options: ["Continuous Integration/Continuous Deployment", "Cloud Integration/Cloud Deployment", "Code Integration/Code Deployment"], answer: "Continuous Integration/Continuous Deployment" },
            { q: "What is 'cloud security'?", options: ["Securing cloud resources", "Physical security", "Data encryption only"], answer: "Securing cloud resources" }
        ]
    },
    "Data Analytics": {
        "Simple": [
            { q: "What is data analytics?", options: ["Storing data", "Analyzing data for insights", "Deleting data"], answer: "Analyzing data for insights" },
            { q: "Which tool is used for data visualization?", options: ["Tableau", "Word", "Excel"], answer: "Tableau" },
            { q: "What is 'big data'?", options: ["Small data", "Large and complex data sets", "Old data"], answer: "Large and complex data sets" },
            { q: "What does 'SQL' stand for?", options: ["Structured Query Language", "Simple Query Language", "Standard Query Language"], answer: "Structured Query Language" },
            { q: "What is a 'database'?", options: ["Collection of data", "Single file", "Program"], answer: "Collection of data" },
            { q: "What is 'data mining'?", options: ["Extracting patterns from data", "Mining minerals", "Data storage"], answer: "Extracting patterns from data" },
            { q: "Which language is used for data analysis?", options: ["Python", "HTML", "CSS"], answer: "Python" },
            { q: "What is 'machine learning'?", options: ["Learning machines", "AI algorithms learning from data", "Manual learning"], answer: "AI algorithms learning from data" },
            { q: "What is 'data visualization'?", options: ["Hiding data", "Presenting data graphically", "Storing data"], answer: "Presenting data graphically" },
            { q: "What is 'ETL'?", options: ["Extract, Transform, Load", "Edit, Transfer, Load", "Enter, Transform, Leave"], answer: "Extract, Transform, Load" }
        ],
        "Moderate": [
            { q: "What is 'predictive analytics'?", options: ["Predicting future", "Analyzing past data", "Forecasting trends"], answer: "Forecasting trends" },
            { q: "What is 'data warehouse'?", options: ["Storage for data", "Central repository for data", "Data deletion"], answer: "Central repository for data" },
            { q: "What is 'NoSQL'?", options: ["Not SQL", "Non-relational databases", "New SQL"], answer: "Non-relational databases" },
            { q: "What is 'Hadoop'?", options: ["Framework for big data", "Database", "Programming language"], answer: "Framework for big data" },
            { q: "What is 'Spark'?", options: ["Fast data processing", "Car engine", "Database"], answer: "Fast data processing" },
            { q: "What is 'data cleansing'?", options: ["Cleaning data", "Removing errors and inconsistencies", "Washing data"], answer: "Removing errors and inconsistencies" },
            { q: "What is 'A/B testing'?", options: ["Testing two versions", "Alphabet test", "Binary test"], answer: "Testing two versions" },
            { q: "What is 'regression analysis'?", options: ["Going back", "Predicting relationships", "Data regression"], answer: "Predicting relationships" },
            { q: "What is 'clustering' in data?", options: ["Grouping similar data", "Data storage", "Data deletion"], answer: "Grouping similar data" },
            { q: "What is 'time series analysis'?", options: ["Analyzing time", "Data over time", "Clock analysis"], answer: "Data over time" }
        ],
        "Hard": [
            { q: "What is 'deep learning'?", options: ["Shallow learning", "Neural networks with many layers", "Basic learning"], answer: "Neural networks with many layers" },
            { q: "What is 'natural language processing'?", options: ["Processing languages", "AI understanding human language", "Language translation"], answer: "AI understanding human language" },
            { q: "What is 'reinforcement learning'?", options: ["Learning by reward", "Passive learning", "Supervised learning"], answer: "Learning by reward" },
            { q: "What is 'dimensionality reduction'?", options: ["Reducing dimensions", "Simplifying data features", "Data compression"], answer: "Simplifying data features" },
            { q: "What is 'anomaly detection'?", options: ["Detecting normal data", "Finding outliers", "Data normalization"], answer: "Finding outliers" },
            { q: "What is 'sentiment analysis'?", options: ["Analyzing feelings", "Determining sentiment in text", "Emotion detection"], answer: "Determining sentiment in text" },
            { q: "What is 'data lake'?", options: ["Lake of data", "Storage for raw data", "Data pond"], answer: "Storage for raw data" },
            { q: "What is 'MapReduce'?", options: ["Programming model", "Data mapping and reducing", "GPS"], answer: "Data mapping and reducing" },
            { q: "What is 'gradient boosting'?", options: ["Boosting gradients", "Ensemble learning technique", "Data boosting"], answer: "Ensemble learning technique" },
            { q: "What is 'convolutional neural network'?", options: ["CNN", "Network for images", "Simple network"], answer: "Network for images" }
        ]
    },
    "Full Stack": {
        "Simple": [
            { q: "What is full stack development?", options: ["Front-end only", "Back-end only", "Both front-end and back-end"], answer: "Both front-end and back-end" },
            { q: "Which language is used for front-end?", options: ["JavaScript", "Python", "Java"], answer: "JavaScript" },
            { q: "What is HTML?", options: ["HyperText Markup Language", "Programming language", "Database"], answer: "HyperText Markup Language" },
            { q: "What is CSS?", options: ["Cascading Style Sheets", "Programming language", "Database"], answer: "Cascading Style Sheets" },
            { q: "What is a 'framework'?", options: ["Tool for development", "Pre-written code", "Hardware"], answer: "Pre-written code" },
            { q: "Which is a back-end language?", options: ["Node.js", "React", "HTML"], answer: "Node.js" },
            { q: "What is 'API'?", options: ["Application Programming Interface", "App Program Interface", "Advanced Program Interface"], answer: "Application Programming Interface" },
            { q: "What is 'database'?", options: ["Data storage", "Programming tool", "Web page"], answer: "Data storage" },
            { q: "What is 'Git'?", options: ["Version control", "Programming language", "Database"], answer: "Version control" },
            { q: "What is 'responsive design'?", options: ["Design for all devices", "Fixed design", "Mobile only"], answer: "Design for all devices" }
        ],
        "Moderate": [
            { q: "What is 'MERN stack'?", options: ["MongoDB, Express, React, Node", "MySQL, Express, React, Node", "MongoDB, Express, Ruby, Node"], answer: "MongoDB, Express, React, Node" },
            { q: "What is 'REST API'?", options: ["Representational State Transfer", "Restful API", "Remote API"], answer: "Representational State Transfer" },
            { q: "What is 'MVC'?", options: ["Model View Controller", "Main View Controller", "Model Visual Controller"], answer: "Model View Controller" },
            { q: "What is 'authentication'?", options: ["Verifying user identity", "Storing data", "Sending emails"], answer: "Verifying user identity" },
            { q: "What is 'deployment'?", options: ["Making app live", "Coding", "Testing"], answer: "Making app live" },
            { q: "What is 'version control'?", options: ["Tracking changes", "Controlling versions", "File management"], answer: "Tracking changes" },
            { q: "What is 'middleware'?", options: ["Software bridge", "Hardware", "Database"], answer: "Software bridge" },
            { q: "What is 'ORM'?", options: ["Object Relational Mapping", "Object Resource Mapping", "Online Resource Mapping"], answer: "Object Relational Mapping" },
            { q: "What is 'session management'?", options: ["Managing user sessions", "Time management", "Data management"], answer: "Managing user sessions" },
            { q: "What is 'scalability'?", options: ["Handling growth", "Reducing size", "Speed"], answer: "Handling growth" }
        ],
        "Hard": [
            { q: "What is 'microservices architecture'?", options: ["Small services", "Large monolithic apps", "Single service"], answer: "Small services" },
            { q: "What is 'containerization'?", options: ["Packing apps", "Using Docker", "Virtual machines"], answer: "Using Docker" },
            { q: "What is 'serverless'?", options: ["No servers", "Managed servers", "User servers"], answer: "Managed servers" },
            { q: "What is 'CI/CD pipeline'?", options: ["Continuous Integration/Deployment", "Code Integration/Deployment", "Cloud Integration/Deployment"], answer: "Continuous Integration/Deployment" },
            { q: "What is 'JWT'?", options: ["JSON Web Token", "Java Web Token", "JavaScript Web Token"], answer: "JSON Web Token" },
            { q: "What is 'GraphQL'?", options: ["Query language", "Database", "API"], answer: "Query language" },
            { q: "What is 'WebSocket'?", options: ["Real-time communication", "HTTP protocol", "Database"], answer: "Real-time communication" },
            { q: "What is 'OAuth'?", options: ["Authorization framework", "Authentication", "Encryption"], answer: "Authorization framework" },
            { q: "What is 'Docker'?", options: ["Container platform", "Virtual machine", "Database"], answer: "Container platform" },
            { q: "What is 'Kubernetes'?", options: ["Container orchestration", "Database", "Programming language"], answer: "Container orchestration" }
        ]
    }
};

function showRegister() {
    document.body.style.alignItems = 'center';
    document.getElementById("login-container").classList.add("hidden");
    document.getElementById("register-container").classList.remove("hidden");
}

function showLogin() {
    document.body.style.alignItems = 'center';
    document.getElementById("register-container").classList.add("hidden");
    document.getElementById("login-container").classList.remove("hidden");
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => {
        toast.className = 'toast hidden';
    }, 2200);
}

function register() {
    const user = document.getElementById("register-username").value.trim();
    const pass = document.getElementById("register-password").value.trim();

    if (!user || !pass) {
        showToast("Please enter both username and password.", 'error');
        return;
    }

    if (users[user]) {
        showToast("Username already exists. Please choose a different one.", 'error');
        return;
    }

    users[user] = pass;
    persistUsers();
    clearRegisterFields();
    showToast("Registered successfully! Please login.", 'success');
    showLogin();
}

function login() {
    const user = document.getElementById("login-username").value.trim();
    const pass = document.getElementById("login-password").value.trim();
    const loader = document.getElementById("login-loader");

    if (!user || !pass) {
        showToast("Please enter both username and password for login.", 'error');
        return;
    }

    // Show loader animation and disable input while verifying
    loader.classList.remove("hidden");
    document.getElementById("login-container").classList.add("loading");

    setTimeout(() => {
        loader.classList.add("hidden");
        document.getElementById("login-container").classList.remove("loading");

        if (users[user] === pass) {
            currentUser = user;
            clearLoginFields();
            showToast(`Welcome back, ${user}!`, 'success');
            document.getElementById("login-container").classList.add("hidden");
            document.getElementById("subject-container").classList.remove("hidden");
        } else {
            showToast("Invalid credentials", 'error');
        }
    }, 700);
}

function selectSubject(subject) {
    currentSubject = subject;
    document.body.style.alignItems = 'flex-start';
    document.getElementById("subject-container").classList.add("hidden");
    document.getElementById("level-container").classList.remove("hidden");
}

function startQuiz(level) {
    currentLevel = level;
    currentQuestions = questions[currentSubject][level];
    currentQuestionIndex = 0;
    userAnswers = new Array(currentQuestions.length).fill(null);
    document.getElementById("level-container").classList.add("hidden");
    document.getElementById("quiz-subject").innerText = currentSubject + " - " + level + " Quiz";
    showCurrentQuestion();
    document.getElementById("quiz-container").classList.remove("hidden");
}

function showCurrentQuestion() {
    const loader = document.getElementById("quiz-loader");
    const container = document.getElementById("question-container");
    const quizContainer = document.getElementById("quiz-container");

    loader.classList.remove("hidden");
    quizContainer.classList.add("dimmed");

    setTimeout(() => {
        loader.classList.add("hidden");
        quizContainer.classList.remove("dimmed");

        const question = currentQuestions[currentQuestionIndex];
        
        // Update progress
        const progressPercent = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
        document.getElementById("progress-fill").style.width = progressPercent + "%";
        document.getElementById("progress-text").innerText = `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
        
        let qHtml = `<div class="question-card animated">
            <div class="question-text">${question.q}</div>
            <div class="options-container">`;
    
        question.options.forEach((opt, optIndex) => {
            const isChecked = userAnswers[currentQuestionIndex] === opt ? 'checked' : '';
            qHtml += `<label class="option-label">
                <input type="radio" name="q${currentQuestionIndex}" value="${opt}" ${isChecked} onchange="saveAnswer('${opt}')">
                <span class="option-text">${opt}</span>
            </label>`;
        });
    
        qHtml += `</div></div>`;
    
        // Navigation buttons
        qHtml += `<div class="navigation-buttons">`;
        if (currentQuestionIndex > 0) {
            qHtml += `<button class="nav-btn prev-btn" onclick="previousQuestion()">Previous</button>`;
        }
        if (currentQuestionIndex < currentQuestions.length - 1) {
            qHtml += `<button class="nav-btn next-btn" onclick="nextQuestion()">Next</button>`;
        } else {
            qHtml += `<button class="nav-btn submit-btn" onclick="submitQuiz()">Submit Quiz</button>`;
        }
        qHtml += `</div>`;
    
        container.innerHTML = qHtml;
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 250);
}

function saveAnswer(answer) {
    userAnswers[currentQuestionIndex] = answer;
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        showCurrentQuestion();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showCurrentQuestion();
    }
}

function submitQuiz() {
    let score = 0;
    let resultHTML = "";

    currentQuestions.forEach((q, index) => {
        const userAns = userAnswers[index];
        if (userAns === q.answer) {
            score++;
            resultHTML += `<div class="result-item correct">
                <strong>Q${index + 1}. ${q.q}</strong>
                <div class="answer-status">✓ Correct</div>
            </div>`;
        } else {
            resultHTML += `<div class="result-item wrong">
                <strong>Q${index + 1}. ${q.q}</strong>
                <div class="user-answer">Your answer: ${userAns || 'Not answered'}</div>
                <div class="correct-answer">Correct answer: ${q.answer}</div>
            </div>`;
        }
    });

    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("results").innerHTML = resultHTML;
    document.getElementById("score").innerText = `Score: ${score}/${currentQuestions.length}`;
    document.getElementById("result-container").classList.remove("hidden");
}

function exitQuiz() {
    currentUser = null;
    currentSubject = "";
    currentLevel = "";
    currentQuestions = [];
    currentQuestionIndex = 0;
    userAnswers = [];
    document.body.style.alignItems = 'center';
    document.getElementById("result-container").classList.add("hidden");
    document.getElementById("login-container").classList.remove("hidden");
}
