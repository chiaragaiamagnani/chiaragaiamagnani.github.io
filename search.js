const siteIndex = [{"title": "Home Page", "href": "index.html", "text": "About Me I am a postdoctoral researcher in Milan (Italy) at the Bocconi Institute for Data Science and Analytics BIDSA working with Botond Szabo . Previously, I was a PhD Student in Statistics at University of Milano-Bicocca, under the supervision of Aldo Solari . My curriculum vitae is available here . Awards 2023: Student Award ICSDS 2023, Lisbon, Portugal 2022: Poster Award MCP 2022, Bremen, Germany Research interest Bayesian Multiple Testing; Conformal Inference; Distribution-Free Inference; Multiple Testing; Outlier Detection; Selective Inference; Uncertainty Quantification. Contacts Email: chiara.magnani@unibocconi.it Address: Bocconi Institute for Data Science and Analytics (BIDSA) Via Guglielmo Röntgen,1, 20136 Milan, Italy Office: 4.a2.07"}, {"title": "Research", "href": "research.html", "text": "Ongoing Projects Magnani, C.G. and B. Szabo (2026+). On Variational Bayes for Multiple Testing. Publications Magnani, C. G. , Sesia, M. and A. Solari (2026). Collective Outlier Detection and Enumeration with Conformalized Closed Testing. Journal of the American Statistical Association , 1-12. Magnani, C. G. (2026). Distribution-free Outlier Detection. PhD Thesis. Magnani, C. G., Sesia, M., and A. Solari (2024). Collective outlier detection and enumeration with conformalized closed testing. In Proceedings of Machine Learning Research, 230:539-539. (abstract) Magnani, C.G. and A. Solari (2021). Hommel BH: an adaptive Benjamini-Hochberg procedure using Hommel’s estimator for the number of true hypotheses. In Book of Short Papers of the Italian Statistical Society 2021."}, {"title": "Talks", "href": "talks.html", "text": "Invited Talks [2026] 20th International Joint Conference on Computational and Financial Econometrics and Computational and Methodological Statistics (CMStatistics), Berlin, Germany (December) [2026] 19th conference of the International Federation of Classification Societies (IFCS), Milan, Italy (July) [2026] 25th European Young Statistician Meeting (EYSM), Vilnius, Lithuania (July) [2026] 5th Regional Statistics Conference (ISI), Valletta, Malta (June) [2025] 2025 IMS International Conference on Statistics and Data Science (ICSDS), Seville, Spain (December) [2025] SIS 2025 Statistics for Innovation, Genoa, Italy (June) [2024] 2024 IMS International Conference on Statistics and Data Science (ICSDS), Nice, France (December) Contributed Talks [2023] 2023 IMS International Conference on Statistics and Data Science (ICSDS), Lisbon, Portugal (December) [2021] 50th Scientific meeting of the Italian Statistical Society, online (June) Posters [2024] 13th Symposium on Conformal and Probabilistic Prediction with Applications (COPA), Milan, Italy (September) [2024] Statistics Empowering Data Science (SEEDS), Los Angeles, California, USA (January) [2022] 12th International Conference on Multiple Comparison Procedures (MCP), Bremen, Germany (August)"}, {"title": "Teaching", "href": "teaching.html", "text": "[Spring 2027] Lecturer for the elective M.Sc. course Time series Analysis of Economi-Financial Data (20236), Department of Decision Sciences, Bocconi University [Fall 2022] Tutor for the course Statistics I at the Department of Economics, Management and Statistics, University of Milano-Bicocca - B.Sc. in Statistical Sciences [Spring 2022] Tutor for the course Exploratory multivariate statistical analysis at the Department of Economics, Management and Statistics, University of Milano-Bicocca - B.Sc. in Statistical Sciences [Fall 2019] Tutor for the course Statistics I at the Department of Economics, Management and Statistics, University of Milano-Bicocca - B.Sc. in Statistical Sciences"}];
const openSearch = document.querySelector('#open-search');
const panel = document.querySelector('#site-search');
const query = document.querySelector('#query');
const results = document.querySelector('#results');
const status = document.querySelector('#search-status');
if (typeof panel.showModal === 'function') {
  openSearch.hidden = false;
  openSearch.addEventListener('click', () => { panel.showModal(); query.focus(); });
  document.querySelector('#close-search').addEventListener('click', () => panel.close());
  query.addEventListener('input', () => {
    const terms = query.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    results.replaceChildren();
    if (!terms.length) {status.textContent = ''; return;}
    const matches = siteIndex.filter(({title,text}) => terms.every(term => (title+' '+text).toLocaleLowerCase().includes(term)));
    status.textContent = matches.length ? (matches.length + (matches.length === 1 ? ' page found' : ' pages found')) : 'No matching pages';
    for (const match of matches) {
      const row = document.createElement('li');
      const link = document.createElement('a');
      link.href = match.href;
      link.textContent = match.title;
      row.append(link);
      results.append(row);
    }
  });
}

(() => {
  const top = document.querySelector('.top');
  const nav = top && top.querySelector('nav');
  if (!nav) return;

  const mobile = window.matchMedia('(max-width: 700px)');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'mobile-menu-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
  nav.id = nav.id || 'main-navigation';
  toggle.setAttribute('aria-controls', nav.id);
  toggle.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 5.5h18M3 12h18M3 18.5h18"/></svg>';
  top.insertBefore(toggle, nav);
  top.classList.add('menu-ready');

  function setOpen(open, returnFocus = false) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => {
    if (mobile.matches) setOpen(!nav.classList.contains('is-open'));
  });
  document.addEventListener('click', event => {
    if (mobile.matches && nav.classList.contains('is-open') && !top.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && nav.classList.contains('is-open') && !document.querySelector('#site-search').open) {
      setOpen(false, true);
    }
  });
  if (typeof mobile.addEventListener === 'function') mobile.addEventListener('change', () => setOpen(false));
})();
