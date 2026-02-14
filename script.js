// Flag for carousel
let carouselInterval;
let isCardOpen = false;

// Initialize background bokeh effect immediately
window.onload = function() {
    createBokehBackground();
    startIntroAnimation();
};

function createBokehBackground() {
    // Background bokeh hearts disabled for a cleaner look
}

function startIntroAnimation() {
    const duration = 3000; // 3 seconds of loading

    setTimeout(() => {
        const introContainer = document.getElementById('intro-container');
        introContainer.style.opacity = 0; 
        
        setTimeout(() => {
            introContainer.style.display = 'none';
        }, 1000);

        const mainContent = document.getElementById('main-content');
        mainContent.classList.remove('hidden');
        mainContent.style.opacity = 1;
        
        startBackgroundEffects();
    }, duration);
}

window.toggleCard = function(envelopeWrapper) {
    envelopeWrapper.classList.toggle('open');
    isCardOpen = !isCardOpen;

    const greetingElement = document.getElementById('greeting-text');
    const mainContent = document.getElementById('main-content');
    const galleryContainer = document.getElementById('gallery-container');
    const bgMusic = document.getElementById('background-music');

    if (isCardOpen) {
        // Shift layout up
        mainContent.classList.add('shifted');
        
        // Show gallery
        galleryContainer.classList.add('visible');
        startCarousel();

        // Play local background music
        if (bgMusic) {
            bgMusic.play().catch(err => {
                console.log('Audio playback failed:', err);
            });
        }

        // Card is opening: Start typing after delay
        if (greetingElement.innerHTML === "") { 
            const message = `Happy 8th Anniversary of Love & Happy Valentine’s Day, Mine ❤️<br><br>
Hi Mine,<br><br>
Eight years ago today, February 14, 2018, nagsimula ang love story nato. Wala ko kabalo that day nga ikaw na diay ang mahimong forever nako. From that moment until now, you have been my greatest blessing.<br><br>
Sa tanang challenges nga atong naagian, wala gyud ka ni biya. Ikaw ang akong pahulay kung kapoy ko, akong kusog kung maluya ko, ug akong kalinaw kung gubot ang tanan. You are not just my wife — you are my home, my answered prayer, and my forever.<br><br>
Happy 8th anniversary of our love, Mine.<br>
Happy Valentine’s Day.<br><br>
Mas nahigugma ko nimo every single day. Pili-on tika karon, ug pili-on tika hangtod sa hangtod. ❤️<br><br>
— Rudy`;

            setTimeout(() => {
                typeWriterHTML(message);
            }, 600);
        } else {
            greetingElement.style.opacity = 1;
        }
    } else {
        // Reset layout
        mainContent.classList.remove('shifted');
        
        // Hide gallery
        galleryContainer.classList.remove('visible');
        stopCarousel();

        // Pause and reset background music
        if (bgMusic) {
            bgMusic.pause();
            bgMusic.currentTime = 0; 
        }

        // Card is closing: Clear text
        setTimeout(() => {
            greetingElement.innerHTML = "";
        }, 600); 
    }
};

function typeWriterHTML(html) {
    const greetingElement = document.getElementById('greeting-text');
    greetingElement.innerHTML = ""; 
    
    let i = 0;
    const speed = 30; 
    
    function type() {
        if (i < html.length) {
            const char = html.charAt(i);
            
            if (char === '<') {
                const tagEnd = html.indexOf('>', i);
                if (tagEnd !== -1) {
                    greetingElement.innerHTML += html.substring(i, tagEnd + 1);
                    i = tagEnd + 1;
                    setTimeout(type, speed); 
                    return;
                }
            }
            
            greetingElement.innerHTML += char;
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

function startCarousel() {
    const galleryContainer = document.getElementById('gallery-container');
    
    // Only initialize if empty (first open)
    if (galleryContainer.children.length === 0) {
        // Updated list of available images (skipping missing img/3.jpg)
        const images = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12];
        
        images.forEach((num, index) => {
            const slide = document.createElement('div');
            slide.classList.add('carousel-slide');
            if (index === 0) slide.classList.add('active'); 
            slide.style.backgroundImage = `url('img/${num}.jpg')`; 
            galleryContainer.appendChild(slide);
        });
    }

    // Start auto-loop
    let currentSlide = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length === 0) return;

    if (carouselInterval) clearInterval(carouselInterval);

    carouselInterval = setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 3000); 
}

function stopCarousel() {
    if (carouselInterval) clearInterval(carouselInterval);
}

function startBackgroundEffects() {
    const container = document.getElementById('background-effects');
    const emojis = ['❤️', '💖', '🌹', '💑', '💌', '😍', '😘', '🌸'];

    setInterval(() => {
        const emoji = document.createElement('div');
        emoji.classList.add('floating-emoji');
        emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.animationDuration = (Math.random() * 5 + 5) + 's'; 
        emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        
        container.appendChild(emoji);

        setTimeout(() => {
            emoji.remove();
        }, 10000);
    }, 300); // Increased frequency: New emoji every 300ms (was 500ms)
}
