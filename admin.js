(() => {
  const API = '/api/content';

  /* ---------- interface language ---------- */
  const SQ = {
    'Hello Luljeta': 'Përshëndetje Luljeta',
    'Edit your website': 'Përditësoni faqen tuaj',
    'Type your password to add exhibitions, paintings, schools and more.': 'Shkruani fjalëkalimin për të shtuar ekspozita, piktura, shkolla e më shumë.',
    'Password': 'Fjalëkalimi',
    'Remember me on this device': 'Më mbaj mend në këtë pajisje',
    'Enter': 'Hyr',
    'Log out': 'Dil',
    'Add something': 'Shto diçka',
    'Your additions': 'Shtesat tuaja',
    'What would you like to add?': 'Çfarë dëshironi të shtoni?',
    'Choose where it belongs. It goes straight into the right part of the website.': 'Zgjidhni ku bën pjesë. Shkon drejt e në pjesën e duhur të faqes.',
    'Change': 'Ndrysho',
    'How it will look': 'Si do të duket',
    'Save to website': 'Ruaje në faqe',
    'Save changes': 'Ruaj ndryshimet',
    'Cancel': 'Anulo',
    'Saved.': 'U ruajt.',
    "It will appear on the website in about a minute. Refresh the page if you don't see it yet.": 'Do të shfaqet në faqe për rreth një minutë. Rifreskoni faqen nëse nuk e shihni ende.',
    'Add something else': 'Shto diçka tjetër',
    'View on the website ↗': 'Shiko në faqe ↗',
    'Everything you added here. Tap Edit to fix something, or Delete to take it off the website.': 'Gjithçka që keni shtuar këtu. Prekni Ndrysho për të rregulluar diçka, ose Fshij për ta hequr nga faqja.',
    'Keep it': 'Mbaje',
    'Delete': 'Fshij',
    'Edit': 'Ndrysho',
    'Wrong password.': 'Fjalëkalim i gabuar.',
    'Please sign in again.': 'Ju lutem hyni përsëri.',
    'Too many attempts. Wait 15 minutes and try again.': 'Shumë përpjekje. Prisni 15 minuta dhe provoni përsëri.',
    'Could not connect. Check the internet and try again.': 'Nuk u lidh. Kontrolloni internetin dhe provoni përsëri.',
    'Saving…': 'Duke ruajtur…',
    'Please fill in the fields marked in red.': 'Ju lutem plotësoni fushat me të kuqe.',
    'Nothing added yet.': 'Ende asgjë e shtuar.',
    'Things you add will show up here.': 'Gjërat që shtoni do të shfaqen këtu.',
    'Delete “{x}” from the website?': 'Ta fshij “{x}” nga faqja?',
    'Deleted. The website updates in about a minute.': 'U fshi. Faqja përditësohet për rreth një minutë.',
    'Loading…': 'Duke u ngarkuar…',
    // pages and sections
    'Work': 'Vepra', 'Teaching': 'Mësimdhënia', 'About': 'Rreth saj', 'Home': 'Kreu',
    'Exhibitions & events': 'Ekspozita dhe ngjarje', 'Artworks': 'Vepra arti', 'Teaching & career': 'Mësimdhënia dhe karriera', 'About you': 'Rreth saj',
    'Solo exhibition': 'Ekspozitë personale', 'Group exhibition or festival': 'Ekspozitë kolektive ose festival',
    'Project or feature': 'Projekt ose prezantim', 'Press or interview': 'Media ose intervistë',
    'Painting': 'Pikturë', 'Poster': 'Poster', 'Mask or relief': 'Maskë ose reliev',
    'New school or teaching job': 'Shkollë e re ose punë mësimdhënieje', 'Award or honour': 'Çmim ose nderim', 'Education': 'Arsimim',
    'Your own exhibition': 'Ekspozita juaj personale', 'Shows, biennials, fairs with other artists': 'Ekspozita, bienale, panaire me artistë të tjerë',
    'A bigger story, with a photo and a few lines': 'Një histori më e gjatë, me foto dhe disa rreshta',
    'An article, TV or radio piece about you': 'Artikull, emision televiziv ose radio për ju',
    'A new painting, with its photo': 'Një pikturë e re, me foton e saj', 'A poster design, with its photo': 'Një dizajn posteri, me foton e tij',
    'A mask or relief work, with its photo': 'Një maskë ose reliev, me foton e tij',
    'A school, university or course you teach at': 'Një shkollë, universitet ose kurs ku jepni mësim',
    'A prize, title, jury or other recognition': 'Një çmim, titull, juri ose mirënjohje tjetër', 'A degree or study programme': 'Një diplomë ose program studimi',
    'Solo exhibitions': 'Ekspozita personale', 'Group exhibitions': 'Ekspozita kolektive', 'Projects': 'Projekte', 'In the press': 'Në media',
    'Paintings': 'Piktura', 'Posters': 'Postera', 'Masks & reliefs': 'Maska dhe reliev', 'Teaching CV': 'CV e mësimdhënies', 'Honours': 'Nderime',
    'Appears in': 'Shfaqet te',
    // fields
    'Year': 'Viti', 'Month': 'Muaji', 'optional': 'opsionale', 'English': 'Anglisht', 'Albanian': 'Shqip',
    'Link': 'Lidhja', 'Photo': 'Foto', 'Description': 'Përshkrimi',
    'Write it in English, Albanian or both. If you fill only one, it is used in both languages.': 'Shkruajeni në anglisht, shqip ose në të dyja. Nëse plotësoni vetëm njërën, përdoret për të dyja gjuhët.',
    'A web address for more information, e.g. an article or Instagram post.': 'Një adresë interneti për më shumë informacion, p.sh. një artikull ose postim në Instagram.',
    'Tap to choose a photo': 'Prekni për të zgjedhur një foto', 'or drag it here': 'ose tërhiqeni këtu', 'Replace photo': 'Zëvendëso foton', 'Remove photo': 'Hiqe foton',
    'Preparing photo…': 'Duke përgatitur foton…', 'That file is not a photo.': 'Ky skedar nuk është foto.',
    'Also show on the Home page': 'Shfaqe edhe në faqen kryesore', 'In the “Recent exhibitions and projects” list.': 'Në listën “Ekspozitat dhe projektet më të fundit”.',
    'I still teach here': 'Ende jap mësim këtu', 'Also shows it at the top of the Teaching page, under “Now”.': 'E shfaq edhe në krye të faqes Mësimdhënia, te “Tani”.',
    'Needed': 'E nevojshme',
    // field labels by category
    'Title of the exhibition': 'Titulli i ekspozitës', 'Name of the exhibition or festival': 'Emri i ekspozitës ose festivalit',
    'Title': 'Titulli', 'Headline': 'Titulli i artikullit', 'Role': 'Roli', 'Degree': 'Diploma', 'Name of the award': 'Çmimi ose nderimi',
    'Place, date and curator': 'Vendi, data dhe kuratori', 'Place, date, your role': 'Vendi, data, roli juaj',
    'Short label': 'Etiketë e shkurtër', 'Publication or channel': 'Botimi ose kanali', 'Size · technique · year': 'Përmasat · teknika · viti',
    'School and details': 'Shkolla dhe detajet', 'What you teach': 'Çfarë jepni mësim', 'Who gave it, where, when': 'Kush e dha, ku, kur', 'School or university': 'Shkolla ose universiteti',
    'Use “2026–now” if it is still going on.': 'Përdorni “2026–now” nëse vazhdon ende.',
    'Shown above the title, e.g. “Festival” or “Feature”.': 'Shfaqet mbi titull, p.sh. “Festival” ose “Prezantim”.',
    'Untitled': 'Pa titull',
  };
  let lang = 'en';
  try { lang = localStorage.getItem('lang') || (/^sq\b/i.test(navigator.language || '') ? 'sq' : 'en'); } catch (e) {}
  const t = (s) => (lang === 'sq' && SQ[s]) || s;
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) {}
    document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    renderCats();
    if (current) { const vals = readForm(); renderForm(current, vals); }
    renderList();
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  /* ---------- categories: where each thing goes on the site ---------- */
  const CATS = [
    { group: 'Exhibitions & events', items: [
      { type: 'solo', name: 'Solo exhibition', desc: 'Your own exhibition', page: 'Work', section: 'Solo exhibitions', view: 'work', kind: 'cv', home: true },
      { type: 'group', name: 'Group exhibition or festival', desc: 'Shows, biennials, fairs with other artists', page: 'Work', section: 'Group exhibitions', view: 'work', kind: 'cv', home: false },
      { type: 'project', name: 'Project or feature', desc: 'A bigger story, with a photo and a few lines', page: 'Work', section: 'Projects', view: 'work', kind: 'project', home: true },
      { type: 'press', name: 'Press or interview', desc: 'An article, TV or radio piece about you', page: 'Work', section: 'In the press', view: 'work', kind: 'cv', home: false },
    ]},
    { group: 'Artworks', items: [
      { type: 'painting', name: 'Painting', desc: 'A new painting, with its photo', page: 'Work', section: 'Paintings', view: 'work', kind: 'art' },
      { type: 'poster', name: 'Poster', desc: 'A poster design, with its photo', page: 'Work', section: 'Posters', view: 'work', kind: 'art' },
      { type: 'mask', name: 'Mask or relief', desc: 'A mask or relief work, with its photo', page: 'Work', section: 'Masks & reliefs', view: 'work', kind: 'art' },
    ]},
    { group: 'Teaching & career', items: [
      { type: 'teaching', name: 'New school or teaching job', desc: 'A school, university or course you teach at', page: 'Teaching', section: 'Teaching CV', view: 'teaching', kind: 'cv' },
    ]},
    { group: 'About you', items: [
      { type: 'honour', name: 'Award or honour', desc: 'A prize, title, jury or other recognition', page: 'About', section: 'Honours', view: 'about', kind: 'cv', home: false },
      { type: 'education', name: 'Education', desc: 'A degree or study programme', page: 'About', section: 'Education', view: 'about', kind: 'cv' },
    ]},
  ];
  const CAT = Object.fromEntries(CATS.flatMap(g => g.items).map(c => [c.type, c]));

  // Which fields each category asks for. `need` = required.
  const FORMS = {
    solo:      { year: 1, month: 1, title: ['Title of the exhibition', 1, 'Soil of Lule'], details: ['Place, date and curator', 0, 'Emerson Hall, Harvard University, Boston, 25 October 2025. Curator: …', 1], link: 1, home: 1 },
    group:     { year: 1, month: 1, title: ['Name of the exhibition or festival', 1, 'Art Quake 17'], details: ['Place, date, your role', 0, 'Niğde Art Gallery, Turkey, 11–19 April 2026', 1], link: 1, home: 1 },
    project:   { photo: 0, year: 1, month: 1, kicker: 1, title: ['Title', 1, 'Hani Fest 2026'], text: ['Description', 0, 'A few sentences about it.'], link: 1, home: 1 },
    press:     { year: 1, month: 1, title: ['Headline', 1, ''], details: ['Publication or channel', 0, 'Portalb.mk'], link: 1, home: 1 },
    painting:  { photo: 1, title: ['Title', 1, 'Iced Spirits'], details: ['Size · technique · year', 0, '100 × 80 cm · mixed media · 2026'] },
    poster:    { photo: 1, title: ['Title', 1, 'The Act of Dialogue'], details: ['Size · technique · year', 0, 'Poster · 70 × 100 cm · 2026'] },
    mask:      { photo: 1, title: ['Title', 0, ''], details: ['Size · technique · year', 0, 'Mask series · mixed media'] },
    teaching:  { year: 2, title: ['Role', 1, 'Art teacher'], details: ['School and details', 1, '“Ismail Qemali” school, Prishtina. Grades 6–9', 1], text: ['What you teach', 0, 'Visual arts, theory and practice.'], now: 1 },
    honour:    { year: 1, month: 1, title: ['Name of the award', 1, 'First place, …'], details: ['Who gave it, where, when', 0, '', 1], link: 1, home: 1 },
    education: { year: 2, title: ['Degree', 1, 'Master in …'], details: ['School or university', 0, 'Faculty of Arts, University of Prishtina'] },
  };

  /* ---------- helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
    return el;
  };
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const MUAJT = ['Janar','Shkurt','Mars','Prill','Maj','Qershor','Korrik','Gusht','Shtator','Tetor','Nëntor','Dhjetor'];
  const pick = (o) => (o && (lang === 'sq' ? (o.sq || o.en) : (o.en || o.sq))) || '';
  let toastTimer;
  function toast(msg) { const el = $('toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => el.hidden = true, 3500); }

  /* ---------- login ---------- */
  // The server sets an HttpOnly cookie, so the password is never stored in the browser.
  async function api(body) {
    const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      if (body.action === 'login') throw new Error(t('Wrong password.'));
      showLogin(); $('login-err').textContent = t('Please sign in again.');
      throw new Error(t('Please sign in again.'));
    }
    if (res.status === 429) throw new Error(t('Too many attempts. Wait 15 minutes and try again.'));
    if (!res.ok) throw new Error(data.error || t('Could not connect. Check the internet and try again.'));
    return data;
  }

  $('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('login-btn'); const err = $('login-err');
    err.textContent = '';
    if (!$('pw').value) return;
    btn.disabled = true;
    try {
      await api({ action: 'login', password: $('pw').value, remember: $('remember').checked });
      $('pw').value = '';
      enter();
    } catch (x) {
      err.textContent = x instanceof TypeError ? t('Could not connect. Check the internet and try again.') : x.message;
    } finally { btn.disabled = false; }
  });
  function showLogin() {
    $('app').hidden = true; $('login-view').hidden = false; $('pw').value = '';
  }
  async function logout() {
    try { await api({ action: 'logout' }); showLogin(); $('login-err').textContent = ''; }
    catch (x) { toast(t('Could not connect. Check the internet and try again.')); }
  }
  $('logout').addEventListener('click', logout);

  function enter() {
    $('login-view').hidden = true; $('app').hidden = false;
    loadEntries();
    showTab('add');
  }

  /* ---------- tabs and steps ---------- */
  function showTab(which) {
    $('tab-add').setAttribute('aria-selected', which === 'add');
    $('tab-list').setAttribute('aria-selected', which === 'list');
    $('list').hidden = which !== 'list';
    if (which === 'add') showStep('pick'); else { $('pick').hidden = $('edit').hidden = $('saved').hidden = true; renderList(); }
    window.scrollTo(0, 0);
  }
  function showStep(step) {
    for (const s of ['pick', 'edit', 'saved']) $(s).hidden = s !== step;
    $('list').hidden = true;
    if (step === 'pick') { current = null; editing = null; }
    window.scrollTo(0, 0);
  }
  $('tab-add').addEventListener('click', () => showTab('add'));
  $('tab-list').addEventListener('click', () => showTab('list'));
  $('change').addEventListener('click', () => showStep('pick'));
  $('cancel').addEventListener('click', () => editing ? showTab('list') : showStep('pick'));
  $('another').addEventListener('click', () => showStep('pick'));

  /* ---------- step 1: categories ---------- */
  function renderCats() {
    const box = $('cats'); box.replaceChildren();
    for (const g of CATS) {
      box.append(h('div', { class: 'group' },
        h('span', { class: 'label', text: t(g.group) }),
        h('div', { class: 'cats' }, g.items.map(c =>
          h('button', { type: 'button', class: 'cat', onclick: () => openForm(c.type) },
            h('span', { class: 't', text: t(c.name) }),
            h('span', { class: 'd', text: t(c.desc) }),
            h('span', { class: 'label', style: 'margin-top: 6px', text: `${t(c.page)} → ${t(c.section)}` }))))));
    }
  }

  /* ---------- step 2: the form ---------- */
  let current = null;   // category type being edited
  let editing = null;   // existing entry, when editing
  let photo = null;     // { data, width, height, url } new photo
  let removePhoto = false;

  function openForm(type, entry) {
    current = type; editing = entry || null; photo = null; removePhoto = false;
    const vals = entry ? {
      year: entry.year, month: entry.month, link: entry.link, home: entry.home, now: entry.now,
      title_en: entry.title.en, title_sq: entry.title.sq, details_en: entry.details.en, details_sq: entry.details.sq,
      text_en: entry.text.en, text_sq: entry.text.sq,
    } : { home: !!CAT[type].home, now: type === 'teaching' };
    renderForm(type, vals);
    $('status').textContent = ''; $('status').className = 'status';
    showStep('edit');
  }

  function bilingual(key, label, need, placeholder, multiline) {
    const mk = (l) => {
      const attrs = { id: `f-${key}-${l}`, name: `${key}_${l}`, placeholder: l === 'en' ? placeholder : '', lang: l, autocomplete: 'off', oninput: preview };
      return h('div', {}, h('span', { class: 'lang-tag', text: t(l === 'en' ? 'English' : 'Albanian') }),
        multiline ? h('textarea', attrs) : h('input', { type: 'text', ...attrs }));
    };
    return h('div', { class: 'field', 'data-key': key, 'data-need': need ? '1' : null },
      h('span', { class: 'flabel' }, t(label), need ? null : h('span', { class: 'opt', text: `(${t('optional')})` })),
      h('div', { class: 'bi' }, mk('en'), mk('sq')));
  }

  function renderForm(type, vals = {}) {
    const c = CAT[type], f = FORMS[type];
    $('where-title').textContent = t(c.name);
    $('where-path').textContent = `${t('Appears in')}: ${t(c.page)} → ${t(c.section)}`;
    $('save').textContent = t(editing ? 'Save changes' : 'Save to website');
    const box = $('fields'); box.replaceChildren();

    if ('photo' in f) {
      const field = h('div', { class: 'field', 'data-key': 'photo', 'data-need': f.photo ? '1' : null },
        h('span', { class: 'flabel' }, t('Photo'), f.photo ? null : h('span', { class: 'opt', text: `(${t('optional')})` })),
        h('div', { id: 'photo-box' }));
      box.append(field);
    }
    if (f.year) {
      const months = h('select', { id: 'f-month', name: 'month', onchange: preview },
        h('option', { value: '', text: '—' }), MONTHS.map((m, i) => h('option', { value: String(i + 1).padStart(2, '0'), text: lang === 'sq' ? MUAJT[i] : m })));
      box.append(h('div', { class: f.month ? 'row' : '' },
        h('div', { class: 'field', 'data-key': 'year', 'data-need': '1' },
          h('label', { for: 'f-year', text: t('Year') }),
          h('input', { type: 'text', id: 'f-year', name: 'year', inputmode: f.year === 2 ? 'text' : 'numeric', placeholder: f.year === 2 ? '2026–now' : String(new Date().getFullYear()), autocomplete: 'off', oninput: preview }),
          f.year === 2 ? h('p', { class: 'hint', text: t('Use “2026–now” if it is still going on.') }) : null),
        f.month ? h('div', { class: 'field' }, h('label', { for: 'f-month' }, t('Month'), h('span', { class: 'opt', text: `(${t('optional')})` })), months) : null));
    }
    if (f.kicker) box.append(bilingual('details', 'Short label', 0, 'Festival'));
    if (f.title) box.append(bilingual('title', f.title[0], f.title[1], f.title[2]));
    if (f.details) box.append(bilingual('details', f.details[0], f.details[1], f.details[2], f.details[3]));
    if (f.text) box.append(bilingual('text', f.text[0], f.text[1], f.text[2], true));
    box.append(h('p', { class: 'hint', style: 'margin-top: -12px', text: t('Write it in English, Albanian or both. If you fill only one, it is used in both languages.') }));
    if (f.link) box.append(h('div', { class: 'field', 'data-key': 'link' },
      h('label', { for: 'f-link' }, t('Link'), h('span', { class: 'opt', text: `(${t('optional')})` })),
      h('input', { type: 'url', id: 'f-link', name: 'link', inputmode: 'url', placeholder: 'https://', autocomplete: 'off' }),
      h('p', { class: 'hint', text: t('A web address for more information, e.g. an article or Instagram post.') })));
    if (f.home) box.append(toggleEl('home', 'Also show on the Home page', 'In the “Recent exhibitions and projects” list.'));
    if (f.now) box.append(toggleEl('now', 'I still teach here', 'Also shows it at the top of the Teaching page, under “Now”.'));

    // fill values
    const form = $('entry-form');
    for (const [k, v] of Object.entries(vals)) {
      const el = form.elements[k]; if (!el) continue;
      if (el.type === 'checkbox') el.checked = !!v; else el.value = v || '';
    }
    renderPhoto();
    preview();
  }
  function toggleEl(name, title, sub) {
    return h('label', { class: 'toggle' },
      h('input', { type: 'checkbox', name, id: `f-${name}` }), h('span', { class: 'sw' }),
      h('span', { class: 'tx' }, h('b', { text: t(title) }), h('span', { text: t(sub) })));
  }

  function renderPhoto() {
    const box = $('photo-box'); if (!box) return;
    box.replaceChildren();
    const url = photo ? photo.url : (!removePhoto && editing && editing.image ? '/' + editing.image : '');
    const input = h('input', { type: 'file', accept: 'image/*', 'aria-label': t('Photo'), onchange: (e) => e.target.files[0] && takePhoto(e.target.files[0]) });
    if (url) {
      const replace = h('label', { class: 'btn small', style: 'position: relative; overflow: hidden' }, t('Replace photo'), input);
      input.style.cssText = 'position:absolute; inset:0; opacity:0; cursor:pointer';
      box.append(h('div', { class: 'photo-preview' }, h('img', { src: url, alt: '' }),
        h('div', { style: 'display:flex; gap:8px; flex-wrap:wrap' }, replace,
          h('button', { type: 'button', class: 'btn small quiet', onclick: () => { photo = null; removePhoto = true; renderPhoto(); preview(); }, text: t('Remove photo') }))));
    } else {
      const drop = h('div', { class: 'drop' }, h('span', { class: 'big', text: t('Tap to choose a photo') }), h('span', { class: 'hint', text: t('or drag it here') }), input);
      drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
      drop.addEventListener('dragleave', () => drop.classList.remove('over'));
      drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); const file = e.dataTransfer.files[0]; if (file) takePhoto(file); });
      box.append(drop);
    }
  }

  // Shrink the photo in the browser so uploads are quick even from a phone.
  async function takePhoto(file) {
    if (!/^image\//.test(file.type) && !/\.(jpe?g|png|webp|heic|heif|gif)$/i.test(file.name)) { toast(t('That file is not a photo.')); return; }
    $('status').textContent = t('Preparing photo…'); $('status').className = 'status';
    try {
      const url = URL.createObjectURL(file);
      const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = bad; i.src = url; });
      const max = 1800, scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * scale), hh = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = hh;
      const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, hh); ctx.drawImage(img, 0, 0, w, hh);
      URL.revokeObjectURL(url);
      const data = canvas.toDataURL('image/jpeg', 0.86);
      photo = { data, width: w, height: hh, url: data };
      removePhoto = false;
      $('status').textContent = '';
      renderPhoto(); preview();
      const field = document.querySelector('[data-key="photo"]'); field && field.classList.remove('invalid');
    } catch (e) {
      $('status').textContent = t('That file is not a photo.'); $('status').className = 'status bad';
    }
  }

  function readForm() {
    const form = $('entry-form');
    const v = (n) => (form.elements[n] ? (form.elements[n].type === 'checkbox' ? form.elements[n].checked : form.elements[n].value) : '');
    return {
      year: v('year'), month: v('month'), link: v('link'), home: v('home'), now: v('now'),
      title_en: v('title_en'), title_sq: v('title_sq'), details_en: v('details_en'), details_sq: v('details_sq'), text_en: v('text_en'), text_sq: v('text_sq'),
    };
  }
  function toEntry(f) {
    return {
      id: editing ? editing.id : undefined, type: current,
      year: f.year.trim(), month: f.month, link: f.link.trim(), home: !!f.home, now: !!f.now,
      title: { en: f.title_en.trim(), sq: f.title_sq.trim() },
      details: { en: f.details_en.trim(), sq: f.details_sq.trim() },
      text: { en: f.text_en.trim(), sq: f.text_sq.trim() },
    };
  }

  function preview() {
    if (!current) return;
    const e = toEntry(readForm()), c = CAT[current], box = $('preview');
    box.replaceChildren();
    const title = pick(e.title), details = pick(e.details);
    if (c.kind === 'cv') {
      box.append(h('div', { class: 'pv-cv' }, h('span', { class: 'y', text: e.year || '—' }),
        h('div', {}, h('span', { text: title || '…' }), details ? h('span', { class: 's', text: details }) : null)));
    } else {
      const src = photo ? photo.url : (!removePhoto && editing && editing.image ? '/' + editing.image : '');
      box.append(h('div', { class: 'pv-art', style: c.kind === 'project' ? 'max-width: 420px' : '' },
        src ? h('img', { src, alt: '', style: c.kind === 'project' ? 'filter: grayscale(1); max-width: 240px' : '' }) : (c.kind === 'art' ? h('div', { class: 'ph', text: t('Photo') }) : null),
        c.kind === 'project'
          ? h('div', {}, h('span', { class: 'label', text: [e.month ? (lang === 'sq' ? MUAJT : MONTHS)[+e.month - 1] + ' ' : '', e.year, details ? ' · ' + details : ''].join('') }),
              h('div', { style: 'font-size: 22px; font-style: italic; margin: 4px 0 8px', text: title || '…' }), h('div', { style: 'color: var(--graphite); font-size: 15px', text: pick(e.text) }))
          : h('div', {}, title ? h('em', { text: title }) : null, title ? h('br') : null, h('span', { class: 'label', text: details }))));
    }
  }

  $('entry-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const f = readForm(), entry = toEntry(f), spec = FORMS[current];
    // check required fields
    let ok = true;
    document.querySelectorAll('#fields .field').forEach(el => el.classList.remove('invalid'));
    const mark = (key) => { const el = document.querySelector(`#fields .field[data-key="${key}"]`); if (el) el.classList.add('invalid'); ok = false; };
    if (spec.year && !entry.year) mark('year');
    if (spec.title && spec.title[1] && !entry.title.en && !entry.title.sq) mark('title');
    if (spec.details && spec.details[1] && !entry.details.en && !entry.details.sq) mark('details');
    if (spec.photo && !photo && !(editing && editing.image && !removePhoto)) mark('photo');
    if (entry.link && !/^https?:\/\//i.test(entry.link)) entry.link = 'https://' + entry.link;
    if (!ok) {
      $('status').textContent = t('Please fill in the fields marked in red.'); $('status').className = 'status bad';
      const first = document.querySelector('#fields .field.invalid'); first && first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const btn = $('save'); btn.disabled = true;
    $('status').replaceChildren(h('span', { class: 'spin' }), ' ', t('Saving…')); $('status').className = 'status';
    try {
      const res = await api({ action: 'save', entry, image: photo ? { data: photo.data, width: photo.width, height: photo.height } : null, removeImage: removePhoto });
      entries = res.entries; updateCount();
      $('view-site').href = '/#' + CAT[current].view;
      showStep('saved');
    } catch (x) {
      $('status').textContent = x instanceof TypeError ? t('Could not connect. Check the internet and try again.') : x.message;
      $('status').className = 'status bad';
    } finally { btn.disabled = false; }
  });

  /* ---------- list of additions ---------- */
  let entries = null;
  async function loadEntries() {
    try {
      const res = await fetch(API, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || res.status);
      entries = data.entries || [];
    } catch (e) { entries = entries || []; }
    updateCount(); renderList();
  }
  function updateCount() { $('count').textContent = entries && entries.length ? `(${entries.length})` : ''; }

  function renderList() {
    const box = $('list-body'); if (!box) return;
    box.replaceChildren();
    if (!entries) { box.append(h('p', { class: 'empty', text: t('Loading…') })); return; }
    if (!entries.length) {
      box.append(h('div', { class: 'empty' }, h('span', { class: 'note', text: t('Nothing added yet.') }), t('Things you add will show up here.')));
      return;
    }
    for (const g of CATS) for (const c of g.items) {
      const mine = entries.filter(e => e.type === c.type).sort((a, b) => (b.created || '').localeCompare(a.created || ''));
      if (!mine.length) continue;
      box.append(h('div', { class: 'list-group' },
        h('span', { class: 'label', text: `${t(c.page)} → ${t(c.section)}` }),
        mine.map(e => h('div', { class: 'item' },
          e.image ? h('img', { class: 'thumb', src: '/' + e.image, alt: '', loading: 'lazy' }) : h('span', { class: 'thumb y', text: e.year || '—' }),
          h('div', {}, h('div', { class: 'tt', text: pick(e.title) || t('Untitled') }), pick(e.details) ? h('div', { class: 'ss', text: pick(e.details) }) : null),
          h('div', { class: 'ia' },
            h('button', { type: 'button', class: 'btn small', onclick: () => { openForm(e.type, e); $('tab-add').setAttribute('aria-selected', 'true'); $('tab-list').setAttribute('aria-selected', 'false'); }, text: t('Edit') }),
            h('button', { type: 'button', class: 'btn small quiet danger', onclick: () => remove(e), text: t('Delete') }))))));
    }
  }

  async function remove(e) {
    const dlg = $('confirm');
    $('confirm-text').textContent = t('Delete “{x}” from the website?').replace('{x}', pick(e.title) || pick(e.details) || t('Untitled'));
    const yes = await new Promise(ok => {
      const done = (v) => { dlg.close(); ok(v); };
      $('confirm-yes').onclick = () => done(true);
      $('confirm-no').onclick = () => done(false);
      dlg.oncancel = () => ok(false);
      dlg.showModal();
    });
    if (!yes) return;
    try {
      const res = await api({ action: 'delete', id: e.id });
      entries = res.entries; updateCount(); renderList();
      toast(t('Deleted. The website updates in about a minute.'));
    } catch (x) { toast(x instanceof TypeError ? t('Could not connect. Check the internet and try again.') : x.message); }
  }

  /* ---------- start ---------- */
  applyLang(lang);
  (async () => {
    // Earlier versions kept the password in the browser: sign in with it once, then erase it.
    try {
      const old = localStorage.getItem('adminpw') || sessionStorage.getItem('adminpw');
      const remember = !!localStorage.getItem('adminpw');
      localStorage.removeItem('adminpw'); sessionStorage.removeItem('adminpw');
      if (old) await api({ action: 'login', password: old, remember });
    } catch (e) {}
    try {
      const res = await fetch(API, { cache: 'no-store' });
      if (res.ok) enter();
    } catch (e) {}
  })();
})();
