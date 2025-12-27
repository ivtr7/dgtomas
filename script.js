// Video Data
const videos = [
    {
        id: 1,
        title: "RAVE UNIVERSE 2024",
        description: "Aftermovie cinematográfico da maior rave do ano",
        category: "Aftermovie Evento",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "4:30",
        views: 15420,
        featured: true,
    },
    {
        id: 2,
        title: "NEON NIGHTS FESTIVAL",
        description: "Capturando a energia do festival de música eletrônica",
        category: "Aftermovie Evento",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "3:45",
        views: 12350,
        featured: false,
    },
    {
        id: 3,
        title: "UNDERGROUND SESSIONS",
        description: "A essência da cena underground em imagens",
        category: "Aftermovie Evento",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "5:20",
        views: 8920,
        featured: false,
    },
    {
        id: 4,
        title: "DJ STORM - LIVE SET",
        description: "Performance épica capturada em detalhes",
        category: "Aftermovie DJ",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "3:15",
        views: 22100,
        featured: true,
    },
    {
        id: 5,
        title: "BEATS & DROPS SESSION",
        description: "O melhor da apresentação ao vivo",
        category: "Aftermovie DJ",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "4:00",
        views: 18750,
        featured: false,
    },
    {
        id: 6,
        title: "TECHNO MASTER CLASS",
        description: "Quando o som encontra a imagem perfeita",
        category: "Aftermovie DJ",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "2:50",
        views: 14200,
        featured: false,
    },
    {
        id: 7,
        title: "DROP EXPLOSION",
        description: "O momento mais épico da noite em slow motion",
        category: "Vídeo Drop",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "0:45",
        views: 35600,
        featured: true,
    },
    {
        id: 8,
        title: "BASS IMPACT",
        description: "Quando o grave atinge diferente",
        category: "Vídeo Drop",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "0:30",
        views: 28400,
        featured: false,
    },
    {
        id: 9,
        title: "CROWD ERUPTION",
        description: "A reação da multidão ao drop principal",
        category: "Vídeo Drop",
        videoFile: "assets/videos/aftermovie1.mp4",
        duration: "0:55",
        views: 42100,
        featured: false,
    },
];

const heroVideos = {
    desktop: "assets/videos/videohero.mp4",
    mobile: "assets/videos/mobile.mp4",
};

