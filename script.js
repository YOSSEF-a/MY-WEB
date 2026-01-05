function createHeart() {
    const container = document.getElementById('heartRain');
    const heart = document.createElement('div');
    
    heart.innerHTML = '♥'; // شكل القلب
    heart.classList.add('falling-heart');
    
    // مكان عشوائي للبدء (من اليمين لليسار)
    heart.style.left = Math.random() * 100 + 'vw';
    
    // حجم عشوائي للقلوب (عشان يكون في تنوع)
    const size = Math.random() * 15 + 10 + 'px';
    heart.style.fontSize = size;
    
    // سرعة سقوط عشوائية (بين 3 لـ 8 ثواني)
    const duration = Math.random() * 5 + 3 + 's';
    heart.style.animationDuration = duration;
    
    // درجة شفافية عشوائية
    heart.style.opacity = Math.random() * 0.5 + 0.3;

    container.appendChild(heart);

    // مسح القلب من الصفحة بعد ما يخلص السقوط عشان المتصفح ميبقاش بطيء
    setTimeout(() => {
        heart.remove();
    }, parseFloat(duration) * 1000);
}

// تشغيل المطر (يخلق قلب كل 300 مللي ثانية)
setInterval(createHeart, 300);