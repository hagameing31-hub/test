const form = document.getElementById('enter-form');
const btn = document.querySelector('.btn.doorbtn');
const fox = document.querySelector('.fox');
const heroContainer = document.querySelector('.hero-container');
const profileContent = document.getElementById('profile-content');

// Custom Music Player state
let currentTrackIndex = 0;
let isPlaying = false;
const audioElement = document.getElementById('audio-element');

// Helper function to wait
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// door -> walk through -> in
form.onsubmit = async (e) => {
    e.preventDefault();
    
    // Prevent double clicks
    if (btn.classList.contains('dooropen')) return;

    // Autoplay Custom Audio
    if (audioElement && audioElement.src) {
        audioElement.play().catch(e => console.log("Autoplay prevented by browser: ", e));
    }

    // 1. Open the door
    btn.classList.add('dooropen');
    await wait(380);
    
    // 2. Start walking through
    btn.classList.add('walking');
    btn.classList.add('out');
    
    // 3. Wait for walking animation to complete
    await wait(760);       
    
    // 4. Finish animation
    btn.classList.remove('walking', 'dooropen');
    fox.classList.add('is-happy');

    // 5. Transition to Profile (My addition)
    await wait(500); // let the fox be happy for a moment
    
    // Hide hero
    heroContainer.classList.add('fade-out');
    
    await wait(500); // wait for fade out
    
    // Show profile content
    heroContainer.style.display = 'none';
    profileContent.classList.remove('hidden');
};

// ==========================================
// PARTICLES.JS INITIALIZATION
// ==========================================
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 60,
                    "density": { "enable": true, "value_area": 800 }
                },
                "color": { "value": "#60a5fa" },
                "shape": { "type": "circle" },
                "opacity": {
                    "value": 0.5,
                    "random": false,
                    "anim": { "enable": false }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": { "enable": false }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": "#3b82f6",
                    "opacity": 0.4,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 2,
                    "direction": "none",
                    "random": false,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 140, "line_linked": { "opacity": 1 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }
}

// Initialize particles right away
initParticles();


// ==========================================
// SKILL PROGRESS BARS ANIMATION
// ==========================================
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.skill-progress');
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        // Small delay for visual effect
        setTimeout(() => {
            bar.style.width = progress + '%';
        }, 300);
    });
}

// We need to trigger the progress bar animation after the hero section fades out
// The original code has this line: profileContent.classList.remove('hidden');
// Let's hook into that moment using a MutationObserver to detect when the profile becomes visible
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
            if (!profileContent.classList.contains('hidden')) {
                animateProgressBars();
                // We only need to run this once
                observer.disconnect();
            }
        }
    });
});

observer.observe(profileContent, { attributes: true });


// ==========================================
// CUSTOM MUSIC PLAYER
// ==========================================

const tracks = [
    {
        title: "em",
        artist: "Nhiều Nghệ Sĩ",
        src: "public/audio/3107 2, Suýt Nữa Thì, Khó Vẽ Nụ Cười, Thất Tình - Nhạc Việt Cực Chill Tâm Trạng Buồn Gây Nghiện 2025.mp3",
        coverImg: "public/public/modules/images/icon/download.jpg"
    }
];

const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const coverArtImg = document.getElementById('cover-art-img');
const progressBar = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const playlistEl = document.getElementById('playlist');

// Load Track
function loadTrack(index) {
    if (tracks.length === 0) return;
    const track = tracks[index];
    audioElement.src = track.src;
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    if (track.coverImg) {
        coverArtImg.src = track.coverImg;
    }
    
    // Update active playlist item (removed)
    if (playlistEl) {
        const items = playlistEl.querySelectorAll('li');
        items.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
                item.querySelector('.play-indicator').className = 'fa-solid fa-volume-high play-indicator';
            } else {
                item.classList.remove('active');
                item.querySelector('.play-indicator').className = 'fa-solid fa-play play-indicator';
            }
        });
    }
}

// Play Track
function playTrack() {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    coverArtImg.classList.add('is-playing');
    audioElement.play().catch(e => console.log('Wait for user interaction to play audio.'));
}

// Pause Track
function pauseTrack() {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    coverArtImg.classList.remove('is-playing');
    audioElement.pause();
}

// Toggle Play/Pause
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseTrack();
    } else {
        playTrack();
    }
});

// Next Track
function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
}

