// ===== VTYS Ödev Föyü - Web Uygulaması =====

document.addEventListener('DOMContentLoaded', () => {
    const app = new VTYSApp();
    app.init();
});

class VTYSApp {
    constructor() {
        // DOM Elements
        this.header = document.getElementById('header');
        this.sidebar = document.getElementById('sidebar');
        this.navList = document.getElementById('navList');
        this.content = document.getElementById('content');
        this.heroSection = document.getElementById('heroSection');
        this.questionsSection = document.getElementById('questionsSection');
        this.searchResults = document.getElementById('searchResults');
        this.searchInput = document.getElementById('searchInput');
        this.themeToggle = document.getElementById('themeToggle');
        this.mobileMenuBtn = document.getElementById('mobileMenuBtn');
        this.scrollTopBtn = document.getElementById('scrollTopBtn');
        this.expandAllBtn = document.getElementById('expandAllBtn');
        this.backBtn = document.getElementById('backBtn');
        this.logo = document.getElementById('logo');

        // State
        this.currentSection = null;
        this.allExpanded = false;
        this.searchDebounce = null;
    }

    init() {
        this.loadTheme();
        this.renderNavigation();
        this.renderHero();
        this.bindEvents();
        this.handleHash();
    }

    // ===== Theme Management =====
    loadTheme() {
        const saved = localStorage.getItem('vtys-theme') || 'dark';
        document.documentElement.setAttribute('data-theme', saved);
    }

    toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('vtys-theme', next);
    }

    // ===== Navigation Rendering =====
    renderNavigation() {
        this.navList.innerHTML = solutions.map(section => `
            <li class="nav-item">
                <a class="nav-link" data-section="${section.id}" href="#${section.id}">
                    <span class="nav-icon">${section.icon}</span>
                    <span class="nav-text">${section.title}</span>
                    <span class="nav-count">${section.questions.length}</span>
                </a>
            </li>
        `).join('');

        // Stats
        const totalQuestions = solutions.reduce((sum, s) => sum + s.questions.length, 0);
        document.getElementById('sidebarStats').textContent = `${solutions.length} Bölüm · ${totalQuestions} Soru`;
    }

    // ===== Hero Section =====
    renderHero() {
        const totalQuestions = solutions.reduce((sum, s) => sum + s.questions.length, 0);

        // Stats
        document.getElementById('heroStats').innerHTML = `
            <div class="stat-card">
                <div class="stat-value">${solutions.length}</div>
                <div class="stat-label">Bölüm</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${totalQuestions}</div>
                <div class="stat-label">Soru</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${totalQuestions}</div>
                <div class="stat-label">Çözüm</div>
            </div>
        `;

        // Section cards
        document.getElementById('heroSections').innerHTML = solutions.map(section => `
            <div class="hero-section-card" data-section="${section.id}">
                <span class="card-icon">${section.icon}</span>
                <div class="card-info">
                    <h3>${section.title}</h3>
                    <span>${section.questions.length} soru</span>
                </div>
            </div>
        `).join('');
    }

    // ===== Section Display =====
    showSection(sectionId) {
        const section = solutions.find(s => s.id === sectionId);
        if (!section) return;

        this.currentSection = sectionId;
        this.allExpanded = false;

        // Update nav
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.section === sectionId);
        });

        // Update header
        document.getElementById('sectionIcon').textContent = section.icon;
        document.getElementById('sectionTitle').textContent = section.title;
        document.getElementById('sectionCount').textContent = `${section.questions.length} soru`;
        this.expandAllBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"></path></svg>
            Tümünü Aç
        `;

        // Render questions
        document.getElementById('questionsList').innerHTML = section.questions.map((q, i) => 
            this.renderQuestionCard(q, i + 1)
        ).join('');

        // Show/hide sections
        this.heroSection.style.display = 'none';
        this.searchResults.style.display = 'none';
        this.questionsSection.style.display = 'block';

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update URL hash
        history.pushState(null, '', `#${sectionId}`);

        // Close mobile sidebar
        this.closeMobileSidebar();
    }

    showHome() {
        this.currentSection = null;
        this.heroSection.style.display = 'block';
        this.questionsSection.style.display = 'none';
        this.searchResults.style.display = 'none';
        this.searchInput.value = '';

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        history.pushState(null, '', window.location.pathname);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ===== Question Card =====
    renderQuestionCard(question, number, sectionTitle = '') {
        const badge = sectionTitle ? 
            `<span class="search-section-badge">${sectionTitle}</span>` : '';
        
        return `
            <div class="question-card" id="${question.id}">
                <div class="question-header" onclick="app.toggleQuestion('${question.id}')">
                    <span class="question-number">${number}</span>
                    <div class="question-text">${question.question}${badge}</div>
                    <span class="question-toggle">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="m6 9 6 6 6-6"></path>
                        </svg>
                    </span>
                </div>
                <div class="question-answer">
                    <div class="answer-content">${question.answer}</div>
                </div>
            </div>
        `;
    }

    toggleQuestion(questionId) {
        const card = document.getElementById(questionId);
        if (card) {
            card.classList.toggle('open');
        }
    }

    toggleAllQuestions() {
        this.allExpanded = !this.allExpanded;
        const cards = document.querySelectorAll('#questionsList .question-card');
        cards.forEach(card => {
            if (this.allExpanded) {
                card.classList.add('open');
            } else {
                card.classList.remove('open');
            }
        });

        this.expandAllBtn.innerHTML = this.allExpanded ? `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 11l-5-5-5 5M17 18l-5-5-5 5"></path></svg>
            Tümünü Kapat
        ` : `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 13l5 5 5-5M7 6l5 5 5-5"></path></svg>
            Tümünü Aç
        `;
    }

    // ===== Search =====
    handleSearch(query) {
        query = query.trim().toLowerCase();

        if (query.length < 2) {
            if (this.currentSection) {
                this.showSection(this.currentSection);
            } else {
                this.showHome();
            }
            return;
        }

        const results = [];
        solutions.forEach(section => {
            section.questions.forEach(q => {
                const inQuestion = q.question.toLowerCase().includes(query);
                const inAnswer = q.answer.toLowerCase().includes(query);
                if (inQuestion || inAnswer) {
                    results.push({ ...q, sectionTitle: section.title, sectionIcon: section.icon });
                }
            });
        });

        document.getElementById('searchCount').textContent = `${results.length} sonuç bulundu`;
        document.getElementById('searchResultsList').innerHTML = results.length > 0 ?
            results.map((q, i) => this.renderQuestionCard(q, i + 1, `${q.sectionIcon} ${q.sectionTitle}`)).join('') :
            `<div style="text-align:center; padding:48px 0; color:var(--text-muted);">
                <div style="font-size:2rem; margin-bottom:12px;">🔍</div>
                <p>"${query}" için sonuç bulunamadı.</p>
            </div>`;

        this.heroSection.style.display = 'none';
        this.questionsSection.style.display = 'none';
        this.searchResults.style.display = 'block';
    }

    // ===== Mobile Sidebar =====
    toggleMobileSidebar() {
        this.sidebar.classList.toggle('open');
        this.mobileMenuBtn.classList.toggle('active');
    }

    closeMobileSidebar() {
        this.sidebar.classList.remove('open');
        this.mobileMenuBtn.classList.remove('active');
    }

    // ===== Hash Navigation =====
    handleHash() {
        const hash = window.location.hash.slice(1);
        if (hash) {
            const section = solutions.find(s => s.id === hash);
            if (section) {
                this.showSection(hash);
            }
        }
    }

    // ===== Event Binding =====
    bindEvents() {
        // Make app globally accessible for onclick handlers
        window.app = this;

        // Theme toggle
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Logo click -> home
        this.logo.addEventListener('click', () => this.showHome());

        // Back button
        this.backBtn.addEventListener('click', () => this.showHome());

        // Expand all
        this.expandAllBtn.addEventListener('click', () => this.toggleAllQuestions());

        // Mobile menu
        this.mobileMenuBtn.addEventListener('click', () => this.toggleMobileSidebar());

        // Navigation clicks (sidebar)
        this.navList.addEventListener('click', (e) => {
            const link = e.target.closest('.nav-link');
            if (link) {
                e.preventDefault();
                this.showSection(link.dataset.section);
            }
        });

        // Hero section cards
        document.getElementById('heroSections').addEventListener('click', (e) => {
            const card = e.target.closest('.hero-section-card');
            if (card) {
                this.showSection(card.dataset.section);
            }
        });

        // Search
        this.searchInput.addEventListener('input', (e) => {
            clearTimeout(this.searchDebounce);
            this.searchDebounce = setTimeout(() => {
                this.handleSearch(e.target.value);
            }, 250);
        });

        // Keyboard shortcut: Ctrl+K for search
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.searchInput.focus();
            }
            if (e.key === 'Escape') {
                this.searchInput.blur();
                if (this.searchInput.value) {
                    this.searchInput.value = '';
                    if (this.currentSection) {
                        this.showSection(this.currentSection);
                    } else {
                        this.showHome();
                    }
                }
                this.closeMobileSidebar();
            }
        });

        // Scroll effects
        window.addEventListener('scroll', () => {
            // Header shadow
            this.header.classList.toggle('scrolled', window.scrollY > 10);
            // Scroll to top button
            this.scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
        });

        // Scroll to top
        this.scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Hash change
        window.addEventListener('hashchange', () => this.handleHash());

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!this.sidebar.contains(e.target) && !this.mobileMenuBtn.contains(e.target)) {
                    this.closeMobileSidebar();
                }
            }
        });
    }
}