// Application Logic
document.addEventListener('DOMContentLoaded', () => {
    // Remove Loading Screen
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('loading-screen');
            if (loader) loader.classList.add('hidden');
        }, 1500); // 1.5s delay for effect
    });

    // Set Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Hero Video Handling
    const heroVideo = document.getElementById('hero-video');
    const updateHeroSource = () => {
        const isMobile = window.innerWidth < 768;
        const source = isMobile ? heroVideos.mobile : heroVideos.desktop;

        // Only update if changed
        const currentSrc = heroVideo.querySelector('source');
        if (!currentSrc || !currentSrc.src.endsWith(source)) {
            heroVideo.innerHTML = `<source src="${source}" type="video/mp4">`;
            heroVideo.load();
        }
    };

    updateHeroSource();
    window.addEventListener('resize', updateHeroSource);

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = (show) => {
        if (show) {
            mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none');
        }
    };

    mobileMenuBtn.addEventListener('click', () => toggleMenu(true));
    mobileMenuClose.addEventListener('click', () => toggleMenu(false));
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    // Scroll Progress
    const progressBar = document.getElementById('scroll-progress-bar');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${scrollPercent}%`;
    });

    // Render Videos
    const renderVideoCard = (video) => {
        const formatViews = (views) => {
            if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
            return views.toString();
        };

        const card = document.createElement('article');
        card.className = 'video-card cursor-pointer rounded-lg bg-card overflow-hidden';
        card.onclick = () => openModal(video);

        // Hover handling for play overlay (video auto-plays now)
        card.innerHTML = `
            <div class="relative aspect-[9/14] bg-secondary overflow-hidden">
                <div class="video-container absolute inset-0 w-full h-full">
                     <!-- Lazy loaded video container -->
                     <button class="absolute inset-0 bg-secondary flex items-center justify-center pointer-events-none">
                         <div class="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin"></div>
                     </button>
                </div>

                <div class="play-overlay absolute inset-0 flex items-center justify-center bg-background/30 transition-opacity duration-200 opacity-0 hover:opacity-100">
                    <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
                        <i data-lucide="play" class="w-4 h-4 text-primary-foreground ml-0.5" fill="currentColor"></i>
                    </div>
                </div>

                <div class="absolute bottom-2 right-2 px-1.5 py-0.5 bg-background/80 rounded text-[10px] font-display font-bold text-foreground">
                    ${video.duration}
                </div>

                ${video.featured ? `
                <div class="absolute top-2 left-2 px-2 py-0.5 bg-primary rounded-full text-[10px] font-display font-bold text-primary-foreground uppercase">
                    Destaque
                </div>
                ` : ''}
            </div>

            <div class="p-3">
                <h3 class="font-display font-bold text-foreground text-xs mb-1 line-clamp-1">
                    ${video.title}
                </h3>
                <p class="text-muted-foreground text-[11px] line-clamp-1 mb-2">
                    ${video.description}
                </p>
                <div class="flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span class="flex items-center gap-1">
                        <i data-lucide="eye" class="w-3 h-3"></i>
                        ${formatViews(video.views)}
                    </span>
                    <span class="flex items-center gap-1">
                        <i data-lucide="clock" class="w-3 h-3"></i>
                        ${video.duration}
                    </span>
                </div>
            </div>
        `;

        // Lazy load video
        const videoContainer = card.querySelector('.video-container');

        // This observer handles lazy loading the video element itself
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Replace spinner with video tag
                    videoContainer.innerHTML = `
                        <video class="absolute inset-0 w-full h-full object-cover" muted loop playsinline autoplay>
                            <source src="${video.videoFile}" type="video/mp4">
                        </video>
                    `;
                    observer.disconnect();
                }
            });
        }, { threshold: 0.1 });

        observer.observe(videoContainer);

        return card;
    };

    const containerEvento = document.getElementById('container-aftermovie-evento');
    const containerDJ = document.getElementById('container-aftermovie-dj');
    const containerDrop = document.getElementById('container-video-drop');

    videos.filter(v => v.category === "Aftermovie Evento").forEach(v => {
        containerEvento.appendChild(renderVideoCard(v));
    });

    videos.filter(v => v.category === "Aftermovie DJ").forEach(v => {
        containerDJ.appendChild(renderVideoCard(v));
    });

    videos.filter(v => v.category === "Vídeo Drop").forEach(v => {
        containerDrop.appendChild(renderVideoCard(v));
    });

    // Refresh icons for dynamically added content
    lucide.createIcons();

    // Modal Logic
    const modal = document.getElementById('video-modal');
    const modalPlayer = document.getElementById('modal-video-player');
    const closeModal = document.getElementById('close-modal');

    const openModal = (video) => {
        document.getElementById('modal-category').textContent = video.category;
        document.getElementById('modal-title').textContent = video.title;
        document.getElementById('modal-description').textContent = video.description;
        document.getElementById('modal-views').textContent = formatViewsForModal(video.views);
        document.getElementById('modal-duration').textContent = video.duration;

        modalPlayer.querySelector('source').src = video.videoFile;
        modalPlayer.load();

        // Show modal logic
        modal.classList.remove('hidden');
        // Small delay to allow transition
        setTimeout(() => {
            modal.classList.remove('opacity-0');
        }, 10);

        setTimeout(() => {
            modalPlayer.play().catch(e => console.log('Autoplay prevented', e));
        }, 300);

        document.body.style.overflow = 'hidden';
    };

    const closeModalFunc = () => {
        modal.classList.add('opacity-0');
        setTimeout(() => {
            modal.classList.add('hidden');
            modalPlayer.pause();
            modalPlayer.currentTime = 0;
            document.body.style.overflow = '';
        }, 300);
    };

    closeModal.addEventListener('click', closeModalFunc);

    // Close on click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModalFunc();
    });

    // Close on ESC
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModalFunc();
        }
    });

    const formatViewsForModal = (views) => {
        if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M views`;
        if (views >= 1000) return `${(views / 1000).toFixed(1)}K views`;
        return `${views} views`;
    };

    // Scan Flash Opacity Cycle
    const scanFlash = document.querySelector('.scan-flash');
    if (scanFlash) {
        let currentOpacity = 0.3; // Starting opacity
        
        scanFlash.addEventListener('animationiteration', () => {
            currentOpacity -= 0.05; // Decrease by 5% (0.05)
            
            // Reset if it goes below or equals 0
            if (currentOpacity <= 0.001) {
                currentOpacity = 0.3;
            }
            
            scanFlash.style.setProperty('--scan-opacity', currentOpacity);
            console.log('Scan opacity updated:', currentOpacity.toFixed(2));
        });
    }
});