// Prev Track
function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
}

nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', prevTrack);

// Update Progress Bar
audioElement.addEventListener('timeupdate', (e) => {
    const { currentTime, duration } = e.srcElement;
    if (isNaN(duration)) return;
    
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = progressPercent + '%';
    
    // Calculate display time
    const formatTime = (time) => {
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        return min + ':' + (sec < 10 ? '0' : '') + sec;
    };
    
    currentTimeEl.textContent = formatTime(currentTime);
    totalTimeEl.textContent = formatTime(duration);
});

// Set Progress Bar
progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audioElement.duration;
    if (isNaN(duration)) return;
    audioElement.currentTime = (clickX / width) * duration;
});

// Auto play next on end
audioElement.addEventListener('ended', nextTrack);

// Render Playlist (removed)
function renderPlaylist() {
    if (!playlistEl) return;
    playlistEl.innerHTML = '';
    tracks.forEach((track, index) => {
        const li = document.createElement('li');
        li.innerHTML = '<i class="fa-solid fa-play play-indicator"></i>' +
            '<div style="flex-grow: 1;">' +
                '<div style="font-weight: 600; font-size: 0.95rem;">' + track.title + '</div>' +
                '<div style="font-size: 0.75rem; opacity: 0.7;">' + track.artist + '</div>' +
            '</div>';
        li.addEventListener('click', () => {
            currentTrackIndex = index;
            loadTrack(currentTrackIndex);
            playTrack();
        });
        playlistEl.appendChild(li);
    });
}

// Play/Pause sync
audioElement.addEventListener('play', () => {
    isPlaying = true;
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    coverArtImg.classList.add('is-playing');
});
audioElement.addEventListener('pause', () => {
    isPlaying = false;
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    coverArtImg.classList.remove('is-playing');
});

// Initialize
renderPlaylist();
loadTrack(currentTrackIndex);


// ==========================================
// NEW FEATURES LOGIC (Contact, Playlist Toggle, Scroll)
// ==========================================

// 1. Playlist Toggle
const playlistToggleBtn = document.getElementById('playlist-toggle-btn');
const playlistWrapper = document.getElementById('playlist-wrapper');

if (playlistToggleBtn && playlistWrapper) {
    playlistToggleBtn.addEventListener('click', () => {
        playlistWrapper.classList.toggle('hidden');
        if (playlistWrapper.classList.contains('hidden')) {
            playlistToggleBtn.style.color = '';
        } else {
            playlistToggleBtn.style.color = '#1db954'; // Active color
        }
    });
}

// Restore playlist active item update logic in loadTrack
// We just need to override the loadTrack function slightly
const originalLoadTrack = loadTrack;
loadTrack = function(index) {
    originalLoadTrack(index);
    if (playlistEl) {
        const items = playlistEl.querySelectorAll('li');
        items.forEach((item, i) => {
            if (i === index) {
                item.classList.add('active');
                item.querySelector('.play-indicator').className = 'fa-solid fa-volume-high play-indicator';
            } else {
                item.classList.remove('active');
                item.querySelector('.play-indicator').className = 'fa-solid fa-play play-indicator';
            }
        });
    }
}

// 2. Contact Modal
const contactBtn = document.getElementById('contact-btn');
const contactModal = document.getElementById('contact-modal');
const closeModal = document.querySelector('.close-modal');
const contactForm = document.getElementById('contact-form');

if (contactBtn && contactModal) {
    contactBtn.addEventListener('click', (e) => {
        e.preventDefault();
        contactModal.classList.remove('hidden');
    });

    closeModal.addEventListener('click', () => {
        contactModal.classList.add('hidden');
    });

    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) {
            contactModal.classList.add('hidden');
        }
    });

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('.submit-btn');
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi...';
        
        // Simulate sending
        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Đã gửi thành công';
            submitBtn.style.background = '#1db954';
            
            setTimeout(() => {
                contactModal.classList.add('hidden');
                contactForm.reset();
                submitBtn.innerHTML = 'Gửi tin nhắn';
                submitBtn.style.background = '';
            }, 2000);
        }, 1500);
    });
}

// 3. Scroll Animation
const scrollElements = document.querySelectorAll('.animate-on-scroll');
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            scrollObserver.unobserve(entry.target); // Only animate once
        }
    });
}, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
});

scrollElements.forEach((el) => scrollObserver.observe(el));
