/**
 * Falcons Sabadell Noticias — Lógica Frontend (Vanilla ES6+)
 * Carga data/noticias.json, gestiona búsqueda en tiempo real, filtros por categoría,
 * paginación ("Cargar más noticias") y modal de crónica completa con galería.
 */

(() => {
    'use strict';

    const DATA_URL = 'data/noticias.json';
    const PAGE_SIZE = 9;

    const CATEGORY_CLASS_MAP = {
        'Torneos FCTT': 'cat-torneos',
        'Ligas y Equipos': 'cat-ligas',
        'Deporte Adaptado': 'cat-adaptado',
        'Club y Cantera': 'cat-club',
    };

    const state = {
        allNews: [],
        filteredNews: [],
        selectedCategory: 'Todas',
        searchQuery: '',
        visibleLimit: PAGE_SIZE,
        modalImages: [],
        modalImageIndex: 0,
    };

    const dom = {
        topbarToggle: document.getElementById('topbar-toggle'),
        topbarMenu: document.getElementById('topbar-menu'),
        lastUpdatedBadge: document.getElementById('last-updated-badge'),
        searchInput: document.getElementById('search-input'),
        searchClear: document.getElementById('search-clear'),
        categoryFilters: document.getElementById('category-filters'),
        resultsCount: document.getElementById('results-count'),
        newsGrid: document.getElementById('news-grid'),
        emptyState: document.getElementById('empty-state'),
        resetFiltersBtn: document.getElementById('reset-filters-btn'),
        loadMoreWrap: document.getElementById('load-more-wrap'),
        loadMoreBtn: document.getElementById('load-more-btn'),
        modalOverlay: document.getElementById('article-modal'),
        modalClose: document.getElementById('modal-close'),
        modalCategory: document.getElementById('modal-category'),
        modalDate: document.getElementById('modal-date'),
        modalTitle: document.getElementById('modal-title'),
        modalGallery: document.getElementById('modal-gallery'),
        galleryMainImg: document.getElementById('gallery-main-img'),
        galleryPrev: document.getElementById('gallery-prev'),
        galleryNext: document.getElementById('gallery-next'),
        galleryCounter: document.getElementById('gallery-counter'),
        galleryThumbs: document.getElementById('gallery-thumbs'),
        modalContent: document.getElementById('modal-content'),
        modalTags: document.getElementById('modal-tags'),
        modalSourceName: document.getElementById('modal-source-name'),
        modalSourceLink: document.getElementById('modal-source-link'),
    };

    /** Normaliza texto para búsquedas sin distinguir tildes ni mayúsculas. */
    function normalizeText(value) {
        return String(value ?? '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim();
    }

    /** Escapa caracteres HTML especiales antes de inyectar contenido. */
    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /** Formatea una fecha YYYY-MM-DD en español legible. */
    function formatDateEs(dateStr) {
        const m = String(dateStr || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (!m) return String(dateStr || '');
        const dateObj = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
        return new Intl.DateTimeFormat('es-ES', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            timeZone: 'UTC',
        }).format(dateObj);
    }

    /** Formatea el timestamp ISO de ultima_actualizacion a hora peninsular española. */
    function formatUpdateTimestamp(isoStr) {
        if (!isoStr) return 'Sin fecha registrada';
        const parsed = new Date(isoStr);
        if (Number.isNaN(parsed.getTime())) return String(isoStr);
        return new Intl.DateTimeFormat('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Europe/Madrid',
        }).format(parsed) + ' h';
    }

    /** Convierte texto plano con saltos de línea y viñetas en HTML estructurado. */
    function formatContentToHtml(rawText) {
        const lines = String(rawText || '').split(/\r?\n/);
        const blocks = [];
        let bullets = [];

        const flushBullets = () => {
            if (bullets.length > 0) {
                blocks.push(`<ul>${bullets.join('')}</ul>`);
                bullets = [];
            }
        };

        lines.forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed) return;
            const bulletMatch = trimmed.match(/^(?:[•·]|-)\s*(.+)$/);
            if (bulletMatch) {
                bullets.push(`<li>${escapeHtml(bulletMatch[1])}</li>`);
            } else {
                flushBullets();
                blocks.push(`<p>${escapeHtml(trimmed)}</p>`);
            }
        });

        flushBullets();
        return blocks.join('');
    }

    function getArticleImages(article) {
        if (article && Array.isArray(article.imagenes) && article.imagenes.length > 0) {
            return article.imagenes.filter(Boolean);
        }
        return article && article.imagen ? [article.imagen] : [];
    }

    function getCategoryClass(category) {
        return CATEGORY_CLASS_MAP[category] || 'cat-club';
    }

    /** Aplica categoría + buscador sobre state.allNews y vuelve a renderizar. */
    function applyFilters({ resetPagination = true } = {}) {
        if (resetPagination) {
            state.visibleLimit = PAGE_SIZE;
        }

        const queryNorm = normalizeText(state.searchQuery);
        state.filteredNews = state.allNews.filter((item) => {
            if (state.selectedCategory !== 'Todas' && item.categoria !== state.selectedCategory) {
                return false;
            }
            if (!queryNorm) return true;

            const haystack = normalizeText([
                item.titulo,
                item.resumen,
                item.contenido,
                item.categoria,
                item.fuente_nombre,
                Array.isArray(item.etiquetas) ? item.etiquetas.join(' ') : '',
            ].join(' '));

            return haystack.includes(queryNorm);
        });

        renderNewsGrid();
    }

    function renderNewsGrid() {
        const total = state.filteredNews.length;
        const visibleItems = state.filteredNews.slice(0, state.visibleLimit);

        if (dom.resultsCount) {
            const noun = total === 1 ? 'noticia' : 'noticias';
            dom.resultsCount.textContent = `${total} ${noun} encontradas`;
        }

        if (total === 0) {
            dom.newsGrid.innerHTML = '';
            dom.emptyState.hidden = false;
            dom.loadMoreWrap.hidden = true;
            return;
        }

        dom.emptyState.hidden = true;
        dom.newsGrid.innerHTML = visibleItems.map((item, idx) => {
            const imgs = getArticleImages(item);
            const cover = imgs[0] || '';
            const catClass = getCategoryClass(item.categoria);
            const hasSource = Boolean(item.fuente_url);
            const mediaHtml = cover
                ? `
                    <div class="card-media" data-open-idx="${idx}" role="button" tabindex="0" aria-label="Abrir crónica: ${escapeHtml(item.titulo)}">
                        <img src="${escapeHtml(cover)}" alt="${escapeHtml(item.titulo)}" loading="lazy">
                        ${imgs.length > 1 ? `<span class="photo-count-pill">${imgs.length} fotos</span>` : ''}
                    </div>
                `
                : `
                    <div class="card-media-placeholder" data-open-idx="${idx}" role="button" tabindex="0">
                        <span>${escapeHtml(item.categoria || 'Club Falcons Sabadell AE')}</span>
                    </div>
                `;

            return `
                <article class="news-card">
                    ${mediaHtml}
                    <div class="card-body">
                        <div class="card-meta">
                            <span class="category-badge ${catClass}">${escapeHtml(item.categoria || 'Actualidad')}</span>
                            <time class="card-date" datetime="${escapeHtml(item.fecha)}">${escapeHtml(formatDateEs(item.fecha))}</time>
                        </div>
                        <h2 class="card-title">${escapeHtml(item.titulo)}</h2>
                        <p class="card-summary">${escapeHtml(item.resumen)}</p>
                        <div class="card-actions">
                            <button type="button" class="btn-read" data-open-idx="${idx}">Leer crónica completa</button>
                            ${hasSource ? `<a href="${escapeHtml(item.fuente_url)}" target="_blank" rel="noopener noreferrer" class="card-source-link">Fuente oficial &rarr;</a>` : ''}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        dom.loadMoreWrap.hidden = state.visibleLimit >= total;

        dom.newsGrid.querySelectorAll('[data-open-idx]').forEach((el) => {
            const openHandler = () => {
                const idx = Number(el.getAttribute('data-open-idx'));
                const article = state.filteredNews[idx];
                if (article) openModal(article);
            };
            el.addEventListener('click', openHandler);
            if (el.tagName !== 'BUTTON') {
                el.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openHandler();
                    }
                });
            }
        });
    }

    function setModalPhoto(index) {
        const imgs = state.modalImages;
        if (!imgs || imgs.length === 0) return;
        const safeIdx = Math.max(0, Math.min(index, imgs.length - 1));
        state.modalImageIndex = safeIdx;

        dom.galleryMainImg.src = imgs[safeIdx];
        dom.galleryCounter.textContent = `${safeIdx + 1} / ${imgs.length}`;
        dom.galleryThumbs.querySelectorAll('.gallery-thumb').forEach((btn, i) => {
            btn.classList.toggle('active', i === safeIdx);
        });
    }

    function stepModalPhoto(delta) {
        const imgs = state.modalImages;
        if (!imgs || imgs.length <= 1) return;
        const nextIdx = (state.modalImageIndex + delta + imgs.length) % imgs.length;
        setModalPhoto(nextIdx);
    }

    function openModal(article) {
        const cat = article.categoria || 'Actualidad';
        dom.modalCategory.className = `category-badge ${getCategoryClass(cat)}`;
        dom.modalCategory.textContent = cat;
        dom.modalDate.textContent = formatDateEs(article.fecha);
        dom.modalTitle.textContent = article.titulo || '';
        dom.modalContent.innerHTML = formatContentToHtml(article.contenido || article.resumen || '');

        const imgs = getArticleImages(article);
        state.modalImages = imgs;
        state.modalImageIndex = 0;

        if (imgs.length === 0) {
            dom.modalGallery.hidden = true;
            dom.galleryThumbs.innerHTML = '';
        } else {
            dom.modalGallery.hidden = false;
            dom.galleryMainImg.alt = article.titulo || 'Imagen de la noticia';
            const multi = imgs.length > 1;
            dom.galleryPrev.hidden = !multi;
            dom.galleryNext.hidden = !multi;
            dom.galleryCounter.hidden = !multi;

            if (multi) {
                dom.galleryThumbs.hidden = false;
                dom.galleryThumbs.innerHTML = imgs.map((src, i) => `
                    <button type="button" class="gallery-thumb${i === 0 ? ' active' : ''}" data-thumb-idx="${i}" aria-label="Ver foto ${i + 1}">
                        <img src="${escapeHtml(src)}" alt="${escapeHtml(article.titulo)} (${i + 1})">
                    </button>
                `).join('');
                dom.galleryThumbs.querySelectorAll('.gallery-thumb').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        setModalPhoto(Number(btn.getAttribute('data-thumb-idx')) || 0);
                    });
                });
            } else {
                dom.galleryThumbs.hidden = true;
                dom.galleryThumbs.innerHTML = '';
            }
            setModalPhoto(0);
        }

        const tags = Array.isArray(article.etiquetas) ? article.etiquetas.filter(Boolean) : [];
        if (tags.length > 0) {
            dom.modalTags.hidden = false;
            dom.modalTags.innerHTML = tags.map((tag) => `<span class="modal-tag">#${escapeHtml(tag)}</span>`).join('');
        } else {
            dom.modalTags.hidden = true;
            dom.modalTags.innerHTML = '';
        }

        dom.modalSourceName.textContent = article.fuente_nombre
            ? `Fuente: ${article.fuente_nombre}`
            : 'Club Falcons Sabadell AE';

        if (article.fuente_url) {
            dom.modalSourceLink.hidden = false;
            dom.modalSourceLink.href = article.fuente_url;
        } else {
            dom.modalSourceLink.hidden = true;
        }

        dom.modalOverlay.hidden = false;
        document.body.style.overflow = 'hidden';
        dom.modalClose.focus();
    }

    function closeModal() {
        dom.modalOverlay.hidden = true;
        document.body.style.overflow = '';
    }

    function bindEvents() {
        if (dom.topbarToggle && dom.topbarMenu) {
            dom.topbarToggle.addEventListener('click', () => {
                const isOpen = dom.topbarMenu.classList.toggle('open');
                dom.topbarToggle.setAttribute('aria-expanded', String(isOpen));
            });
        }

        dom.searchInput.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            dom.searchClear.hidden = !state.searchQuery;
            applyFilters({ resetPagination: true });
        });

        dom.searchClear.addEventListener('click', () => {
            state.searchQuery = '';
            dom.searchInput.value = '';
            dom.searchClear.hidden = true;
            applyFilters({ resetPagination: true });
            dom.searchInput.focus();
        });

        dom.categoryFilters.querySelectorAll('.filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.selectedCategory = btn.getAttribute('data-category') || 'Todas';
                dom.categoryFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                applyFilters({ resetPagination: true });
            });
        });

        dom.resetFiltersBtn.addEventListener('click', () => {
            state.selectedCategory = 'Todas';
            state.searchQuery = '';
            dom.searchInput.value = '';
            dom.searchClear.hidden = true;
            dom.categoryFilters.querySelectorAll('.filter-btn').forEach((b) => {
                b.classList.toggle('active', b.getAttribute('data-category') === 'Todas');
            });
            applyFilters({ resetPagination: true });
        });

        dom.loadMoreBtn.addEventListener('click', () => {
            state.visibleLimit += PAGE_SIZE;
            renderNewsGrid();
        });

        dom.modalClose.addEventListener('click', closeModal);
        dom.modalOverlay.addEventListener('click', (e) => {
            if (e.target === dom.modalOverlay) closeModal();
        });
        dom.galleryPrev.addEventListener('click', () => stepModalPhoto(-1));
        dom.galleryNext.addEventListener('click', () => stepModalPhoto(1));

        document.addEventListener('keydown', (e) => {
            if (dom.modalOverlay.hidden) return;
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'ArrowLeft') stepModalPhoto(-1);
            else if (e.key === 'ArrowRight') stepModalPhoto(1);
        });
    }

    async function loadNewsData() {
        try {
            const response = await fetch(DATA_URL, { cache: 'no-store' });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const payload = await response.json();
            dom.lastUpdatedBadge.textContent = formatUpdateTimestamp(payload.ultima_actualizacion);

            const items = Array.isArray(payload.noticias) ? payload.noticias.slice() : [];
            items.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
            state.allNews = items;
            applyFilters({ resetPagination: true });
        } catch (err) {
            console.error('Error al cargar data/noticias.json:', err);
            dom.lastUpdatedBadge.textContent = 'No disponible';
            dom.resultsCount.textContent = 'Error al cargar las noticias';
            dom.newsGrid.innerHTML = '';
            dom.emptyState.hidden = false;
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        bindEvents();
        loadNewsData();
    });
})();
