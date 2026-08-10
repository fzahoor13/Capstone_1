(() => {
    const DB_NAME = 'countdownPhotosDB';
    const STORE_NAME = 'photos';
    const SETTINGS_KEY = 'countdownSettings';
    const DEFAULT_NAME = 'my best friend 💕';
    const DEFAULT_DATE = getNextNov11();

    function getNextNov11() {
        const now = new Date();
        let year = now.getFullYear();
        const candidate = new Date(year, 10, 11); // month is 0-indexed, 10 = November
        if (candidate < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
            year += 1;
        }
        const y = year;
        return `${y}-11-11`;
    }

    // ---------- IndexedDB helpers ----------
    function openDB() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = () => {
                req.result.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function addPhotoBlob(blob) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).add({ blob });
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    async function getAllPhotos() {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const req = tx.objectStore(STORE_NAME).getAll();
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function clearAllPhotos() {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).clear();
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    }

    // ---------- Floating hearts background ----------
    function spawnHearts() {
        const container = document.getElementById('hearts');
        const emojis = ['💗', '💕', '💖', '✨'];
        for (let i = 0; i < 16; i++) {
            const span = document.createElement('span');
            span.className = 'heart';
            span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            span.style.left = `${Math.random() * 100}%`;
            const duration = 10 + Math.random() * 10;
            span.style.animationDuration = `${duration}s`;
            span.style.animationDelay = `${Math.random() * duration}s`;
            span.style.fontSize = `${1 + Math.random() * 1.2}rem`;
            container.appendChild(span);
        }
    }

    // ---------- Settings (name + target date) ----------
    function loadSettings() {
        try {
            const raw = localStorage.getItem(SETTINGS_KEY);
            if (raw) return JSON.parse(raw);
        } catch (e) { /* ignore corrupted data */ }
        return { name: DEFAULT_NAME, date: DEFAULT_DATE };
    }

    function saveSettings(settings) {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    }

    let settings = loadSettings();

    function applySettingsToUI() {
        document.getElementById('personName').textContent = settings.name || DEFAULT_NAME;
    }

    function getTargetDate() {
        const dateStr = settings.date || DEFAULT_DATE;
        const [y, m, d] = dateStr.split('-').map(Number);
        return new Date(y, m - 1, d, 0, 0, 0);
    }

    // ---------- Countdown ----------
    function updateCountdown() {
        const target = getTargetDate();
        const now = new Date();
        const diff = target - now;

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        const moodEl = document.getElementById('moodMessage');

        if (diff <= 0) {
            daysEl.textContent = '00';
            hoursEl.textContent = '00';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            moodEl.textContent = "It's the day!! 🎉💕";
            return;
        }

        const totalSeconds = Math.floor(diff / 1000);
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');

        if (days === 0) {
            moodEl.textContent = 'Almost there — see you today! 🥳';
        } else if (days <= 7) {
            moodEl.textContent = `Only ${days} day${days === 1 ? '' : 's'} left! So close! 🌸`;
        } else if (days <= 30) {
            moodEl.textContent = "It's getting close, I can't wait! ✨";
        } else {
            moodEl.textContent = 'The countdown has begun! 💗';
        }
    }

    // ---------- Photo gallery / shuffle ----------
    let photoUrls = []; // array of object URLs
    let shuffleOrder = [];
    let currentIndex = 0;
    let autoTimer = null;

    function shuffleArray(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function refreshShuffleOrder() {
        shuffleOrder = shuffleArray(photoUrls.map((_, i) => i));
        currentIndex = 0;
    }

    function updatePhotoCountLabel() {
        const el = document.getElementById('photoCount');
        el.textContent = photoUrls.length
            ? `${photoUrls.length} photo${photoUrls.length === 1 ? '' : 's'} in your gallery`
            : '';
    }

    function showPhoto(index) {
        const img = document.getElementById('photoImg');
        const placeholder = document.getElementById('photoPlaceholder');
        if (!photoUrls.length) {
            img.hidden = true;
            img.classList.remove('show');
            placeholder.style.display = 'block';
            return;
        }
        placeholder.style.display = 'none';
        img.hidden = false;
        img.classList.remove('show');
        // brief fade: swap src then fade in
        window.requestAnimationFrame(() => {
            img.src = photoUrls[shuffleOrder[index]];
            window.requestAnimationFrame(() => img.classList.add('show'));
        });
    }

    function nextPhoto() {
        if (!photoUrls.length) return;
        currentIndex += 1;
        if (currentIndex >= shuffleOrder.length) {
            refreshShuffleOrder();
        }
        showPhoto(currentIndex);
    }

    function startAutoplay() {
        if (autoTimer) clearInterval(autoTimer);
        if (!photoUrls.length) return;
        autoTimer = setInterval(nextPhoto, 4500);
    }

    async function addFiles(fileList) {
        const files = Array.from(fileList || []);
        for (const file of files) {
            if (!file.type.startsWith('image/')) continue;
            await addPhotoBlob(file);
            photoUrls.push(URL.createObjectURL(file));
        }
        refreshShuffleOrder();
        updatePhotoCountLabel();
        showPhoto(0);
        startAutoplay();
    }

    async function loadStoredPhotos() {
        const records = await getAllPhotos();
        photoUrls = records.map((r) => URL.createObjectURL(r.blob));
        refreshShuffleOrder();
        updatePhotoCountLabel();
        showPhoto(0);
        startAutoplay();
    }

    async function clearPhotos() {
        await clearAllPhotos();
        photoUrls.forEach((url) => URL.revokeObjectURL(url));
        photoUrls = [];
        shuffleOrder = [];
        currentIndex = 0;
        updatePhotoCountLabel();
        showPhoto(0);
        if (autoTimer) clearInterval(autoTimer);
    }

    // ---------- Wire up UI ----------
    function init() {
        spawnHearts();
        applySettingsToUI();
        updateCountdown();
        setInterval(updateCountdown, 1000);
        loadStoredPhotos();

        document.getElementById('fileInput').addEventListener('change', (e) => {
            addFiles(e.target.files);
            e.target.value = '';
        });

        document.getElementById('shuffleBtn').addEventListener('click', () => {
            refreshShuffleOrder();
            showPhoto(0);
            startAutoplay();
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            nextPhoto();
            startAutoplay();
        });

        document.getElementById('clearBtn').addEventListener('click', () => {
            if (photoUrls.length && confirm('Remove all photos from this app?')) {
                clearPhotos();
            }
        });

        const settingsBtn = document.getElementById('settingsBtn');
        const settingsPanel = document.getElementById('settingsPanel');
        const nameInput = document.getElementById('nameInput');
        const dateInput = document.getElementById('dateInput');

        settingsBtn.addEventListener('click', () => {
            nameInput.value = settings.name === DEFAULT_NAME ? '' : settings.name;
            dateInput.value = settings.date || DEFAULT_DATE;
            settingsPanel.hidden = !settingsPanel.hidden;
        });

        document.getElementById('closeSettingsBtn').addEventListener('click', () => {
            settingsPanel.hidden = true;
        });

        document.getElementById('saveSettingsBtn').addEventListener('click', () => {
            const name = nameInput.value.trim();
            const date = dateInput.value;
            settings = {
                name: name ? `${name} 💕` : DEFAULT_NAME,
                date: date || DEFAULT_DATE,
            };
            saveSettings(settings);
            applySettingsToUI();
            updateCountdown();
            settingsPanel.hidden = true;
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
