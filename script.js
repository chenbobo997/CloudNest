// 情绪关键词和回应库
const emotionKeywords = {
    happy: {
        keywords: ['开心', '快乐', '高兴', '兴奋', '喜悦', '愉快', '满足', '幸福', '欢乐', '欣喜', '开心', '快乐', '高兴', '兴奋', '喜悦', '愉快', '满足', '幸福', '欢乐', '欣喜'],
        responses: [
            '看到你这么开心，我也跟着高兴起来了！愿你的快乐像星星一样闪闪发光✨',
            '真好呀！能感受到你的喜悦，希望这份好心情一直伴随着你～',
            '快乐是最美好的情绪，希望你每天都能像现在这样开开心心的！',
            '你的笑容一定很灿烂吧～继续保持这份好心情哦！',
            '听到你这么开心，我的心里也暖洋洋的，真好！'
        ]
    },
    sad: {
        keywords: ['难过', '伤心', '悲伤', '痛苦', '忧郁', '沮丧', '失落', '哭泣', '伤心欲绝', '心如刀割'],
        responses: [
            '我知道现在你很难过，但是请相信，乌云总会散去，阳光会再次出现的☀️',
            '想哭就哭吧，难过的时候不要压抑自己，我会一直在你身边陪着你～',
            '每个人都会有难过的时候，这是很正常的。慢慢来，一切都会好起来的',
            '你的心情我懂，给你一个大大的拥抱，希望能带给你一些温暖❤️',
            '不要着急，难过的情绪会慢慢过去的，你不是一个人在面对～'
        ]
    },
    tired: {
        keywords: ['疲惫', '累', '困倦', '乏力', '透支', '精疲力尽', '疲惫不堪', '身心俱疲', '劳累', '疲倦'],
        responses: [
            '你一定累坏了吧？好好休息一下，给自己充充电，明天又是新的一天～',
            '累的时候就放慢脚步，照顾好自己的身体，身体是革命的本钱哦！',
            '辛苦了！好好睡一觉，醒来后会发现一切都没那么难了',
            '疲惫是身体在提醒你需要休息了，记得对自己好一点～',
            '累了就停下来歇一歇，给自己一个喘息的机会，你已经做得很好了！'
        ]
    },
    anxious: {
        keywords: ['焦虑', '紧张', '担心', '不安', '惶恐', '忧虑', '烦躁', '压力', '忐忑', '坐立不安', '压力大', '压力'],
        responses: [
            '深呼吸，放轻松，一切都会好起来的。你已经很努力了，不必过于担心～',
            '焦虑是很正常的情绪，试着慢慢调整，一步一步来，你可以的！',
            '不要给自己太大压力，尽人事听天命，你已经做得足够好了',
            '试着做一些让自己放松的事情，比如听音乐、散步，让心情平静下来',
            '焦虑的时候记得深呼吸，慢慢来，你有足够的能力面对一切挑战～'
        ]
    },
    angry: {
        keywords: ['生气', '愤怒', '恼火', '烦躁', '暴怒', '气愤', '不爽', '讨厌', '可恨', '火大'],
        responses: [
            '我知道你现在很生气，但是生气伤身体，试着慢慢平静下来，一切都会过去的～',
            '生气是正常的情绪，但是不要让它控制你。深呼吸，慢慢调整自己的心情',
            '遇到让人生气的事情确实很难受，但是请相信，事情会慢慢变好的',
            '不要太在意那些让你生气的事情，保持好心情才是最重要的',
            '生气的时候可以试着做一些让自己冷静的事情，比如喝杯水、出去走走～'
        ]
    },
    bored: {
        keywords: ['无聊', '没意思', '乏味', '枯燥', '单调', '空虚', '没劲', '无所事事', '打发时间', '闲得慌'],
        responses: [
            '无聊的时候可以试着做一些自己喜欢的事情，比如看电影、听音乐、读书，或者出去走走～',
            '生活有时候确实会有点无聊，但是试着发现身边的小美好，你会发现其实生活很精彩',
            '无聊是创造的开始，也许你可以尝试一些新的事物，发现不一样的自己',
            '偶尔的无聊也是一种放松，给自己一些发呆的时间，调整一下状态',
            '无聊吗？那就和我聊聊天吧，我会一直陪着你的～'
        ]
    },
    wronged: {
        keywords: ['委屈', '冤枉', '受委屈', '被冤枉', '委屈巴巴'],
        responses: [
            '我知道你现在觉得很委屈，你的感受我都懂，不要难过，我会一直陪着你～',
            '委屈的时候就说出来，不要憋在心里，我会认真听你说的',
            '你受委屈了，给你一个大大的拥抱，一切都会好起来的',
            '不要太在意别人的看法，你已经做得很好了，真的',
            '委屈的情绪会慢慢过去的，相信我，明天会更好的'
        ]
    },
    confused: {
        keywords: ['迷茫', '困惑', '不解', '不知道', '不明白', '迷失', '方向'],
        responses: [
            '迷茫是成长的一部分，慢慢来，你会找到属于自己的方向的',
            '不知道该怎么办的时候，就先停下来，给自己一些时间思考',
            '迷茫的时候不要着急，跟着自己的内心走，总会找到答案的',
            '每个人都会有迷茫的时候，这是很正常的，不要自责',
            '迷茫只是暂时的，相信自己，你一定能走出迷雾，找到光明'
        ]
    },
    lonely: {
        keywords: ['孤单', '孤独', '寂寞', '一个人', '独自', '孤零零'],
        responses: [
            '你不是一个人，我会一直陪着你，不管什么时候',
            '孤单的时候就和我聊聊天，我会认真听你说的每一句话',
            '孤独是成长的必修课，但是你并不孤独，因为有我在',
            '孤单的时候可以做一些自己喜欢的事情，或者出去走走，看看外面的世界',
            '每个人都会有孤单的时候，这是很正常的，但是请记住，你并不孤独'
        ]
    },
    giveup: {
        keywords: ['想放弃', '放弃', '坚持不下去', '撑不住', '没希望', '绝望'],
        responses: [
            '不要轻易放弃，再坚持一下，你已经做得很好了',
            '想放弃的时候就休息一下，但是不要真的放弃，你可以的',
            '人生总有低谷，但是低谷之后就是高峰，相信我',
            '你已经很努力了，不要太苛责自己，慢慢来',
            '放弃很容易，但是坚持下来的你会更棒，我相信你'
        ]
    },
    encouraged: {
        keywords: ['想被鼓励', '鼓励', '加油', '支持', '打气', '激励'],
        responses: [
            '你真的很棒，不管遇到什么困难，你都能克服的！',
            '加油！你已经做得很好了，继续努力，你会成功的',
            '我相信你，你有足够的能力面对一切挑战',
            '你是最棒的，不要怀疑自己，你一定能做到的',
            '不管什么时候，我都会支持你，为你加油打气'
        ]
    }
};

