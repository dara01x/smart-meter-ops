import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mzpnehnsscveljagzopr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_apI1S6mn-ykFMLt6s8cbjg_bfHlizmk';
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
const BUCKET = 'installation-photos';

/* ---------- Words (English / Arabic) ---------- */
const T = {
  en: {
    title: 'Smart Meter Installations', signIn: 'Sign in', email: 'Email', password: 'Password', signOut: 'Sign out',
    badLogin: 'Wrong email or password.', noProfile: 'This account has no role yet. Ask the administrator.',
    newInst: 'New installation', myRecords: 'My records', records: 'Records', lists: 'Lists',
    team: 'Installation team', taskId: 'Installation No.', account: 'Customer account number', cname: 'Customer name',
    area: 'Location / Area', feeder: 'Feeder', transformer: 'Transformer', mtype: 'Meter type',
    single_phase: 'Single phase', three_phase: 'Three phase', ct: 'CT meter',
    oldSerial: 'Old meter serial number', oldReading: 'Old meter final reading (kWh)',
    newSerial: 'New meter serial number', newReading: 'New meter initial reading (kWh)',
    gps: 'GPS location', getGps: 'Get location', gpsWait: 'Getting location...', gpsOk: 'Accuracy',
    photos: 'Photos', pOld: 'Old meter photo', pNew: 'New meter photo', pFinal: 'Final installation photo', pSealBottom: 'Bottom seal photo', pSealTop: 'Top seal photo', pCoupon: 'Coupon photo',
    takePhoto: 'Take photo', retake: 'Change', notes: 'Notes or problems', submit: 'Submit installation',
    sending: 'Sending...', sent: 'Saved. Thank you.', sentNo: 'Saved as {no}. Thank you.', select: 'Choose...', optional: 'optional',
    required: 'Please fill in', needGps: 'Please get the GPS location.', needPhoto: 'Please add the photo',
    dupSerial: 'This new meter serial number is already registered.', failed: 'Could not send. Check the internet and try again.',
    status: 'Status', pending: 'Pending', approved: 'Approved', returned: 'Returned',
    empty: 'Nothing here yet.', search: 'Search...', all: 'All', exportCsv: 'Export to Excel',
    editDetails: 'Edit details', save: 'Save', cancel: 'Cancel', saved: 'Saved.', approve: 'Approve', returnIt: 'Return', reason: 'Reason / note', close: 'Close', when: 'Date',
    by: 'Submitted by', reviewNote: 'Review note', addValue: 'Add', feeders: 'Feeders', transformers: 'Transformers', teams: 'Teams',
    newValue: 'New value', lang: 'عربي', loading: 'Loading...', ofLabel: 'of', needReason: 'Please write the reason for returning.',
    lat: 'Latitude', lng: 'Longitude',
    createAccount: 'Create account', haveAccount: 'I already have an account', noAccount: 'New here? Create an account', fullName: 'Full name', teamCode: 'Team code',
    signUp: 'Create account', wrongCode: 'Wrong team code, or details already used. Check and try again.', emailUsed: 'This email already has an account. Sign in instead.',
    checkEmail: 'Account created. Check your email to confirm it, then sign in.', passShort: 'The password must have at least 8 characters.', fillAll: 'Please fill in every box.'
  },
  ar: {
    title: 'تركيب العدادات الذكية', signIn: 'تسجيل الدخول', email: 'البريد الإلكتروني', password: 'كلمة المرور', signOut: 'خروج',
    badLogin: 'البريد أو كلمة المرور غير صحيحة.', noProfile: 'هذا الحساب بلا صلاحية بعد. راجع المسؤول.',
    newInst: 'تركيب جديد', myRecords: 'سجلاتي', records: 'السجلات', lists: 'القوائم',
    team: 'فريق التركيب', taskId: 'رقم التركيب', account: 'رقم حساب المشترك', cname: 'اسم المشترك',
    area: 'الموقع / المنطقة', feeder: 'المغذي', transformer: 'المحولة', mtype: 'نوع العداد',
    single_phase: 'أحادي الطور', three_phase: 'ثلاثي الطور', ct: 'عداد CT',
    oldSerial: 'الرقم التسلسلي للعداد القديم', oldReading: 'آخر قراءة للعداد القديم (ك.و.س)',
    newSerial: 'الرقم التسلسلي للعداد الجديد', newReading: 'القراءة الأولى للعداد الجديد (ك.و.س)',
    gps: 'موقع GPS', getGps: 'تحديد الموقع', gpsWait: 'جارٍ تحديد الموقع...', gpsOk: 'الدقة',
    photos: 'الصور', pOld: 'صورة العداد القديم', pNew: 'صورة العداد الجديد', pFinal: 'صورة التركيب النهائي', pSealBottom: 'صورة رقم الختم السفلي', pSealTop: 'صورة رقم الختم العلوي', pCoupon: 'صورة رقم القسيمة',
    takePhoto: 'التقاط صورة', retake: 'تغيير', notes: 'ملاحظات أو مشاكل', submit: 'إرسال التركيب',
    sending: 'جارٍ الإرسال...', sent: 'تم الحفظ. شكراً.', sentNo: 'تم الحفظ برقم {no}. شكراً.', select: 'اختر...', optional: 'اختياري',
    required: 'يرجى ملء', needGps: 'يرجى تحديد موقع GPS.', needPhoto: 'يرجى إضافة',
    dupSerial: 'الرقم التسلسلي للعداد الجديد مسجل مسبقاً.', failed: 'تعذر الإرسال. تحقق من الإنترنت وحاول مرة أخرى.',
    status: 'الحالة', pending: 'قيد المراجعة', approved: 'مقبول', returned: 'معاد',
    empty: 'لا يوجد شيء بعد.', search: 'بحث...', all: 'الكل', exportCsv: 'تصدير إلى Excel',
    editDetails: 'تعديل البيانات', save: 'حفظ', cancel: 'إلغاء', saved: 'تم الحفظ.', approve: 'قبول', returnIt: 'إرجاع', reason: 'السبب / ملاحظة', close: 'إغلاق', when: 'التاريخ',
    by: 'أرسله', reviewNote: 'ملاحظة المراجعة', addValue: 'إضافة', feeders: 'المغذيات', transformers: 'المحولات', teams: 'الفرق',
    newValue: 'قيمة جديدة', lang: 'English', loading: 'جارٍ التحميل...', ofLabel: 'من', needReason: 'يرجى كتابة سبب الإرجاع.',
    lat: 'خط العرض', lng: 'خط الطول',
    createAccount: 'إنشاء حساب', haveAccount: 'لدي حساب بالفعل', noAccount: 'جديد هنا؟ أنشئ حساباً', fullName: 'الاسم الكامل', teamCode: 'رمز الفريق',
    signUp: 'إنشاء حساب', wrongCode: 'رمز الفريق خاطئ أو البيانات مستخدمة. تحقق وحاول مرة أخرى.', emailUsed: 'هذا البريد لديه حساب بالفعل. سجّل الدخول.',
    checkEmail: 'تم إنشاء الحساب. تحقق من بريدك لتأكيده ثم سجّل الدخول.', passShort: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.', fillAll: 'يرجى ملء جميع الحقول.'
  }
};
let lang = localStorage.getItem('lang') || 'ar';
const t = (k) => (T[lang] && T[lang][k]) || T.en[k] || k;

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const digits = (s) => String(s ?? '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();
const num = (s) => { const v = digits(s).replace(',', '.'); return v === '' ? null : Number(v); };
let toastTimer;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3200); }
function fmtDate(s) { try { return new Date(s).toLocaleString(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' }); } catch { return s; } }
function applyLang() { document.documentElement.lang = lang; document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('title'); }

/* ---------- State ---------- */
let session = null, profile = null, tab = 'new', options = { team: [], feeder: [], transformer: [] };
const NO_PHOTOS = { old: null, new: null, final: null, seal_bottom: null, seal_top: null, coupon: null };
let gps = null, photos = { ...NO_PHOTOS }, formMsg = null, sending = false;
let records = [], filter = { q: '', status: '' };

/* ---------- Boot ---------- */
const app = $('#app');
sb.auth.onAuthStateChange((_e, s) => { session = s; });
(async function boot() {
  applyLang();
  const { data } = await sb.auth.getSession();
  session = data.session;
  if (session) await afterLogin(); else renderLogin();
})();

async function afterLogin() {
  const { data, error } = await sb.from('profiles').select('*').eq('id', session.user.id).maybeSingle();
  profile = data;
  if (error || !profile) { renderLogin(t('noProfile')); await sb.auth.signOut(); return; }
  await loadOptions();
  tab = ['office', 'viewer'].includes(profile.role) ? 'records' : 'new';
  renderShell();
}

async function loadOptions() {
  const { data } = await sb.from('lookup_options').select('id,kind,value').order('value');
  options = { team: [], feeder: [], transformer: [] };
  (data || []).forEach((o) => options[o.kind].push(o));
}

/* ---------- Login and sign-up ---------- */
async function renderLogin(err, mode = 'in', keep = {}) {
  applyLang();
  let teams = [];
  if (mode === 'up') {
    const { data } = await sb.from('lookup_options').select('value').eq('kind', 'team').order('value');
    teams = data || [];
  }
  const up = mode === 'up';
  app.innerHTML = `<div class="login"><h1>${t('title')}</h1><p class="hint">&nbsp;</p>
  <form id="lf" class="card">
    ${up ? `<label>${t('fullName')}<input id="fn" autocomplete="name" required value="${esc(keep.fn || '')}"></label>` : ''}
    <label>${t('email')}<input id="em" type="email" autocomplete="username" required value="${esc(keep.em || '')}"></label>
    <label>${t('password')}<input id="pw" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" required></label>
    ${up ? `<label>${t('team')}<select id="tm" required><option value="">${t('select')}</option>${teams.map((o) => `<option ${keep.tm === o.value ? 'selected' : ''}>${esc(o.value)}</option>`).join('')}</select></label>
    <label>${t('teamCode')}<input id="tc" autocomplete="off" autocapitalize="none" required value="${esc(keep.tc || '')}"></label>` : ''}
    ${err ? `<p class="err">${esc(err)}</p>` : ''}
    <div style="height:14px"></div>
    <button class="primary" id="lb">${up ? t('signUp') : t('signIn')}</button>
  </form>
  <p style="text-align:center"><button class="ghost small" id="sw">${up ? t('haveAccount') : t('noAccount')}</button> <button class="ghost small" id="lg">${t('lang')}</button></p></div>`;
  const vals = () => ({ fn: $('#fn') ? $('#fn').value : '', em: $('#em').value, tm: $('#tm') ? $('#tm').value : '', tc: $('#tc') ? $('#tc').value : '' });
  $('#lg').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('lang', lang); renderLogin(undefined, mode, vals()); };
  $('#sw').onclick = () => renderLogin(undefined, up ? 'in' : 'up', { em: $('#em').value });
  $('#lf').onsubmit = async (e) => {
    e.preventDefault(); $('#lb').disabled = true;
    const v = vals(); const pw = $('#pw').value;
    if (!up) {
      const { data, error } = await sb.auth.signInWithPassword({ email: v.em.trim(), password: pw });
      if (error) { renderLogin(t('badLogin'), 'in', v); return; }
      session = data.session; await afterLogin(); return;
    }
    if (!v.fn.trim() || !v.em.trim() || !v.tm || !v.tc.trim()) { renderLogin(t('fillAll'), 'up', v); return; }
    if (pw.length < 8) { renderLogin(t('passShort'), 'up', v); return; }
    const { data, error } = await sb.auth.signUp({ email: v.em.trim(), password: pw, options: { data: { full_name: v.fn.trim(), team: v.tm, team_code: v.tc.trim() } } });
    if (error) { renderLogin(/already|registered/i.test(error.message) ? t('emailUsed') : t('wrongCode'), 'up', v); return; }
    if (data.session) { session = data.session; await afterLogin(); }
    else renderLogin(t('checkEmail'), 'in', { em: v.em });
  };
}

/* ---------- Shell ---------- */
function renderShell() {
  applyLang();
  const office = profile.role !== 'supervisor';
  const tabs = [];
  const viewer = profile.role === 'viewer';
  if (!['office', 'viewer'].includes(profile.role)) tabs.push(['new', t('newInst')], ['mine', t('myRecords')]);
  if (office) tabs.push(['records', t('records')]);
  if (office && !viewer) tabs.push(['lists', t('lists')]);
  app.innerHTML = `<div class="top"><h1>${t('title')}</h1><button id="lg">${t('lang')}</button><button id="so">${t('signOut')}</button></div>
  <div class="tabs">${tabs.map(([k, l]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <main id="main"></main>`;
  $('#lg').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('lang', lang); renderShell(); };
  $('#so').onclick = async () => { await sb.auth.signOut(); profile = null; renderLogin(); };
  app.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => { tab = b.dataset.t; formMsg = null; renderShell(); }));
  if (tab === 'new') renderForm(); else if (tab === 'mine') renderMine(); else if (tab === 'records') renderRecords(); else renderLists();
}

