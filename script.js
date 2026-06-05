 const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('heroDots');
    let currentIndex = 0;
    let autoInterval;
    
    function showSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        slides.forEach((slide, i) => { slide.classList.toggle('active', i === index); });
        currentIndex = index;
        updateDots();
    }
    
    function updateDots() {
        if (!dotsContainer) return;
        const dots = document.querySelectorAll('.slider-dot-hero');
        dots.forEach((dot, i) => { dot.classList.toggle('active', i === currentIndex); });
    }
    
    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.classList.add('slider-dot-hero');
            if (i === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => { stopAutoSlide(); showSlide(i); startAutoSlide(); });
            dotsContainer.appendChild(dot);
        });
    }
    
    function nextSlide() { showSlide(currentIndex + 1); }
    function startAutoSlide() { if (autoInterval) clearInterval(autoInterval); autoInterval = setInterval(nextSlide, 8000); }
    function stopAutoSlide() { if (autoInterval) { clearInterval(autoInterval); autoInterval = null; } }
    
    if (slides.length) {
        createDots();
        startAutoSlide();
        const sliderContainer = document.querySelector('.hero-slider');
        sliderContainer.addEventListener('mouseenter', stopAutoSlide);
        sliderContainer.addEventListener('mouseleave', startAutoSlide);
    }

    // ========== ЛЕСНОЙ СЛАЙДЕР ==========
    const forestImages = [
        { url: "https://sun9-44.userapi.com/s/v1/ig2/_X0fOVQ3Ij4VdcwMbgxf4clQoGUOu425ltuQ5VNvAdRrTvT0ch4GjonoDfHHnA5XZLMv9cEtVi-52aavsnHTF2mf.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1024x1024&from=bu&u=-k7V_tQX6AmO2GRZK72hjlrZZ37h4jUpOIkC2pYJ2Go&cs=1024x0", title: "Утренний туман" },
        { url: "https://sun9-24.userapi.com/s/v1/ig2/vTyWsWWZRp0Z2xQC-3VDa6SJpkVkscBva7NNwzLPwXP9qfy6ELGg4bHXjAcwYlOwlrZgasVkrSlz1evfJ6QeYu_N.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1024x1024&from=bu&u=JzNRdvYo1O8YiuSOsX7n0EkE0wsLjm6d4q4EwS0ovos&cs=1024x0", title: "Лесной ручей" },
        { url: "https://sun9-25.userapi.com/s/v1/ig2/msTgiEMNlPDo1eZwak-2K7PwIvwU585RxVVe8GZXzaOktK_dO_uqSrEK7Rdy_GRfg1Pw1kLuNA6-mqQaVDioGLjQ.jpg?quality=95&as=32x33,48x49,72x74,108x111,160x165,240x247,360x370,480x494,540x555,592x609&from=bu&u=2rxphiq6Tp-1lsn6GyGQFJqVmXQwMh9QSMMP8s3X6HA&cs=592x0", title: "Сосны в инее" },
        { url: "https://sun9-47.userapi.com/s/v1/ig2/g6iNarKT6Rm8vGvTteqIrQ8auIQzsit1KkqaEM1UKz_QxCc5cSVDCQMfkZzf5m56FhRYZ_OaxGHJwcDlE6flLE1n.jpg?quality=95&as=32x33,48x49,72x74,108x111,160x164,240x246,360x369,480x493,540x554,575x590&from=bu&u=jX4rHjBiIE0Uhyt-yhsMrdqbkeWuE9oDFg3vbhhuSPQ&cs=575x0", title: "Костер во мгле" },
        { url: "https://sun9-6.userapi.com/s/v1/ig2/PFw92BPVBFAlJXjmHH92hoEwAMsLBZ4vSyp7L6ps5KV8ESU_27H9NdJ9GXFdT80rp1VbBCEstnD00506BkUsb0AW.jpg?quality=95&as=32x37,48x56,72x84,108x126,160x186,240x279,360x419,480x558,540x628,640x744,720x837,1080x1256,1112x1293&from=bu&u=GnriC_rqzWUYk8EOCiXkBYgYmbTJYK9DsK3YTZwG_kE&cs=1112x0", title: "Лесная тропа" },
        { url: "https://sun9-31.userapi.com/s/v1/ig2/vq7pIlPhCMlaT5hTRdVIpnRb5ctkwuM7dnyH33kOfYIjPXY0IpAmj8bvJRAaJoTS-hBQnqoOhP2Qi2o1-pTGAURo.jpg?quality=95&as=32x29,48x44,72x66,108x99,160x146,240x219,360x329,480x439,540x494,640x585,720x658,1024x936&from=bu&u=hyT78zLGz7WFVMNhH_gDvt4ziv6z0e-gdtIJJqyCi3U&cs=1024x0", title: "Лунная поляна" },
        { url: "https://sun9-58.userapi.com/s/v1/ig2/6m5hYuZUS9mG2QHRI-sRmmr-1oY1ukj886nx62NDQLxP66f-c0NoPZSiRM9AzsWbAc_tCiFd63bzMYtNmn4Q2Wmf.jpg?quality=95&as=32x29,48x44,72x65,108x98,160x145,240x218,360x327,480x436,540x491,640x582,720x655,1024x931&from=bu&u=73_s40FPQKCJ2ce_ZIb5SR2zH2ZHBUG1-lDwM7nt3mA&cs=1024x0", title: "Осенний листопад" },
        { url: "https://sun9-20.userapi.com/s/v1/ig2/0IT8ROpFLawl3uZsCpzvK_WNPo0BtPA7x-ZgqQ6nprF6BqydIWB8Gf_BTjCLK6KPP6RfVlc7cVw8oehk35IMv_pw.jpg?quality=95&as=32x29,48x43,72x65,108x98,160x145,240x217,360x326,480x435,540x489,640x580,720x652,1024x928&from=bu&u=dLJK-kC5485cLDPio14rcPfIp6_FSy3xHRFhItx87SA&cs=1024x0", title: "Мшистый валун" }
    ];
    
    let forestCurrentIndex = 0;
    const forestTrack = document.getElementById('forestSliderTrack');
    const forestDotsContainer = document.getElementById('forestDots');
    let slidesPerView = 3;
    
    function buildForestSlider() {
        if (!forestTrack) return;
        forestTrack.innerHTML = '';
        forestImages.forEach((img) => {
            const slide = document.createElement('div');
            slide.className = 'forest-slide';
            slide.style.backgroundImage = `url('${img.url}')`;
            const caption = document.createElement('div');
            caption.className = 'forest-slide-caption';
            caption.textContent = img.title;
            slide.appendChild(caption);
            slide.addEventListener('click', () => alert(`${img.title} — магия леса. Хотите забронировать домик?`));
            forestTrack.appendChild(slide);
        });
        updateForestSlider();
    }
    
    function updateForestSlider() {
        const container = document.querySelector('.forest-slider-container');
        if (!container) return;
        const containerWidth = container.clientWidth;
        if (window.innerWidth <= 700) slidesPerView = 1;
        else if (window.innerWidth <= 1000) slidesPerView = 2;
        else slidesPerView = 3;
        
        const slideWidth = (containerWidth - 24 * (slidesPerView - 1)) / slidesPerView;
        const slidesElements = document.querySelectorAll('.forest-slide');
        slidesElements.forEach(slide => {
            slide.style.flex = `0 0 ${slideWidth}px`;
            slide.style.height = `${slideWidth * 1.2}px`;
        });
        
        const maxIndex = Math.max(0, slidesElements.length - slidesPerView);
        if (forestCurrentIndex > maxIndex) forestCurrentIndex = maxIndex;
        const offset = forestCurrentIndex * (slideWidth + 24);
        forestTrack.style.transform = `translateX(-${offset}px)`;
        
        if (forestDotsContainer) {
            forestDotsContainer.innerHTML = '';
            const totalDots = Math.ceil(slidesElements.length / slidesPerView);
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('div');
                dot.classList.add('forest-dot');
                if (i === forestCurrentIndex) dot.classList.add('active');
                dot.addEventListener('click', () => { forestCurrentIndex = i; updateForestSlider(); });
                forestDotsContainer.appendChild(dot);
            }
        }
    }
    
    if (forestTrack) {
        buildForestSlider();
        window.addEventListener('resize', () => updateForestSlider());
        document.getElementById('forestPrev')?.addEventListener('click', () => {
            const slidesElements = document.querySelectorAll('.forest-slide');
            const maxIndex = Math.max(0, slidesElements.length - slidesPerView);
            if (forestCurrentIndex > 0) { forestCurrentIndex--; updateForestSlider(); }
        });
        document.getElementById('forestNext')?.addEventListener('click', () => {
            const slidesElements = document.querySelectorAll('.forest-slide');
            const maxIndex = Math.max(0, slidesElements.length - slidesPerView);
            if (forestCurrentIndex < maxIndex) { forestCurrentIndex++; updateForestSlider(); }
        });
    }

    // НОМЕРА
    const rooms = [
        {name:"Изба у ручья",price:"от 8 900 ₽",desc:"Старый сруб из лиственницы с печью-голландкой. Веранда нависает над лесным ручьём.",img:"https://sun9-13.userapi.com/s/v1/ig2/laqqKXmSr3AyZVpf1a_k3BiVZfQMtGouDe9-TcbZ5JPhQH7YeszCegjQcdwHYj0or75FwEmRgkSG5pTveoiNMWcR.jpg?quality=95&as=32x29,48x44,72x66,108x99,160x147,240x221,360x331,480x441,540x496,640x588,720x662,1024x941&from=bu&u=eUthGE9s0INGQ_ARaCOwfMdC1VaS2t5EnX5DYG61Q0E&cs=1024x0"},
        {name:"Дом лесника",price:"от 13 200 ₽",desc:"Просторный дом с террасой, камином и отдельной баней-бочкой.",img:"https://sun9-40.userapi.com/s/v1/ig2/saY4l9xnS6a_tzTkNc7NIAw-vCiceqBzjozAkZIXeKvjsqQ6afT8AtIoVDA8Kdsr5maeWL9FjfBpCvXmy0t6VEi4.jpg?quality=95&as=32x29,48x44,72x66,108x99,160x146,240x219,360x329,480x439,540x494,640x585,720x658,1024x936&from=bu&u=r9tQVUuLPsJRAPGg1oGADg7zMu5GLLT_5KtNHVGes3k&cs=1024x0"},
        {name:"Мансарда со звездами",price:"от 10 200 ₽",desc:"Романтичная мансарда с слуховым окном — звёздное небо прямо с кровати.",img:"https://sun9-56.userapi.com/s/v1/ig2/bawvhez0-TJIlCc0wvXAZQZxI9lQmhrJhLUq1ff0uwZ5Ja0OUVp3WyLvYBHr4hlfIdSQMp4O0MnNzLkqYB3y2ShI.jpg?quality=95&as=32x28,48x43,72x64,108x96,160x142,240x213,360x320,480x426,540x479,640x568,720x639,1024x909&from=bu&u=IfqP3zZk78zWK13Gef3GYLx9fOW8_RK0gdO3jwzp4Q0&cs=1024x0"}
    ];
    const roomsGrid = document.getElementById('roomsGrid');
    if(roomsGrid) rooms.forEach(r => { roomsGrid.innerHTML += `<div class="room-card"><div class="room-img" style="background-image:url('${r.img}')"></div><h3>${r.name}</h3><div class="room-price">${r.price}</div><p>${r.desc}</p><button data-modal="booking" class="btn btn-primary" style="margin-top:18px;width:100%">Забронировать</button></div>`; });
    
    // УСЛУГИ
    const amenitiesList = ["Русская баня","Экотропы","Травяной сбор","Кострище","Рыбалка","Фотоохота","Сбор грибов и ягод","Мастер-классы","Лыжные прогулки","Лесная медитация"];
    const amenitiesGrid = document.getElementById('amenitiesGrid');
    if(amenitiesGrid) amenitiesList.forEach(a => { 
        let icon = 'leaf';
        if(a==='Русская баня') icon='hot-tub';
        else if(a==='Экотропы') icon='hiking';
        else if(a==='Травяной сбор') icon='mug-hot';
        else if(a==='Кострище') icon='fire';
        else if(a==='Рыбалка') icon='fish';
        else if(a==='Фотоохота') icon='camera';
        else if(a==='Сбор грибов и ягод') icon='basket-shopping';
        else if(a==='Мастер-классы') icon='palette';
        else if(a==='Лыжные прогулки') icon='person-skiing';
        else icon='spa';
        amenitiesGrid.innerHTML += `<div class="amenity"><i class="fas fa-${icon}"></i><h3>${a}</h3><p>Погружение в лесную атмосферу</p></div>`; 
    });

    // ОТЗЫВЫ
    const reviewsData = [
        { text: "«Абсолютная тишина, только лес и печь. Изба у ручья — любовь с первого взгляда. Баня — лучшая в моей жизни!»", author: "Дмитрий, Москва" },
        { text: "«Дом лесника — магия. Пахнет смолой, печь трещит, а утром туман над поляной.»", author: "Алиса и Глеб" },
        { text: "«Чердак со звездами — это нечто. Спать под открытым небом, слушая сов. Идеальное место для двоих.»", author: "Екатерина" },
        { text: "«Приезжали с детьми на осенние каникулы. Нет вайфая — наконец-то поговорили друг с другом.»", author: "Семья Морозовых" },
        { text: "«Вернулись второй раз. Каждый раз открываешь лес заново.»", author: "Андрей и Наталья" }
    ];
    let currentSlideRev = 0, slidesToShowRev = 3;
    const trackRev = document.getElementById('reviewsTrack');
    function buildReviews() {
        if(!trackRev) return;
        trackRev.innerHTML = '';
        reviewsData.forEach(r => { trackRev.innerHTML += `<div class="review-slide"><p>${r.text}</p><div class="review-author">— ${r.author}</div></div>`; });
        updateReviews();
    }
    function updateReviews() {
        const container = document.querySelector('.reviews-slider-container');
        if(!container) return;
        const containerWidth = container.clientWidth;
        slidesToShowRev = window.innerWidth <= 900 ? 1 : 3;
        const slidesRev = document.querySelectorAll('.review-slide');
        if(!slidesRev.length) return;
        const slideWidthVal = (containerWidth - 80) / slidesToShowRev;
        slidesRev.forEach(s => s.style.flex = `0 0 ${slideWidthVal}px`);
        const maxIndex = Math.max(0, slidesRev.length - slidesToShowRev);
        if(currentSlideRev > maxIndex) currentSlideRev = maxIndex;
        trackRev.style.transform = `translateX(-${currentSlideRev * (slideWidthVal + 32)}px)`;
        const dotsContainerRev = document.getElementById('sliderDots');
        if(dotsContainerRev) {
            dotsContainerRev.innerHTML = '';
            const total = Math.ceil(slidesRev.length / slidesToShowRev);
            for(let i=0;i<total;i++) { const d=document.createElement('div'); d.classList.add('dot'); if(i===currentSlideRev) d.classList.add('active'); d.onclick=()=>{currentSlideRev=i;updateReviews();}; dotsContainerRev.appendChild(d); }
        }
    }
    if(trackRev) buildReviews();
    window.addEventListener('resize', () => updateReviews());
    document.getElementById('sliderPrev')?.addEventListener('click', () => { const slidesRev=document.querySelectorAll('.review-slide'); const max=Math.max(0,slidesRev.length-slidesToShowRev); if(currentSlideRev>0){currentSlideRev--;updateReviews();} });
    document.getElementById('sliderNext')?.addEventListener('click', () => { const slidesRev=document.querySelectorAll('.review-slide'); const max=Math.max(0,slidesRev.length-slidesToShowRev); if(currentSlideRev<max){currentSlideRev++;updateReviews();} });

    // ГАЛЕРЕЯ (ТЕРРИТОРИЯ)
    const galleryArr = ["https://sun9-18.userapi.com/s/v1/ig2/0MYpfDjpEyuW83kgpaiR0UEsRK3xjdvSvsT9Se9Q-rDto0iIdr2FNcafmaRwtcGmKI5Rk3QDxy-gw5zRinQktJAZ.jpg?quality=95&as=32x31,48x47,72x71,108x106,160x157,240x236,360x354,480x472,540x531,577x567&from=bu&u=X7gGWr2_0hsc41_vcs9Uy7QxIVUn70pD4nK23MiJGlc&cs=577x0","https://sun9-83.userapi.com/s/v1/ig2/9-wlGMGIDWsQzoDRWswRgbzHVp1mrth9hQ-rC7nr7hGhBP28qPFHvKu2rR6A37iPRhCa8YKIVAxjKDyGb6XFD79_.jpg?quality=95&as=32x31,48x46,72x70,108x105,160x155,240x233,360x349,480x465,540x523,547x530&from=bu&u=3GJ1IPNv7_te7vB4rQZQQrc7dJHnVgSFBKxrCUgxGAc&cs=547x0","https://sun9-53.userapi.com/s/v1/ig2/hldR55yqKB9OI5O0lgbwZxK28kuOkXYUQAK2dmTrez_mrwRB2DjD6kAnPjZirVZoFn3uNmlgpEeBGG0mMFLi2qwO.jpg?quality=95&as=32x31,48x47,72x70,108x105,160x156,240x234,360x351,480x468,540x527,614x599&from=bu&u=Ty53gdLKUQdrjg67hRRFAKrBa8EjIiPCpYKtE4_smoM&cs=614x0","https://sun9-8.userapi.com/s/v1/ig2/5nnSAHnCHgQKJV7HZ3tFb2f-c8BrafYK-E2SAuUY1fZE19ydsVX5I4mMXaCK_2IeSsyZNXRfgwhPu-3mLD3XHEN6.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x359,480x479,540x539,580x579&from=bu&u=MH53DC0VVvJ-BZeZmSVM1W12vNSv0-nUVraYR4oZGqE&cs=580x0","https://sun9-81.userapi.com/s/v1/ig2/10LMD6gemd4FNkZxz_ePLmh552X-lhlr9G6YFshZmOZv3dAmv7AX3yvujy4_uAfALUKeA92dMtO8wpTBLyWlfd1a.jpg?quality=95&as=32x33,48x49,72x74,108x111,160x164,240x246,360x370,480x493,540x555,558x573&from=bu&u=S0snmPFtzJluoNavecTW_HHccUhMXN46GQ1zl8iBLB4&cs=558x0","https://sun9-62.userapi.com/s/v1/ig2/QIswLaY1p1boVarDKpKEhy5pA7-ISW7P630J1mPjHi7DfzuS9QNCu9YiCgA3WkDeUXS5oIA_HTILgLRDB76kR7R1.jpg?quality=95&as=32x33,48x49,72x74,108x110,160x163,240x245,360x368,480x490,540x551,568x580&from=bu&u=EzNwQSGPTALrP0Bk5FcYzfP5TgXwxs0FO4zrAqy3tQk&cs=568x0","https://sun9-58.userapi.com/s/v1/ig2/RnK36wAoE2vCdm2TFU7yYowfQmMZpxL1tRKlrYr7lf5Hjf6eLbQoKDuffDNQJmT32NobjgVbw-KmnZLRo96jZkTC.jpg?quality=95&as=32x34,48x50,72x76,108x113,160x168,240x252,360x378,480x504,540x567,578x607&from=bu&u=S8wdlnhFProb03M7Nlu-HRTklIpe3ds-vk_AdqN0Zb4&cs=578x0","https://sun9-88.userapi.com/s/v1/ig2/uQygiTxg9H0fXxe_kwgHR4HUNoi7l4ltZJvqc_EClGzDNouMqHtUEZe_EltWMAgeb4jypBcbQUGaQ9WCGyt9px4_.jpg?quality=95&as=32x33,48x50,72x75,108x113,160x167,240x251,360x376,480x502,533x557&from=bu&u=hG-pYVWO_q1f8oiNjA81d4Zv0PE9vVh6A17e4qCA6Ss&cs=533x0","https://sun9-85.userapi.com/s/v1/ig2/lyNd5Roki20lQgHhbzz06IRQBE604GS6GxdDXlNX4jWaP7c6fPf3ZMKIbo14RP1II0JR4vzV-9z4hemq9msBOSvQ.jpg?quality=95&as=32x31,48x46,72x69,108x103,160x153,240x229,360x344,480x458,540x516,579x553&from=bu&u=A1_mmCd8bEIgSmlIKYouZyBxTFUYNXZIysTILI4chNU&cs=579x0","https://sun9-81.userapi.com/s/v1/ig2/zbwRVrAruHXy89kgfazejT72mtvImql988Aj3VeGeEkt3Lalilr-VRuhgEXcjSmDGjTh9c816Ooscyee60KSx-Rv.jpg?quality=95&as=32x33,48x49,72x74,108x111,160x165,240x247,360x371,480x494,540x556,573x590&from=bu&u=ytkhUAjjYDwjkV1DPimmUhQJSn18Hh1OA2i49sJBYr8&cs=573x0","https://sun9-11.userapi.com/s/v1/ig2/bVJOoJsG0_sYVJnB32PHTJPDFT54xK2_zRRT2TAbx0EfifAKl2Gp2fouEP9cQMGzryy7R-g8QSyHRUl1CDYb70tt.jpg?quality=95&as=32x31,48x47,72x71,108x106,160x157,240x236,360x354,480x472,540x531,581x571&from=bu&u=OgGp8JfxgPcBYq7eCQ0AUcqkSZkQE8D8lC-T9vRECpE&cs=581x0","https://sun9-77.userapi.com/s/v1/ig2/SAjciZxi8N9FFCBO54hADZ4UgQfHClENRP6fhhG8reSNZaLlWpn5HlYKH4iPYHlR4vAkPTC4DPnlpFruwW9AtvrV.jpg?quality=95&as=32x31,48x46,72x70,108x105,160x155,240x233,360x349,480x465,540x523,579x561&from=bu&u=jmZ--CNgouGTJla-tRY4wClSb4_bVnoVxaaHlsKmKeA&cs=579x0","https://sun9-21.userapi.com/s/v1/ig2/AeiuG8YCzeqnChLsTkp_qOPWveRSsLz-gOwYZ2rBX9Y8sYJJ5DnWiasDLiaSiIwxMORTJQeMxZz9KXdS7lNAaxeT.jpg?quality=95&as=32x32,48x48,72x72,108x107,160x159,240x239,360x358,480x478,540x537,599x596&from=bu&u=_QZrdLQ2KZp9SK6s0fQ4U1Hx8ysJenlPTS-Zkrm-z6I&cs=599x0","https://sun9-6.userapi.com/s/v1/ig2/7NBTJY0_DnTfZVQ4XbGNTpoGoqr2xpDzVNYHgd3K_d72BDM2prb5wSZiOvD5jSZavAgakuigf_udowOcmn9aqhky.jpg?quality=95&as=32x35,48x52,72x78,108x117,160x173,240x260,360x390,480x520,540x585,565x612&from=bu&u=YUzmauHy9K6ekKLInSMg8GPoNEXVpO-5X0VwAAlHZWo&cs=565x0","https://sun9-66.userapi.com/s/v1/ig2/kiqJW14GbeE8XIcHASgdoU1mhT2ANuUKdX8GcteiXZgHpzOHD0t7JQOmefaPGyU0y-wfPVXy1fD1YW8MQ2SvpZ-K.jpg?quality=95&as=32x32,48x48,72x72,108x108,160x160,240x240,360x359,480x479,540x539,587x586&from=bu&u=3h3IWegLSzt_EBAO3wACncjdvblNA8m6YoF0H5H5uyQ&cs=587x0","https://sun9-76.userapi.com/s/v1/ig2/Wax16k3FgTEomuuQYHasMFG2_DZL6qDPwm9rzsEWiwoSmwR4eH1R20cUj8kP4ssi3eDJdM_OoNyyfIoEHuOLYLzV.jpg?quality=95&as=32x35,48x52,72x78,108x117,160x173,240x260,360x389,480x519,528x571&from=bu&u=ZwrmspFy3DXqu1jknrVzW5AL0YKqPEZVjHClGwDY4ag&cs=528x0","https://sun9-17.userapi.com/s/v1/ig2/-9HO_ORqkmA_a7PltWChT1MWSqX0EHxkHdJSjoau9VbjnLPR-9V2bbrpTX_XerLm5VL0IL-00lNt8TK0MG7Espcq.jpg?quality=95&as=32x22,48x33,72x49,108x73,160x108,240x163,360x244,480x325,540x366,640x434,720x488,1080x732,1280x867,1358x920&from=bu&u=ThsY8m8oEMAH7O9xUiT5ThIzaMscF_2Mnxaq5NcxNEo&cs=1358x0","https://sun9-19.userapi.com/s/v1/ig2/xyx2cCMOPxq46GhA6nbuPV0a-TeZPUS_mD0UpZkI0WYA9lNU8HP5fW8rWtT35orUGyDT21_oQ7tsWp1MGrQSROlN.jpg?quality=95&as=32x17,48x26,72x39,108x58,160x86,240x130,360x195,480x259,540x292,640x346,720x389,1080x584,1264x683&from=bu&u=MIXYkehc5sv454dEUHz5x0xfR25UGpEvZCpBd7ILLuY&cs=1264x0","https://sun9-59.userapi.com/s/v1/ig2/WkwA5O_xiYBALFQ4uILYuS0gFKei_wRuLVpXpDckdO5VlQGfkUZxMUEC0giDn5R9h2D6TTsRz9aEP6YmjiDBGk0a.jpg?quality=95&as=32x15,48x23,72x35,108x52,160x77,240x116,360x173,480x231,540x260,640x308,720x347,1080x520,1280x617,1440x694,1476x711&from=bu&u=l7WBTFUx1cO4_XJtReBk9tV0nkkRpM0FZQT__mmDGbk&cs=1476x0","https://sun9-59.userapi.com/s/v1/ig2/h_MiUW-r4fv_nuXFYq7jvOfYDInm1T5O3LmuqwRcCnPKRtewhs_bGOs_O_skz5Z4P0_LufsnOnZ-mqN9e4iIlm1L.jpg?quality=95&as=32x21,48x31,72x47,108x71,160x105,240x157,360x235,480x314,540x353,640x418,720x471,728x476&from=bu&u=9LMeBNYie3LJ9EI3ZXYAMtL_xwISScEyUN6RHjQ6tbI&cs=728x0","https://sun9-4.userapi.com/s/v1/ig2/2komGayS3x5NSm11sWoyXuwIqFStb5n9Ao8bhxOGNTcYcjZZ7doWhuicjyu53HLrL9-UoWRROqGxkZuWXLWMwnfx.jpg?quality=95&as=32x38,48x57,72x85,108x128,160x189,240x284,360x426,480x568,540x638,640x757,691x817&from=bu&u=vcLVWdyqu3z0Tj9O5nG9wYRDPfedWW-ptHukpEBzXuI&cs=691x0","https://sun9-1.userapi.com/s/v1/ig2/v4RfPYJTm1YMdeZHF2OgAYCs-fWdb9KTntROBcZ6JNftVyLnInFziIiGjRScD6Pn_kuyVaF8undCcdnhTUKLJcsE.jpg?quality=95&as=32x24,48x35,72x53,108x80,160x118,240x177,360x265,480x353,540x398,640x471,720x530,960x707&from=bu&u=wo7oJruAa_O3nDWffTTq6h1eb21GY0PGMwjtb14CdUw&cs=960x0","https://sun9-17.userapi.com/s/v1/ig2/kkJ6IlESCJZgS54159xiDConxRuCA0DCEh1R-W-VsrKGxZlKH1rbV7ukwZ3uMKnK7Ysf1U_DLbG3zp4cj2YfFPeY.jpg?quality=95&as=32x22,48x33,72x49,108x74,160x109,240x164,360x246,480x328,540x369,640x438,720x492,1080x739,1280x875,1408x963&from=bu&u=NSXkI-pAO7IazqPFOYAF1rXMWDpDe3JXZoSj8UnkEO0&cs=1408x0","https://sun9-63.userapi.com/s/v1/ig2/BbyVspV94E_rCN7-BdwaoUBt5CC3hnjLVxl1-adQjX958tlxjxWLIqZk9pP-sJMHkK3jSEXa3T5mtLqXGu59IW0R.jpg?quality=95&as=32x19,48x28,72x42,108x63,160x93,240x140,360x210,480x280,540x315,640x373,720x420,1080x630,1280x747,1320x770&from=bu&u=4yGgHzhT7lPuKkm84iOcDNOUNHN5SZ94HA--NtVRBYk&cs=1320x0","https://sun9-53.userapi.com/s/v1/ig2/lWlKxUMzmzrTXlDylUphi7WHZYJLREqzK62bXei_ko-IO2I3pXgM_PI3Myq_sgAmLCacTU_f6rmQRtK7yW_L0DdQ.jpg?quality=95&as=32x20,48x30,72x45,108x68,160x101,240x151,360x227,480x303,540x341,640x404,720x454,1080x681,1221x770&from=bu&u=XYqzHK7MQedjVDdKMdQQghJFKbX7_9Knxc_beS2GNrk&cs=1221x0","https://sun9-21.userapi.com/s/v1/ig2/m5EnwscTMoumfQJW22bsum9tUIZ-63FKuqxl7OS6-5DXieCiPMa88nag3PfKzW6TaMjL_4A5ts6sIUhfA05BkOD6.jpg?quality=95&as=32x37,48x55,72x82,108x124,160x183,240x275,360x412,480x550,540x619,619x709&from=bu&u=kLwGO6-zwo1Xl--G7l_TFbd9UrzDoNHalYK65eERpwY&cs=619x0","https://sun9-37.userapi.com/s/v1/ig2/zEOP4ez5ZKpY_HxOSMQl6UZ4-JyizZvGsXfkbXo7Xx2oYDcsBsMxRaJ-SN3FG1f2Uxer6YgDLp9flktoiC84KO73.jpg?quality=95&as=32x18,48x27,72x40,108x60,160x89,240x133,360x200,480x266,540x300,640x355,720x399,1080x599,1280x710,1440x799,1500x832&from=bu&u=XkfuStIqBUmV8TLuUxUtcOFm-YY9E_2jQat0Y1Wh0j8&cs=1500x0","https://sun9-30.userapi.com/s/v1/ig2/qZQXLhzmMfGbycmLTVKpzwDrm3pmrQ1yjd8r7gSBWzLGWTtblPPEQg4DiYTmPcaTvMhDFbMofOtMsyJlg5Ef7zl7.jpg?quality=95&as=32x17,48x25,72x38,108x56,160x83,240x125,360x188,480x251,540x282,640x334,720x376,1027x536&from=bu&u=cCADqIbBc-fsrel35IknztyrFb8GaWzzDsHkZblNGTg&cs=1027x0"];
    const galleryGrid = document.getElementById("forestGallery");
    if(galleryGrid) galleryArr.forEach((url,i)=>{let d=document.createElement("div");d.className="gallery-item";if(i%7===0)d.classList.add("large");d.style.backgroundImage=`url('${url}')`;galleryGrid.appendChild(d);});

    // FAQ
    const faqData = [
        { q: "Есть ли в номерах интернет?", a: "Нет, и в этом наша главная фишка. Мы сознательно отказались от Wi-Fi, чтобы вы могли полностью отключиться от городской суеты и насладиться тишиной леса. Сотовая связь (Мегафон, Билайн) ловит неустойчиво, иногда у ручья." },
        { q: "Как добраться до гостиницы?", a: "Ближайший город — Лахденпохья (45 км). Дорога грунтовая, последние 12 км — лесная. Мы организуем трансфер на УАЗике за 1500 ₽ в одну сторону. Можно доехать на своём внедорожнике — вышлем точные координаты." },
        { q: "Есть ли баня? Можно ли париться?", a: "У каждого домика своя отдельная баня по-чёрному или баня-бочка. Дрова входят в стоимость. Веники можно сорвать в лесу или взять наши заваренные (200 ₽)." },
        { q: "Что есть в домике из удобств?", a: "Печь-голландка/камин, горячая вода из титана, туалет на улице (экологичный), кровать с постельным бельём, посуда, самовар, фонарики и свечи. Электричество есть (розетки 220В), но холодильников нет — продукты храним в погребе." },
        { q: "Можно ли с детьми и животными?", a: "Да, детям здесь понравится — лес, костёр, речка. Но будьте внимательны: открытая печь и отсутствие цивилизации. Животных пускаем, но предупредите заранее." },
        { q: "Как питаться? Есть ли кафе?", a: "Кафе нет — вы полностью сами по себе. Кухня в домике оборудована всем необходимым. Можно заказать продуктовую корзину заранее (домашнее варенье, мёд, рыба, грибы). В 15 км есть деревня с магазином." }
    ];

    const faqGrid = document.getElementById('faqGrid');
    if(faqGrid) {
        faqData.forEach((item) => {
            const faqItem = document.createElement('div');
            faqItem.className = 'faq-item';
            faqItem.innerHTML = `
                <div class="faq-question">
                    <span><span class="faq-bullet">●</span> ${item.q}</span>
                    <i class="fas fa-chevron-down"></i>
                </div>
                <div class="faq-answer">
                    <p>${item.a}</p>
                </div>
            `;
            faqGrid.appendChild(faqItem);
        });
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const parent = question.parentElement;
                parent.classList.toggle('active');
            });
        });
    }

    // НАВИГАЦИЯ
    const pages = { home:document.getElementById('page-home'), rooms:document.getElementById('page-rooms'), services:document.getElementById('page-services'), gallery:document.getElementById('page-gallery'), reviews:document.getElementById('page-reviews'), faq:document.getElementById('page-faq'), contact:document.getElementById('page-contact') };
    const allNav = document.querySelectorAll('[data-page]');
    function showPage(id){ Object.keys(pages).forEach(p=>{ if(pages[p]) pages[p].classList.remove('active-page'); }); if(pages[id]) pages[id].classList.add('active-page'); allNav.forEach(link=>{ if(link.getAttribute('data-page')===id) link.classList.add('active'); else link.classList.remove('active'); }); window.scrollTo({top:0,behavior:'smooth'});}
    allNav.forEach(link=>{ link.addEventListener('click',(e)=>{ e.preventDefault(); const page=link.getAttribute('data-page'); if(page && pages[page]) showPage(page); }); });
    
    const menuBtn=document.getElementById('mobile-menu'), navMenu=document.getElementById('nav-links');
    if(menuBtn) menuBtn.onclick=()=>{ navMenu.classList.toggle('active'); };
    
    const scrollBtn=document.getElementById('scrollTopBtn');
    window.onscroll=()=>{ if(window.scrollY>300) scrollBtn.classList.add('show'); else scrollBtn.classList.remove('show'); };
    scrollBtn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
    
    const bookingModal=document.getElementById('bookingModal'), welcomeModal=document.getElementById('welcomeModal');
    document.querySelectorAll("[data-modal='booking']").forEach(b=>b.onclick=()=>bookingModal.style.display='flex');
    document.querySelectorAll('.close-booking').forEach(c=>c.onclick=()=>bookingModal.style.display='none');
    document.querySelectorAll('.close-welcome').forEach(c=>c.onclick=()=>welcomeModal.style.display='none');
    document.getElementById('welcomeExploreBtn')?.addEventListener('click',()=>welcomeModal.style.display='none');
    document.getElementById('welcomeBookBtn')?.addEventListener('click',()=>{ welcomeModal.style.display='none'; bookingModal.style.display='flex'; });
    document.getElementById('bookingForm')?.addEventListener('submit',(e)=>{ e.preventDefault(); alert("Заявка принята! Лесной дух уже готовит баню. Мы свяжемся с вами."); bookingModal.style.display='none'; e.target.reset(); });
    setTimeout(()=>{ if(welcomeModal) welcomeModal.style.display='flex'; },800);
    showPage('home');
    
    document.getElementById('logoHome').addEventListener('click', () => { showPage('home'); });
 Ы