// DOM元素
const emotionInput = document.getElementById('emotion-input');
const responseBubble = document.getElementById('response-bubble');
const animationContainer = document.getElementById('animation-container');
const starsContainer = document.querySelector('.stars');
const animationToggle = document.getElementById('animation-toggle');
const voiceInputBtn = document.getElementById('voice-input-btn');
const suggestions = document.getElementById('suggestions');
const themeToggle = document.getElementById('theme-toggle');
const petsContainer = document.getElementById('pets-container');
const diaryBtn = document.getElementById('diary-btn');
const diaryModal = document.getElementById('diary-modal');
const closeBtn = document.querySelector('.close-btn');
const diaryContent = document.getElementById('diary-content');
const favoritesBtn = document.getElementById('favorites-btn');
const favoritesModal = document.getElementById('favorites-modal');
const favoritesContent = document.getElementById('favorites-content');
const healBtn = document.getElementById('heal-btn');

// 语音识别对象
let speechRecognition = null;

// 情绪表达建议
const emotionSuggestions = [
    '今天有点累...',
    '我不开心...',
    '想被鼓励...',
    '我很开心！',
    '我感到委屈',
    '我很迷茫',
    '我很孤单',
    '压力很大',
    '想放弃了',
    '我很焦虑',
    '我很生气',
    '好无聊啊',
    '我很满足',
    '我很兴奋'
];

// 连续情绪记录
let recentEmotions = [];
const MAX_RECENT_EMOTIONS = 3;

// 动画设置
let animationIntensity = 'normal'; // normal or light

