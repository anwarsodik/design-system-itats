// Behaviors used by ITATS application components. Load after Bootstrap's bundle.
document.addEventListener('DOMContentLoaded', () => {
    const dashboardSidebar = document.querySelector('.dashboard-sidebar');
    const dashboardMenuToggle = document.querySelector('.dashboard-menu-toggle');

    if (dashboardSidebar && dashboardMenuToggle) {
        const setMenuOpen = (isOpen) => {
            dashboardSidebar.classList.toggle('is-open', isOpen);
            document.body.classList.toggle('dashboard-menu-open', isOpen);
            dashboardMenuToggle.setAttribute('aria-expanded', String(isOpen));
        };

        dashboardMenuToggle.addEventListener('click', () => {
            setMenuOpen(!dashboardSidebar.classList.contains('is-open'));
        });

        document.addEventListener('click', (event) => {
            if (window.innerWidth <= 992 &&
                !dashboardSidebar.contains(event.target) &&
                !dashboardMenuToggle.contains(event.target)) {
                setMenuOpen(false);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && dashboardSidebar.classList.contains('is-open')) {
                setMenuOpen(false);
                dashboardMenuToggle.focus();
            }
        });
    }

    if (typeof bootstrap !== 'undefined') {
        document.querySelectorAll('[data-bs-toggle="popover"]').forEach((element) => {
            bootstrap.Popover.getOrCreateInstance(element);
        });

        const toastTrigger = document.getElementById('liveToastBtn');
        const toastElement = document.getElementById('liveToast');
        if (toastTrigger && toastElement) {
            toastTrigger.addEventListener('click', () => {
                bootstrap.Toast.getOrCreateInstance(toastElement).show();
            });
        }
    }
});
