// 记录页面逻辑

let currentFilter = 'all';

// 初始化记录页面
function initRecords() {
    updateStats();
    renderWordsList();
}

// 更新统计数据
function updateStats() {
    const records = Storage.getLearningRecords();
    const mastered = records.filter(r => r.masteryLevel >= 80).length;
    const learning = records.filter(r => r.masteryLevel < 80).length;
    
    document.getElementById('total-words').textContent = records.length;
    document.getElementById('mastered-words').textContent = mastered;
    document.getElementById('learning-words').textContent = learning;
}

// 渲染单词列表
function renderWordsList() {
    const records = Storage.getLearningRecords();
    const listContainer = document.getElementById('words-list');
    
    let filteredRecords = records;
    if (currentFilter === 'mastered') {
        filteredRecords = records.filter(r => r.masteryLevel >= 80);
    } else if (currentFilter === 'learning') {
        filteredRecords = records.filter(r => r.masteryLevel < 80);
    }
    
    if (filteredRecords.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <div class="icon">📝</div>
                <p>还没有学习记录</p>
            </div>
        `;
        return;
    }
    
    listContainer.innerHTML = filteredRecords.map(record => `
        <div class="word-item">
            <div class="word-info">
                <div class="word-text">${record.word}</div>
                <div class="word-meaning">${record.meaning}</div>
            </div>
            <div class="word-status ${record.masteryLevel >= 80 ? 'mastered' : 'learning'}">
                ${record.masteryLevel >= 80 ? '已掌握' : '学习中'}
            </div>
        </div>
    `).join('');
}

// 筛选单词
function filterWords(filter) {
    currentFilter = filter;
    
    // 更新按钮状态
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderWordsList();
}

// 返回主页面
function goBack() {
    window.location.href = 'main.html';
}

// 页面加载时初始化
initRecords();