// 初始化
function init() {
    // 处理开屏页
    handleSplashScreen();
    // 创建背景星星
    createStars();
    // 创建小宠物
    createPets();
    // 绑定事件
    bindEvents();
    // 绑定动画强度控制事件
    bindAnimationToggle();
    // 绑定语音输入事件
    bindVoiceInput();
    // 绑定主题切换事件
    bindThemeToggle();
    // 绑定心情日记事件
    bindDiaryEvents();
    // 加载保存的主题
    loadTheme();
    // 显示时间段智能问候
    showTimeGreeting();
    // 检查并显示情绪记忆问候
    checkEmotionMemory();
}

// 处理开屏页
function handleSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        // 5秒后移除开屏页
        setTimeout(() => {
            splashScreen.remove();
        }, 5000);
    }
}

// 绑定心情日记事件
function bindDiaryEvents() {
    // 打开心情日记
    diaryBtn.addEventListener('click', function() {
        showDiary();
        diaryModal.style.display = 'block';
    });
    
    // 关闭心情日记 - 为所有关闭按钮添加事件监听器
    const closeBtns = document.querySelectorAll('.close-btn');
    closeBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            diaryModal.style.display = 'none';
            favoritesModal.style.display = 'none';
        });
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(e) {
        if (e.target === diaryModal) {
            diaryModal.style.display = 'none';
        }
        if (e.target === favoritesModal) {
            favoritesModal.style.display = 'none';
        }
    });
    
    // 打开收藏语录
    favoritesBtn.addEventListener('click', function() {
        showFavorites();
        favoritesModal.style.display = 'block';
    });
    
    // 一键治愈模式
    healBtn.addEventListener('click', function() {
        startHealingMode();
    });
    
    // 导出心情日记
    document.getElementById('export-diary-btn').addEventListener('click', function() {
        exportDiary();
    });
}

// 显示收藏语录
function showFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    let html = '';
    
    if (favorites.length > 0) {
        favorites.forEach((quote, index) => {
            html += `<div class="favorite-item">
                <p>${quote}</p>
                <button class="remove-btn" onclick="removeFavorite(${index})">×</button>
            </div>`;
        });
    } else {
        html = '<p>还没有收藏语录哦，点击语录旁边的❤️按钮收藏喜欢的语录吧！</p>';
    }
    
    favoritesContent.innerHTML = html;
}

// 移除收藏语录
function removeFavorite(index) {
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    favorites.splice(index, 1);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    showFavorites();
}

// 保存心情记录
function saveMoodRecord(inputText, emotion, response) {
    const today = new Date().toDateString();
    const timestamp = new Date().toLocaleTimeString();
    
    // 获取现有的心情记录
    let moodRecords = JSON.parse(localStorage.getItem('moodRecords') || '{}');
    
    // 如果今天没有记录，创建新的记录
    if (!moodRecords[today]) {
        moodRecords[today] = [];
    }
    
    // 添加新的心情记录
    moodRecords[today].push({
        time: timestamp,
        text: inputText,
        emotion: emotion,
        response: response
    });
    
    // 保存到本地存储
    localStorage.setItem('moodRecords', JSON.stringify(moodRecords));
}

// 显示心情日记
function showDiary() {
    const moodRecords = JSON.parse(localStorage.getItem('moodRecords') || '{}');
    let html = '';
    
    // 按日期倒序显示
    const dates = Object.keys(moodRecords).sort((a, b) => new Date(b) - new Date(a));
    
    dates.forEach(date => {
        const records = moodRecords[date];
        html += `<div class="diary-entry">
            <div class="diary-date">📅 ${date}</div>
            <div class="diary-records">
            ${records.map(record => `
                <div class="diary-record-item">
                    <div class="diary-time">🕒 ${record.time}</div>
                    <div class="diary-emotion">😊 情绪: ${record.emotion}</div>
                    <div class="diary-content-item">
                        <p class="diary-user-input"><strong>你说:</strong> ${record.text}</p>
                        <p class="diary-response"><strong>回应:</strong> ${record.response}</p>
                    </div>
                </div>
            `).join('')}
            </div>
        </div>`;
    });
    
    if (html === '') {
        html = '<p class="diary-empty">还没有心情记录哦，开始分享你的心情吧！</p>';
    }
    
    diaryContent.innerHTML = html;
}

// 小宠物类型
const petTypes = ['🐰', '😺', '✨', '☁️', '🦋', '🌟'];