/* ---------- New installation form ---------- */
function field(id, label, extra = '', req = true, type = 'text', mode = '') {
  return `<label for="${id}">${label}${req ? ' <span class="req">*</span>' : ` <span class="hint">(${t('optional')})</span>`}</label><input id="${id}" type="${type}" ${mode ? `inputmode="${mode}"` : ''} autocomplete="off" ${extra}>`;
}
function photoBox(key, label, req) {
  const p = photos[key];
  return `<div class="photo"><div>${p ? `<img src="${p.url}" alt="">` : `<div class="ph">${t('photos')}</div>`}</div>
    <div style="flex:1"><div style="font-weight:600;font-size:14px">${label}${req ? ' <span class="req" style="color:var(--bad)">*</span>' : ''}</div>
    <label class="ghost small" style="display:inline-block;margin:6px 0 0;font-weight:500;cursor:pointer;border:1px solid var(--line);border-radius:10px;padding:8px 12px">${p ? t('retake') : t('takePhoto')}
    <input type="file" accept="image/*" capture="environment" data-ph="${key}"></label></div></div>`;
}
function datalist(id, kind) { return `<datalist id="${id}">${options[kind].map((o) => `<option value="${esc(o.value)}">`).join('')}</datalist>`; }

function renderForm() {
  const m = $('#main');
  const teamOpts = options.team.map((o) => `<option ${profile.team === o.value ? 'selected' : ''}>${esc(o.value)}</option>`).join('');
  m.innerHTML = `${formMsg ? `<div class="msg ${formMsg.ok ? 'ok' : 'bad'}">${esc(formMsg.text)}</div>` : ''}
  <form id="f" novalidate>
   <div class="card">
    <label for="team">${t('team')} <span class="req">*</span></label>
    <select id="team"><option value="">${t('select')}</option>${teamOpts}</select>
    ${field('account', t('account'), '', true, 'text', 'numeric')}
    ${field('cname', t('cname'), '', false)}
    ${field('area', t('area'))}
    <div class="row"><div>${field('feeder', t('feeder'), 'list="dl-feeder"')}</div><div>${field('transformer', t('transformer'), 'list="dl-transformer"')}</div></div>
    ${datalist('dl-feeder', 'feeder')}${datalist('dl-transformer', 'transformer')}
    <label>${t('mtype')} <span class="req">*</span></label>
    <div class="opts">${['single_phase', 'three_phase', 'ct'].map((v) => `<label><input type="radio" name="mtype" value="${v}">${t(v)}</label>`).join('')}</div>
   </div>
   <div class="card">
    <div class="row"><div>${field('old_serial', t('oldSerial'), '', false)}</div><div>${field('old_reading', t('oldReading'), '', false, 'text', 'decimal')}</div></div>
    ${field('new_serial', t('newSerial'))}
   </div>
   <div class="card">
    <h2>${t('gps')} <span class="req" style="color:var(--bad)">*</span></h2>
    <div class="gps"><button type="button" class="ghost" id="gpsb">${t('getGps')}</button><div class="val" id="gpsv"></div></div>
   </div>
   <div class="card">
    <h2>${t('photos')}</h2>
    ${photoBox('old', t('pOld'), false)}${photoBox('new', t('pNew'), true)}${photoBox('final', t('pFinal'), true)}
    ${photoBox('seal_bottom', t('pSealBottom'), true)}${photoBox('seal_top', t('pSealTop'), true)}${photoBox('coupon', t('pCoupon'), true)}
   </div>
   <div class="card"><label for="notes" style="margin-top:0">${t('notes')}</label><textarea id="notes"></textarea></div>
   <p class="err" id="ferr"></p>
   <button class="primary" id="sub">${t('submit')}</button>
  </form>`;
  paintGps();
  $('#gpsb').onclick = getGps;
  m.querySelectorAll('input[type=file]').forEach((inp) => (inp.onchange = onPhoto));
  $('#f').onsubmit = submitForm;
}

