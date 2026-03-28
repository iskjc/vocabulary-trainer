// 应用状态
let currentIndex = 0;
let learnedCount = 0;
let showingAnswer = false;
let learningWords = [];

// DOM 元素
const wordText = document.getElementById('word-text');
const wordPhonetic = document.getElementById('word-phonetic');
const wordMeaning = document.getElementById('word-meaning');
const synonymsList = document.getElementById('synonyms-list');
const answerSection = document.getElementById('answer-section');
const btnKnow = document.getElementById('btn-know');
const btnUnknown = document.getElementById('btn-unknown');
const btnNext = document.getElementById('btn-next');
const currentIndexEl = document.getElementById('current-index');
const totalCountEl = document.getElementById('total-count');
const learnedCountEl = document.getElementById('learned-count');

// 初始化应用
function init() {
    // 获取学习计划
    const plan = sessionStorage.getItem('learningPlan');
    if (plan) {
        const { newWords, reviewWords } = JSON.parse(plan);
        // 获取新单词和复习单词
        const newWordsList = Storage.getNewWords(wordsDatabase, newWords);
        const reviewWordsList = Storage.getReviewWords(reviewWords);
        learningWords = [...newWordsList, ...reviewWordsList];
    } else {
        // 如果没有学习计划，使用所有单词
        learningWords = wordsDatabase;
    }
    
    totalCountEl.textContent = learningWords.length;
    loadWord();
    setupEventListeners();
}

// 加载当前单词
function loadWord() {
    if (currentIndex >= learningWords.length) {
        showCompletion();
        return;
    }
    
    const currentWord = learningWords[currentIndex];
    wordText.textContent = currentWord.word;
    wordPhonetic.textContent = currentWord.phonetic;
    wordMeaning.textContent = currentWord.meaning;
    
    // 清空并重新生成近义词列表
    synonymsList.innerHTML = '';
    currentWord.synonyms.forEach(synonym => {
        const tag = document.createElement('span');
        tag.className = 'synonym-tag';
        tag.textContent = synonym;
        synonymsList.appendChild(tag);
    });
    
    // 更新进度
    currentIndexEl.textContent = currentIndex + 1;
    
    // 重置状态
    hideAnswer();
}

// 显示答案
function showAnswer() {
    showingAnswer = true;
    answerSection.classList.remove('hidden');
    btnKnow.classList.add('hidden');
    btnUnknown.classList.add('hidden');
    btnNext.classList.remove('hidden');
}

// 隐藏答案
function hideAnswer() {
    showingAnswer = false;
    answerSection.classList.add('hidden');
    btnKnow.classList.remove('hidden');
    btnUnknown.classList.remove('hidden');
    btnNext.classList.add('hidden');
}

// 下一个单词
function nextWord() {
    currentIndex++;
    learnedCount++;
    learnedCountEl.textContent = learnedCount;
    loadWord();
}

// 显示完成信息
function showCompletion() {
    wordText.textContent = '🎉 今日学习完成！';
    wordPhonetic.textContent = '';
    answerSection.classList.add('hidden');
    btnKnow.classList.add('hidden');
    btnUnknown.classList.add('hidden');
    btnNext.classList.add('hidden');
    
    // 添加返回主页按钮
    const actions = document.querySelector('.actions');
    actions.innerHTML = '<button class="btn btn-next" onclick="goToMain()">返回主页</button>';
}

// 返回主页
function goToMain() {
    window.location.href = 'main.html';
}

// 设置事件监听
function setupEventListeners() {
    btnKnow.addEventListener('click', () => {
        // 认识：记录并跳到下一个
        const currentWord = learningWords[currentIndex];
        Storage.recordWord(currentWord, true);
        
        // 更新今日统计
        const stats = Storage.getTodayStats();
        stats.newWords++;
        stats.totalWords++;
        Storage.saveTodayStats(stats);
        
        nextWord();
    });
    
    btnUnknown.addEventListener('click', () => {
        // 不认识：显示答案
        showAnswer();
    });
    
    btnNext.addEventListener('click', () => {
        // 记录学习（不认识）
        const currentWord = learningWords[currentIndex];
        Storage.recordWord(currentWord, false);
        
        // 更新今日统计
        const stats = Storage.getTodayStats();
        stats.newWords++;
        stats.totalWords++;
        Storage.saveTodayStats(stats);
        
        nextWord();
    });
    
    // 键盘快捷键支持
    document.addEventListener('keydown', (e) => {
        if (currentIndex >= learningWords.length) return;
        
        if (!showingAnswer) {
            if (e.key === '1' || e.key === 'ArrowLeft') {
                // 按1或左箭头：认识
                btnKnow.click();
            } else if (e.key === '2' || e.key === 'ArrowRight') {
                // 按2或右箭头：不认识
                showAnswer();
            }
        } else {
            if (e.key === 'Enter' || e.key === ' ') {
                // 按Enter或空格：下一个
                btnNext.click();
            }
        }
    });
}

// 启动应用
init();