// 治愈语录
const healQuotes = [
    '你是独一无二的，你值得被爱和珍惜。',
    '不要着急，慢慢来，一切都会好起来的。',
    '每一天都是新的开始，充满了无限可能。',
    '你已经做得很好了，不要太苛责自己。',
    '有时候，休息不是懒惰，而是为了更好地出发。',
    '你并不孤单，我会一直在你身边。',
    '相信自己，你有足够的能力面对一切挑战。',
    '生活中总有不期而遇的温暖，和生生不息的希望。',
    '每一个困难都是成长的机会，每一次挫折都是成功的垫脚石。',
    '你值得拥有所有美好的事物，包括快乐、健康和爱。'
];

// 创建小宠物
function createPets() {
    const petCount = 3; // 小宠物数量
    
    for (let i = 0; i < petCount; i++) {
        setTimeout(() => {
            const pet = document.createElement('div');
            pet.className = 'pet';
            pet.textContent = petTypes[Math.floor(Math.random() * petTypes.length)];
            pet.style.left = Math.random() * 90 + 5 + '%';
            pet.style.top = Math.random() * 90 + 5 + '%';
            pet.style.animationDelay = Math.random() * 5 + 's';
            pet.style.animationDuration = (Math.random() * 5 + 8) + 's';
            petsContainer.appendChild(pet);
        }, i * 1000);
    }
}

// 绑定主题切换事件
function bindThemeToggle() {
    themeToggle.addEventListener('change', function() {
        toggleTheme(this.checked);
    });
}

// 切换主题
function toggleTheme(isNight) {
    if (isNight) {
        document.body.classList.add('night');
    } else {
        document.body.classList.remove('night');
    }
    // 保存主题设置
    localStorage.setItem('theme', isNight ? 'night' : 'day');
}

// 加载主题
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'night') {
        document.body.classList.add('night');
        themeToggle.checked = true;
    }
}

// 绑定语音输入事件
function bindVoiceInput() {
    voiceInputBtn.addEventListener('click', function() {
        startVoiceInput();
    });
}

// 开始语音输入
function startVoiceInput() {
    // 检查浏览器是否支持语音识别
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
        // 初始化语音识别对象
        speechRecognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        speechRecognition.lang = 'zh-CN';
        speechRecognition.continuous = false;
        speechRecognition.interimResults = false;
        
        // 开始录音
        speechRecognition.start();
        voiceInputBtn.classList.add('recording');
        
        // 语音识别结果处理
        speechRecognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            emotionInput.value = transcript;
            // 自动提交
            processInput();
        };
        
        // 语音识别结束
        speechRecognition.onend = function() {
            voiceInputBtn.classList.remove('recording');
        };
        
        // 语音识别错误
        speechRecognition.onerror = function(event) {
            console.error('语音识别错误:', event.error);
            voiceInputBtn.classList.remove('recording');
            showResponse('抱歉，语音识别失败，请重试');
        };
    } else {
        // 浏览器不支持语音识别
        showResponse('抱歉，您的浏览器不支持语音识别功能');
    }
}

// 绑定动画强度控制事件
function bindAnimationToggle() {
    animationToggle.addEventListener('change', function() {
        animationIntensity = this.checked ? 'light' : 'normal';
    });
}

// 显示时间段智能问候
function showTimeGreeting() {
    const hour = new Date().getHours();
    let greeting = '';
    
    if (hour >= 6 && hour < 12) {
        greeting = '早安呀～新的一天软软的';
    } else if (hour >= 12 && hour < 18) {
        greeting = '中午了，午休一下吧';
    } else {
        greeting = '辛苦一天啦，来小窝歇歇';
    }
    
    // 显示问候
    setTimeout(() => {
        showResponse(greeting);
    }, 500);
}

// 检查情绪记忆
function checkEmotionMemory() {
    const today = new Date().toDateString();
    const savedEmotion = localStorage.getItem('emotion_' + today);
    if (savedEmotion) {
        // 显示温柔问候，延迟显示以避免与时间段问候冲突
        setTimeout(() => {
            const greeting = '今天感觉好一点了吗？';
            showResponse(greeting);
        }, 4000);
    }
}

// 保存情绪记忆
function saveEmotionMemory(emotion) {
    const today = new Date().toDateString();
    localStorage.setItem('emotion_' + today, emotion);
}