function paintGps() {
  const v = $('#gpsv'); if (!v) return;
  v.textContent = gps ? `${gps.lat.toFixed(6)}, ${gps.lng.toFixed(6)}  (${t('gpsOk')} ±${Math.round(gps.acc)} m)` : '';
}
function getGps() {
  const v = $('#gpsv'); v.textContent = t('gpsWait');
  if (!navigator.geolocation) { v.textContent = t('needGps'); return; }
  navigator.geolocation.getCurrentPosition(
    (p) => { gps = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }; paintGps(); },
    () => { v.textContent = t('needGps'); },
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
  );
}

async function shrink(file, max = 1280, q = 0.72) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('image'))), 'image/jpeg', q));
}
async function onPhoto(e) {
  const key = e.target.dataset.ph; const file = e.target.files[0]; if (!file) return;
  try {
    const blob = await shrink(file);
    if (photos[key]) URL.revokeObjectURL(photos[key].url);
    photos[key] = { blob, url: URL.createObjectURL(blob) };
    const keep = readDraft(); renderForm(); writeDraft(keep);
  } catch { toast(t('failed')); }
}
const DRAFT_IDS = ['team', 'account', 'cname', 'area', 'feeder', 'transformer', 'old_serial', 'old_reading', 'new_serial', 'notes'];
function readDraft() { const d = {}; DRAFT_IDS.forEach((i) => { const el = $('#' + i); if (el) d[i] = el.value; }); const r = document.querySelector('input[name=mtype]:checked'); d.mtype = r ? r.value : ''; return d; }
function writeDraft(d) { DRAFT_IDS.forEach((i) => { const el = $('#' + i); if (el && d[i] !== undefined) el.value = d[i]; }); if (d.mtype) { const r = document.querySelector(`input[name=mtype][value=${d.mtype}]`); if (r) r.checked = true; } }

