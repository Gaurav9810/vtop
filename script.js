document.addEventListener('DOMContentLoaded', function () {
    
    // --- Accordion Logic ---
    const accordions = document.querySelectorAll('.accordion');
    accordions.forEach(accordion => {
        const header = accordion.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const content = accordion.querySelector('.accordion-content');
            const icon = header.querySelector('.toggle-icon');
            
            accordion.classList.toggle('active');
            
            // Check if the content is currently shown or not
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }

            if (icon) {
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
            }
        });
    });

    // --- Session Timeout Timer ---
    startSessionTimer(1200); // 20 minutes in seconds

    // --- Active Sidebar Link Handler ---
    const currentPage = window.location.pathname.split("/").pop();
    const sidebarItems = document.querySelectorAll('.sidebar-menu li');
    
    sidebarItems.forEach(item => {
        item.classList.remove('active');
        const anchor = item.querySelector('a');
        // Check if the anchor's href ends with the current page name
        if (anchor && anchor.href.endsWith(currentPage)) {
            item.classList.add('active');
        }
    });

    // Special case for the main dashboard page
    if (currentPage === 'index.html' || currentPage === '') {
         sidebarItems.forEach(item => item.classList.remove('active'));
    }

});

function startSessionTimer(duration) {
    let timer = duration;
    const timerElement = document.getElementById('session-timer');

    const intervalId = setInterval(function () {
        let minutes = parseInt(timer / 60, 10);
        let seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        if (timerElement) {
            timerElement.textContent = "Session Time: " + minutes + "m " + seconds + "s";
        }

        if (--timer < 0) {
            clearInterval(intervalId);
            alert("Your session has expired!");
            // You can redirect to a login page like this:
            // window.location.href = '/login.html'; 
        }
    }, 1000);
}