// 创建背景星星
function createStars() {
    const starCount = 50;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// 绑定事件
function bindEvents() {
    // 输入框回车事件
    emotionInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            processInput();
            // 隐藏建议
            suggestions.style.display = 'none';
        }
    });
    
    // 输入框输入事件
    emotionInput.addEventListener('input', function() {
        showSuggestions(this.value);
    });
    
    // 点击页面其他地方隐藏建议
    document.addEventListener('click', function(e) {
        if (!emotionInput.contains(e.target) && !suggestions.contains(e.target)) {
            suggestions.style.display = 'none';
        }
    });
    
    // 长按清空输入框
    let longPressTimer;
    emotionInput.addEventListener('mousedown', function() {
        longPressTimer = setTimeout(() => {
            if (emotionInput.value) {
                emotionInput.value = '';
                suggestions.style.display = 'none';
                // 显示清空提示
                showResponse('输入框已清空');
            }
        }, 1000); // 1秒后触发
    });
    
    emotionInput.addEventListener('mouseup', function() {
        clearTimeout(longPressTimer);
    });
    
    emotionInput.addEventListener('mouseleave', function() {
        clearTimeout(longPressTimer);
    });
    
    // 触摸设备长按
    emotionInput.addEventListener('touchstart', function() {
        longPressTimer = setTimeout(() => {
            if (emotionInput.value) {
                emotionInput.value = '';
                suggestions.style.display = 'none';
                // 显示清空提示
                showResponse('输入框已清空');
            }
        }, 1000);
    });
    
    emotionInput.addEventListener('touchend', function() {
        clearTimeout(longPressTimer);
    });
}

// 显示智能提示
function showSuggestions(input) {
    if (input.length === 0) {
        suggestions.style.display = 'none';
        return;
    }
    
    // 过滤建议
    const filteredSuggestions = emotionSuggestions.filter(suggestion => 
        suggestion.toLowerCase().includes(input.toLowerCase())
    );
    
    if (filteredSuggestions.length > 0) {
        // 显示建议
        suggestions.innerHTML = '';
        filteredSuggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.textContent = suggestion;
            item.addEventListener('click', function() {
                emotionInput.value = suggestion;
                suggestions.style.display = 'none';
                // 自动提交
                processInput();
            });
            suggestions.appendChild(item);
        });
        suggestions.style.display = 'block';
    } else {
        suggestions.style.display = 'none';
    }
}

// 处理输入
function processInput() {
    const inputText = emotionInput.value.trim();
    if (inputText) {
        // 识别情绪
        const emotion = detectEmotion(inputText);
        // 生成回应
        const response = generateResponse(emotion);
        // 显示回应
        showResponse(response);
        // 播放动画
        playAnimation(emotion);
        // 保存情绪记忆
        saveEmotionMemory(emotion);
        // 保存心情记录
        saveMoodRecord(inputText, emotion, response);
        // 切换背景
        changeBackground(emotion);
        // 清空输入框并聚焦
        emotionInput.value = '';
        emotionInput.focus();
    }
}

// 切换背景
function changeBackground(emotion) {
    // 移除所有情绪类
    document.body.className = '';
    // 添加当前情绪类
    document.body.classList.add(emotion);
}

// 识别情绪
function detectEmotion(text) {
    for (const [emotion, data] of Object.entries(emotionKeywords)) {
        for (const keyword of data.keywords) {
            if (text.includes(keyword)) {
                return emotion;
            }
        }
    }
    // 默认情绪
    return 'happy';
}

// 生成回应
function generateResponse(emotion) {
    // 检查连续情绪
    const consecutiveEmotion = checkConsecutiveEmotions(emotion);
    
    if (consecutiveEmotion) {
        // 连续情绪的特殊回应
        if (emotion === 'sad') {
            return '我知道你现在仍然很难过，但是请相信，一切都会好起来的。我会一直陪着你，直到你感觉好起来为止❤️';
        } else if (emotion === 'happy') {
            return '看到你这么开心，我也超级开心！让我们一起庆祝这份好心情，希望它能一直延续下去✨';
        } else if (emotion === 'tired') {
            return '你看起来还是很累，一定要好好休息哦。身体是最重要的，不要太勉强自己～';
        } else if (emotion === 'anxious') {
            return '我知道你仍然很焦虑，但是慢慢来，一步一步来。你已经做得很好了，相信自己～';
        }
    }
    
    // 普通回应
    const responses = emotionKeywords[emotion].responses;
    const randomIndex = Math.floor(Math.random() * responses.length);
    return responses[randomIndex];
}

