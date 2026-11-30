/* ======================================
   SCRIPT: NAVEGACIÓN MENÚS Y SUBMENÚS
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    console.log('🔧 Navegación iniciada');

    // FUNCIÓN: OCULTAR TODAS LAS SECCIONES Y MOSTRAR SOLO HOME
    function showOnlyHomeOnLoad() {
        document.querySelectorAll('.main-section, .subsection').forEach(section => {
            section.style.display = 'none';
        });

        const homeSection = document.getElementById('home');
        if (homeSection) {
            homeSection.style.display = 'block';
        }
       
        document.querySelectorAll('[id^="home-"]').forEach(subsection => {
           subsection.style.display = 'block';
        });
    
        // Quitar la clase is-section al volver a Home
        document.body.classList.remove('is-section');
    }

    // FUNCIÓN: NAVEGAR A UNA SECCIÓN
    function showOnlyOneSection(sectionId) {
        console.log('Mostrando SOLO:', sectionId);
       
        document.querySelectorAll('.main-section, .subsection').forEach(section => {
            section.style.display = 'none';
        });
      
        const mainSection = document.getElementById(sectionId);
        if (mainSection) {
            mainSection.style.display = 'block';

            document.querySelectorAll(`[id^="${sectionId}-"]`).forEach(subsection => {
                subsection.style.display = 'block';
            });

            mainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Si NO es home, activar is-section; si es home, quitarla
            if (sectionId === 'home') {
                document.body.classList.remove('is-section');
            } else {
                document.body.classList.add('is-section');
            }
        }
    }   
    // FUNCIÓN: NAVEGAR A UNA SUBSECCIÓN
    function goToSubsection(subsectionId) {
        console.log('Yendo a subsección:', subsectionId);

        const mainSectionId = subsectionId.split('-')[0];
        showOnlyOneSection(mainSectionId);

        setTimeout(() => {
            const subsection = document.getElementById(subsectionId);
            if (subsection) {
                subsection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    // EVENTOS PARA BOTONES DEL MENÚ PRINCIPAL
    document.querySelectorAll('.menu-nav a, .menu-mobile-nav a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            showOnlyOneSection(targetId);
            history.pushState(null, null, `#${targetId}`);
        });
    });

    // EVENTOS PARA BOTONES DE SUBMENÚ
    document.querySelectorAll('.menu-nav-submenu a, .menu-mobile-nav-submenu a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            goToSubsection(targetId);
            history.pushState(null, null, `#${targetId}`);
        });
    });

    // VERIFICAR HASH AL CARGAR LA PÁGINA
    function checkInitialHash() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-')) {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    // NAVEGACIÓN DEL NAVEGADOR (atrás/adelante)
    function handleBrowserNavigation() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-')) {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    window.addEventListener('popstate', handleBrowserNavigation);

    // INICIALIZACIÓN
    checkInitialHash();
    console.log('✅ Navegación configurada correctamente');
});







/* ======================================
   SCRIPT: NAVEGACIÓN MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    console.log('📱 Navegación mobile iniciada');

    // ======================================
    // ABRIR / CERRAR MENÚ HAMBURGUESA
    // ======================================
    const botonMobile = document.querySelector('.menu-mobile-toggle');
    const menuMobile = document.querySelector('.menu-mobile-nav');

    if (botonMobile && menuMobile) {
        botonMobile.addEventListener('click', function () {
            menuMobile.classList.toggle('active');
        });
    }

    // FUNCIÓN: CERRAR MENÚ MOBILE
    function cerrarMenuMobile() {
        if (menuMobile) {
            menuMobile.classList.remove('active');
        }
    }

    // FUNCIÓN: OCULTAR TODAS LAS SECCIONES Y MOSTRAR SOLO HOME
    function showOnlyHomeOnLoad() {
        document.querySelectorAll('.main-section-mobile, .subsection-mobile').forEach(section => {
            section.style.display = 'none';
        });

        const homeSection = document.getElementById('home-mobile');
        if (homeSection) {
            homeSection.style.display = 'block';
        }

        document.querySelectorAll('[id^="home-mobile-"]').forEach(subsection => {
            subsection.style.display = 'block';
        });
    }

    // FUNCIÓN: NAVEGAR A UNA SECCIÓN
    function showOnlyOneSection(sectionId) {
        console.log('Mostrando SOLO:', sectionId);

        document.querySelectorAll('.main-section-mobile, .subsection-mobile').forEach(section => {
            section.style.display = 'none';
        });

        const mainSection = document.getElementById(sectionId);
        if (mainSection) {
            mainSection.style.display = 'block';

            document.querySelectorAll(`[id^="${sectionId}-"]`).forEach(subsection => {
                subsection.style.display = 'block';
            });

            mainSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // FUNCIÓN: NAVEGAR A UNA SUBSECCIÓN
    function goToSubsection(subsectionId) {
        console.log('Yendo a subsección:', subsectionId);

        const mainSectionId = subsectionId.split('-')[0] + '-mobile';
        showOnlyOneSection(mainSectionId);

        setTimeout(() => {
            const subsection = document.getElementById(subsectionId);
            if (subsection) {
                subsection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    }

    // EVENTOS PARA BOTONES DEL MENÚ MOBILE
    document.querySelectorAll('.menu-mobile-nav a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            showOnlyOneSection(targetId);
            history.pushState(null, null, `#${targetId}`);
            cerrarMenuMobile();
        });
    });

    // EVENTOS PARA BOTONES DE SUBMENÚ MOBILE
    document.querySelectorAll('.menu-mobile-nav-submenu a').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').replace('#', '');
            goToSubsection(targetId);
            history.pushState(null, null, `#${targetId}`);
            cerrarMenuMobile();
        });
    });

    // VERIFICAR HASH AL CARGAR LA PÁGINA
    function checkInitialHash() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-') && hash !== 'home-mobile') {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    // NAVEGACIÓN DEL NAVEGADOR (atrás/adelante)
    function handleBrowserNavigation() {
        const hash = window.location.hash.replace('#', '');

        if (hash) {
            if (hash.includes('-') && hash !== 'home-mobile') {
                goToSubsection(hash);
            } else {
                showOnlyOneSection(hash);
            }
        } else {
            showOnlyHomeOnLoad();
        }
    }

    window.addEventListener('popstate', handleBrowserNavigation);

    // INICIALIZACIÓN
    checkInitialHash();
    console.log('✅ Navegación mobile configurada correctamente');
});








/* ======================================
   SCRIPT: NOTIFICACIÓN UPCOMINGRELEASE - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('upcomingrelease-button-close');
    const notification    = document.getElementById('upcomingrelease-notification');
    const notificationBtn = document.getElementById('upcomingrelease-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN UPCOMINGRELEASE - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('upcomingrelease-button-close-mobile');
    const notificationMobile    = document.getElementById('upcomingrelease-notification-mobile');
    const notificationBtnMobile = document.getElementById('upcomingrelease-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});






/* ======================================
   SCRIPT: NOTIFICACIÓN LETSWORKTOGETHER - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('letsworktogether-button-close');
    const notification    = document.getElementById('letsworktogether-notification');
    const notificationBtn = document.getElementById('letsworktogether-button-stay');
    if (notification && notification.parentElement !== document.body) {
        document.body.appendChild(notification);
    }
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
    // Ventana interna COLLABORATIONS STATS - PC
    const windowCloseBtn        = document.querySelector('.letsworktogether-window-button-1[data-close="true"]');
    const windowNotification    = document.getElementById('letsworktogether-window-notification');
    const windowNotificationBtn = document.getElementById('letsworktogether-window-button-stay');
    if (windowNotification && windowNotification.parentElement !== document.body) {
        document.body.appendChild(windowNotification);
    }
    if (windowCloseBtn && windowNotification && windowNotificationBtn) {
        windowCloseBtn.addEventListener('click', () => {
            windowNotification.classList.add('show');
        });
        windowNotificationBtn.addEventListener('click', () => {
            windowNotification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN LETSWORKTOGETHER - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('letsworktogether-button-close-mobile');
    const notificationMobile    = document.getElementById('letsworktogether-notification-mobile');
    const notificationBtnMobile = document.getElementById('letsworktogether-button-stay-mobile');
    if (notificationMobile && notificationMobile.parentElement !== document.body) {
        document.body.appendChild(notificationMobile);
    }
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
    // Ventana interna COLLABORATIONS STATS - MOBILE
    const windowCloseBtnMobile        = document.querySelector('.letsworktogether-window-button-1-mobile[data-close="true"]');
    const windowNotificationMobile    = document.getElementById('letsworktogether-window-notification-mobile');
    const windowNotificationBtnMobile = document.getElementById('letsworktogether-window-button-stay-mobile');
    if (windowNotificationMobile && windowNotificationMobile.parentElement !== document.body) {
        document.body.appendChild(windowNotificationMobile);
    }
    if (windowCloseBtnMobile && windowNotificationMobile && windowNotificationBtnMobile) {
        windowCloseBtnMobile.addEventListener('click', () => {
            windowNotificationMobile.classList.add('show');
        });
        windowNotificationBtnMobile.addEventListener('click', () => {
            windowNotificationMobile.classList.remove('show');
        });
    }
});










/* ======================================
   SCRIPT: NOTIFICACIÓN SOCIAL MEDIA CONTENT - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('socialmediacontent-button-close');
    const notification    = document.getElementById('socialmediacontent-notification');
    const notificationBtn = document.getElementById('socialmediacontent-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN SOCIAL MEDIA CONTENT - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('socialmediacontent-button-close-mobile');
    const notificationMobile    = document.getElementById('socialmediacontent-notification-mobile');
    const notificationBtnMobile = document.getElementById('socialmediacontent-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN ALL SOCIAL MEDIA - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('allsocialmedia-button-close');
    const notification    = document.getElementById('allsocialmedia-notification');
    const notificationBtn = document.getElementById('allsocialmedia-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN ALL SOCIAL MEDIA - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('allsocialmedia-button-close-mobile');
    const notificationMobile    = document.getElementById('allsocialmedia-notification-mobile');
    const notificationBtnMobile = document.getElementById('allsocialmedia-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN UNIVERSE - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('universe-button-close');
    const notification    = document.getElementById('universe-notification');
    const notificationBtn = document.getElementById('universe-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN UNIVERSE - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('universe-button-close-mobile');
    const notificationMobile    = document.getElementById('universe-notification-mobile');
    const notificationBtnMobile = document.getElementById('universe-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN BIOGRAPHY - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('biography-button-close');
    const notification    = document.getElementById('biography-notification');
    const notificationBtn = document.getElementById('biography-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN BIOGRAPHY - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('biography-button-close-mobile');
    const notificationMobile    = document.getElementById('biography-notification-mobile');
    const notificationBtnMobile = document.getElementById('biography-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN ABOUT ARLYN LIGEIA - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('aboutarlynligeia-button-close');
    const notification    = document.getElementById('aboutarlynligeia-notification');
    const notificationBtn = document.getElementById('aboutarlynligeia-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN ABOUT ARLYN LIGEIA - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('aboutarlynligeia-button-close-mobile');
    const notificationMobile    = document.getElementById('aboutarlynligeia-notification-mobile');
    const notificationBtnMobile = document.getElementById('aboutarlynligeia-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN PURPOSE - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('purpose-button-close');
    const notification    = document.getElementById('purpose-notification');
    const notificationBtn = document.getElementById('purpose-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN PURPOSE - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('purpose-button-close-mobile');
    const notificationMobile    = document.getElementById('purpose-notification-mobile');
    const notificationBtnMobile = document.getElementById('purpose-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN MISSION - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('mission-button-close');
    const notification    = document.getElementById('mission-notification');
    const notificationBtn = document.getElementById('mission-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN MISSION - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('mission-button-close-mobile');
    const notificationMobile    = document.getElementById('mission-notification-mobile');
    const notificationBtnMobile = document.getElementById('mission-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN VISION - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('vision-button-close');
    const notification    = document.getElementById('vision-notification');
    const notificationBtn = document.getElementById('vision-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN VISION - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('vision-button-close-mobile');
    const notificationMobile    = document.getElementById('vision-notification-mobile');
    const notificationBtnMobile = document.getElementById('vision-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN VALUES - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('values-button-close');
    const notification    = document.getElementById('values-notification');
    const notificationBtn = document.getElementById('values-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN VALUES - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('values-button-close-mobile');
    const notificationMobile    = document.getElementById('values-notification-mobile');
    const notificationBtnMobile = document.getElementById('values-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN BRAND STRUCTURE - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('brandstructure-button-close');
    const notification    = document.getElementById('brandstructure-notification');
    const notificationBtn = document.getElementById('brandstructure-button-stay');
    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN BRAND STRUCTURE - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('brandstructure-button-close-mobile');
    const notificationMobile    = document.getElementById('brandstructure-notification-mobile');
    const notificationBtnMobile = document.getElementById('brandstructure-button-stay-mobile');
    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});




























/* ======================================
   SCRIPT: NOTIFICACIÓN CREATIVE WORLDS - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.querySelector('.creativeworlds-button-1[data-close="true"]');
    const notification    = document.getElementById('creativeworlds-notification');
    const notificationBtn = document.getElementById('creativeworlds-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN CREATIVE WORLDS - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.querySelector('.creativeworlds-button-1-mobile[data-close="true"]');
    const notificationMobile    = document.getElementById('creativeworlds-notification-mobile');
    const notificationBtnMobile = document.getElementById('creativeworlds-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN FILM - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('film-button-close');
    const notification    = document.getElementById('film-notification');
    const notificationBtn = document.getElementById('film-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});

/* ======================================
   SCRIPT: NOTIFICACIÓN FILM - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('film-button-close-mobile');
    const notificationMobile    = document.getElementById('film-notification-mobile');
    const notificationBtnMobile = document.getElementById('film-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN MUSIC - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('music-button-close');
    const notification    = document.getElementById('music-notification');
    const notificationBtn = document.getElementById('music-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN MUSIC - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('music-button-close-mobile');
    const notificationMobile    = document.getElementById('music-notification-mobile');
    const notificationBtnMobile = document.getElementById('music-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN FASHION - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('fashion-button-close');
    const notification    = document.getElementById('fashion-notification');
    const notificationBtn = document.getElementById('fashion-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN FASHION - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('fashion-button-close-mobile');
    const notificationMobile    = document.getElementById('fashion-notification-mobile');
    const notificationBtnMobile = document.getElementById('fashion-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN WORK IN PROGRESS - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('workinprogress-button-close');
    const notification    = document.getElementById('workinprogress-notification');
    const notificationBtn = document.getElementById('workinprogress-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', function () {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', function () {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN WORK IN PROGRESS - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('workinprogress-button-close-mobile');
    const notificationMobile    = document.getElementById('workinprogress-notification-mobile');
    const notificationBtnMobile = document.getElementById('workinprogress-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', function () {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', function () {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN BE MY PATRON - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('bemypatron-button-close');
    const notification    = document.getElementById('bemypatron-notification');
    const notificationBtn = document.getElementById('bemypatron-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN BE MY PATRON - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('bemypatron-button-close-mobile');
    const notificationMobile    = document.getElementById('bemypatron-notification-mobile');
    const notificationBtnMobile = document.getElementById('bemypatron-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN CROWDFUNDING - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('crowdfunding-button-close');
    const notification    = document.getElementById('crowdfunding-notification');
    const notificationBtn = document.getElementById('crowdfunding-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN CROWDFUNDING - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('crowdfunding-button-close-mobile');
    const notificationMobile    = document.getElementById('crowdfunding-notification-mobile');
    const notificationBtnMobile = document.getElementById('crowdfunding-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});
















/* ======================================
   CONTACT PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    /* ---------- FORMULARIO: MOSTRAR/OCULTAR TOPIC ---------- */
    const type    = document.getElementById('contact-type');    // <select id="contact-type">
    const wrapper = document.getElementById('contact-wrapper'); // <div id="contact-wrapper" class="contact-topic">
    const topic   = document.getElementById('contact-topic');   // <select id="contact-topic">
    if (type && wrapper && topic) {
        type.addEventListener('change', function () {
            if (this.value === 'work') {
                wrapper.classList.add('is-visible');
                topic.setAttribute('required', 'required');
                topic.removeAttribute('disabled');
            } else {
                wrapper.classList.remove('is-visible');
                topic.removeAttribute('required');
                topic.value = '';
                topic.setAttribute('disabled', 'disabled');
            }
        });
    }
    /* ---------- NOTIFICACIÓN CONTACT - PC ---------- */
    const closeBtn        = document.getElementById('button-contact-close');    // <div id="button-contact-close">
    const notification    = document.getElementById('notification-contact');    // <div id="notification-contact">
    const notificationBtn = document.getElementById('button-contact-stay');     // <div id="button-contact-stay">

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', function () {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', function () {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   CONTACT MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    /* ---------- FORMULARIO: MOSTRAR/OCULTAR TOPIC ---------- */
    const type    = document.getElementById('contact-type-mobile');    // <select id="contact-type-mobile">
    const wrapper = document.getElementById('contact-wrapper-mobile'); // <div id="contact-wrapper-mobile" class="contact-topic-mobile">
    const topic   = document.getElementById('contact-topic-mobile');   // <select id="contact-topic-mobile">

    if (type && wrapper && topic) {
        type.addEventListener('change', function () {
            if (this.value === 'work') {
                wrapper.classList.add('is-visible');
                topic.setAttribute('required', 'required');
                topic.removeAttribute('disabled');
            } else {
                wrapper.classList.remove('is-visible');
                topic.removeAttribute('required');
                topic.value = '';
                topic.setAttribute('disabled', 'disabled');
            }
        });
    }
    /* ---------- NOTIFICACIÓN CONTACT - MOBILE ---------- */
    const closeBtn        = document.getElementById('button-contact-close-mobile'); // <div id="button-contact-close-mobile">
    const notification    = document.getElementById('notification-contact-mobile'); // <div id="notification-contact-mobile">
    const notificationBtn = document.getElementById('button-contact-stay-mobile');  // <div id="button-contact-stay-mobile">

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', function () {
            notification.classList.add('show');
        });
        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', function () {
            notification.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN TERMS AND CONDITIONS - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('termsandconditions-button-close');
    const notification    = document.getElementById('termsandconditions-notification');
    const notificationBtn = document.getElementById('termsandconditions-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN TERMS AND CONDITIONS - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('termsandconditions-button-close-mobile');
    const notificationMobile    = document.getElementById('termsandconditions-notification-mobile');
    const notificationBtnMobile = document.getElementById('termsandconditions-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN PRIVACY POLICY - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('privacypolicy-button-close');
    const notification    = document.getElementById('privacypolicy-notification');
    const notificationBtn = document.getElementById('privacypolicy-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN PRIVACY POLICY - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('privacypolicy-button-close-mobile');
    const notificationMobile    = document.getElementById('privacypolicy-notification-mobile');
    const notificationBtnMobile = document.getElementById('privacypolicy-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   SCRIPT: NOTIFICACIÓN COOKIE POLICY - PC
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtn        = document.getElementById('cookiepolicy-button-close');
    const notification    = document.getElementById('cookiepolicy-notification');
    const notificationBtn = document.getElementById('cookiepolicy-button-stay');

    if (closeBtn && notification && notificationBtn) {
        // Al hacer clic en la X → mostrar notificación
        closeBtn.addEventListener('click', () => {
            notification.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtn.addEventListener('click', () => {
            notification.classList.remove('show');
        });
    }
});
/* ======================================
   SCRIPT: NOTIFICACIÓN COOKIE POLICY - MOBILE
====================================== */
document.addEventListener('DOMContentLoaded', function () {
    const closeBtnMobile        = document.getElementById('cookiepolicy-button-close-mobile');
    const notificationMobile    = document.getElementById('cookiepolicy-notification-mobile');
    const notificationBtnMobile = document.getElementById('cookiepolicy-button-stay-mobile');

    if (closeBtnMobile && notificationMobile && notificationBtnMobile) {
        // Al hacer clic en la X → mostrar notificación
        closeBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.add('show');
        });

        // Al hacer clic en STAY → ocultar notificación
        notificationBtnMobile.addEventListener('click', () => {
            notificationMobile.classList.remove('show');
        });
    }
});



/* ======================================
   BARRA FIJA ETHEREAL LOOP
====================================== */
(function () {
    const audio     = document.getElementById('etherealLoopAudio');
    const toggle    = document.getElementById('etherealLoopToggle');
    const stopBtn   = document.getElementById('etherealLoopStop');
    const playIcon  = document.getElementById('etherealLoopPlayIcon');
    const pauseIcon = document.getElementById('etherealLoopPauseIcon');

    // Si no existe la barra en esta página, no hacemos nada
    if (!audio || !toggle || !stopBtn) return;

    // Volumen inicial (0.0 a 1.0) — ajústalo a tu gusto
    audio.volume = 0.5;

    // Play / Pause
    toggle.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(err => console.warn('No se pudo reproducir:', err));
        } else {
            audio.pause();
        }
    });

    // Stop (pausa y vuelve al inicio)
    stopBtn.addEventListener('click', () => {
        audio.pause();
        audio.currentTime = 0;
    });

    // Cambiar icono según el estado
    audio.addEventListener('play',  () => {
        playIcon.style.display  = 'none';
        pauseIcon.style.display = 'block';
    });

    audio.addEventListener('pause', () => {
        playIcon.style.display  = 'block';
        pauseIcon.style.display = 'none';
    });

    audio.addEventListener('ended', () => {
        playIcon.style.display  = 'block';
        pauseIcon.style.display = 'none';
    });
})();

