(function () {
  const config = {
    apiBaseUrl: 'https://29591d.r36.cpolar.top',
  };
  const apiBase = String(config.apiBaseUrl || '').replace(/\/+$/, '');
  const isStaticHost = /(^|\.)github\.io$/i.test(location.hostname);
  const activeApiBase = isStaticHost ? apiBase : '';

  window.WEDSCENE_CONFIG = config;
  window.WEDSCENE_API_BASE = activeApiBase;

  if (typeof window.fetch !== 'function') return;

  const originalFetch = window.fetch.bind(window);
  window.fetch = function patchedWedSceneFetch(input, init) {
    const options = init ? { ...init } : {};
    let target = input;

    if (activeApiBase) {
      if (typeof input === 'string' && input.startsWith('/api')) {
        target = activeApiBase + input;
      } else if (input instanceof Request) {
        const url = new URL(input.url);
        if (url.origin === location.origin && url.pathname.startsWith('/api')) {
          target = new Request(activeApiBase + url.pathname + url.search, input);
        }
      }
    }

    if (target !== input) {
      options.credentials = options.credentials || 'include';
    }
    return originalFetch(target, options);
  };
}());
