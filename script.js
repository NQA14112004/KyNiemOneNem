// --- 0. Global Setup ---
// Ngày bắt đầu yêu nhau: 21:48, 17/07/2025
const startDate = new Date('2025-07-17T21:48:00');

// Always begin this journey at the top instead of restoring an old scroll position.
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => window.scrollTo(0, 0));

// --- 1. Music Player Logic ---
const playlist = [
    "Musics/Gác Lại Âu Lo.mp3",
    "Musics/Loi-Tu-Trai-Tim-Anh-Phan-Manh-Quynh.mp3",
    "Musics/Từ Ngày Em Đến.mp3",
    "Musics/Đẹp Nhất Là Em (Between Us).mp3"
];

const audio = document.getElementById('bg-music');
const playPauseBtn = document.getElementById('play-pause-btn');
const nextTrackBtn = document.getElementById('next-track-btn');
const trackNameEl = document.getElementById('track-name');

let currentTrackIndex = 0;
let isPlaying = false;

function loadTrack(index) {
    audio.src = playlist[index];
    // Extract filename for track name
    let filename = playlist[index].split('/').pop().replace('.mp3', '');
    trackNameEl.innerText = decodeURIComponent(filename);
}

function togglePlay() {
    if (isPlaying) {
        audio.pause();
        playPauseBtn.innerText = '▶️';
    } else {
        audio.play().catch(e => console.log("Autoplay blocked by browser."));
        playPauseBtn.innerText = '⏸️';
    }
    isPlaying = !isPlaying;
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) {
        audio.play();
    }
}

playPauseBtn.addEventListener('click', togglePlay);
nextTrackBtn.addEventListener('click', nextTrack);
audio.addEventListener('ended', nextTrack);

// Initialize first track
loadTrack(currentTrackIndex);

// Autoplay on first click anywhere (browser policy workaround)
document.body.addEventListener('click', function firstClick() {
    if (!isPlaying) {
        togglePlay();
    }
    document.body.removeEventListener('click', firstClick);
}, { once: true });


// --- 2. Floating Hearts Animation ---
function createHeart() {
    const container = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.classList.add('heart');

    // Randomize position, size and duration
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    let scale = Math.random() * 0.5 + 0.5;
    heart.style.transform = `scale(${scale}) rotate(-45deg)`;

    container.appendChild(heart);

    // Remove after animation completes
    setTimeout(() => {
        heart.remove();
    }, 10000);
}
// Generate a heart every 500ms
setInterval(createHeart, 500);


// --- 3. Scroll Reveal Animation ---
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // revealObserver.unobserve(entry.target); // Uncomment if you want it to animate only once
        } else {
            // Remove class if you want it to animate every time you scroll up and down
            entry.target.classList.remove('visible');
        }
    });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});


// --- 4. Time Counter Logic ---
function updateCounter() {
    const now = new Date();
    const difference = now - startDate;

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
}
setInterval(updateCounter, 1000);
updateCounter();


// --- 5. Typewriter Effect ---
const letterText = "Đoạn hôm nay ngày a mở lại thấy còn cái này mình đã làm mà chưa có dịp gửi,\n\n Hôm qua anh đã nói những lời thật buồn và đáng thất vọng. Chẳng ai có quyền đổ lỗi cho hoàn cảnh của mình cả nên và anh mong khi mình bình tĩnh viết ra đây những lời nói này có thể đến được với em. Hành trình vừa qua của anh thật đáng thất vọng nên người đi trên nó cũng vậy. Đến thời điểm này anh chẳng biết mình đến đây để làm gì nữa. Anh đã tới với tư cách là người có kết quả phỏng vấn tốt nhất trong cả nhóm. Được một người sếp đánh giá cao. Và rồi họ gửi anh tới đây mà chẳng quan tâm a ở đây như thế nào. Bên một người sếp chỉ hỏi thăm khi muốn vay tiền. Cứ thất vọng kéo dài hi vọng dần tắt ngồi trong phòng chẳng biết để làm gì và họ cho a tiền để có thể sống ở đây. Dần dần anh càng ngày càng chán ghét công việc và bản thân cũng đần trở nên khó chấp nhận. Và còn nói những lời tồi tệ để làm tổn thương người mình yêu. Anh đã muốn tới đây để hi vọng sớm có thể về nhà và nói chuyện với người mình yêu. Nhưng có vẻ mọi thứ chỉ đi xa hơn thôi. Chẳng có gì để biện hộ cho lỗi lầm của mình cả nhưng a thật sự xin lỗi em. Anh cũng thực sự mong hai đứa  còn cơ hội để hai đứa tiếp tục hành trình với thật nhiều kỉ niệm với nhau như đã  hứa.   \n\nAnh mãi yêu em \n\t cảm ơn em rất nhiều ... ít nhất là vì em đã đọc đến đấy\t QUANG ANH";
const typeWriterElement = document.getElementById('typewriter-text');
let i = 0;
let isTyping = false;