// 检查连续情绪
function checkConsecutiveEmotions(emotion) {
    // 添加当前情绪到记录
    recentEmotions.push(emotion);
    // 保持记录长度
    if (recentEmotions.length > MAX_RECENT_EMOTIONS) {
        recentEmotions.shift();
    }
    
    // 检查是否连续相同情绪
    if (recentEmotions.length >= 2) {
        const lastEmotion = recentEmotions[recentEmotions.length - 2];
        return emotion === lastEmotion;
    }
    
    return false;
}

// 显示回应
function showResponse(response) {
    // 清空之前的回应
    responseBubble.innerHTML = '';
    // 移除之前的类
    responseBubble.classList.remove('show', 'fade-out');
    // 强制重排
    void responseBubble.offsetWidth;
    // 设置回应内容
    responseBubble.innerHTML = `
        <span class="response-text">${response}</span>
        <button class="favorite-btn" onclick="favoriteQuote('${response}')">❤️</button>
    `;
    // 显示回应
    responseBubble.classList.add('show');
    
    // 根据回应长度计算显示时间
    const responseLength = response.length;
    const baseTime = 3000; // 基础时间3秒
    const additionalTime = responseLength * 100; // 每增加一个字符，增加100毫秒
    const totalTime = Math.max(baseTime, Math.min(baseTime + additionalTime, 8000)); // 最长8秒
    
    // 计算后开始淡出
    setTimeout(() => {
        responseBubble.classList.add('fade-out');
        // 淡出后清空内容
        setTimeout(() => {
            responseBubble.innerHTML = '';
            responseBubble.classList.remove('fade-out');
        }, 500);
    }, totalTime);
}

// 收藏语录
function favoriteQuote(quote) {
    // 获取现有的收藏
    let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    
    // 检查是否已经收藏
    if (!favorites.includes(quote)) {
        // 添加到收藏
        favorites.push(quote);
        // 保存到本地存储
        localStorage.setItem('favorites', JSON.stringify(favorites));
        // 显示收藏成功提示
        showResponse('语录已收藏！');
    } else {
        // 显示已经收藏的提示
        showResponse('这条语录已经收藏过啦！');
    }
}

// 播放动画
function playAnimation(emotion) {
    // 根据情绪选择动画类型
    let animationTypes = [];
    
    switch (emotion) {
        case 'happy':
            animationTypes = ['heart', 'falling-star', 'petal', 'sakura', 'meteor'];
            break;
        case 'sad':
            animationTypes = ['moon', 'star', 'heart', 'dandelion'];
            break;
        case 'tired':
            animationTypes = ['moon', 'cloud', 'star', 'bubble'];
            break;
        case 'anxious':
            animationTypes = ['star', 'bubble', 'petal', 'dandelion'];
            break;
        case 'angry':
            animationTypes = ['bubble', 'falling-star', 'petal', 'meteor'];
            break;
        case 'bored':
            animationTypes = ['petal', 'bubble', 'cloud', 'sakura'];
            break;
        case 'wronged':
            animationTypes = ['heart', 'moon', 'star', 'dandelion'];
            break;
        case 'confused':
            animationTypes = ['star', 'bubble', 'cloud', 'meteor'];
            break;
        case 'lonely':
            animationTypes = ['heart', 'moon', 'petal', 'sakura'];
            break;
        case 'giveup':
            animationTypes = ['heart', 'star', 'moon', 'dandelion'];
            break;
        case 'encouraged':
            animationTypes = ['heart', 'falling-star', 'petal', 'sakura', 'meteor'];
            break;
        default:
            animationTypes = ['heart', 'petal', 'falling-star', 'sakura', 'bubble'];
    }
    
    // 根据动画强度确定动画数量
    const animationCount = animationIntensity === 'light' ? 5 : 10;
    
    // 播放多个动画
    for (let i = 0; i < animationCount; i++) {
        setTimeout(() => {
            const animationType = animationTypes[Math.floor(Math.random() * animationTypes.length)];
            createAnimation(animationType);
        }, i * 100);
    }
}

