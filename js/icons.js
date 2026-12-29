/* ============================================================
   ENGLISH CLASS ASSISTANT - DUOTONE SVG ICON REGISTRY
   Lucide-style 24x24 vector icons with subtle warm duotone fills
   100% offline & compatible with file://
   ============================================================ */

((ECA) => {
  const ICON_PATHS = {
    layers:
      '<polygon class="eca-duotone-fill" points="12 2 2 7 12 12 22 7 12 2"></polygon>' +
      '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>' +
      '<polyline points="2 17 12 22 22 17"></polyline>' +
      '<polyline points="2 12 12 17 22 12"></polyline>',

    'grid-2x2':
      '<rect class="eca-duotone-fill" width="7" height="7" x="3" y="3" rx="1.5"></rect>' +
      '<rect class="eca-duotone-fill" width="7" height="7" x="14" y="14" rx="1.5"></rect>' +
      '<rect width="7" height="7" x="3" y="3" rx="1.5"></rect>' +
      '<rect width="7" height="7" x="14" y="3" rx="1.5"></rect>' +
      '<rect width="7" height="7" x="14" y="14" rx="1.5"></rect>' +
      '<rect width="7" height="7" x="3" y="14" rx="1.5"></rect>',

    'list-ordered':
      '<rect class="eca-duotone-fill" x="9.5" y="4.5" width="11.5" height="4" rx="1.5" stroke="none"></rect>' +
      '<rect class="eca-duotone-fill" x="9.5" y="15.5" width="11.5" height="4" rx="1.5" stroke="none"></rect>' +
      '<line x1="10" y1="6" x2="21" y2="6"></line>' +
      '<line x1="10" y1="12" x2="21" y2="12"></line>' +
      '<line x1="10" y1="18" x2="21" y2="18"></line>' +
      '<path d="M4 6h1v4"></path><path d="M4 10h2"></path>' +
      '<path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"></path>',

    'pen-line':
      '<path class="eca-duotone-fill" d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>' +
      '<path d="M12 20h9"></path>' +
      '<path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"></path>',

    'link-2':
      '<circle class="eca-duotone-fill" cx="6.5" cy="12" r="3.5" stroke="none"></circle>' +
      '<circle class="eca-duotone-fill" cx="17.5" cy="12" r="3.5" stroke="none"></circle>' +
      '<path d="M9 17H7A5 5 0 0 1 7 7h2"></path>' +
      '<path d="M15 7h2a5 5 0 1 1 0 10h-2"></path>' +
      '<line x1="8" y1="12" x2="16" y2="12"></line>',

    'messages-square':
      '<path class="eca-duotone-fill" d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z"></path>' +
      '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z"></path>' +
      '<path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"></path>',

    shuffle:
      '<circle class="eca-duotone-fill" cx="17.5" cy="6.5" r="3" stroke="none"></circle>' +
      '<polyline points="16 3 21 3 21 8"></polyline>' +
      '<line x1="4" y1="20" x2="21" y2="3"></line>' +
      '<polyline points="21 16 21 21 16 21"></polyline>' +
      '<line x1="15" y1="15" x2="21" y2="21"></line>' +
      '<line x1="4" y1="4" x2="9" y2="9"></line>',

    'volume-2':
      '<polygon class="eca-duotone-fill" points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>' +
      '<path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>' +
      '<path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>',

    'folder-up':
      '<path class="eca-duotone-fill" d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>' +
      '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>' +
      '<path d="M12 10v6"></path><path d="m9 13 3-3 3 3"></path>',

    'refresh-cw':
      '<circle class="eca-duotone-fill" cx="12" cy="12" r="5" stroke="none"></circle>' +
      '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>' +
      '<path d="M21 3v5h-5"></path>' +
      '<path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>' +
      '<path d="M8 16H3v5"></path>',

    'chevron-left': '<polyline points="15 18 9 12 15 6"></polyline>',
    'chevron-right': '<polyline points="9 18 15 12 9 6"></polyline>',

    eye:
      '<path class="eca-duotone-fill" d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>' +
      '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>' +
      '<circle cx="12" cy="12" r="3"></circle>',

    'eye-off':
      '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>' +
      '<path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>' +
      '<path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>' +
      '<line x1="2" y1="2" x2="22" y2="22"></line>',

    'graduation-cap':
      '<path class="eca-duotone-fill" d="M2 10l10-5 10 5-10 5z"></path>' +
      '<path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>' +
      '<path d="M6 12v5c3 3 9 3 12 0v-5"></path>',

    package:
      '<path class="eca-duotone-fill" d="m3.3 7 8.7 5 8.7-5-8.7-4-8.7 4Z" stroke="none"></path>' +
      '<path d="m7.5 4.27 9 5.15"></path>' +
      '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path>' +
      '<path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path>',

    bell:
      '<path class="eca-duotone-fill" d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>' +
      '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>' +
      '<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>',

    'bell-off':
      '<path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"></path>' +
      '<path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"></path>' +
      '<path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>' +
      '<line x1="2" y1="2" x2="22" y2="22"></line>',

    keyboard:
      '<rect class="eca-duotone-fill" width="20" height="16" x="2" y="4" rx="2"></rect>' +
      '<rect width="20" height="16" x="2" y="4" rx="2"></rect>' +
      '<path d="M6 8h.01"></path><path d="M10 8h.01"></path><path d="M14 8h.01"></path><path d="M18 8h.01"></path>' +
      '<path d="M8 12h.01"></path><path d="M12 12h.01"></path><path d="M16 12h.01"></path><path d="M7 16h10"></path>',

    'maximize-2':
      '<rect class="eca-duotone-fill" x="7" y="7" width="10" height="10" rx="2" stroke="none"></rect>' +
      '<polyline points="15 3 21 3 21 9"></polyline>' +
      '<polyline points="9 21 3 21 3 15"></polyline>' +
      '<line x1="21" y1="3" x2="14" y2="10"></line>' +
      '<line x1="3" y1="21" x2="10" y2="14"></line>',

    'minimize-2':
      '<polyline points="4 14 10 14 10 20"></polyline>' +
      '<polyline points="20 10 14 10 14 4"></polyline>' +
      '<line x1="14" y1="10" x2="21" y2="3"></line>' +
      '<line x1="3" y1="21" x2="10" y2="14"></line>',

    'rotate-ccw':
      '<circle class="eca-duotone-fill" cx="12" cy="12" r="5" stroke="none"></circle>' +
      '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>' +
      '<path d="M3 3v5h5"></path>',

    lightbulb:
      '<path class="eca-duotone-fill" d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>' +
      '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path>' +
      '<path d="M9 18h6"></path><path d="M10 22h4"></path>',

    check:
      '<circle class="eca-duotone-fill" cx="12" cy="12" r="9" stroke="none"></circle>' +
      '<polyline points="20 6 9 17 4 12"></polyline>',

    list:
      '<line x1="8" y1="6" x2="21" y2="6"></line>' +
      '<line x1="8" y1="12" x2="21" y2="12"></line>' +
      '<line x1="8" y1="18" x2="21" y2="18"></line>' +
      '<circle class="eca-duotone-fill" cx="4" cy="6" r="1.5" stroke="none"></circle>' +
      '<circle class="eca-duotone-fill" cx="4" cy="12" r="1.5" stroke="none"></circle>' +
      '<circle class="eca-duotone-fill" cx="4" cy="18" r="1.5" stroke="none"></circle>' +
      '<line x1="3" y1="6" x2="3.01" y2="6"></line>' +
      '<line x1="3" y1="12" x2="3.01" y2="12"></line>' +
      '<line x1="3" y1="18" x2="3.01" y2="18"></line>',

    'align-left':
      '<rect class="eca-duotone-fill" x="3" y="5" width="18" height="4" rx="1.5" stroke="none"></rect>' +
      '<line x1="21" y1="6" x2="3" y2="6"></line>' +
      '<line x1="15" y1="12" x2="3" y2="12"></line>' +
      '<line x1="17" y1="18" x2="3" y2="18"></line>',

    'panel-left-close':
      '<rect class="eca-duotone-fill" x="3" y="3" width="6" height="18" rx="1.5" stroke="none"></rect>' +
      '<rect width="18" height="18" x="3" y="3" rx="2"></rect>' +
      '<path d="M9 3v18"></path>' +
      '<path d="m16 15-3-3 3-3"></path>',

    'panel-left-open':
      '<rect class="eca-duotone-fill" x="3" y="3" width="6" height="18" rx="1.5" stroke="none"></rect>' +
      '<rect width="18" height="18" x="3" y="3" rx="2"></rect>' +
      '<path d="M9 3v18"></path>' +
      '<path d="m14 9 3 3-3 3"></path>',

    'folder-kanban':
      '<path class="eca-duotone-fill" d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>' +
      '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path>' +
      '<path d="M8 10v4"></path><path d="M12 10v2"></path><path d="M16 10v6"></path>',

    'layout-grid':
      '<rect class="eca-duotone-fill" width="7" height="7" x="3" y="3" rx="1"></rect>' +
      '<rect width="7" height="7" x="3" y="3" rx="1"></rect>' +
      '<rect width="7" height="7" x="14" y="3" rx="1"></rect>' +
      '<rect class="eca-duotone-fill" width="7" height="7" x="14" y="14" rx="1"></rect>' +
      '<rect width="7" height="7" x="14" y="14" rx="1"></rect>' +
      '<rect width="7" height="7" x="3" y="14" rx="1"></rect>',

    'square-stack':
      '<path class="eca-duotone-fill" d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"></path>' +
      '<path d="M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"></path>' +
      '<path d="M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2"></path>' +
      '<rect class="eca-duotone-fill" width="8" height="8" x="14" y="14" rx="2"></rect>' +
      '<rect width="8" height="8" x="14" y="14" rx="2"></rect>',

    languages:
      '<path class="eca-duotone-fill" d="m5 8 6 6"></path>' +
      '<path d="m4 14 6-6 2-3"></path>' +
      '<path d="M2 5h12"></path>' +
      '<path d="M7 2h1"></path>' +
      '<path d="m22 22-5-10-5 10"></path>' +
      '<path d="M14 18h6"></path>'
  };

  function icon(name, size = 18, extraClass = '') {
    const inner = ICON_PATHS[name] || '';
    const cls = extraClass ? `eca-icon ${extraClass}` : 'eca-icon';
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  ECA.icon = icon;
})(window.ECA);
