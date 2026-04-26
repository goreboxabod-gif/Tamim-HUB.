// وظيفة فتح الفيديو
function openVideo(title) {
    document.getElementById('videoPlayer').style.display = 'flex';
    document.getElementById('currentVideoTitle').innerText = "أنت تشاهد الآن: " + title;
    // منع التمرير في الخلفية عند فتح الفيديو
    document.body.style.overflow = 'hidden';
}

// وظيفة إغلاق الفيديو
function closeVideo() {
    document.getElementById('videoPlayer').style.display = 'none';
    // إعادة التمرير
    document.body.style.overflow = 'auto';
}

// وظيفة البحث
function searchVideos() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let cards = document.getElementsByClassName('video-card');

    for (let card of cards) {
        let title = card.getAttribute('data-title').toLowerCase();
        if (title.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    }
}

// تشغيل البحث عند الضغط على Enter
document.getElementById('searchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        searchVideos();
    }
});