function typeWriter() {
    if (i < letterText.length) {
        if (letterText.charAt(i) === '\n') {
            typeWriterElement.innerHTML += '<br>';
        } else {
            typeWriterElement.innerHTML += letterText.charAt(i);
        }
        i++;
        setTimeout(typeWriter, 50);
    } else {
        document.querySelector('.cursor')?.remove();
    }
}

const typeWriterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !isTyping) {
            isTyping = true;
            typeWriterElement.innerHTML = '<span class="cursor">|</span>';
            setTimeout(() => {
                typeWriterElement.innerHTML = '';
                typeWriter();
            }, 500);
        }
    });
}, { threshold: 0.5 });
typeWriterObserver.observe(document.getElementById('letter'));


// --- 6. Surprise Page After Timeline ---
const surprisePage = document.getElementById('more-memories-intro');
const continueLink = surprisePage.querySelector('.continue-link');
const lastOriginalTimelineReveal = document.querySelectorAll('.timeline li.reveal')[18];
let surpriseHasAppeared = false;
let lastOriginalMemoryHasBeenSeen = false;
let lastScrollPosition = window.scrollY;

function showSurprisePage() {
    surpriseHasAppeared = true;
    surprisePage.classList.add('visible');
    document.body.classList.add('surprise-open');
}

const surpriseObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            lastOriginalMemoryHasBeenSeen = true;
        }
    });
}, { threshold: 0.65 });

if (lastOriginalTimelineReveal) {
    surpriseObserver.observe(lastOriginalTimelineReveal);
}

window.addEventListener('scroll', () => {
    const isScrollingDown = window.scrollY > lastScrollPosition;
    const lastOriginalMemoryReachedMiddle = lastOriginalTimelineReveal
        && lastOriginalTimelineReveal.getBoundingClientRect().top <= window.innerHeight / 2;

    if (!surpriseHasAppeared && lastOriginalMemoryHasBeenSeen && isScrollingDown && lastOriginalMemoryReachedMiddle) {
        showSurprisePage();
        surpriseObserver.unobserve(lastOriginalTimelineReveal);
    }

    lastScrollPosition = window.scrollY;
}, { passive: true });

continueLink.addEventListener('click', (event) => {
    event.preventDefault();
    surprisePage.classList.remove('visible');
    document.body.classList.remove('surprise-open');
});


// --- 7. Lightbox Logic ---
const lightboxModal = document.getElementById("lightbox-modal");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxVideo = document.getElementById("lightbox-video");
const closeLightbox = document.querySelector(".lightbox-close");
const mediaItems = document.querySelectorAll(".media-item");

mediaItems.forEach(item => {
    item.addEventListener('click', function () {
        lightboxModal.style.display = "block";

        if (this.tagName === 'IMG') {
            lightboxImg.src = this.src;
            lightboxImg.style.display = "block";
            lightboxVideo.style.display = "none";
            lightboxVideo.pause();
        } else if (this.tagName === 'VIDEO') {
            lightboxVideo.src = this.src;
            lightboxVideo.style.display = "block";
            lightboxImg.style.display = "none";
            lightboxVideo.play();
        }
    });
});

closeLightbox.onclick = () => {
    lightboxModal.style.display = "none";
    lightboxVideo.pause();
    lightboxImg.src = "";
    lightboxVideo.src = "";
};

// Global click to close modals
window.onclick = function (event) {
    if (event.target == lightboxModal) {
        lightboxModal.style.display = "none";
        lightboxVideo.pause();
    }
}
