// 学习设置页面逻辑

let newWordsCount = 10;
let reviewWordsCount = 5;

// 初始化设置
function initSetup() {
    const settings = Storage.getSettings();
    newWordsCount = settings.newWordsPerDay;
    reviewWordsCount = settings.reviewWordsPerDay;
    updateDisplay();
}

// 调整新单词数量
function adjustNewWords(delta) {
    newWordsCount = Math.max(0, Math.min(50, newWordsCount + delta));
    updateDisplay();
}

// 调整复习单词数量
function adjustReviewWords(delta) {
    reviewWordsCount = Math.max(0, Math.min(50, reviewWordsCount + delta));
    updateDisplay();
}

// 更新显示
function updateDisplay() {
    document.getElementById('new-words-count').textContent = newWordsCount;
    document.getElementById('review-words-count').textContent = reviewWordsCount;
    document.getElementById('total-count').textContent = newWordsCount + reviewWordsCount;
}

// 返回主页面
function goBack() {
    window.location.href = 'main.html';
}

// 开始学习
function startLearning() {
    // 保存设置
    Storage.saveSettings({
        newWordsPerDay: newWordsCount,
        reviewWordsPerDay: reviewWordsCount
    });
    
    // 保存学习计划到sessionStorage
    sessionStorage.setItem('learningPlan', JSON.stringify({
        newWords: newWordsCount,
        reviewWords: reviewWordsCount
    }));
    
    // 跳转到学习页面
    window.location.href = 'index.html';
}

// 页面加载时初始化
initSetup();
