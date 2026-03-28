// 数据存储管理
const Storage = {
    // 获取学习记录
    getLearningRecords() {
        const records = localStorage.getItem('vocabRecords');
        return records ? JSON.parse(records) : [];
    },
    
    // 保存学习记录
    saveLearningRecords(records) {
        localStorage.setItem('vocabRecords', JSON.stringify(records));
    },
    
    // 获取今日学习统计
    getTodayStats() {
        const today = new Date().toDateString();
        const stats = localStorage.getItem('todayStats');
        if (stats) {
            const parsed = JSON.parse(stats);
            if (parsed.date === today) {
                return parsed;
            }
        }
        return {
            date: today,
            newWords: 0,
            reviewWords: 0,
            totalWords: 0
        };
    },
    
    // 保存今日学习统计
    saveTodayStats(stats) {
        localStorage.setItem('todayStats', JSON.stringify(stats));
    },
    
    // 获取学习设置
    getSettings() {
        const settings = localStorage.getItem('learningSettings');
        return settings ? JSON.parse(settings) : {
            newWordsPerDay: 10,
            reviewWordsPerDay: 5
        };
    },
    
    // 保存学习设置
    saveSettings(settings) {
        localStorage.setItem('learningSettings', JSON.stringify(settings));
    },
    
    // 获取连续学习天数
    getStreakDays() {
        const streak = localStorage.getItem('streakDays');
        return streak ? JSON.parse(streak) : 0;
    },
    
    // 更新连续学习天数
    updateStreakDays() {
        const today = new Date().toDateString();
        const lastStudyDate = localStorage.getItem('lastStudyDate');
        
        if (lastStudyDate) {
            const lastDate = new Date(lastStudyDate);
            const todayDate = new Date(today);
            const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));
            
            let streak = this.getStreakDays();
            if (diffDays === 1) {
                streak++;
            } else if (diffDays > 1) {
                streak = 1;
            }
            localStorage.setItem('streakDays', JSON.stringify(streak));
        } else {
            localStorage.setItem('streakDays', JSON.stringify(1));
        }
        
        localStorage.setItem('lastStudyDate', today);
    },
    
    // 记录单词学习
    recordWord(word, isKnown) {
        const records = this.getLearningRecords();
        const existingIndex = records.findIndex(r => r.word === word.word);
        
        if (existingIndex >= 0) {
            // 更新已有记录
            records[existingIndex].reviewCount++;
            records[existingIndex].lastReview = new Date().toISOString();
            if (isKnown) {
                records[existingIndex].correctCount++;
            }
            records[existingIndex].masteryLevel = this.calculateMastery(records[existingIndex]);
        } else {
            // 添加新记录
            records.push({
                word: word.word,
                phonetic: word.phonetic,
                meaning: word.meaning,
                synonyms: word.synonyms,
                firstLearn: new Date().toISOString(),
                lastReview: new Date().toISOString(),
                reviewCount: 1,
                correctCount: isKnown ? 1 : 0,
                masteryLevel: isKnown ? 50 : 20
            });
        }
        
        this.saveLearningRecords(records);
        this.updateStreakDays();
    },
    
    // 计算掌握程度
    calculateMastery(record) {
        const accuracy = record.correctCount / record.reviewCount;
        const recency = (new Date() - new Date(record.lastReview)) / (1000 * 60 * 60 * 24);
        const mastery = accuracy * 100 - recency * 5;
        return Math.max(0, Math.min(100, mastery));
    },
    
    // 获取需要复习的单词
    getReviewWords(count) {
        const records = this.getLearningRecords();
        // 按掌握程度排序，优先复习掌握程度低的
        const sortedRecords = records
            .filter(r => r.masteryLevel < 80)
            .sort((a, b) => a.masteryLevel - b.masteryLevel)
            .slice(0, count);
        
        return sortedRecords.map(r => ({
            word: r.word,
            phonetic: r.phonetic,
            meaning: r.meaning,
            synonyms: r.synonyms
        }));
    },
    
    // 获取新单词（未学习过的）
    getNewWords(allWords, count) {
        const records = this.getLearningRecords();
        const learnedWords = new Set(records.map(r => r.word));
        const newWords = allWords.filter(w => !learnedWords.has(w.word));
        return newWords.slice(0, count);
    }
};