async function submitForm(e) {
  e.preventDefault(); if (sending) return;
  const err = $('#ferr'); err.textContent = '';
  const v = readDraft();
  const need = [['team', t('team')], ['account', t('account')], ['area', t('area')], ['feeder', t('feeder')], ['transformer', t('transformer')], ['new_serial', t('newSerial')]];
  for (const [k, l] of need) if (!String(v[k] || '').trim()) { err.textContent = `${t('required')}: ${l}`; $('#' + k).focus(); return; }
  if (!v.mtype) { err.textContent = `${t('required')}: ${t('mtype')}`; return; }
  const oldReading = num(v.old_reading);
  if (Number.isNaN(oldReading)) { err.textContent = `${t('required')}: ${t('oldReading')}`; return; }
  if (!gps) { err.textContent = t('needGps'); return; }
  if (!photos.new) { err.textContent = `${t('needPhoto')}: ${t('pNew')}`; return; }
  if (!photos.final) { err.textContent = `${t('needPhoto')}: ${t('pFinal')}`; return; }
  for (const [k, l] of [['seal_bottom', 'pSealBottom'], ['seal_top', 'pSealTop'], ['coupon', 'pCoupon']]) if (!photos[k]) { err.textContent = `${t('needPhoto')}: ${t(l)}`; return; }
  if (digits(v.old_serial) && !photos.old) { err.textContent = `${t('needPhoto')}: ${t('pOld')}`; return; }

  sending = true; $('#sub').disabled = true; $('#sub').textContent = t('sending');
  const uid = session.user.id, cid = crypto.randomUUID();
  try {
    const paths = {};
    for (const k of Object.keys(NO_PHOTOS)) {
      if (!photos[k]) continue;
      const path = `${uid}/${cid}/${k}.jpg`;
      const { error } = await sb.storage.from(BUCKET).upload(path, photos[k].blob, { contentType: 'image/jpeg', upsert: true });
      if (error) throw error;
      paths[k] = path;
    }
    const row = {
      client_id: cid, team: v.team, customer_account: digits(v.account), customer_name: v.cname.trim() || null,
      area: v.area.trim(), feeder: v.feeder.trim(), transformer: v.transformer.trim(), meter_type: v.mtype,
      old_serial: digits(v.old_serial) || null, old_reading: oldReading, new_serial: digits(v.new_serial), 
      latitude: gps.lat, longitude: gps.lng, gps_accuracy_m: Math.round(gps.acc),
      photo_old: paths.old || null, photo_new: paths.new, photo_final: paths.final,
      photo_seal_bottom: paths.seal_bottom || null, photo_seal_top: paths.seal_top || null, photo_coupon: paths.coupon || null, notes: v.notes.trim() || null
    };
    const { data: saved, error } = await sb.from('installations').insert(row).select('task_id').single();
    if (error) throw error;
    photos = { ...NO_PHOTOS }; gps = null;
    formMsg = { ok: true, text: saved && saved.task_id ? t('sentNo').replace('{no}', saved.task_id) : t('sent') };
    sending = false; renderForm(); window.scrollTo(0, 0);
  } catch (x) {
    sending = false; $('#sub').disabled = false; $('#sub').textContent = t('submit');
    err.textContent = x && x.code === '23505' ? t('dupSerial') : t('failed');
  }
}

