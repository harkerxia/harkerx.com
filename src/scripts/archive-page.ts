import { navigate } from 'astro:transitions/client';
import { pageControls, pageRange } from '../lib/pagination';
import { getArticlePresentation } from './core/article';
import { normalizeUiLocale, siteText, uiText, type UiLocale } from '../lib/ui-language';
/** Browser behavior preserved from Solitude Hugo; typed boundary: core/api.ts. */
const SAFE_ARCHIVE_PROTOCOLS = new Set(['http:', 'https:']);
const resolveArchivePostUrl = (value: unknown) => {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value, document.baseURI);
    return SAFE_ARCHIVE_PROTOCOLS.has(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
};
export const archivePageController = (() => {
  const createElement = <K extends keyof HTMLElementTagNameMap>(
    tag: K,
    className?: string,
    text?: string,
  ) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  interface ArchivePost {
    id: string;
    url: string;
    title: string;
    cover?: string;
    year: string | number;
    primaryCategory?: string;
    date: string;
    dates: Record<UiLocale, string>;
  }
  const controller = {
    shell: null as HTMLElement | null,
    list: null as HTMLElement | null,
    yearList: null as HTMLElement | null,
    pagination: null as HTMLElement | null,
    paginationSection: null as HTMLElement | null,
    labels: {} as Record<string, string>,
    posts: [] as ArchivePost[],
    years: [] as string[],
    perPage: 10,
    activeYear: 'all',
    currentPage: 1,
    abortController: null as AbortController | null,
    init() {
      const shell = document.getElementById('archives-page');
      const dataElement = document.getElementById('archive-page-data');
      if (!shell || !dataElement || shell.dataset.archiveInitialized === 'true')
        return;
      const list = shell.querySelector<HTMLElement>('#archives-page-list');
      const yearList = shell.querySelector<HTMLElement>(
        '#archives-year-filter-list',
      );
      const pagination = shell.querySelector<HTMLElement>(
        '#pagination .pagination',
      );
      const paginationSection = shell.querySelector<HTMLElement>(
        '.archive-page-section-pagination',
      );
      if (!list || !yearList || !pagination || !paginationSection) return;
      this.labels = {
        error: shell.dataset.labelError || 'Unable to load posts.',
        empty: shell.dataset.labelEmpty || 'No posts for this year.',
        uncategorized: shell.dataset.labelUncategorized || 'Uncategorized',
        previous: shell.dataset.labelPrevious || 'Previous page',
        next: shell.dataset.labelNext || 'Next page',
      };
      let posts;
      try {
        posts = JSON.parse(
          (dataElement instanceof HTMLTemplateElement
            ? dataElement.content.textContent
            : '') ||
            dataElement.textContent ||
            '[]',
        );
      } catch (error) {
        this.renderState(shell, this.labels.error);
        console.error('Failed to parse archive data:', error);
        return;
      }
      shell.dataset.archiveInitialized = 'true';
      this.shell = shell;
      this.list = list;
      this.yearList = yearList;
      this.pagination = pagination;
      this.paginationSection = paginationSection;
      this.posts = Array.isArray(posts) ? posts : [];
      this.perPage = Math.max(Number(shell.dataset.perPage) || 10, 1);
      this.years = [
        ...new Set(this.posts.map((post) => String(post.year))),
      ].sort((a, b) => Number(b) - Number(a));
      const params = new URL(location.href).searchParams;
      this.activeYear = this.years.includes(params.get('year') || '')
        ? params.get('year')!
        : 'all';
      const requestedPage = Number(params.get('page'));
      this.currentPage =
        Number.isSafeInteger(requestedPage) && requestedPage > 0
          ? requestedPage
          : 1;
      this.abortController = new AbortController();
      this.renderYears();
      this.bindEvents();
      this.render();
      history.replaceState(
        history.state,
        '',
        this.stateUrl(this.activeYear, this.currentPage),
      );
    },
    stateUrl(year: string, page: number) {
      const target = new URL(location.href);
      if (year === 'all') target.searchParams.delete('year');
      else target.searchParams.set('year', year);
      if (page === 1) target.searchParams.delete('page');
      else target.searchParams.set('page', String(page));
      return target;
    },
    bindEvents() {
      if (!this.shell || !this.abortController) return;
      this.shell.addEventListener(
        'click',
        (event) => {
          if (!(event.target instanceof Element)) return;
          const yearButton = event.target.closest<HTMLElement>(
            '.archive-year-button',
          );
          if (yearButton) {
            void navigate(
              this.stateUrl(yearButton.dataset.year || 'all', 1).href,
            );
            return;
          }
          const pageButton = event.target.closest<HTMLButtonElement>(
            '[data-archive-page]',
          );
          if (!pageButton || pageButton.disabled) return;
          void navigate(
            this.stateUrl(
              this.activeYear,
              Number(pageButton.dataset.archivePage),
            ).href,
          );
        },
        { signal: this.abortController.signal },
      );
    },
    renderYears() {
      const yearList = this.yearList;
      if (!yearList) return;
      yearList.replaceChildren();
      this.years.forEach((year) => {
        const button = createElement('button', 'archive-year-button', year);
        button.type = 'button';
        button.dataset.year = year;
        button.setAttribute('aria-pressed', 'false');
        yearList.appendChild(button);
      });
    },
    render() {
      const { shell, list } = this;
      if (!shell || !list) return;
      const filteredPosts =
        this.activeYear === 'all'
          ? this.posts
          : this.posts.filter((post) => String(post.year) === this.activeYear);
      const totalPages = Math.max(
        Math.ceil(filteredPosts.length / this.perPage),
        1,
      );
      this.currentPage = Math.min(this.currentPage, totalPages);
      shell
        .querySelectorAll<HTMLElement>('.archive-year-button')
        .forEach((button) => {
          const active = button.dataset.year === this.activeYear;
          button.classList.toggle('is-active', active);
          button.setAttribute('aria-pressed', String(active));
        });
      list.replaceChildren();
      if (!filteredPosts.length) {
        this.renderState(shell, this.labels.empty);
      } else {
        const start = (this.currentPage - 1) * this.perPage;
        filteredPosts.slice(start, start + this.perPage).forEach((post) => {
          list.appendChild(this.createPostItem(post));
        });
      }
      this.renderPagination(totalPages);
    },
    createPostItem(post: ArchivePost) {
      const presentation = getArticlePresentation(post.id);
      const locale = normalizeUiLocale(document.documentElement.dataset.uiLanguage);
      const titleText = presentation?.title ?? post.title;
      const postUrl = resolveArchivePostUrl(presentation?.path ?? post.url);
      const item = createElement(postUrl ? 'a' : 'div', 'archive-page-item');
      if (postUrl && item instanceof HTMLAnchorElement) item.href = postUrl;
      else item.setAttribute('aria-disabled', 'true');
      item.title = titleText;
      item.dataset.articleId = post.id;
      item.dataset.articleBind = "href:path;title:title";
      const thumb = createElement('div', 'archive-page-thumb');
      if (post.cover) {
        const image = createElement('img');
        image.alt = titleText;
        image.loading = 'lazy';
        image.addEventListener('error', () => thumb.classList.add('is-fallback'), { once: true });
        image.src = post.cover;
        thumb.append(image);
      } else {
        thumb.classList.add('is-fallback');
      }
      const fallback = createElement(
        'span',
        'archive-page-thumb-fallback',
        (titleText || 'A').trim().charAt(0) || 'A',
      );
      thumb.append(fallback);
      const main = createElement('div', 'archive-page-item-main');
      const title = createElement('div', 'archive-page-item-title', titleText);
      title.dataset.articleText = 'title';
      if (presentation) title.lang = presentation.locale;
      const language = createElement('small', 'article-language-label', '中文');
      language.dataset.articleLanguage = '';
      language.lang = 'zh-CN';
      language.hidden = !(locale === 'en' && presentation?.locale === 'zh-CN');
      const meta = createElement('div', 'archive-page-item-meta');
      const date = createElement('time', 'archive-page-item-date', post.dates[locale]);
      date.dateTime = post.date;
      const category = createElement(
        'span',
        'archive-page-item-category',
        post.primaryCategory ? siteText(post.primaryCategory, locale) : uiText('uncategorized', locale),
      );
      if (post.primaryCategory) category.dataset.i18nText = post.primaryCategory;
      else category.dataset.i18n = 'uncategorized';
      meta.append(category, date);
      main.append(title, language, meta);
      const arrow = createElement('div', 'archive-page-item-arrow');
      const arrowIcon = createElement('i', 'solitude fas fa-chevron-right');
      arrow.setAttribute('aria-hidden', 'true');
      arrow.appendChild(arrowIcon);
      item.append(thumb, main, arrow);
      return item;
    },
    renderPagination(totalPages: number) {
      const { pagination, paginationSection } = this;
      if (!pagination || !paginationSection) return;
      pagination.replaceChildren();
      pagination.parentElement?.querySelector('.pagination-mobile')?.remove();
      paginationSection.hidden = totalPages <= 1;
      if (totalPages <= 1) return;
      pagination.appendChild(
        this.createPageButton(
          this.currentPage - 1,
          this.labels.previous,
          'archive-page-extend prev',
          this.currentPage === 1,
          'fa-chevron-left',
        ),
      );
      pageRange(this.currentPage, totalPages).forEach((page) => {
        if (page === 'gap') {
          pagination.appendChild(
            createElement('span', 'archive-page-space', '...'),
          );
          return;
        }
        const button = this.createPageButton(
          page,
          String(page),
          'archive-page-number',
          false,
        );
        if (page === this.currentPage) {
          button.classList.add('is-current');
          button.setAttribute('aria-current', 'page');
        }
        pagination.appendChild(button);
      });
      pagination.appendChild(
        this.createPageButton(
          this.currentPage + 1,
          this.labels.next,
          'archive-page-extend next',
          this.currentPage === totalPages,
          'fa-chevron-right',
        ),
      );
      const locale = normalizeUiLocale(document.documentElement.dataset.uiLanguage);
      const values = { current: this.currentPage, total: totalPages };
      const mobile = createElement('div', 'pagination-mobile');
      const position = createElement('span', 'page-position', `${values.current} / ${values.total}`);
      position.setAttribute('role', 'status');
      position.setAttribute('aria-label', uiText('pagePosition', locale, values));
      position.dataset.i18nAriaLabel = 'pagePosition';
      position.dataset.i18nValues = JSON.stringify(values);
      mobile.append(position);
      for (const control of pageControls(this.currentPage, totalPages)) {
        const label = uiText(control.label, locale);
        const button = this.createPageButton(
          control.page,
          label,
          `page-control ${control.key}`,
          control.disabled,
        );
        button.title = label;
        button.dataset.i18nAriaLabel = control.label;
        button.dataset.i18nTitle = control.label;
        const icon = createElement('i', `solitude fas fa-${control.icon}`);
        icon.setAttribute('aria-hidden', 'true');
        button.replaceChildren(icon);
        mobile.append(button);
      }
      pagination.parentElement?.append(mobile);
    },
    createPageButton(
      page: number,
      label: string,
      className: string,
      disabled: boolean,
      iconName?: string,
    ) {
      const button = createElement('button', className);
      button.type = 'button';
      button.disabled = disabled;
      button.dataset.archivePage = String(page);
      button.setAttribute('aria-label', label);
      if (iconName === 'fa-chevron-left')
        button.appendChild(createElement('i', `solitude fas ${iconName}`));
      button.appendChild(createElement('span', '', label));
      if (iconName === 'fa-chevron-right')
        button.appendChild(createElement('i', `solitude fas ${iconName}`));
      return button;
    },
    renderState(shell: HTMLElement, message: string) {
      const list = shell.querySelector<HTMLElement>('#archives-page-list');
      if (!list) return;
      list.replaceChildren(createElement('div', 'archive-page-state', message));
    },
    destroy() {
      this.abortController?.abort();
      this.abortController = null;
      this.shell = null;
      this.list = null;
      this.yearList = null;
      this.pagination = null;
      this.paginationSection = null;
      this.posts = [];
      this.labels = {};
    },
  };
  return controller;
})();
export const initArchivePage = () => archivePageController.init();