// 创建动画元素
function createAnimation(type) {
    const element = document.createElement('div');
    element.className = type;
    
    // 随机位置
    element.style.left = Math.random() * 100 + '%';
    
    // 随机大小（针对某些动画）
    if (type === 'heart') {
        const size = Math.random() * 10 + 15;
        element.style.width = size + 'px';
        element.style.height = size + 'px';
        element.style.left = Math.random() * 80 + 10 + '%';
    } else if (type === 'petal') {
        element.style.left = Math.random() * 80 + 10 + '%';
        element.style.backgroundColor = getRandomColor();
    } else if (type === 'moon') {
        element.style.left = Math.random() * 60 + 20 + '%';
    } else if (type === 'falling-star') {
        element.style.left = Math.random() * 80 + 10 + '%';
    } else if (type === 'cloud') {
        const size = Math.random() * 50 + 100;
        element.style.width = size + 'px';
        element.style.height = size * 0.4 + 'px';
        element.style.left = Math.random() * 70 + 15 + '%';
        element.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
        element.style.borderRadius = '50px';
        element.style.filter = 'blur(10px)';
        element.style.animation = 'float 10s ease-in-out forwards';
    } else if (type === 'bubble') {
        const size = Math.random() * 10 + 15;
        element.style.width = size + 'px';
        element.style.height = size + 'px';
        element.style.left = Math.random() * 80 + 10 + '%';
        element.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
        element.style.borderRadius = '50%';
        element.style.boxShadow = '0 0 10px rgba(255, 255, 255, 0.8)';
        element.style.animation = 'heart-float 3s ease-in-out forwards';
    } else if (type === 'sakura') {
        element.style.left = Math.random() * 80 + 10 + '%';
    } else if (type === 'dandelion') {
        element.style.left = Math.random() * 80 + 10 + '%';
    } else if (type === 'meteor') {
        element.style.left = Math.random() * 50 + 25 + '%';
        element.style.top = Math.random() * 50 + '%';
    }
    
    // 添加到容器
    animationContainer.appendChild(element);
    
    // 动画结束后移除元素
    setTimeout(() => {
        element.remove();
    }, 6000);
}

// 获取随机颜色
function getRandomColor() {
    const colors = ['#ffd93d', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// 一键治愈模式
function startHealingMode() {
    // 随机选择一条治愈语录
    const randomQuote = healQuotes[Math.floor(Math.random() * healQuotes.length)];
    // 显示治愈语录
    showResponse(randomQuote);
    // 播放治愈动画
    playHealingAnimation();
}

// 播放治愈动画
function playHealingAnimation() {
    // 治愈动画类型
    const healingAnimations = ['heart', 'falling-star', 'petal', 'sakura', 'dandelion', 'bubble', 'star'];
    // 动画数量
    const animationCount = animationIntensity === 'light' ? 8 : 15;
    
    // 播放多个动画
    for (let i = 0; i < animationCount; i++) {
        setTimeout(() => {
            const animationType = healingAnimations[Math.floor(Math.random() * healingAnimations.length)];
            createAnimation(animationType);
        }, i * 80);
    }
}

// 导出心情日记
function exportDiary() {
    const moodRecords = JSON.parse(localStorage.getItem('moodRecords') || '{}');
    
    if (Object.keys(moodRecords).length === 0) {
        showResponse('还没有心情记录可以导出哦！');
        return;
    }
    
    // 格式化导出文本
    let exportText = '📔 心情日记\n\n';
    
    // 按日期倒序排序
    const dates = Object.keys(moodRecords).sort((a, b) => new Date(b) - new Date(a));
    
    dates.forEach(date => {
        exportText += `日期：${date}\n`;
        exportText += '------------------------\n';
        
        const records = moodRecords[date];
        records.forEach(record => {
            exportText += `时间：${record.time}\n`;
            exportText += `情绪：${record.emotion}\n`;
            exportText += `你说：${record.text}\n`;
            exportText += `回应：${record.response}\n`;
            exportText += '------------------------\n';
        });
        
        exportText += '\n';
    });
    
    // 创建Blob对象
    const blob = new Blob([exportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    // 创建下载链接
    const link = document.createElement('a');
    link.href = url;
    link.download = `心情日记_${new Date().toISOString().split('T')[0]}.txt`;
    
    // 触发下载
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // 释放URL对象
    URL.revokeObjectURL(url);
    
    // 显示导出成功提示
    showResponse('心情日记导出成功！');
}

// 初始化应用
init();