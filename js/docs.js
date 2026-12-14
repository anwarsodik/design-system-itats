// Interactions for the design system documentation only.
document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.querySelector('.sidebar');
    const dashboardShell = document.querySelector('.dashboard-shell');

    if (sidebar && !dashboardShell) {
        if (!sidebar.id) sidebar.id = 'docs-sidebar';
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'mobile-toggle';
        toggle.setAttribute('aria-label', 'Buka menu dokumentasi');
        toggle.setAttribute('aria-controls', sidebar.id);
        toggle.setAttribute('aria-expanded', 'false');
        toggle.innerHTML = '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
        document.body.appendChild(toggle);

        const setOpen = (open) => {
            sidebar.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Tutup menu dokumentasi' : 'Buka menu dokumentasi');
        };
        toggle.addEventListener('click', () => setOpen(!sidebar.classList.contains('open')));
        document.addEventListener('click', (event) => {
            if (window.innerWidth <= 992 && !sidebar.contains(event.target) && !toggle.contains(event.target)) {
                setOpen(false);
            }
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && sidebar.classList.contains('open')) {
                setOpen(false);
                toggle.focus();
            }
        });
    }

    const gettingStarted = document.getElementById('collapseGettingStarted');
    if (gettingStarted && !gettingStarted.querySelector('a[href="developer-guide.html"]')) {
        const link = document.createElement('a');
        link.href = 'developer-guide.html';
        link.className = 'nav-sub-item';
        link.textContent = 'Developer Guide';
        gettingStarted.appendChild(link);
    }

    const sidebarNav = document.getElementById('sidebarNavAccordion');
    if (sidebarNav && !sidebarNav.querySelector('a[href="dashboard-shell.html"]')) {
        const group = document.createElement('button');
        group.type = 'button';
        group.className = 'nav-group-title collapsed';
        group.setAttribute('data-bs-toggle', 'collapse');
        group.setAttribute('data-bs-target', '#collapseDashboardPatterns');
        group.setAttribute('aria-controls', 'collapseDashboardPatterns');
        group.setAttribute('aria-expanded', 'false');
        group.innerHTML = 'Dashboard Patterns <svg class="chevron" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

        const content = document.createElement('div');
        content.className = 'collapse';
        content.id = 'collapseDashboardPatterns';
        content.setAttribute('data-bs-parent', '#sidebarNavAccordion');

        const links = [
            ['dashboard-shell.html', 'Dashboard Shell'],
            ['data-table.html', 'Data Table'],
            ['stats.html', 'KPI Stats'],
            ['charts.html', 'Charts'],
            ['filters.html', 'Filters'],
            ['empty-states.html', 'Empty States'],
            ['skeletons.html', 'Skeletons'],
            ['example-user-profile-header.html', 'User Profile Header'],
            ['admin.html', 'Admin Example']
        ];
        const currentPage = window.location.pathname.split('/').pop();
        links.forEach(([href, label]) => {
            const link = document.createElement('a');
            link.href = href;
            link.className = `nav-sub-item${currentPage === href ? ' active' : ''}`;
            link.textContent = label;
            content.appendChild(link);
            if (currentPage === href) {
                group.classList.remove('collapsed');
                group.setAttribute('aria-expanded', 'true');
                content.classList.add('show');
            }
        });

        const examples = sidebarNav.querySelector('[data-bs-target="#collapseExamples"]');
        if (examples) {
            sidebarNav.insertBefore(group, examples);
            sidebarNav.insertBefore(content, examples);
        } else {
            sidebarNav.appendChild(group);
            sidebarNav.appendChild(content);
        }
    }

    document.querySelectorAll('.code-toggle').forEach((toggle) => {
        const target = document.getElementById(toggle.dataset.target);
        if (!target) return;
        toggle.addEventListener('click', () => {
            const isOpen = target.classList.toggle('show');
            toggle.textContent = isOpen ? 'Hide Code' : 'Show Code';
            toggle.setAttribute('aria-expanded', String(isOpen));
        });
    });

    document.querySelectorAll('.component-code').forEach((block) => {
        const copy = document.createElement('button');
        copy.type = 'button';
        copy.className = 'copy-btn';
        copy.textContent = 'Copy';
        copy.title = 'Copy code to clipboard';
        block.appendChild(copy);
        copy.addEventListener('click', async () => {
            const code = block.querySelector('code');
            try {
                await navigator.clipboard.writeText(code ? code.textContent : '');
                copy.textContent = 'Copied!';
                window.setTimeout(() => { copy.textContent = 'Copy'; }, 2000);
            } catch {
                copy.textContent = 'Failed';
                window.setTimeout(() => { copy.textContent = 'Copy'; }, 2000);
            }
        });
    });

    document.querySelectorAll('.color-card, .service-color-copy').forEach((card) => {
        const hex = card.querySelector('.color-hex, .text-muted');
        if (!hex) return;
        const value = hex.textContent.trim();
        if (!/^#[0-9a-f]{3,8}$/i.test(value)) return;
        hex.setAttribute('aria-live', 'polite');
        const copyColor = async () => {
            try {
                await navigator.clipboard.writeText(value);
                hex.textContent = 'Copied!';
                window.setTimeout(() => { hex.textContent = value; }, 1500);
            } catch {
                hex.textContent = 'Copy failed';
                window.setTimeout(() => { hex.textContent = value; }, 1500);
            }
        };
        card.addEventListener('click', copyColor);
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                copyColor();
            }
        });
    });
});