/* ---------- Supervisor: my records ---------- */
async function renderMine() {
  const m = $('#main'); m.innerHTML = `<p class="hint">${t('loading')}</p>`;
  const { data, error } = await sb.from('installations').select('*').eq('submitted_by', session.user.id).order('submitted_at', { ascending: false }).limit(100);
  if (error) { m.innerHTML = `<div class="msg bad">${t('failed')}</div>`; return; }
  m.innerHTML = data.length ? `<div class="list">${data.map((r) => `<div class="item click" data-id="${r.id}" role="button" tabindex="0"><div class="t"><span>${esc(r.new_serial)}</span><span class="chip ${r.status}">${t(r.status)}</span></div>
    <div class="s">${esc(r.task_id)} · ${esc(r.area)} · ${fmtDate(r.submitted_at)}</div>${r.review_note ? `<div class="s">${t('reviewNote')}: ${esc(r.review_note)}</div>` : ''}</div>`).join('')}</div>` : `<p class="hint">${t('empty')}</p>`;
  m.querySelectorAll('.item.click').forEach((el) => {
    const open = () => openRecord(el.dataset.id, data, false);
    el.onclick = open; el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
  });
}

/* ---------- Office: records ---------- */
async function renderRecords() {
  const m = $('#main'); m.className = 'wide'; m.innerHTML = `<p class="hint">${t('loading')}</p>`;
  const { data, error } = await sb.from('installations').select('*').order('submitted_at', { ascending: false }).limit(2000);
  if (error) { m.innerHTML = `<div class="msg bad">${t('failed')}</div>`; return; }
  records = data;
  const names = await profileNames(records.map((r) => r.submitted_by));
  records.forEach((r) => (r._by = names[r.submitted_by] || ''));
  drawRecords();
}
async function profileNames(ids) {
  const u = [...new Set(ids)]; if (!u.length) return {};
  const { data } = await sb.from('profiles').select('id,full_name').in('id', u);
  const o = {}; (data || []).forEach((p) => (o[p.id] = p.full_name)); return o;
}
function filtered() {
  const q = filter.q.toLowerCase();
  return records.filter((r) => (!filter.status || r.status === filter.status) &&
    (!q || [r.task_id, r.customer_account, r.customer_name, r.new_serial, r.old_serial, r.area, r.feeder, r.transformer, r.team, r._by].some((x) => String(x || '').toLowerCase().includes(q))));
}
function drawRecords() {
  const m = $('#main'); const list = filtered();
  const keepFocus = document.activeElement && document.activeElement.id === 'q';
  m.innerHTML = `<div class="tools"><input id="q" type="search" placeholder="${t('search')}" value="${esc(filter.q)}">
   <select id="st"><option value="">${t('all')}</option>${['pending', 'approved', 'returned'].map((s) => `<option value="${s}" ${filter.status === s ? 'selected' : ''}>${t(s)}</option>`).join('')}</select>
   <button class="ghost" id="ex">${t('exportCsv')}</button></div>
   <p class="hint">${list.length} ${t('ofLabel')} ${records.length}</p>
   <div class="scroll"><table class="tbl"><thead><tr><th>${t('when')}</th><th>${t('team')}</th><th>${t('taskId')}</th><th>${t('account')}</th><th>${t('newSerial')}</th><th>${t('area')}</th><th>${t('feeder')}</th><th>${t('transformer')}</th><th>${t('by')}</th><th>${t('status')}</th></tr></thead>
   <tbody>${list.map((r) => `<tr class="click" data-id="${r.id}"><td>${fmtDate(r.submitted_at)}</td><td>${esc(r.team)}</td><td>${esc(r.task_id)}</td><td>${esc(r.customer_account)}</td><td>${esc(r.new_serial)}</td><td>${esc(r.area)}</td><td>${esc(r.feeder)}</td><td>${esc(r.transformer)}</td><td>${esc(r._by)}</td><td><span class="chip ${r.status}">${t(r.status)}</span></td></tr>`).join('')}</tbody></table></div>
   ${list.length ? '' : `<p class="hint">${t('empty')}</p>`}`;
  $('#q').oninput = (e) => { filter.q = e.target.value; drawRecords(); };
  if (keepFocus) { const q = $('#q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  $('#st').onchange = (e) => { filter.status = e.target.value; drawRecords(); };
  $('#ex').onclick = () => exportCsv(list);
  m.querySelectorAll('tr.click').forEach((tr) => (tr.onclick = () => openRecord(tr.dataset.id, records, profile.role !== 'viewer')));
}
function exportCsv(list) {
  const cols = [['submitted_at', 'Date'], ['team', 'Team'], ['task_id', 'Installation No.'], ['customer_account', 'Account'], ['customer_name', 'Customer'], ['area', 'Area'], ['feeder', 'Feeder'], ['transformer', 'Transformer'], ['meter_type', 'Meter type'], ['old_serial', 'Old serial'], ['old_reading', 'Old reading'], ['new_serial', 'New serial'], ['new_reading', 'New reading'], ['latitude', 'Latitude'], ['longitude', 'Longitude'], ['gps_accuracy_m', 'GPS accuracy m'], ['_by', 'Submitted by'], ['status', 'Status'], ['review_note', 'Review note'], ['notes', 'Notes']];
  const cell = (v) => { let s = String(v ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const csv = '﻿' + [cols.map((c) => cell(c[1])).join(',')].concat(list.map((r) => cols.map((c) => cell(c[0] === 'submitted_at' ? new Date(r.submitted_at).toISOString() : r[c[0]])).join(','))).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `installations-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

async function openRecord(id, list = records, canReview = true) {
  const r = list.find((x) => x.id === id); if (!r) return;
  const paths = [['photo_old', t('pOld')], ['photo_new', t('pNew')], ['photo_final', t('pFinal')], ['photo_seal_bottom', t('pSealBottom')], ['photo_seal_top', t('pSealTop')], ['photo_coupon', t('pCoupon')]].filter(([k]) => r[k]);
  const { data: urls } = await sb.storage.from(BUCKET).createSignedUrls(paths.map(([k]) => r[k]), 3600);
  const urlOf = (p) => ((urls || []).find((u) => u.path === p) || {}).signedUrl;
  const kv = [[t('when'), fmtDate(r.submitted_at)], [t('by'), r._by], [t('team'), r.team], [t('taskId'), r.task_id], [t('account'), r.customer_account], [t('cname'), r.customer_name], [t('area'), r.area], [t('feeder'), r.feeder], [t('transformer'), r.transformer], [t('mtype'), t(r.meter_type)], [t('oldSerial'), r.old_serial], [t('oldReading'), r.old_reading], [t('newSerial'), r.new_serial], [t('newReading'), r.new_reading], [t('gps'), `${r.latitude}, ${r.longitude} (±${r.gps_accuracy_m ?? '?'} m)`], [t('notes'), r.notes], [t('reviewNote'), r.review_note]];
  const el = document.createElement('div'); el.className = 'modal';
  el.innerHTML = `<div class="box"><h3>${esc(r.new_serial)} <span class="chip ${r.status}">${t(r.status)}</span></h3>
   <div class="kv">${kv.filter(([, v]) => v !== null && v !== undefined && v !== '').map(([k, v]) => `<div>${esc(k)}</div><div>${esc(v)}</div>`).join('')}</div>
   <p><a href="https://www.google.com/maps?q=${r.latitude},${r.longitude}" target="_blank" rel="noopener">Google Maps</a></p>
   <div class="photos">${paths.map(([k, l]) => { const u = urlOf(r[k]); return u ? `<figure><a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt=""></a><figcaption>${l}</figcaption></figure>` : ''; }).join('')}</div>
   ${canReview ? `<label>${t('reason')}</label><textarea id="rn">${esc(r.review_note || '')}</textarea><p class="err" id="re"></p>` : ''}
   <div class="tools" style="margin:12px 0 0">${canReview ? `<button class="primary" style="flex:1" id="ap">${t('approve')}</button><button class="ghost" style="flex:1" id="rt">${t('returnIt')}</button><button class="ghost" id="ed">${t('editDetails')}</button>` : ''}<button class="${canReview ? 'ghost' : 'primary'}" ${canReview ? '' : 'style="flex:1"'} id="cl">${t('close')}</button></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  $('#cl', el).onclick = close; el.onclick = (e) => { if (e.target === el) close(); };
  const review = async (status) => {
    const note = $('#rn', el).value.trim();
    if (status === 'returned' && !note) { $('#re', el).textContent = t('needReason'); return; }
    const { error } = await sb.from('installations').update({ status, review_note: note || null, reviewed_by: session.user.id, reviewed_at: new Date().toISOString() }).eq('id', r.id);
    if (error) { $('#re', el).textContent = t('failed'); return; }
    Object.assign(r, { status, review_note: note || null }); close(); drawRecords();
  };
  if (canReview) { $('#ap', el).onclick = () => review('approved'); $('#rt', el).onclick = () => review('returned'); $('#ed', el).onclick = () => { close(); editRecord(r); }; }
}

/* ---------- Office: correct a record's typed details ---------- */
const EDIT_FIELDS = [['team', 'team'], ['customer_account', 'account'], ['customer_name', 'cname'], ['area', 'area'], ['feeder', 'feeder'], ['transformer', 'transformer'],
  ['old_serial', 'oldSerial'], ['old_reading', 'oldReading'], ['new_serial', 'newSerial'], ['notes', 'notes']];
const EDIT_REQUIRED = ['team', 'customer_account', 'area', 'feeder', 'transformer', 'new_serial'];
function editRecord(r) {
  const el = document.createElement('div'); el.className = 'modal';
  const inp = (k, l) => k === 'notes'
    ? `<label for="e-${k}">${t(l)}</label><textarea id="e-${k}">${esc(r[k] ?? '')}</textarea>`
    : k === 'team'
      ? `<label for="e-team">${t('team')} <span class="req">*</span></label><select id="e-team">${[...new Set([r.team, ...options.team.map((o) => o.value)])].map((v) => `<option ${v === r.team ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`
      : `<label for="e-${k}">${t(l)}${EDIT_REQUIRED.includes(k) ? ' <span class="req">*</span>' : ''}</label><input id="e-${k}" value="${esc(r[k] ?? '')}" ${k === 'feeder' ? 'list="dl-feeder"' : k === 'transformer' ? 'list="dl-transformer"' : ''} autocomplete="off">`;
  el.innerHTML = `<div class="box"><h3>${t('editDetails')} · ${esc(r.task_id)}</h3>
   ${EDIT_FIELDS.map(([k, l]) => inp(k, l)).join('')}
   <label>${t('mtype')} <span class="req">*</span></label>
   <div class="opts">${['single_phase', 'three_phase', 'ct'].map((v) => `<label><input type="radio" name="e-mtype" value="${v}" ${r.meter_type === v ? 'checked' : ''}>${t(v)}</label>`).join('')}</div>
   ${datalist('dl-feeder', 'feeder')}${datalist('dl-transformer', 'transformer')}
   <p class="err" id="ee"></p>
   <div class="tools" style="margin:12px 0 0"><button class="primary" style="flex:1" id="es">${t('save')}</button><button class="ghost" style="flex:1" id="ec">${t('cancel')}</button></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  $('#ec', el).onclick = close;
  $('#es', el).onclick = async () => {
    const err = $('#ee', el); err.textContent = '';
    const v = {}; EDIT_FIELDS.forEach(([k]) => (v[k] = $('#e-' + k, el).value));
    for (const [k, l] of EDIT_FIELDS) if (EDIT_REQUIRED.includes(k) && !String(v[k]).trim()) { err.textContent = `${t('required')}: ${t(l)}`; return; }
    const old = num(v.old_reading); if (Number.isNaN(old)) { err.textContent = `${t('required')}: ${t('oldReading')}`; return; }
    const mt = el.querySelector('input[name=e-mtype]:checked');
    const row = { team: v.team, customer_account: digits(v.customer_account), customer_name: v.customer_name.trim() || null, area: v.area.trim(),
      feeder: v.feeder.trim(), transformer: v.transformer.trim(), meter_type: mt ? mt.value : r.meter_type, old_serial: digits(v.old_serial) || null,
      old_reading: old, new_serial: digits(v.new_serial), notes: v.notes.trim() || null };
    $('#es', el).disabled = true;
    const { error } = await sb.from('installations').update(row).eq('id', r.id);
    $('#es', el).disabled = false;
    if (error) { err.textContent = error.code === '23505' ? t('dupSerial') : t('failed'); return; }
    Object.assign(r, row); close(); toast(t('saved')); drawRecords();
  };
}

/* ---------- Office: dropdown lists ---------- */
function renderLists() {
  const m = $('#main'); m.className = 'wide';
  const box = (kind, title) => `<div class="card"><h2>${title}</h2><div>${options[kind].map((o) => `<span class="pill">${esc(o.value)}<button data-del="${o.id}" aria-label="x">×</button></span>`).join('') || `<p class="hint">${t('empty')}</p>`}</div>
    <div class="tools" style="margin:12px 0 0"><input data-new="${kind}" placeholder="${t('newValue')}"><button class="ghost" data-add="${kind}">${t('addValue')}</button></div></div>`;
  m.innerHTML = `<div class="lists">${box('team', t('teams'))}${box('feeder', t('feeders'))}${box('transformer', t('transformers'))}</div>`;
  m.querySelectorAll('[data-add]').forEach((b) => (b.onclick = async () => {
    const kind = b.dataset.add; const inp = m.querySelector(`[data-new=${kind}]`); const value = inp.value.trim(); if (!value) return;
    const { error } = await sb.from('lookup_options').insert({ kind, value });
    if (error) { toast(error.code === '23505' ? 'Already in the list.' : t('failed')); return; }
    await loadOptions(); renderLists();
  }));
  m.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => {
    const { error } = await sb.from('lookup_options').delete().eq('id', Number(b.dataset.del));
    if (error) { toast(t('failed')); return; }
    await loadOptions(); renderLists();
  }));
}
