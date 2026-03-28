// 主页面逻辑

// 初始化统计数据
function initStats() {
    const records = Storage.getLearningRecords();
    const todayStats = Storage.getTodayStats();
    const streakDays = Storage.getStreakDays();
    
    document.getElementById('total-learned').textContent = records.length;
    document.getElementById('today-learned').textContent = todayStats.newWords;
    document.getElementById('streak-days').textContent = streakDays;
}

// 跳转到学习设置页面
function goToSetup() {
    window.location.href = 'setup.html';
}

// 跳转到记录页面
function goToRecords() {
    window.location.href = 'records.html';
}

// 页面加载时初始化
initStats();
