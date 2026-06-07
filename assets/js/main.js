/* ======================================================
   1. PRELOADER (Runs when the whole page is fully loaded)
   ====================================================== */
window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add("preloader-hide");
        }, 500);
    }
});

/* ======================================================
   2. MAIN DOM LOGIC (Runs as soon as HTML is ready)
   ====================================================== */
document.addEventListener("DOMContentLoaded", function () {

    /* --- TAB SECTION LOGIC --- */
    window.showTab = function (tabIndex, element) {
        document.querySelectorAll('.feature-card').forEach(card => 
            card.classList.remove('active')
        );
        
        if(element) element.classList.add('active');

        document.querySelectorAll('.tab-image').forEach(img => 
            img.classList.remove('active')
        );

        const activeImg = document.getElementById('img-' + tabIndex);
        if (activeImg) activeImg.classList.add('active');
    };


    /* --- OFFCANVAS TOGGLER FIX --- */
    const myOffcanvas = document.getElementById('offcanvasNavbar');
    const toggler = document.querySelector('.navbar-toggler');

    if (myOffcanvas && toggler) {
        myOffcanvas.addEventListener('show.bs.offcanvas', () => {
            toggler.style.display = 'none'; 
        });

        myOffcanvas.addEventListener('hidden.bs.offcanvas', () => {
            toggler.style.display = 'block'; 
        });
    }


    /* --- AOS ANIMATION INITIALIZATION --- */
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: false,
            offset: 100,
        });
    }


    /* --- TEXT WIPE ANIMATION EFFECT --- */
    const targets = document.querySelectorAll('.wipe-hover-effect');

    if (targets.length > 0) {
        targets.forEach((element) => {
            if(element.querySelector('span')) return;

            const words = element.innerText.split(' ');
            element.innerHTML = '';

            words.forEach((word, index) => {
                const span = document.createElement('span');
                span.textContent = word;
                span.style.setProperty('--i', index);
                element.appendChild(span);
                element.appendChild(document.createTextNode(' '));
            });
        });

        // 2. Observer to trigger animation when visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.5 }); 

        targets.forEach(el => observer.observe(el));
    }


    /* --- SCROLL TO TOP BUTTON --- */
    const scrollBtn = document.getElementById("scrollTopBtn");

    if (scrollBtn) {
        window.addEventListener("scroll", () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;

            if (scrollTop > 200) {
                scrollBtn.style.display = "flex"; 
                setTimeout(() => {
                    scrollBtn.classList.add("show");
                }, 10);
            } else {
                scrollBtn.classList.remove("show");
                setTimeout(() => {
                    if (!scrollBtn.classList.contains("show")) {
                        scrollBtn.style.display = "none";
                    }
                }, 300);
            }
        });

        // 2. Click Logic (Smooth Scroll)
        scrollBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

});