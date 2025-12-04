// script.js (الكود النهائي والمعدّل)

// --------------------------------------
// 1. المتغيرات العالمية للتحكم في حالة الاختبار
// --------------------------------------
let currentQuestionIndex = 0; 
let score = 0; 
let currentQuestion; 

// --------------------------------------
// 2. مصفوفة بيانات الاختبار
// --------------------------------------
const quizData = [
    {
        question: "أحمد أراد أن يشارك في مسابقة الشعر، لكن زملاءه سخروا من صوته وقالوا له: 'لا تحاول، ستقدم أداءً سيئاً.' ما هو أقوى رد يمكن أن يقوم به أحمد؟",
        options: [
            "1. أشعر بالخجل وأغادر المكان فوراً وأتجنب النظر إليهم.", 
            "2. أقول بثقة: 'شكراً على رأيك، لكن قراري هو أنني سأشارك، ومستواي لا يحدده رأي شخص واحد.'", 
            "3. أحاول الضحك معهم أو أبكي بصمت لعلهم يتوقفون.",
        ],
        correctKey: 1, 
        positiveFeedback: "إجابة قوية وممتازة! 💪 الثقة بالنفس تجعلك أقوى من أي كلام سلبي.",
        negativeFeedback: "❌ هذا الخيار يمنحهم القوة عليك. تذكر، الثقة هي درعك! فكر في الخيار الذي يعكس قوتك.",
    },
    // **ملاحظة:** يمكن إضافة المزيد من الأسئلة هنا بنفس التنسيق.
];

// --------------------------------------
// 3. وظيفة التحكم في عرض المحتوى (SPA Logic) - مُحدّثة
// --------------------------------------
function showContent(contentId) {
    // 1. إخفاء جميع الأقسام التي تحمل الفئة 'content-section'
    const allSections = document.querySelectorAll('.content-section'); 
    allSections.forEach(section => {
        section.style.display = 'none';
    });

    // 2. **التعديل الهام:** تطبيق تنسيق الصفحة الرئيسية كإعداد افتراضي لـ body
    document.body.style.backgroundColor = '#fce4ec'; // الخلفية الوردية الفاتحة
    document.body.style.color = '#333';           // لون النص الغامق

    // 3. إظهار القسم المستهدف
    const targetSection = document.getElementById(contentId);
    if (targetSection) {
        targetSection.style.display = 'block';

        // 4. تطبيق تنسيق SOS في حال كان القسم المستهدف هو صفحة المساعدة
        if (contentId === 'help-page') {
            document.body.style.backgroundColor = '#000000'; // خلفية سوداء لصفحة SOS
            document.body.style.color = '#FFFFFF';           // نص أبيض لصفحة SOS
        }
    }
}

// --------------------------------------
// 4. وظيفة تحميل السؤال (Load Question)
// --------------------------------------
function loadQuestion() {
    const questionTextElement = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    
    if (currentQuestionIndex >= quizData.length) {
        questionTextElement.textContent = "لقد أكملت اختبار المواقف بنجاح! أحسنت.";
        optionsContainer.innerHTML = '';
        document.getElementById('next-question-btn').style.display = 'none';
        document.getElementById('feedback-message').textContent = '';
        return;
    }

    currentQuestion = quizData[currentQuestionIndex];
    questionTextElement.textContent = currentQuestion.question;
    optionsContainer.innerHTML = ''; 

    currentQuestion.options.forEach((optionText, index) => {
        const button = document.createElement('button');
        button.textContent = optionText;
        button.className = 'quiz-option-btn';
        button.onclick = () => checkAnswer(index); 
        optionsContainer.appendChild(button);
    });

    document.getElementById('next-question-btn').style.display = 'none';
    document.getElementById('feedback-message').textContent = '';
}

// --------------------------------------
// 5. وظيفة التحقق من الإجابة
// --------------------------------------
function checkAnswer(selectedKey) {
    const feedbackElement = document.getElementById('feedback-message');
    const options = document.querySelectorAll('.quiz-option-btn');
    
    options.forEach(button => {
        button.disabled = true;
    });

    if (selectedKey === currentQuestion.correctKey) {
        feedbackElement.textContent = currentQuestion.positiveFeedback;
        feedbackElement.className = 'feedback positive';
        score++;
    } else {
        feedbackElement.textContent = currentQuestion.negativeFeedback;
        feedbackElement.className = 'feedback negative';
    }

    document.getElementById('next-question-btn').style.display = 'block';
}

// --------------------------------------
// 6. وظيفة الخروج السريع (SOS Feature)
// --------------------------------------
function quickExit() {
    window.location.replace("https://www.google.com"); 
}

// --------------------------------------
// 7. وظيفة التهيئة وربط الأحداث
// --------------------------------------
function initApp() {
    const nextBtn = document.getElementById('next-question-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentQuestionIndex++; 
            loadQuestion(); 
        });
    }
}

document.addEventListener('DOMContentLoaded', initApp);