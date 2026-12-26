import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mzpnehnsscveljagzopr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_apI1S6mn-ykFMLt6s8cbjg_bfHlizmk';
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
const BUCKET = 'installation-photos';

/* ---------- Words (English / Arabic) ---------- */
const T = {
  en: {
    company: 'Nawafith Alemaar', welcome: 'Welcome', signInHint: 'Sign in with your account.', signUpHint: 'Use the team code your supervisor gave you.',
    s1: 'Customer and place', s2: 'The meter', tapPhoto: 'Tap to take', gpsFound: 'Location found', gpsHint: 'Stand at the meter, then tap.',
    left: 'Left', ready: 'Ready to send', f1: '1 field', f2: '2 fields', fFew: 'fields', fMany: 'fields', ph1: '1 photo', ph2: '2 photos', phFew: 'photos', phMany: 'photos', gpsWord: 'GPS',
    allTypes: 'All meter types', from: 'From', to: 'To', today: 'Today', clearDates: 'Clear dates', allTeams: 'All teams', allSup: 'All supervisors', allFeeders: 'All feeders', supervisorW: 'Supervisor', normalK: 'Normal', hasNote: 'Has a note', clearAll: 'Clear filters', moreFilters: 'More filters', pickRecord: 'Choose a record to see its details.', details: 'Details', openMap: 'Open map',
    title: 'Smart Meter Installations', signIn: 'Sign in', email: 'Email', password: 'Password', signOut: 'Sign out',
    badLogin: 'Wrong email or password.', noProfile: 'This account has no role yet. Ask the administrator.',
    newInst: 'New installation', myRecords: 'My records', records: 'Records', lists: 'Lists',
    team: 'Installation team', technician: 'Technician name', taskId: 'Installation No.', account: 'Customer account number', cname: 'Customer name',
    area: 'Location / Area', feeder: 'Feeder', transformer: 'Transformer', mtype: 'Meter type',
    single_phase: 'Single phase', three_phase: 'Three phase', ct: 'CT meter',
    oldSerial: 'Old meter serial number', oldReading: 'Old meter final reading (kWh)',
    newSerial: 'New meter serial number', newReading: 'New meter initial reading (kWh)',
    gps: 'GPS location', getGps: 'Get location', gpsWait: 'Getting location...', gpsOk: 'Accuracy',
    photos: 'Photos', pOld: 'Old meter photo', pNew: 'New meter photo', pFinal: 'House photo', pSealBottom: 'Bottom seal photo', pSealTop: 'Top seal photo', pCoupon: 'Coupon photo',
    takePhoto: 'Take photo', retake: 'Change', notes: 'Notes or problems', submit: 'Submit installation',
    sending: 'Sending...', sent: 'Saved. Thank you.', sentNo: 'Saved as {no}. Thank you.', select: 'Choose...', optional: 'optional',
    required: 'Please fill in', needGps: 'Please get the GPS location.', needPhoto: 'Please add the photo',
    dupSerial: 'This new meter serial number is already registered.', sealTopNo: 'Top seal number', sealBottomNo: 'Bottom seal number', sealBad: 'Seal number: digits only (3 to 15)', fromPhoto: 'Read from the photo, please check', fromPhotoEdit: 'These seal numbers were read from the photos. Saving confirms them.', exportSeals: 'Seals sheet (Excel)', failed: 'Could not send. Check the internet and try again.',
    status: 'Status', pending: 'Pending', approved: 'Approved', returned: 'Returned',
    empty: 'Nothing here yet.', search: 'Search...', all: 'All', exportCsv: 'Export to Excel',
    prevRec: 'Previous', nextRec: 'Next', editDetails: 'Edit details', save: 'Save', cancel: 'Cancel', saved: 'Saved.', approve: 'Approve', returnIt: 'Return', reason: 'Reason / note', close: 'Close', when: 'Date',
    by: 'Submitted by', reviewNote: 'Review note', addValue: 'Add', feeders: 'Feeders', transformers: 'Transformers', teams: 'Teams',
    newValue: 'New value', lang: 'عربي', loading: 'Loading...', ofLabel: 'of', needReason: 'Please write the reason for returning.',
    lat: 'Latitude', lng: 'Longitude',
    encT: 'Encroachment customer', encS: 'No account number · pays for the meter', phone: 'Customer phone number', phoneH: '11 digits starting with 07', s6: 'Payment', plan: 'How they pay', p1: 'In full', p2: '2 instalments', p3: '3 instalments', each: 'each',
    sched: 'Payment plan', nowLbl: 'Taken now', dueOn: 'Due', gotIt: 'The first payment was paid', placeQ1: 'Where was the first payment paid?', placeQ: 'Where was it paid?', atHome: 'At home', atCompany: 'At the company', needPlace: 'Choose where it was paid.', rcpt: 'Receipt number', encBadge: 'Encroachment', sentEnc: 'Saved as {no}. First payment recorded.',
    delForever: 'Delete forever', delAsk: 'Delete {c} forever?', delWarn: 'The record, its photos and its edit history will be erased and cannot be brought back.', delEncWarn: 'This is an encroachment record: its recorded payments will be erased too.', delReason: 'Why is it deleted?', delReasonH: 'For example: duplicate, wrong house, test entry.', delNeedReason: 'Type why this record is deleted.', delDone: 'Deleted.', delHexing: 'Cannot delete: the meter is in a HEXING file.', delTicket: 'Cannot delete: the meter has a ticket or a communication check.', delStock: 'Cannot delete: the meter is linked to a stock movement.',
    needPhone: 'The phone must be 11 digits starting with 07.', needPlan: 'Choose how the customer pays.', needGot: 'Confirm that the first payment was paid.', makeEnc: 'Make it an encroachment record', addedLater: 'Added later by the reviewer', noPhone: 'No phone', editPhone: 'Add / change phone', firstDue: 'First due date', firstDueH: 'The next instalments fall due monthly after it.', gotBefore: 'The first payment was already received', encDone: 'Saved. It now shows in Payments.', badDue: 'Choose a first due date between the installation and two months from today.', badPaid: 'Choose a payment date between the installation and today.',
    payTab: 'Payments', paidW: 'Paid', leftW: 'Left', nextW: 'Next', owe: 'Still owes', late: 'Overdue', paidAll: 'Paid in full', received: 'Received', remain: 'Left to collect', allPlans: 'All plans', searchPay: 'Search by name, phone, meter or installation number...',
    colNo: 'Installation No.', colCust: 'Customer', colPhone: 'Phone', colMeter: 'Meter number', colPlan: 'Plan', colNext: 'Next due', instW: 'Instalments', instN: 'Instalment {i} of {n}', atInstall: 'Taken at installation', dueWord: 'Due',
    paidOn: 'Paid', lateD: '{n} days overdue', record: 'Record payment', recordT: 'Record instalment {i} of {n}', amountW: 'Amount', fixedAmt: 'The instalment amount is fixed', dateRecv: 'Date received', noteW: 'Note',
    saveP: 'Save payment', cancelP: 'Cancel this payment', cancelWhy: 'Why is it cancelled?', phEdit: 'Change photo', phAdd: 'Add photo', phNow: 'Now', phNew: 'New', phNone: 'No photo', phPick: 'Upload a photo', phOther: 'Choose another', phSave: 'Save photo', phDel: 'Delete without a new one', phSure: 'Delete this photo?', phDelGo: 'Yes, delete it', phKeep: 'Keep it', phKept: 'The old photo stays in the history.', phSaved: 'Photo saved', phDeleted: 'Photo deleted', phStale: 'This photo was just changed. Refresh the page and open the record again.', phBad: 'This file is not a photo.', phHist: 'Photo changes', phBefore: 'Before', phAfter: 'After', goneTab: 'Deleted', custTab: 'Customers', goneDo: 'Delete from payments', goneT: 'Delete from payments?', gonePaid: '{a} was paid. It leaves the received total.', goneStay: 'The meter, its photos and its HEXING file stay.', goneWhy: 'Why delete it?', goneTwice: 'Entered twice', goneWrong: 'Wrong customer', goneOther: 'Other reason', goneHint: 'Example: entered twice, the right one is INS-0001', goneNeed: 'Write why it is deleted.', goneGo: 'Delete', goneDone: 'Deleted from payments', goneReason: 'Why:', goneBy: 'Deleted by', goneBack: 'Bring back to payments', goneBackDone: 'Back in payments', goneEmpty: 'No deleted customers.', cancelDo: 'Cancel payment', historyW: 'History', logPaid: 'Paid', logCancelled: 'Cancelled', installedOn: 'Installed on', photosW: 'Installation photos', callW: 'Call',
    plansT: 'Encroachment payment plans', plansHint: 'Amount of each instalment (IQD). Changing it affects new customers only.', onePlan: 'In full', twoPlan: '2 instalments', threePlan: '3 instalments', failedPay: 'Could not save. Check the details and try again.',
    createAccount: 'Create account', haveAccount: 'I already have an account', noAccount: 'New here? Create an account', fullName: 'Full name', teamCode: 'Team code',
    signUp: 'Create account', wrongCode: 'Wrong team code, or details already used. Check and try again.', emailUsed: 'This email already has an account. Sign in instead.',
    checkEmail: 'Account created. Check your email to confirm it, then sign in.', passShort: 'The password must have at least 8 characters.', fillAll: 'Please fill in every box.'
  },
  ar: {
    company: 'نوافذ الإعمار', welcome: 'مرحباً بك', signInHint: 'سجّل الدخول بحسابك.', signUpHint: 'استخدم رمز الفريق الذي أعطاك إياه المشرف.',
    s1: 'المشترك والموقع', s2: 'العداد', tapPhoto: 'اضغط للتصوير', gpsFound: 'تم تحديد الموقع', gpsHint: 'قف عند العداد ثم اضغط.',
    left: 'بقي', ready: 'جاهز للإرسال', f1: 'حقل واحد', f2: 'حقلان', fFew: 'حقول', fMany: 'حقلاً', ph1: 'صورة واحدة', ph2: 'صورتان', phFew: 'صور', phMany: 'صورة', gpsWord: 'الموقع',
    allTypes: 'كل أنواع العدادات', from: 'من', to: 'إلى', today: 'اليوم', clearDates: 'مسح التاريخ', allTeams: 'كل الفرق', allSup: 'كل المشرفين', allFeeders: 'كل المغذيات', supervisorW: 'المشرف', normalK: 'عادي', hasNote: 'فيه ملاحظة', clearAll: 'مسح الفلاتر', moreFilters: 'فلاتر أخرى', pickRecord: 'اختر سجلاً لترى تفاصيله.', details: 'التفاصيل', openMap: 'فتح الخريطة',
    title: 'تركيب العدادات الذكية', signIn: 'تسجيل الدخول', email: 'البريد الإلكتروني', password: 'كلمة المرور', signOut: 'خروج',
    badLogin: 'البريد أو كلمة المرور غير صحيحة.', noProfile: 'هذا الحساب بلا صلاحية بعد. راجع المسؤول.',
    newInst: 'تركيب جديد', myRecords: 'سجلاتي', records: 'السجلات', lists: 'القوائم',
    team: 'فريق التركيب', technician: 'اسم الفني', taskId: 'رقم التركيب', account: 'رقم حساب المشترك', cname: 'اسم المشترك',
    area: 'الموقع / المنطقة', feeder: 'المغذي', transformer: 'المحولة', mtype: 'نوع العداد',
    single_phase: 'أحادي الطور', three_phase: 'ثلاثي الطور', ct: 'عداد CT',
    oldSerial: 'الرقم التسلسلي للعداد القديم', oldReading: 'آخر قراءة للعداد القديم (ك.و.س)',
    newSerial: 'الرقم التسلسلي للعداد الجديد', newReading: 'القراءة الأولى للعداد الجديد (ك.و.س)',
    gps: 'موقع GPS', getGps: 'تحديد الموقع', gpsWait: 'جارٍ تحديد الموقع...', gpsOk: 'الدقة',
    photos: 'الصور', pOld: 'صورة العداد القديم', pNew: 'صورة العداد الجديد', pFinal: 'صورة المنزل', pSealBottom: 'صورة رقم الختم السفلي', pSealTop: 'صورة رقم الختم العلوي', pCoupon: 'صورة رقم القسيمة',
    takePhoto: 'التقاط صورة', retake: 'تغيير', notes: 'ملاحظات أو مشاكل', submit: 'إرسال التركيب',
    sending: 'جارٍ الإرسال...', sent: 'تم الحفظ. شكراً.', sentNo: 'تم الحفظ برقم {no}. شكراً.', select: 'اختر...', optional: 'اختياري',
    required: 'يرجى ملء', needGps: 'يرجى تحديد موقع GPS.', needPhoto: 'يرجى إضافة',
    dupSerial: 'الرقم التسلسلي للعداد الجديد مسجل مسبقاً.', sealTopNo: 'رقم الختم العلوي', sealBottomNo: 'رقم الختم السفلي', sealBad: 'رقم الختم: أرقام فقط (من 3 إلى 15)', fromPhoto: 'مقروء من الصورة، يرجى التأكد', fromPhotoEdit: 'أرقام الأختام هذه مقروءة من الصور. الحفظ يعني أنها صحيحة.', exportSeals: 'كشف الأختام (Excel)', failed: 'تعذر الإرسال. تحقق من الإنترنت وحاول مرة أخرى.',
    status: 'الحالة', pending: 'قيد المراجعة', approved: 'مقبول', returned: 'معاد',
    empty: 'لا يوجد شيء بعد.', search: 'بحث...', all: 'الكل', exportCsv: 'تصدير إلى Excel',
    prevRec: 'السابق', nextRec: 'التالي', editDetails: 'تعديل البيانات', save: 'حفظ', cancel: 'إلغاء', saved: 'تم الحفظ.', approve: 'قبول', returnIt: 'إرجاع', reason: 'السبب / ملاحظة', close: 'إغلاق', when: 'التاريخ',
    by: 'أرسله', reviewNote: 'ملاحظة المراجعة', addValue: 'إضافة', feeders: 'المغذيات', transformers: 'المحولات', teams: 'الفرق',
    newValue: 'قيمة جديدة', lang: 'English', loading: 'جارٍ التحميل...', ofLabel: 'من', needReason: 'يرجى كتابة سبب الإرجاع.',
    lat: 'خط العرض', lng: 'خط الطول',
    encT: 'مشترك تجاوز', encS: 'بدون رقم حساب · يدفع ثمن العداد', phone: 'رقم هاتف المشترك', phoneH: '11 رقماً تبدأ بـ 07', s6: 'الدفع', plan: 'طريقة الدفع', p1: 'كامل', p2: 'دفعتان', p3: '3 دفعات', each: 'لكل دفعة',
    sched: 'جدول الدفع', nowLbl: 'تُستلم الآن', dueOn: 'تستحق', gotIt: 'دُفعت الدفعة الأولى', placeQ1: 'أين دُفعت الدفعة الأولى؟', placeQ: 'أين دُفعت؟', atHome: 'في البيت', atCompany: 'في الشركة', needPlace: 'اختر أين دُفعت.', rcpt: 'رقم الوصل', encBadge: 'تجاوز', sentEnc: 'تم الحفظ برقم {no}. سُجّلت الدفعة الأولى.',
    delForever: 'حذف نهائي', delAsk: 'حذف {c} نهائياً؟', delWarn: 'سيُحذف السجل وصوره وسجلّ تعديلاته ولا يمكن استرجاعه.', delEncWarn: 'هذا سجل تجاوز: ستُحذف دفعاته المسجّلة أيضاً.', delReason: 'سبب الحذف', delReasonH: 'مثلاً: مكرر، بيت خطأ، إدخال تجريبي.', delNeedReason: 'اكتب سبب حذف هذا السجل.', delDone: 'تم الحذف.', delHexing: 'لا يمكن الحذف: العداد ضمن ملف HEXING.', delTicket: 'لا يمكن الحذف: للعداد تذكرة أو متابعة اتصال.', delStock: 'لا يمكن الحذف: العداد مرتبط بحركة مخزون.',
    needPhone: 'الهاتف يجب أن يكون 11 رقماً تبدأ بـ 07.', needPlan: 'اختر طريقة الدفع.', needGot: 'أكّد أن الدفعة الأولى دُفعت.', makeEnc: 'تحويل إلى تجاوز', addedLater: 'أضافها المراجع لاحقاً', noPhone: 'لا يوجد هاتف', editPhone: 'إضافة / تعديل الهاتف', firstDue: 'تاريخ استحقاق الدفعة الأولى', firstDueH: 'الدفعات التالية تستحق شهرياً بعده.', gotBefore: 'الدفعة الأولى مستلمة مسبقاً', encDone: 'تم الحفظ. يظهر الآن في الدفعات.', badDue: 'اختر تاريخ استحقاق بين يوم التركيب وشهرين من اليوم.', badPaid: 'اختر تاريخ دفع بين يوم التركيب واليوم.',
    payTab: 'الدفعات', paidW: 'مدفوع', leftW: 'متبقٍ', nextW: 'القادمة', owe: 'عليه أقساط', late: 'متأخر', paidAll: 'مسدد بالكامل', received: 'المستلم', remain: 'المتبقي', allPlans: 'كل طرق الدفع', searchPay: 'بحث بالاسم أو الهاتف أو رقم العداد أو رقم التركيب...',
    colNo: 'رقم التركيب', colCust: 'المشترك', colPhone: 'الهاتف', colMeter: 'رقم العداد', colPlan: 'الطريقة', colNext: 'القادمة', instW: 'الدفعات', instN: 'الدفعة {i} من {n}', atInstall: 'استُلمت عند التركيب', dueWord: 'تستحق',
    paidOn: 'دُفعت', lateD: 'متأخر {n} يوماً', record: 'تسجيل دفعة', recordT: 'تسجيل الدفعة {i} من {n}', amountW: 'المبلغ', fixedAmt: 'مبلغ الدفعة ثابت', dateRecv: 'تاريخ الاستلام', noteW: 'ملاحظة',
    saveP: 'حفظ الدفعة', cancelP: 'إلغاء هذه الدفعة', cancelWhy: 'لماذا تُلغى؟', phEdit: 'تغيير الصورة', phAdd: 'إضافة صورة', phNow: 'الحالية', phNew: 'الجديدة', phNone: 'لا توجد صورة', phPick: 'رفع صورة', phOther: 'اختيار صورة أخرى', phSave: 'حفظ الصورة', phDel: 'حذف الصورة بدون بديل', phSure: 'حذف هذه الصورة؟', phDelGo: 'نعم، احذفها', phKeep: 'تراجع', phKept: 'الصورة القديمة تبقى محفوظة في السجل.', phSaved: 'حُفظت الصورة', phDeleted: 'حُذفت الصورة', phStale: 'تغيّرت هذه الصورة قبل قليل. حدّث الصفحة وافتح السجل من جديد.', phBad: 'هذا الملف ليس صورة.', phHist: 'تغييرات الصور', phBefore: 'قبل', phAfter: 'بعد', goneTab: 'المحذوفة', custTab: 'الزبائن', goneDo: 'حذف الزبون من الدفعات', goneT: 'حذف من الدفعات؟', gonePaid: 'دُفع {a}. سيخرج من مجموع المستلم.', goneStay: 'العداد وصوره وملف HEXING تبقى كما هي.', goneWhy: 'لماذا تحذفه؟', goneTwice: 'أُدخل مرتين', goneWrong: 'زبون خطأ', goneOther: 'سبب آخر', goneHint: 'مثال: أُدخل مرتين، والصحيح هو INS-0001', goneNeed: 'اكتب سبب الحذف.', goneGo: 'حذف', goneDone: 'حُذف من الدفعات', goneReason: 'السبب:', goneBy: 'حذفه', goneBack: 'إرجاع إلى الدفعات', goneBackDone: 'رجع إلى الدفعات', goneEmpty: 'لا يوجد زبائن محذوفون.', cancelDo: 'إلغاء الدفعة', historyW: 'السجل', logPaid: 'دفعة', logCancelled: 'إلغاء', installedOn: 'تاريخ التركيب', photosW: 'صور التركيب', callW: 'اتصال',
    plansT: 'خطط دفع التجاوزات', plansHint: 'مبلغ كل دفعة (د.ع). التغيير يخص المشتركين الجدد فقط.', onePlan: 'كامل', twoPlan: 'دفعتان', threePlan: '3 دفعات', failedPay: 'تعذر الحفظ. تحقق من البيانات وحاول مرة أخرى.',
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
// Long numbers in tables: each digit in a box of the same width, so numbers of the same length line up (Poppins has no equal-width digits).
const eqNum = (v) => `<bdi dir="ltr" class="num">${esc(v).replace(/\d/g, '<i>$&</i>')}</bdi>`;
const digits = (s) => String(s ?? '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).trim();
const num = (s) => { const v = digits(s).replace(',', '.'); return v === '' ? null : Number(v); };
let toastTimer;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3200); }
function fmtDate(s) { try { return new Date(s).toLocaleString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Baghdad' }).replace(',', ''); } catch { return s; } }
function applyLang() { document.documentElement.lang = lang; document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = t('title'); }

/* ---------- State ---------- */
let session = null, profile = null, tab = 'new', options = { team: [], feeder: [], transformer: [] };
const NO_PHOTOS = { old: null, new: null, final: null, seal_bottom: null, seal_top: null, coupon: null };
let gps = null, photos = { ...NO_PHOTOS }, formMsg = null, sending = false;
let plans = { 1: 462500, 2: 231250, 3: 154000 }, enc = { on: false, plan: 0, place: '', got: false }, payRows = [], payFilter = { status: '', q: '', team: '', plan: '' }, paySel = null, payGone = null, payTab = 'live';
const NO_FILTER = { q: '', status: '', team: '', mtype: '', from: '', to: '', by: '', feeder: '', kind: '', note: '' };
let records = [], filter = { ...NO_FILTER };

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
  tab = profile.role === 'payments' ? 'pay' : ['office', 'viewer'].includes(profile.role) ? 'records' : 'new';
  renderShell();
}

async function loadPlans() {
  const { data } = await sb.from('encroachment_plans').select('instalments,amount_each');
  (data || []).forEach((p) => { plans[p.instalments] = p.amount_each; });
}
async function loadOptions() {
  await loadPlans();
  // One request per list: the database answers at most 1,000 rows per request, and transformers alone are near that.
  options = { team: [], feeder: [], transformer: [] };
  await Promise.all(Object.keys(options).map(async (kind) => {
    for (let from = 0; ; from += 1000) {
      const { data } = await sb.from('lookup_options').select('id,kind,value').eq('kind', kind).order('value').range(from, from + 999);
      options[kind].push(...(data || []));
      if (!data || data.length < 1000) break;
    }
  }));
}

/* ---------- Icons ---------- */
const ICONS = {
  plus: '<path d="M12 5v14M5 12h14"/>', list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>', meter: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 8h8M8 12h5"/><circle cx="15" cy="16" r="1.5"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  note: '<path d="M5 4h14v16H5z"/><path d="M8 9h8M8 13h8M8 17h5"/>', send: '<path d="M4 12l16-8-6 16-3-7z"/>', check: '<path d="M5 12l5 5 9-10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', undo: '<path d="M9 7L4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 0 10h-2"/>', pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  chevl: '<path d="M15 5l-7 7 7 7"/>', chevr: '<path d="M9 5l7 7-7 7"/>', dl: '<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', trash: '<path d="M4 7h16M10 11v6M14 11v6"/><path d="M6 7l1 13h10l1-13M9 7V4h6v3"/>', alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>', cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'
};
const ic = (k) => `<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
const plural = (n, one, two, few, many) => (lang !== 'ar' ? `${n} ${n === 1 ? one : many}` : n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`);

/* ---------- Login and sign-up ---------- */
async function renderLogin(err, mode = 'in', keep = {}) {
  applyLang();
  let teams = [];
  if (mode === 'up') {
    const { data } = await sb.from('lookup_options').select('value').eq('kind', 'team').order('value');
    teams = data || [];
  }
  const up = mode === 'up';
  app.innerHTML = `<div class="signin"><div class="top"><span class="lg"><img src="logo.svg" alt=""></span><b>${t('title')}</b><small>${t('company')}</small></div>
  <div class="sheet"><form id="lf" novalidate>
    <h2>${up ? t('createAccount') : t('welcome')}</h2><p class="hint" style="margin:0 0 6px">${up ? t('signUpHint') : t('signInHint')}</p>
    ${up ? `<label for="fn">${t('fullName')}</label><input id="fn" autocomplete="name" required value="${esc(keep.fn || '')}">` : ''}
    <label for="em">${t('email')}</label><input id="em" type="email" autocomplete="username" required value="${esc(keep.em || '')}">
    <label for="pw">${t('password')}</label><input id="pw" type="password" autocomplete="${up ? 'new-password' : 'current-password'}" required>
    ${up ? `<label for="tm">${t('team')}</label><select id="tm" required><option value="">${t('select')}</option>${teams.map((o) => `<option ${keep.tm === o.value ? 'selected' : ''}>${esc(o.value)}</option>`).join('')}</select>
    <label for="tc">${t('teamCode')}</label><input id="tc" autocomplete="off" autocapitalize="none" required value="${esc(keep.tc || '')}">` : ''}
    ${err ? `<div class="msg bad" style="margin:14px 0 0">${ic('alert')}<span>${esc(err)}</span></div>` : ''}
    <button class="primary full" id="lb" style="margin-top:18px">${up ? t('signUp') : t('signIn')}</button>
    <div class="links"><button type="button" class="ghost small" id="sw">${up ? t('haveAccount') : t('noAccount')}</button><button type="button" class="ghost small" id="lg">${t('lang')}</button></div>
  </form></div></div>`;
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
  const payer = profile.role === 'payments', viewer = profile.role === 'viewer';
  const office = profile.role !== 'supervisor' && !payer;
  const tabs = [];
  if (!['office', 'viewer', 'payments'].includes(profile.role)) tabs.push(['new', t('newInst'), 'plus'], ['mine', t('myRecords'), 'list']);
  if (office) tabs.push(['records', t('records'), 'list']);
  if (payer || profile.role === 'admin') tabs.push(['pay', t('payTab'), 'cash']);
  if (office && !viewer) tabs.push(['lists', t('lists'), 'gear']);
  const initial = esc((profile.full_name || '?').trim().charAt(0));
  app.innerHTML = `<header class="hd"><div class="in"><div class="r"><span class="lg"><img src="logo.svg" alt=""></span><span class="nm"><b>${t('title')}</b><small>${esc(profile.full_name || '')}</small></span>
    <button class="hchip" id="lg">${t('lang')}</button><button class="hchip" id="so" title="${esc(profile.full_name || '')}">${t('signOut')}</button></div>
    ${tabs.length > 1 ? `<nav class="tabs">${tabs.map(([k, l, i]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${ic(i)}${l}</button>`).join('')}</nav>` : ''}</div></header>
  <main id="main"></main>`;
  void initial;
  $('#lg').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('lang', lang); renderShell(); };
  $('#so').onclick = async () => { await sb.auth.signOut(); profile = null; renderLogin(); };
  app.querySelectorAll('.tabs button').forEach((b) => (b.onclick = () => { tab = b.dataset.t; formMsg = null; renderShell(); }));
  if (tab === 'new') renderForm(); else if (tab === 'mine') renderMine(); else if (tab === 'records') renderRecords(); else if (tab === 'pay') renderPay(); else renderLists();
}

/* ---------- New installation form ---------- */
function field(id, label, extra = '', req = true, type = 'text', mode = '') {
  return `<label for="${id}">${label}${req ? ' <span class="req">*</span>' : ` <span class="op">(${t('optional')})</span>`}</label><input id="${id}" type="${type}" ${mode ? `inputmode="${mode}"` : ''} autocomplete="off" ${extra}>`;
}
function photoTile(key, label, req) {
  const p = photos[key];
  return `<label class="tile ${p ? 'done' : ''}">${p ? `<img src="${p.url}" alt="">` : ic('cam')}<b>${label}${req ? ' <span class="req">*</span>' : ''}</b>${p ? '' : `<span>${t('tapPhoto')}</span>`}
    <input type="file" accept="image/*" capture="environment" data-ph="${key}"></label>`;
}
function datalist(id, kind) { return `<datalist id="${id}">${options[kind].map((o) => `<option value="${esc(o.value)}">`).join('')}</datalist>`; }
const sec = (n, c, i, title, extra = '') => `<div class="sh"><span class="ti ${c}">${ic(i)}</span><b>${n}. ${title}</b>${extra}</div>`;
const PHOTO_LIST = [['old', 'pOld', false], ['new', 'pNew', true], ['final', 'pFinal', true], ['seal_top', 'pSealTop', true], ['seal_bottom', 'pSealBottom', true], ['coupon', 'pCoupon', true]];

/** What is typed in the form is kept (per user, on this phone) until it is sent, so switching tabs or reopening the page loses nothing. Photos stay in memory only. */
const draftKey = () => `formDraft:${session.user.id}`;
function loadDraft() { try { return JSON.parse(localStorage.getItem(draftKey()) || 'null'); } catch { return null; } }
function saveDraft() { if ($('#f')) localStorage.setItem(draftKey(), JSON.stringify({ ...readDraft(), enc })); }
function clearDraft() { localStorage.removeItem(draftKey()); }
function renderForm() {
  const m = $('#main'); m.className = '';
  const draft = loadDraft(); if (draft && draft.enc) enc = { on: !!draft.enc.on, plan: Number(draft.enc.plan) || 0, place: PLACES.includes(draft.enc.place) ? draft.enc.place : '', got: !!draft.enc.got };
  const teamOpts = options.team.map((o) => `<option ${profile.team === o.value ? 'selected' : ''}>${esc(o.value)}</option>`).join('');
  m.innerHTML = `${formMsg ? `<div class="msg ${formMsg.ok ? 'ok' : 'bad'}">${ic(formMsg.ok ? 'check' : 'alert')}<span>${esc(formMsg.text)}</span></div>` : ''}
  <form id="f" novalidate>
   <div class="card">${sec(1, 'c1', 'user', t('s1'))}
    <label for="team">${t('team')} <span class="req">*</span></label>
    <select id="team"><option value="">${t('select')}</option>${teamOpts}</select>
    ${field('technician', t('technician'))}
    <label class="swr"><span class="x"><b>${t('encT')}</b><span>${t('encS')}</span></span><input type="checkbox" id="enc" ${enc.on ? 'checked' : ''}><span class="tg"></span></label>
    <label for="account">${t('account')} <span id="accstar"></span></label><input id="account" type="text" inputmode="numeric" autocomplete="off">
    <label for="cname">${t('cname')} <span id="namestar"></span></label><input id="cname" type="text" autocomplete="off">
    <div id="encPhone">${field('phone', t('phone'), 'dir="ltr"', false, 'tel', 'numeric')}<p class="hint">${t('phoneH')}</p></div>
    ${field('area', t('area'))}
    <div class="row"><div>${field('feeder', t('feeder'), 'list="dl-feeder"')}</div><div>${field('transformer', t('transformer'), 'list="dl-transformer"')}</div></div>
    ${datalist('dl-feeder', 'feeder')}${datalist('dl-transformer', 'transformer')}
   </div>
   <div class="card">${sec(2, 'c2', 'meter', t('s2'))}
    <label>${t('mtype')} <span class="req">*</span></label>
    <div class="opts">${['single_phase', 'three_phase', 'ct'].map((v) => `<label><input type="radio" name="mtype" value="${v}">${t(v)}</label>`).join('')}</div>
    <div class="row"><div>${field('old_serial', t('oldSerial'), '', false, 'text', 'numeric')}</div><div>${field('old_reading', t('oldReading'), '', false, 'text', 'decimal')}</div></div>
    ${field('new_serial', t('newSerial'), '', true, 'text', 'numeric')}
   </div>
   <div class="card enc" id="encPay"><div class="sh"><span class="ti c6">${ic('cash')}</span><b>${t('s6')}</b><span class="cnt">${t('encBadge')}</span></div>
    <label>${t('plan')} <span class="req">*</span></label>
    <div class="opts">${[1, 2, 3].map((p) => `<label><input type="radio" name="plan" value="${p}" ${enc.plan === p ? 'checked' : ''}>${t('p' + p)}<small>${money(p === 1 ? plans[1] : plans[p])}${p > 1 ? ' ' + t('each') : ''}</small></label>`).join('')}</div>
    <div id="sched"></div>
    ${placeBox('place', t('placeQ1'), enc.place)}
    <label class="ck"><input type="checkbox" id="got" ${enc.got ? 'checked' : ''}><i></i><span id="gotT"></span></label>
    ${field('receipt', t('rcpt'), 'inputmode="numeric" dir="ltr"', false)}</div>
   <div class="card">${sec(3, 'c3', 'pin', t('gps'))}<button type="button" class="gpsb" id="gpsb"></button></div>
   <div class="card">${sec(4, 'c4', 'cam', t('photos'), '<span class="cnt" id="pcount" dir="ltr"></span>')}
    <div class="pg">${PHOTO_LIST.map(([k, l, r]) => photoTile(k, t(l), r)).join('')}</div>
    <div class="row"><div>${field('seal_top_no', t('sealTopNo'), 'dir="ltr"', true, 'text', 'numeric')}</div><div>${field('seal_bottom_no', t('sealBottomNo'), 'dir="ltr"', true, 'text', 'numeric')}</div></div>
   </div>
   <div class="card">${sec(5, 'c5', 'note', t('notes'))}<textarea id="notes" aria-label="${t('notes')}"></textarea></div>
   <p class="err" id="ferr" role="alert"></p>
  </form>
  <div class="sendbar"><div class="in"><span class="pr"><b id="left"></b><span class="bar"><i id="barf"></i></span></span>
   <button class="primary gold" id="sub" form="f" type="submit">${ic('send')}${t('submit')}</button></div></div>`;
  paintGps(); paintEnc();
  $('#enc').onchange = (e) => { enc.on = e.target.checked; if (!enc.on) { enc.plan = 0; enc.place = ''; enc.got = false; } paintEnc(); paintLeft(); };
  m.querySelectorAll('input[name=plan]').forEach((r) => (r.onchange = () => { enc.plan = Number(r.value); paintEnc(); paintLeft(); }));
  m.querySelectorAll('input[name=place]').forEach((r) => (r.onchange = () => { enc.place = r.value; paintLeft(); }));
  $('#got').onchange = (e) => { enc.got = e.target.checked; paintLeft(); };
  $('#gpsb').onclick = getGps;
  m.querySelectorAll('input[type=file]').forEach((inp) => (inp.onchange = onPhoto));
  $('#f').onsubmit = submitForm;
  $('#f').addEventListener('input', paintLeft); $('#f').addEventListener('change', paintLeft);
  $('#f').addEventListener('input', saveDraft); $('#f').addEventListener('change', saveDraft);
  if (draft) { writeDraft(draft); paintEnc(); }
  paintLeft();
}

const PLACES = ['home', 'company'];
const placeText = (v) => t(v === 'home' ? 'atHome' : 'atCompany');
/** Where an encroachment payment was paid: one of two, always needed (client edit 2026-12-26). */
const placeBox = (name, label, value) => `<label>${label} <span class="req">*</span></label><div class="opts two" role="radiogroup" aria-label="${label}">${PLACES.map((v) => `<label><input type="radio" name="${name}" value="${v}" ${value === v ? 'checked' : ''}>${placeText(v)}</label>`).join('')}</div>`;
const money = (n) => `<bdi dir="ltr">${Number(n).toLocaleString('en-US')}</bdi> ${lang === 'ar' ? 'د.ع' : 'IQD'}`;
const plusMonths = (iso, k) => { const [y, m, d] = iso.split('-').map(Number); const last = new Date(Date.UTC(y, m + k, 0)).getUTCDate(); const x = new Date(Date.UTC(y, m - 1 + k, Math.min(d, last))); return x.toISOString().slice(0, 10); };
const dmy = (iso) => iso.split('-').reverse().join('/');
const cleanPhone = (s) => digits(s).replace(/[\s\-()]/g, '').replace(/^(\+|00)?964/, '0');
/** Shows or hides the encroachment parts of the form and fills the plan's schedule. */
function paintEnc() {
  const on = enc.on;
  $('#encPhone').hidden = !on; $('#encPay').hidden = !on;
  $('#accstar').innerHTML = on ? `<span class="op">(${t('optional')})</span>` : '<span class="req">*</span>';
  $('#namestar').innerHTML = on ? '<span class="req">*</span>' : `<span class="op">(${t('optional')})</span>`;
  const sc = $('#sched'), p = enc.plan;
  if (!on || !p) { sc.innerHTML = ''; $('#gotT').textContent = t('gotIt'); return; }
  const today = iraqDate(new Date().toISOString());
  sc.innerHTML = `<span class="lab">${t('sched')}</span>` + Array.from({ length: p }, (_, i) => `<div class="ins ${i ? '' : 'now'}"><span class="n">${i + 1}</span><span class="x"><b>${i ? `${t('dueOn')} <bdi dir="ltr">${dmy(plusMonths(today, i))}</bdi>` : t('nowLbl')}</b></span><span class="a">${money(plans[p])}</span></div>`).join('');
  $('#gotT').innerHTML = `${t('gotIt')}: ${money(plans[p])}`;
}

/** What is still missing before the form can be sent, said in the bar at the bottom. */
function paintLeft() {
  const left = $('#left'); if (!left) return;
  const v = readDraft();
  const fields = ['team', 'technician', ...(enc.on ? ['cname'] : ['account']), 'area', 'feeder', 'transformer', 'new_serial', 'seal_top_no', 'seal_bottom_no'].filter((k) => !String(v[k] || '').trim()).length + (v.mtype ? 0 : 1) + (enc.on ? (enc.plan ? 0 : 1) + (enc.place ? 0 : 1) + (enc.got ? 0 : 1) : 0);
  const need = PHOTO_LIST.filter(([k, , r]) => r || (k === 'old' && digits(v.old_serial))).map(([k]) => k);
  const ph = need.filter((k) => !photos[k]).length;
  const total = 9 + (enc.on ? 3 : 0) + need.length + 1, done = total - fields - ph - (gps ? 0 : 1);
  const parts = [];
  if (fields) parts.push(plural(fields, t('f1'), t('f2'), t('fFew'), t('fMany')));
  if (ph) parts.push(plural(ph, t('ph1'), t('ph2'), t('phFew'), t('phMany')));
  if (!gps) parts.push(t('gpsWord'));
  left.className = parts.length ? '' : 'ok';
  left.textContent = parts.length ? `${t('left')}: ${parts.join(' · ')}` : t('ready');
  $('#barf').style.width = `${Math.round((done / total) * 100)}%`;
  const pc = $('#pcount'); if (pc) pc.textContent = `${need.length - ph} / ${need.length}`;
}

function paintGps() {
  const b = $('#gpsb'); if (!b) return;
  if (gps) { b.className = 'gpsb ok'; b.innerHTML = `${ic('check')}<span><b>${t('gpsFound')}</b><span dir="ltr">${gps.lat.toFixed(6)}, ${gps.lng.toFixed(6)} · ±${Math.round(gps.acc)} m</span></span>`; }
  else { b.className = 'gpsb'; b.innerHTML = `${ic('pin')}<span><b>${t('getGps')}</b><span>${t('gpsHint')}</span></span>`; }
  paintLeft();
}
function getGps() {
  const b = $('#gpsb');
  if (!navigator.geolocation) { toast(t('needGps')); return; }
  b.className = 'gpsb wait'; b.innerHTML = `${ic('clock')}<span><b>${t('gpsWait')}</b></span>`;
  navigator.geolocation.getCurrentPosition(
    (p) => { gps = { lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }; paintGps(); },
    () => { paintGps(); toast(t('needGps')); },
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
    const keep = readDraft(); renderForm(); writeDraft(keep); paintLeft();
  } catch { toast(t('failed')); }
}
const SEAL_RE = /^[0-9]{3,15}$/;
const DRAFT_IDS = ['phone', 'receipt', 'team', 'technician', 'account', 'cname', 'area', 'feeder', 'transformer', 'old_serial', 'old_reading', 'new_serial', 'seal_top_no', 'seal_bottom_no', 'notes'];
function readDraft() { const d = {}; DRAFT_IDS.forEach((i) => { const el = $('#' + i); if (el) d[i] = el.value; }); const r = document.querySelector('input[name=mtype]:checked'); d.mtype = r ? r.value : ''; return d; }
function writeDraft(d) { DRAFT_IDS.forEach((i) => { const el = $('#' + i); if (el && d[i] !== undefined) el.value = d[i]; }); if (d.mtype) { const r = document.querySelector(`input[name=mtype][value=${d.mtype}]`); if (r) r.checked = true; } }

function showErr(msg) { const e = $('#ferr'); e.textContent = msg; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
async function submitForm(e) {
  e.preventDefault(); if (sending) return;
  const err = $('#ferr'); err.textContent = '';
  const v = readDraft();
  const need = [['team', t('team')], ['technician', t('technician')], ...(enc.on ? [['cname', t('cname')]] : [['account', t('account')]]), ['area', t('area')], ['feeder', t('feeder')], ['transformer', t('transformer')], ['new_serial', t('newSerial')]];
  for (const [k, l] of need) if (!String(v[k] || '').trim()) { showErr(`${t('required')}: ${l}`); $('#' + k).focus(); return; }
  if (!v.mtype) { showErr(`${t('required')}: ${t('mtype')}`); return; }
  if (enc.on) {
    if (cleanPhone(v.phone) && !/^07[0-9]{9}$/.test(cleanPhone(v.phone))) { showErr(t('needPhone')); $('#phone').focus(); return; }
    if (!enc.plan) { showErr(t('needPlan')); return; }
    if (!enc.place) { showErr(t('needPlace')); return; }
    if (!enc.got) { showErr(t('needGot')); return; }
  }
  const oldReading = num(v.old_reading);
  if (Number.isNaN(oldReading)) { showErr(`${t('required')}: ${t('oldReading')}`); return; }
  if (!gps) { showErr(t('needGps')); return; }
  if (!photos.new) { showErr(`${t('needPhoto')}: ${t('pNew')}`); return; }
  if (!photos.final) { showErr(`${t('needPhoto')}: ${t('pFinal')}`); return; }
  for (const [k, l] of [['seal_top', 'pSealTop'], ['seal_bottom', 'pSealBottom'], ['coupon', 'pCoupon']]) if (!photos[k]) { showErr(`${t('needPhoto')}: ${t(l)}`); return; }
  for (const [k, l] of [['seal_top_no', 'sealTopNo'], ['seal_bottom_no', 'sealBottomNo']]) {
    if (!digits(v[k])) { showErr(`${t('required')}: ${t(l)}`); $('#' + k).focus(); return; }
    if (!SEAL_RE.test(digits(v[k]))) { showErr(t('sealBad')); $('#' + k).focus(); return; }
  }
  if (digits(v.old_serial) && !photos.old) { showErr(`${t('needPhoto')}: ${t('pOld')}`); return; }

  sending = true; $('#sub').disabled = true; $('#sub').innerHTML = `${ic('clock')}${t('sending')}`;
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
      client_id: cid, team: v.team, technician: v.technician.trim(), customer_account: digits(v.account), customer_name: v.cname.trim() || null,
      area: v.area.trim(), feeder: v.feeder.trim(), transformer: v.transformer.trim(), meter_type: v.mtype,
      old_serial: digits(v.old_serial) || null, old_reading: oldReading, new_serial: digits(v.new_serial), 
      latitude: gps.lat, longitude: gps.lng, gps_accuracy_m: Math.round(gps.acc),
      photo_old: paths.old || null, photo_new: paths.new, photo_final: paths.final,
      photo_seal_bottom: paths.seal_bottom || null, photo_seal_top: paths.seal_top || null, photo_coupon: paths.coupon || null,
      seal_top_no: digits(v.seal_top_no), seal_bottom_no: digits(v.seal_bottom_no), notes: v.notes.trim() || null
    };
    if (enc.on) Object.assign(row, { is_encroachment: true, customer_phone: cleanPhone(v.phone) || null, payment_plan: enc.plan, first_receipt_no: digits(v.receipt) || null, first_paid_place: enc.place });
    const { data: saved, error } = await sb.from('installations').insert(row).select('task_id').single();
    if (error) throw error;
    photos = { ...NO_PHOTOS }; gps = null; clearDraft();
    formMsg = { ok: true, text: saved && saved.task_id ? t(enc.on ? 'sentEnc' : 'sentNo').replace('{no}', saved.task_id) : t('sent') };
    enc = { on: false, plan: 0, place: '', got: false };
    sending = false; renderForm(); window.scrollTo(0, 0);
  } catch (x) {
    sending = false; $('#sub').disabled = false; $('#sub').innerHTML = `${ic('send')}${t('submit')}`;
    err.textContent = x && x.code === '23505' ? t('dupSerial') : t('failed');
  }
}

/* ---------- Supervisor: my records ---------- */
async function renderMine() {
  const m = $('#main'); m.className = ''; m.innerHTML = `<p class="hint">${t('loading')}</p>`;
  const { data, error } = await sb.from('installations').select('*').eq('submitted_by', session.user.id).order('submitted_at', { ascending: false }).limit(100);
  if (error) { m.innerHTML = `<div class="msg bad">${ic('alert')}<span>${t('failed')}</span></div>`; return; }
  const n = (s) => data.filter((r) => r.status === s).length;
  const encIds = data.filter((r) => r.is_encroachment).map((r) => r.id);
  const pays = {};
  if (encIds.length) { const { data: pr } = await sb.from('encroachment_payments').select('installation_id,amount,paid_on').in('installation_id', encIds); (pr || []).forEach((p) => { const o = pays[p.installation_id] || (pays[p.installation_id] = { paid: 0, left: 0 }); if (p.paid_on) o.paid += p.amount; else o.left += p.amount; }); }
  const encCard = (r) => { const p = pays[r.id] || { paid: 0, left: 0 }; const tot = p.paid + p.left || 1; return `<button class="rc enc" data-id="${r.id}"><span class="t"><b>${esc(r.task_id)}</b><span>${statusChip(r)}</span></span>
     <span class="s">${esc(r.new_serial)}</span><span class="m2">${esc(r.customer_name || '')} · <bdi dir="ltr">${esc(r.customer_phone || '')}</bdi></span>
     <span class="m2">${t('paidW')} ${money(p.paid)} · ${t('leftW')} ${money(p.left)}</span><span class="prog"><i style="width:${Math.round((p.paid / tot) * 100)}%"></i></span>
     ${r.review_note ? `<span class="why ${r.status === 'returned' ? '' : 'note'}" style="display:block">${t('reviewNote')}: ${esc(r.review_note)}</span>` : ''}</button>`; };
  m.innerHTML = `<div class="sum"><div class="p"><b>${n('pending')}</b><span>${t('pending')}</span></div><div class="a"><b>${n('approved')}</b><span>${t('approved')}</span></div><div class="r"><b>${n('returned')}</b><span>${t('returned')}</span></div></div>
   ${data.length ? data.map((r) => r.is_encroachment ? encCard(r) : `<button class="rc ${r.status}" data-id="${r.id}"><span class="t"><b>${esc(r.task_id)}</b><span>${statusChip(r)}</span></span>
     <span class="s">${esc(r.new_serial)}</span><span class="m2">${esc(r.area)} · <bdi dir="ltr">${fmtDate(r.submitted_at)}</bdi></span>
     ${r.review_note ? `<span class="why ${r.status === 'returned' ? '' : 'note'}" style="display:block">${t('reviewNote')}: ${esc(r.review_note)}</span>` : ''}</button>`).join('') : `<p class="hint">${t('empty')}</p>`}`;
  m.querySelectorAll('.rc').forEach((el) => (el.onclick = () => openRecord(el.dataset.id, data, false)));
}

/* ---------- Office: records ---------- */
let selected = null;
/** A wide list's sideways bar stays at the bottom of the screen (its own bar would sit under the last row), and the list keeps its place when it is drawn again. */
const SIDE_BAR = '<div class="hbar" aria-hidden="true"><i></i></div>', sideAt = {};
function keepSideBar(root, name) {
  const box = $('.scroll', root), bar = $('.hbar', root); if (!box || !bar) return;
  const size = () => { bar.hidden = box.scrollWidth <= box.clientWidth + 1; bar.firstChild.style.width = `${box.scrollWidth}px`; };
  const follow = (from, to) => { if (Math.abs(to.scrollLeft - from.scrollLeft) > 1) to.scrollLeft = from.scrollLeft; };
  size(); box.scrollLeft = sideAt[name] || 0; follow(box, bar);
  box.onscroll = () => { sideAt[name] = box.scrollLeft; follow(box, bar); }; bar.onscroll = () => follow(bar, box);
  new ResizeObserver(() => { size(); follow(box, bar); }).observe(box);
}
const wideScreen = () => window.matchMedia('(min-width: 1000px)').matches;
const narrow = () => window.matchMedia('(max-width: 699px)').matches;
async function renderRecords() {
  const m = $('#main'); m.className = 'wide'; m.innerHTML = `<p class="hint">${t('loading')}</p>`;
  // The database sends at most 1,000 rows per request: read in pages until every record is here.
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from('installations').select('*').order('submitted_at', { ascending: false }).order('id').range(from, from + 999);
    if (error) { m.innerHTML = `<div class="msg bad">${ic('alert')}<span>${t('failed')}</span></div>`; return; }
    rows.push(...data); if (data.length < 1000) break;
  }
  records = rows;
  const names = await profileNames(records.map((r) => r.submitted_by));
  records.forEach((r) => (r._by = names[r.submitted_by] || ''));
  drawRecords();
}
async function profileNames(ids) {
  const u = [...new Set(ids)]; if (!u.length) return {};
  const { data } = await sb.from('profiles').select('id,full_name').in('id', u);
  const o = {}; (data || []).forEach((p) => (o[p.id] = p.full_name)); return o;
}
/** The Iraq date of a record (YYYY-MM-DD), for the date filter. */
const iraqDate = (iso) => new Date(new Date(iso).getTime() + 3 * 3600 * 1000).toISOString().slice(0, 10);
/** The feeder is typed by hand, so one feeder has many spellings (01 - الشهيد, الشهيد ٠١, شهيد١). Its key: the name without ال, and the number. */
function feederKey(v) {
  const x = digits(v).replace(/[\u0640\u064B-\u0652]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/[یى]/g, 'ي').replace(/ک/g, 'ك').replace(/ة/g, 'ه').toLowerCase();
  const no = x.match(/\d+/), name = x.replace(/[^\p{L}]+/gu, ' ').trim().split(' ').map((w) => w.replace(/^ال(?=..)/, '')).join(' ');
  return { name, key: no ? `${name}|${Number(no[0])}` : name };
}
/** Every record gets its feeder's key (_feeder); the list shows each feeder once, in its most used spelling. A name without a number joins the one numbered feeder of that name. */
function groupFeeders(rows) {
  const numbered = {}, groups = {};
  const keys = rows.map((r) => feederKey(r.feeder)); keys.forEach((k) => { if (k.key !== k.name) (numbered[k.name] ||= new Set()).add(k.key); });
  rows.forEach((r, i) => { const { name, key } = keys[i], same = numbered[name]; r._feeder = key === name && same && same.size === 1 ? [...same][0] : key;
    if (!r._feeder) return; const g = (groups[r._feeder] ||= {}), w = String(r.feeder).trim(); g[w] = (g[w] || 0) + 1; });
  return Object.entries(groups).map(([key, g]) => [key, Object.entries(g).sort((a, b) => b[1] - a[1])[0][0]]).sort((a, b) => a[1].localeCompare(b[1], 'ar'));
}
const FILTERS = {
  status: (r) => !filter.status || r.status === filter.status, team: (r) => !filter.team || r.team === filter.team, mtype: (r) => !filter.mtype || r.meter_type === filter.mtype,
  by: (r) => !filter.by || r.submitted_by === filter.by, feeder: (r) => !filter.feeder || r._feeder === filter.feeder,
  kind: (r) => !filter.kind || (filter.kind === 'enc') === !!r.is_encroachment, note: (r) => !filter.note || !!String(r.notes || '').trim(),
  dates: (r) => (!filter.from || iraqDate(r.submitted_at) >= filter.from) && (!filter.to || iraqDate(r.submitted_at) <= filter.to),
  q: (r) => { const q = filter.q.toLowerCase(); return !q || [r.task_id, r.customer_account, r.customer_name, r.new_serial, r.old_serial, r.area, r.feeder, r.transformer, r.team, r.technician, r._by].some((x) => String(x || '').toLowerCase().includes(q)); },
};
/** The records that pass every filter, except the one named in skip (so its own buttons can show their numbers). */
const matching = (skip) => records.filter((r) => Object.entries(FILTERS).every(([k, ok]) => k === skip || ok(r)));
function drawRecords() {
  const m = $('#main'), feeders = groupFeeders(records), supers = [...new Map(records.map((r) => [r.submitted_by, r._by]))].filter(([, n]) => n).sort((a, b) => a[1].localeCompare(b[1], 'ar'));
  if (!feeders.some(([k]) => k === filter.feeder)) filter.feeder = ''; if (!supers.some(([k]) => k === filter.by)) filter.by = '';
  const list = matching(), base = matching('status'), kinds = matching('kind'), noted = matching('note').filter((r) => String(r.notes || '').trim()).length;
  const pick = (id, label, all, opts, on) => `<select id="${id}" aria-label="${label}"><option value="">${all}</option>${opts.map(([v, n]) => `<option value="${esc(v)}" ${on === v ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
  const tick = (k, v, label, n) => `<button class="fl ${filter[k] === v ? 'on' : ''}" data-fl="${k}" data-v="${v}" aria-pressed="${filter[k] === v}">${label}<b>${n}</b></button>`;
  const keepFocus = document.activeElement && document.activeElement.id === 'q';
  const teams = [...new Set(records.map((r) => r.team).filter(Boolean))].sort();
  const kp = [['', t('all'), 'list', 'c1'], ['pending', t('pending'), 'clock', 'c2'], ['approved', t('approved'), 'check', 'c5'], ['returned', t('returned'), 'undo', 'cr']];
  const count = (s) => (s ? base.filter((r) => r.status === s).length : base.length);
  m.innerHTML = `<div class="rev"><div>
   <div class="kp">${kp.map(([s, l, i, c]) => `<button data-st="${s}" class="${filter.status === s ? 'on' : ''}"><span class="ti ${c}" ${c === 'cr' ? 'style="background:var(--badbg);color:var(--bad)"' : ''}>${ic(i)}</span><span><b>${count(s)}</b><span>${l}</span></span></button>`).join('')}</div>
   <div class="tools"><input id="q" type="search" placeholder="${t('search')}" value="${esc(filter.q)}" aria-label="${t('search')}">
    <select id="tmf" aria-label="${t('team')}"><option value="">${t('allTeams')}</option>${teams.map((x) => `<option ${filter.team === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
    <select id="mtf" aria-label="${t('mtype')}"><option value="">${t('allTypes')}</option>${['single_phase', 'three_phase', 'ct'].map((v) => `<option value="${v}" ${filter.mtype === v ? 'selected' : ''}>${t(v)}</option>`).join('')}</select>
    ${pick('byf', t('supervisorW'), t('allSup'), supers, filter.by)}${pick('fdf', t('feeder'), t('allFeeders'), feeders, filter.feeder)}
    <span class="fls" role="group" aria-label="${t('moreFilters')}">${tick('kind', 'enc', t('encBadge'), kinds.filter((r) => r.is_encroachment).length)}${tick('kind', 'normal', t('normalK'), kinds.filter((r) => !r.is_encroachment).length)}${tick('note', '1', t('hasNote'), noted)}</span>
    <span class="dates"><label for="df">${t('from')}</label><input id="df" type="date" value="${filter.from}"><label for="dt">${t('to')}</label><input id="dt" type="date" value="${filter.to}">
     <button class="ghost small" id="dtoday">${t('today')}</button>${filter.from || filter.to ? `<button class="ghost small" id="dclr" aria-label="${t('clearDates')}">${ic('x')}</button>` : ''}</span></div>
   <div class="lrow"><p class="hint">${list.length} ${t('ofLabel')} ${records.length}</p>${Object.values(filter).some(Boolean) ? `<button class="ghost small" id="fclr">${ic('x')}${t('clearAll')}</button>` : ''}<span class="sp"></span>
    <button class="ghost small" id="ex">${ic('dl')}${t('exportCsv')}</button><button class="ghost small" id="exs">${ic('dl')}${t('exportSeals')}</button></div>
   ${narrow() ? `<div>${list.map((r) => `<button class="rc ${r.status}" data-id="${r.id}"><span class="t"><b>${esc(r.task_id)}</b><span>${statusChip(r)}</span></span>
     <span class="s">${esc(r.new_serial)}</span><span class="m2">${esc(r.team)} · ${esc(r._by)} · <bdi dir="ltr">${fmtDate(r.submitted_at)}</bdi></span></button>`).join('')}</div>` : `<div class="scroll"><table class="tbl"><thead><tr><th>${t('taskId')}</th><th>${t('when')}</th><th>${t('team')}</th><th>${t('account')}</th><th>${t('newSerial')}</th><th>${t('area')}</th><th>${t('by')}</th><th>${t('status')}</th></tr></thead>
   <tbody>${list.map((r) => `<tr class="click ${selected === r.id ? 'sel' : ''}" data-id="${r.id}" tabindex="0"><td><b>${esc(r.task_id)}</b></td><td><bdi dir="ltr">${fmtDate(r.submitted_at)}</bdi></td><td>${esc(r.team)}</td><td>${eqNum(r.customer_account)}</td><td>${eqNum(r.new_serial)}</td><td>${esc(r.area)}</td><td>${esc(r._by)}</td><td>${statusChip(r)}</td></tr>`).join('')}</tbody></table></div>${SIDE_BAR}`}
   ${list.length ? '' : `<p class="hint">${t('empty')}</p>`}
  </div><aside class="rp" id="rp"></aside></div>`;
  keepSideBar(m, 'records');
  $('#q').oninput = (e) => { filter.q = e.target.value; drawRecords(); };
  if (keepFocus) { const q = $('#q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  $('#tmf').onchange = (e) => { filter.team = e.target.value; drawRecords(); };
  $('#mtf').onchange = (e) => { filter.mtype = e.target.value; drawRecords(); };
  $('#byf').onchange = (e) => { filter.by = e.target.value; drawRecords(); };
  $('#fdf').onchange = (e) => { filter.feeder = e.target.value; drawRecords(); };
  m.querySelectorAll('[data-fl]').forEach((b) => (b.onclick = () => { const { fl, v } = b.dataset; filter[fl] = filter[fl] === v ? '' : v; drawRecords(); $(`[data-fl="${fl}"][data-v="${v}"]`).focus(); }));
  if ($('#fclr')) $('#fclr').onclick = () => { filter = { ...NO_FILTER }; drawRecords(); };
  $('#df').onchange = (e) => { filter.from = e.target.value; drawRecords(); };
  $('#dt').onchange = (e) => { filter.to = e.target.value; drawRecords(); };
  $('#dtoday').onclick = () => { filter.from = filter.to = iraqDate(new Date().toISOString()); drawRecords(); };
  if ($('#dclr')) $('#dclr').onclick = () => { filter.from = filter.to = ''; drawRecords(); };
  m.querySelectorAll('.kp button').forEach((b) => (b.onclick = () => { filter.status = b.dataset.st; drawRecords(); }));
  $('#ex').onclick = () => exportCsv(list);
  $('#exs').onclick = () => exportSeals(list);
  const canReview = profile.role !== 'viewer';
  const open = (id) => { if (wideScreen()) { selected = id; drawRecords(); } else openRecord(id, list, canReview); };
  m.querySelectorAll('.rc').forEach((el) => (el.onclick = () => open(el.dataset.id)));
  m.querySelectorAll('tr.click').forEach((tr) => { tr.onclick = () => open(tr.dataset.id); tr.onkeydown = (e) => { if (e.key === 'Enter') open(tr.dataset.id); }; });
  const rp = $('#rp'); const sel = records.find((r) => r.id === selected);
  if (sel) renderDetail(rp, sel, canReview, null, navFor(list, sel.id, (id) => { selected = id; drawRecords(); }));
  else rp.innerHTML = `<div class="empty">${ic('list')}<div>${t('pickRecord')}</div></div>`;
}
const statusChip = (r) => `<span class="chip ${r.status}">${t(r.status)}</span>${r.is_encroachment ? `<span class="chip enc">${t('encBadge')}</span>` : ''}`;
/** The reviewer (office) does not see the payment parts of an encroachment record. */
const seesPay = () => profile.role !== 'office';
function exportCsv(list) {
  const cols = [['submitted_at', 'Date'], ['team', 'Team'], ['technician', 'Technician'], ['task_id', 'Installation No.'], ['customer_account', 'Account'], ['customer_name', 'Customer'], ['customer_phone', 'Customer phone'], ['payment_plan', 'Encroachment plan'], ['area', 'Area'], ['feeder', 'Feeder'], ['transformer', 'Transformer'], ['meter_type', 'Meter type'], ['old_serial', 'Old serial'], ['old_reading', 'Old reading'], ['new_serial', 'New serial'], ['new_reading', 'New reading'], ['seal_top_no', 'Top seal'], ['seal_bottom_no', 'Bottom seal'], ['latitude', 'Latitude'], ['longitude', 'Longitude'], ['gps_accuracy_m', 'GPS accuracy m'], ['_by', 'Submitted by'], ['status', 'Status'], ['review_note', 'Review note'], ['notes', 'Notes']].filter((c) => c[0] !== 'payment_plan' || seesPay());
  const cell = (v) => { let s = String(v ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const csv = '﻿' + [cols.map((c) => cell(c[1])).join(',')].concat(list.map((r) => cols.map((c) => cell(c[0] === 'submitted_at' ? new Date(r.submitted_at).toISOString() : r[c[0]])).join(','))).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `installations-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/** The seals sheet, laid out like the company's paper list: one row per record on screen, right to left. */
function exportSeals(list) {
  const head = ['ت', 'الاسم', 'رقم الحساب', 'رقم المقياس', 'رقم المقياس الجديد', 'رقم الختم العلوي', 'رقم الختم السفلي'];
  const rows = [...list].sort((a, b) => String(a.submitted_at).localeCompare(String(b.submitted_at)))
    .map((r, i) => [i + 1, r.customer_name, r.customer_account, r.old_serial, r.new_serial, r.seal_top_no, r.seal_bottom_no]);
  const blob = xlsx([head, ...rows], [6, 28, 16, 18, 18, 16, 16]);
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `seals-${new Date().toISOString().slice(0, 10)}.xlsx`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
/** A small real .xlsx (one right-to-left sheet, bordered cells, bold first row), zipped without compression. Numbers stay numbers; everything else is text. */
function xlsx(rows, widths) {
  const x = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const col = (i) => String.fromCharCode(65 + i);
  const cell = (v, r, c) => { const ref = col(c) + (r + 1), st = r ? 2 : 1;
    if (v === null || v === undefined || v === '') return `<c r="${ref}" s="${st}"/>`;
    if (typeof v === 'number') return `<c r="${ref}" s="${st}"><v>${v}</v></c>`;
    return `<c r="${ref}" s="${st}" t="inlineStr"><is><t>${x(v)}</t></is></c>`; };
  const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0" rightToLeft="1"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`
    + `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>`
    + rows.map((row, r) => `<row r="${r + 1}">${row.map((v, c) => cell(v, r, c)).join('')}</row>`).join('') + '</sheetData></worksheet>';
  const files = {
    '[Content_Types].xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
    '_rels/.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
    'xl/workbook.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Seals" sheetId="1" r:id="rId1"/></sheets></workbook>',
    'xl/_rels/workbook.xml.rels': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
    'xl/styles.xml': '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE7EBF0"/></patternFill></fill></fills><borders count="2"><border/><border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
    'xl/worksheets/sheet1.xml': sheet
  };
  return new Blob([zipStore(files)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
/** A zip with stored (uncompressed) entries. */
function zipStore(files) {
  const enc = new TextEncoder(), crcT = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crcT[n] = c >>> 0; }
  const crc = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const parts = [], central = []; let off = 0;
  const hdr = (n) => { const b = new DataView(new ArrayBuffer(n)); return b; };
  for (const [name, text] of Object.entries(files)) {
    const nb = enc.encode(name), data = enc.encode(text), c = crc(data);
    const l = hdr(30); l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(6, 0x0800, true); l.setUint32(14, c, true); l.setUint32(18, data.length, true); l.setUint32(22, data.length, true); l.setUint16(26, nb.length, true);
    const h = hdr(46); h.setUint32(0, 0x02014b50, true); h.setUint16(4, 20, true); h.setUint16(6, 20, true); h.setUint16(8, 0x0800, true); h.setUint32(16, c, true); h.setUint32(20, data.length, true); h.setUint32(24, data.length, true); h.setUint16(28, nb.length, true); h.setUint32(42, off, true);
    parts.push(new Uint8Array(l.buffer), nb, data); central.push(new Uint8Array(h.buffer), nb);
    off += 30 + nb.length + data.length;
  }
  const size = central.reduce((a, b) => a + b.length, 0), n = Object.keys(files).length;
  const e = hdr(22); e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)]);
}

/** A record's details, photos and (for the reviewer) Approve / Return / Edit, drawn into the side panel or a pop-up. */
const PHOTO_COLS = [['photo_old', 'pOld'], ['photo_new', 'pNew'], ['photo_final', 'pFinal'], ['photo_seal_top', 'pSealTop'], ['photo_seal_bottom', 'pSealBottom'], ['photo_coupon', 'pCoupon']];
/** Every record has these two photos: they can be replaced, not deleted. */
const PHOTO_MUST = ['photo_new', 'photo_final'];
/** The reviewer replaces, adds or deletes one photo. The old one stays in the record's history. */
function photoDialog(r, col, label, url, after) {
  const el = document.createElement('div'); el.className = 'modal top';
  let fresh = null, sure = false, busy = false;
  const close = () => { if (fresh) URL.revokeObjectURL(fresh.url); el.remove(); };
  const say = (m) => { const e = $('#ph-er', el); if (e) e.textContent = m; };
  const send = async (blob) => {
    if (busy) return; busy = true; el.querySelectorAll('button').forEach((b) => (b.disabled = true));
    const path = blob ? `${session.user.id}/${crypto.randomUUID()}/${col.slice(6)}.jpg` : null;
    let error = null;
    try {
      if (blob) ({ error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: 'image/jpeg', upsert: false }));
      if (!error) {
        ({ error } = await sb.rpc('change_installation_photo', { p_id: r.id, p_photo: col.slice(6), p_from: r[col] || null, p_path: path }));
        // Refused: take the uploaded file back (only photos no record uses can be removed).
        if (error && path) { try { await sb.storage.from(BUCKET).remove([path]); } catch (e) { /* harmless */ } }
      }
    } catch (e) { error = e; }
    busy = false;
    if (error) { draw(); say(t(/changed meanwhile/.test(error.message || '') ? 'phStale' : 'failed')); return; }
    r[col] = path; close(); toast(t(blob ? 'phSaved' : 'phDeleted')); await after();
  };
  const draw = () => {
    el.innerHTML = `<div class="box pad"><h3>${esc(label)}</h3>
     <div class="ph2"><div><span class="lab">${t('phNow')}</span><div class="pf">${r[col] ? (url ? `<img src="${url}" alt="${t('phNow')}">` : '') : `<span>${t('phNone')}</span>`}</div></div>
      <div><span class="lab">${t('phNew')}</span><button type="button" class="pf ${fresh ? 'ok' : 'add'}" data-pick aria-label="${t('phPick')}">${fresh ? `<img src="${fresh.url}" alt="${t('phNew')}">` : '<span class="pl">+</span>'}</button></div></div>
     <input type="file" accept="image/*" id="ph-f" hidden>
     <button type="button" class="ghost" style="width:100%" data-pick>${ic('cam')}${t(fresh ? 'phOther' : 'phPick')}</button>
     ${r[col] && !PHOTO_MUST.includes(col) ? (sure ? `<div class="msg bad" style="margin:8px 0 0;display:block"><b>${t('phSure')}</b><div class="tools" style="margin:8px 0 0"><button type="button" class="primary" style="flex:1;background:var(--bad)" id="ph-dg">${t('phDelGo')}</button><button type="button" class="ghost" id="ph-dk">${t('phKeep')}</button></div></div>`
       : `<button type="button" class="ghost bad" style="width:100%;margin-top:8px" id="ph-d">${ic('trash')}${t('phDel')}</button>`) : ''}
     ${r[col] ? `<p class="hint">${t('phKept')}</p>` : ''}<p class="err" id="ph-er"></p>
     <div class="tools" style="margin:12px 0 0"><button type="button" class="primary okb" style="flex:1" id="ph-s" ${fresh ? '' : 'disabled'}>${ic('check')}${t('phSave')}</button><button type="button" class="ghost" id="ph-c">${t('cancel')}</button></div></div>`;
    el.querySelectorAll('[data-pick]').forEach((b) => (b.onclick = () => $('#ph-f', el).click()));
    $('#ph-f', el).onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { const blob = await shrink(f); if (fresh) URL.revokeObjectURL(fresh.url); fresh = { blob, url: URL.createObjectURL(blob) }; sure = false; draw(); } catch (x) { say(t('phBad')); }
    };
    if ($('#ph-d', el)) $('#ph-d', el).onclick = () => { sure = true; draw(); };
    if ($('#ph-dk', el)) $('#ph-dk', el).onclick = () => { sure = false; draw(); };
    if ($('#ph-dg', el)) $('#ph-dg', el).onclick = () => send(null);
    $('#ph-s', el).onclick = () => fresh && send(fresh.blob);
    $('#ph-c', el).onclick = close;
  };
  draw(); document.body.appendChild(el);
}
/** The photos changed on this record: before and after, newest first (from the record's history). */
async function photoHistory(slot, r) {
  const { data } = await sb.from('installation_events').select('at,by_user,changes').eq('installation_id', r.id).not('changes', 'is', null).order('at', { ascending: false });
  const list = (data || []).flatMap((e) => PHOTO_COLS.filter(([k]) => e.changes[k]).map(([k, l]) => ({ at: e.at, by: e.by_user, l, a: e.changes[k][0], b: e.changes[k][1] })));
  if (!list.length || !slot.isConnected) return;
  const files = [...new Set(list.flatMap((x) => [x.a, x.b]).filter(Boolean))];
  const [{ data: urls }, names] = await Promise.all([sb.storage.from(BUCKET).createSignedUrls(files, 3600), profileNames(list.map((x) => x.by).filter(Boolean))]);
  const pic = (p, l) => { const u = ((urls || []).find((x) => x.path === p) || {}).signedUrl; return `<figure>${u ? `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${t(l)}"></a>` : `<span class="np">${t('phNone')}</span>`}<figcaption>${t(l)}</figcaption></figure>`; };
  slot.innerHTML = `<span class="lab">${t('phHist')}</span>${list.map((x) => `<p class="hint" style="margin:6px 0 4px"><b>${t(x.l)}</b> · ${esc(names[x.by] || '—')} · <bdi dir="ltr">${fmtDate(x.at)}</bdi></p><div class="photos two">${pic(x.a, 'phBefore')}${pic(x.b, 'phAfter')}</div>`).join('')}`;
}
async function renderDetail(box, r, canReview, close, nav) {
  const paths = PHOTO_COLS.map(([k, l]) => [k, t(l)]).filter(([k]) => r[k]);
  const missing = canReview ? PHOTO_COLS.map(([k, l]) => [k, t(l)]).filter(([k]) => !r[k]) : [];
  box.innerHTML = `<div class="db"><p class="hint">${t('loading')}</p></div>`;
  const { data: urls } = paths.length ? await sb.storage.from(BUCKET).createSignedUrls(paths.map(([k]) => r[k]), 3600) : { data: [] };
  const urlOf = (p) => ((urls || []).find((u) => u.path === p) || {}).signedUrl;
  const kv = [[t('technician'), r.technician], [t('account'), r.customer_account], [t('cname'), r.customer_name], [t('phone'), r.is_encroachment ? r.customer_phone || t('noPhone') : null], [t('plan'), r.is_encroachment && r.payment_plan && seesPay() ? t('p' + r.payment_plan) : null], [t('mtype'), t(r.meter_type)], [t('area'), r.area], [t('feeder'), r.feeder], [t('transformer'), r.transformer],
    [t('newSerial'), r.new_serial], [t('oldSerial'), r.old_serial], [t('oldReading'), r.old_reading], [t('newReading'), r.new_reading], [t('sealTopNo'), r.seal_top_no], [t('sealBottomNo'), r.seal_bottom_no]].filter(([, v]) => v !== null && v !== undefined && v !== '');
  box.innerHTML = `<div class="dh"><div class="t"><b>${esc(r.task_id)}</b><span style="display:flex;gap:8px;align-items:center">${nav ? `<span class="nv"><button class="ghost small" id="pv" aria-label="${t('prevRec')}" title="${t('prevRec')}" ${nav.prev ? '' : 'disabled'}>${ic('chevl')}</button><span class="hint" dir="ltr">${nav.n} / ${nav.total}</span><button class="ghost small" id="nx" aria-label="${t('nextRec')}" title="${t('nextRec')}" ${nav.next ? '' : 'disabled'}>${ic('chevr')}</button></span>` : ''}${statusChip(r)}${close ? `<button class="ghost small" id="cl" aria-label="${t('close')}">${ic('x')}</button>` : ''}</span></div>
     <div class="mm">${esc(r._by || '')}${r._by ? ' · ' : ''}${esc(r.team)} · <bdi dir="ltr">${fmtDate(r.submitted_at)}</bdi></div></div>
   <div class="db"><span class="lab" style="margin-top:0">${t('details')}</span>
    <div class="kv">${kv.map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}
     <div class="wide"><span>${t('gps')}</span><b><a class="maplink" href="https://www.google.com/maps?q=${r.latitude},${r.longitude}" target="_blank" rel="noopener">${t('openMap')} ↗</a> <span class="hint" dir="ltr">±${r.gps_accuracy_m ?? '?'} m</span></b></div>
     ${r.seal_from_photo ? `<div class="wide"><span class="chip pending">${t('fromPhoto')}</span></div>` : ''}
     ${r.notes ? `<div class="wide"><span>${t('notes')}</span><b>${esc(r.notes)}</b></div>` : ''}</div>
    ${paths.length || missing.length ? `<span class="lab">${t('photos')}</span><div class="photos">${paths.map(([k, l]) => { const u = urlOf(r[k]); const pen = canReview ? `<button type="button" class="pe" data-pe="${k}" aria-label="${t('phEdit')}: ${esc(l)}" title="${t('phEdit')}">${ic('pen')}</button>` : ''; return u || canReview ? `<figure>${u ? `<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${esc(l)}"></a>` : '<span class="np"></span>'}<figcaption>${esc(l)}</figcaption>${pen}</figure>` : ''; }).join('')}${missing.map(([k, l]) => `<button type="button" class="addp" data-pe="${k}"><b>+ ${t('phAdd')}</b><span>${esc(l)}</span></button>`).join('')}</div>` : ''}
    ${canReview ? '<div id="phh"></div>' : ''}
    ${canReview ? `<label for="rn" class="lab">${t('reason')}</label><textarea id="rn">${esc(r.review_note || '')}</textarea><p class="err" id="re"></p>`
      : r.review_note ? `<span class="lab">${t('reviewNote')}</span><p style="margin:0">${esc(r.review_note)}</p>` : ''}
   </div>
   ${canReview ? `<div class="df"><div class="rw"><button class="primary okb" id="ap">${ic('check')}${t('approve')}</button><button class="ghost bad" id="rt">${ic('undo')}${t('returnIt')}</button></div>
     <button class="ghost" id="ed">${ic('pen')}${t('editDetails')}</button>${canMark(r) ? `<button class="ghost" id="me">${ic('cash')}${t('makeEnc')}</button>` : ''}${canDelete() ? `<button class="ghost bad" id="dl">${ic('trash')}${t('delForever')}</button>` : ''}</div>` : ''}`;
  if (close) $('#cl', box).onclick = close;
  if (nav) { if (nav.prev) $('#pv', box).onclick = nav.prev; if (nav.next) $('#nx', box).onclick = nav.next; }
  if (!canReview) return;
  photoHistory($('#phh', box), r).catch(() => {});
  box.querySelectorAll('[data-pe]').forEach((b) => (b.onclick = () => { const k = b.dataset.pe, note = () => ($('#rn', box) || {}).value;
    photoDialog(r, k, t(PHOTO_COLS.find(([c]) => c === k)[1]), urlOf(r[k]), async () => { const typed = note(); if (!box.isConnected) return; await renderDetail(box, r, canReview, close, nav); if (typed && $('#rn', box)) $('#rn', box).value = typed; }); }));
  const review = async (status) => {
    const note = $('#rn', box).value.trim();
    if (status === 'returned' && !note) { $('#re', box).textContent = t('needReason'); return; }
    const { error } = await sb.from('installations').update({ status, review_note: note || null, reviewed_by: session.user.id, reviewed_at: new Date().toISOString() }).eq('id', r.id);
    if (error) { $('#re', box).textContent = t('failed'); return; }
    Object.assign(r, { status, review_note: note || null }); toast(t('saved'));
    if (close) close(); drawRecords();
  };
  $('#ap', box).onclick = () => review('approved'); $('#rt', box).onclick = () => review('returned');
  $('#ed', box).onclick = () => { if (close) close(); editRecord(r); };
  if ($('#me', box)) $('#me', box).onclick = () => { if (close) close(); markEnc(r); };
  if ($('#dl', box)) $('#dl', box).onclick = () => { if (close) close(); deleteRecord(r); };
}
/** Previous / Next through the list as it is shown now (same filters and order). */
function navFor(list, id, go) {
  const i = list.findIndex((x) => x.id === id); if (i < 0) return null;
  return { n: i + 1, total: list.length, prev: i > 0 ? () => go(list[i - 1].id) : null, next: i < list.length - 1 ? () => go(list[i + 1].id) : null };
}
async function openRecord(id, list = records, canReview = true) {
  if (!list.find((x) => x.id === id)) return;
  const el = document.createElement('div'); el.className = 'modal';
  el.innerHTML = '<div class="box"></div>';
  document.body.appendChild(el);
  const close = () => { document.removeEventListener('keydown', onKey); el.remove(); };
  el.onclick = (e) => { if (e.target === el) close(); };
  let cur = id;
  const show = () => renderDetail($('.box', el), list.find((x) => x.id === cur), canReview, close, navFor(list, cur, (nid) => { cur = nid; show(); }));
  const onKey = (e) => {
    if (document.querySelector('.modal.top')) return; // the photo window is open above this record
    if (/^(INPUT|TEXTAREA|SELECT)$/.test((e.target.tagName || ''))) return;
    const nv = navFor(list, cur, (nid) => { cur = nid; show(); }); if (!nv) return;
    const rtl = document.body.dir === 'rtl';
    if (e.key === 'Escape') close();
    else if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && nv.prev) nv.prev();
    else if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && nv.next) nv.next();
  };
  document.addEventListener('keydown', onKey);
  await show();
}

/* ---------- Office: correct a record's typed details ---------- */
const EDIT_FIELDS = [['team', 'team'], ['technician', 'technician'], ['customer_account', 'account'], ['customer_name', 'cname'], ['area', 'area'], ['feeder', 'feeder'], ['transformer', 'transformer'],
  ['old_serial', 'oldSerial'], ['old_reading', 'oldReading'], ['new_serial', 'newSerial'], ['seal_top_no', 'sealTopNo'], ['seal_bottom_no', 'sealBottomNo'], ['notes', 'notes']];
const EDIT_REQUIRED = ['team', 'customer_account', 'area', 'feeder', 'transformer', 'new_serial'];
function editRecord(r) {
  const el = document.createElement('div'); el.className = 'modal';
  /** An encroachment record has no account number; its customer's name is required instead. */
  const isReq = (k) => (r.is_encroachment ? k === 'customer_name' || (EDIT_REQUIRED.includes(k) && k !== 'customer_account') : EDIT_REQUIRED.includes(k));
  const inp = (k, l) => k === 'notes'
    ? `<label for="e-${k}">${t(l)}</label><textarea id="e-${k}">${esc(r[k] ?? '')}</textarea>`
    : k === 'team'
      ? `<label for="e-team">${t('team')} <span class="req">*</span></label><select id="e-team">${[...new Set([r.team, ...options.team.map((o) => o.value)])].map((v) => `<option ${v === r.team ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`
      : `<label for="e-${k}">${t(l)}${isReq(k) ? ' <span class="req">*</span>' : ''}</label><input id="e-${k}" value="${esc(r[k] ?? '')}" ${['customer_account', 'old_serial', 'new_serial', 'seal_top_no', 'seal_bottom_no'].includes(k) ? 'inputmode="numeric" dir="ltr"' : k === 'old_reading' ? 'inputmode="decimal"' : ''} ${k === 'feeder' ? 'list="dl-feeder"' : k === 'transformer' ? 'list="dl-transformer"' : ''} autocomplete="off">`;
  el.innerHTML = `<div class="box pad"><h3>${t('editDetails')} · ${esc(r.task_id)}</h3>
   ${r.seal_from_photo ? `<p class="hint">${t('fromPhotoEdit')}</p>` : ''}
   ${EDIT_FIELDS.map(([k, l]) => inp(k, l)).join('')}
   ${r.is_encroachment ? `<label for="e-phone">${t('phone')} <span class="op">(${t('optional')})</span></label><input id="e-phone" type="tel" inputmode="numeric" dir="ltr" value="${esc(r.customer_phone || '')}" autocomplete="off"><p class="hint">${t('phoneH')}</p>` : ''}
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
    for (const [k, l] of EDIT_FIELDS) if (isReq(k) && !String(v[k]).trim()) { err.textContent = `${t('required')}: ${t(l)}`; return; }
    const old = num(v.old_reading); if (Number.isNaN(old)) { err.textContent = `${t('required')}: ${t('oldReading')}`; return; }
    for (const k of ['seal_top_no', 'seal_bottom_no']) if (digits(v[k]) && !SEAL_RE.test(digits(v[k]))) { err.textContent = t('sealBad'); return; }
    const mt = el.querySelector('input[name=e-mtype]:checked');
    const row = { team: v.team, technician: v.technician.trim() || null, customer_account: digits(v.customer_account), customer_name: v.customer_name.trim() || null, area: v.area.trim(),
      feeder: v.feeder.trim(), transformer: v.transformer.trim(), meter_type: mt ? mt.value : r.meter_type, old_serial: digits(v.old_serial) || null,
      old_reading: old, new_serial: digits(v.new_serial), seal_top_no: digits(v.seal_top_no) || null, seal_bottom_no: digits(v.seal_bottom_no) || null, seal_from_photo: false, notes: v.notes.trim() || null };
    const ph = r.is_encroachment ? cleanPhone($('#e-phone', el).value) : null;
    if (ph && !/^07[0-9]{9}$/.test(ph)) { err.textContent = t('needPhone'); return; }
    $('#es', el).disabled = true;
    if (r.is_encroachment && (ph || null) !== (r.customer_phone || null)) {
      const { error: pe } = await sb.rpc('set_encroachment_phone', { p_id: r.id, p_phone: ph || null });
      if (pe) { $('#es', el).disabled = false; err.textContent = t('failed'); return; }
      r.customer_phone = ph || null;
    }
    const { error } = await sb.from('installations').update(row).eq('id', r.id);
    $('#es', el).disabled = false;
    if (error) { err.textContent = error.code === '23505' ? t('dupSerial') : t('failed'); return; }
    Object.assign(r, row); close(); toast(t('saved')); drawRecords();
  };
}


/* ---------- Office: turn an older record into an encroachment record ---------- */
const canMark = (r) => ['office', 'admin'].includes(profile.role) && !r.is_encroachment;
function markEnc(r) {
  const today = iraqDate(new Date().toISOString()), day0 = iraqDate(r.submitted_at);
  const max = iraqDate(new Date(Date.now() + 62 * 86400000).toISOString());
  const el = document.createElement('div'); el.className = 'modal';
  el.innerHTML = `<div class="box pad"><h3>${t('makeEnc')} · ${esc(r.task_id)}</h3>
   <label for="m-name">${t('cname')} <span class="req">*</span></label><input id="m-name" value="${esc(r.customer_name || '')}" autocomplete="off">
   <label for="m-phone">${t('phone')} <span class="op">(${t('optional')})</span></label><input id="m-phone" type="tel" inputmode="numeric" dir="ltr" autocomplete="off"><p class="hint">${t('phoneH')}</p>
   <label>${t('plan')} <span class="req">*</span></label>
   <div class="opts">${[1, 2, 3].map((n) => `<label><input type="radio" name="m-plan" value="${n}">${t('p' + n)}</label>`).join('')}</div>
   <label for="m-start">${t('firstDue')} <span class="req">*</span></label><input id="m-start" type="date" value="${today}" min="${day0}" max="${max}"><p class="hint">${t('firstDueH')}</p>
   <label class="ck"><input type="checkbox" id="m-got"><i></i><span>${t('gotBefore')}</span></label>
   <div id="m-paid" hidden><label for="m-on">${t('dateRecv')} <span class="req">*</span></label><input id="m-on" type="date" value="${today}" min="${day0}" max="${today}">
    <label for="m-rc">${t('rcpt')} <span class="op">(${t('optional')})</span></label><input id="m-rc" inputmode="numeric" dir="ltr" autocomplete="off"></div>
   <p class="err" id="me-err"></p>
   <div class="tools" style="margin:12px 0 0"><button class="primary" style="flex:1" id="ms">${t('save')}</button><button class="ghost" style="flex:1" id="mc">${t('cancel')}</button></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  $('#mc', el).onclick = close;
  $('#m-got', el).onchange = (e) => { $('#m-paid', el).hidden = !e.target.checked; };
  $('#ms', el).onclick = async () => {
    const err = $('#me-err', el); err.textContent = '';
    const name = $('#m-name', el).value.trim(), phone = cleanPhone($('#m-phone', el).value), pl = el.querySelector('input[name=m-plan]:checked');
    const start = $('#m-start', el).value, got = $('#m-got', el).checked, on = $('#m-on', el).value;
    if (!name) { err.textContent = `${t('required')}: ${t('cname')}`; return; }
    if (phone && !/^07[0-9]{9}$/.test(phone)) { err.textContent = t('needPhone'); return; }
    if (!pl) { err.textContent = t('needPlan'); return; }
    if (!start || start < day0 || start > max) { err.textContent = t('badDue'); return; }
    if (got && (!on || on < day0 || on > today)) { err.textContent = t('badPaid'); return; }
    $('#ms', el).disabled = true;
    const { error } = await sb.rpc('mark_encroachment', { p_id: r.id, p_name: name, p_phone: phone || null, p_plan: Number(pl.value), p_start: start,
      p_first_paid: got, p_paid_on: got ? on : null, p_receipt: got ? digits($('#m-rc', el).value) || null : null });
    $('#ms', el).disabled = false;
    if (error) { err.textContent = t('failed'); return; }
    Object.assign(r, { is_encroachment: true, customer_name: name, customer_phone: phone || null, payment_plan: Number(pl.value) });
    close(); toast(t('encDone')); drawRecords();
  };
}

/* ---------- Office: erase a record for good (with a reason; the database keeps one log line) ---------- */
const canDelete = () => ['office', 'admin'].includes(profile.role);
function deleteRecord(r) {
  const el = document.createElement('div'); el.className = 'modal';
  el.innerHTML = `<div class="box pad"><h3 style="color:var(--bad)">${esc(t('delAsk').replace('{c}', r.task_id))}</h3>
   <div class="kv" style="margin:6px 0 0"><div><span>${t('newSerial')}</span><b>${eqNum(r.new_serial)}</b></div><div><span>${t('account')}</span><b>${r.customer_account ? eqNum(r.customer_account) : '—'}</b></div></div>
   <div class="msg bad" style="margin:12px 0 0">${ic('alert')}<span>${t('delWarn')}</span></div>
   ${r.is_encroachment ? `<div class="msg warn" style="margin:8px 0 0">${ic('alert')}<span>${t('delEncWarn')}</span></div>` : ''}
   <label for="d-why">${t('delReason')} <span class="req">*</span></label><textarea id="d-why"></textarea><p class="hint">${t('delReasonH')}</p>
   <p class="err" id="d-err"></p>
   <div class="tools" style="margin:12px 0 0"><button class="primary" style="flex:1;background:var(--bad);border-color:var(--bad)" id="ds">${ic('trash')}${t('delForever')}</button><button class="ghost" style="flex:1" id="dc">${t('cancel')}</button></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  $('#dc', el).onclick = close;
  $('#d-why', el).focus();
  $('#ds', el).onclick = async () => {
    const err = $('#d-err', el); err.textContent = '';
    const why = $('#d-why', el).value.trim();
    if (why.length < 3) { err.textContent = t('delNeedReason'); return; }
    $('#ds', el).disabled = true;
    const { data, error } = await sb.rpc('delete_installation', { p_id: r.id, p_reason: why });
    $('#ds', el).disabled = false;
    if (error) {
      const m = error.message || '';
      err.textContent = t(/HEXING/.test(m) ? 'delHexing' : /ticket/.test(m) ? 'delTicket' : /stock/.test(m) ? 'delStock' : /why/.test(m) ? 'delNeedReason' : 'failed');
      return;
    }
    // The record is gone; now remove its photo files (the storage rule allows this only for photos no record uses).
    if (data && data.length) { try { await sb.storage.from('installation-photos').remove(data); } catch (e) { /* files left behind are harmless */ } }
    records = records.filter((x) => x.id !== r.id);
    if (selected === r.id) selected = null;
    close(); toast(t('delDone')); drawRecords();
  };
}

/* ---------- Payments officer: encroachment payments ---------- */
const PAY_ORDER = { late: 0, owe: 1, paid: 2 };
const payChip = (r) => `<span class="chip ${r.pay_status}">${r.pay_status === 'late' ? t('lateD').replace('{n}', r.days_overdue) : t(r.pay_status === 'paid' ? 'paidAll' : 'owe')}</span>`;
async function renderPay() {
  const m = $('#main'); m.className = 'wide'; m.innerHTML = `<p class="hint">${t('loading')}</p>`;
  const rows = [];
  // The deleted customers load beside the list; if they fail, the list still opens.
  const goneP = Promise.resolve(sb.rpc('encroachment_removed')).then(({ data, error }) => (error ? null : data)).catch(() => null);
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from('encroachment_accounts').select('*').order('submitted_at', { ascending: false }).range(from, from + 999);
    if (error) { m.innerHTML = `<div class="msg bad">${ic('alert')}<span>${t('failed')}</span></div>`; return; }
    rows.push(...data); if (data.length < 1000) break;
  }
  payGone = await goneP; payRows = rows; drawPay();
}
function payList() {
  const w = (payFilter.q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  return payRows.filter((r) => (!payFilter.team || r.team === payFilter.team) && (!payFilter.plan || String(r.payment_plan) === payFilter.plan)
    && (!w.length || w.every((x) => `${r.customer_name} ${r.customer_phone} ${r.new_serial} ${r.task_id}`.toLowerCase().includes(x))));
}
const payTabs = () => `<div class="ptabs" role="tablist">${[['live', 'custTab', payRows.length], ['gone', 'goneTab', payGone ? payGone.length : '']].map(([k, l, n]) => `<button role="tab" aria-selected="${payTab === k}" data-pt="${k}" class="${payTab === k ? 'on' : ''}">${t(l)} ${n}</button>`).join('')}</div>`;
const wirePayTabs = (m) => m.querySelectorAll('[data-pt]').forEach((b) => (b.onclick = () => { payTab = b.dataset.pt; drawPay(); }));
/** The customers deleted from Payments: the note, who and when; each can be brought back. */
function drawGone() {
  const m = $('#main');
  m.innerHTML = payTabs() + (!payGone ? `<div class="msg bad">${ic('alert')}<span>${t('failed')}</span></div>` : !payGone.length ? `<p class="hint">${t('goneEmpty')}</p>`
    : `<div class="gone">${payGone.map((r) => `<div class="card"><div class="t"><b>${esc(r.customer_name)}</b><span class="hint">${esc(r.task_id)}</span></div>
      <p class="hint">${t('colMeter')} <bdi dir="ltr">${esc(r.new_serial)}</bdi> · ${t('paidW')} ${money(r.paid)}</p>
      <p class="why"><b>${t('goneReason')}</b> <bdi>${esc(r.reason)}</bdi></p>
      <p class="hint">${t('goneBy')} <bdi>${esc(r.removed_by_name || '—')}</bdi> · <bdi dir="ltr">${fmtDate(r.removed_at)}</bdi></p>
      <button class="ghost" data-back="${r.id}">${ic('undo')}${t('goneBack')}</button></div>`).join('')}</div>`);
  wirePayTabs(m);
  m.querySelectorAll('[data-back]').forEach((b) => (b.onclick = async () => {
    b.disabled = true;
    const { error } = await sb.rpc('restore_encroachment', { p_id: b.dataset.back });
    toast(t(error ? 'failedPay' : 'goneBackDone')); await renderPay();
  }));
}
/** Delete a customer from Payments with a note. The meter, its photos and its HEXING file stay. */
function goneDialog(r, after) {
  const el = document.createElement('div'); el.className = 'modal';
  const quick = [t('goneTwice'), t('goneWrong')];
  el.innerHTML = `<div class="box pad"><h3>${t('goneT')}</h3><p class="hint" style="margin:0 0 8px">${esc(r.customer_name)} · ${esc(r.task_id)}</p>
   ${r.paid > 0 ? `<div class="msg warn">${ic('alert')}<span>${t('gonePaid').replace('{a}', money(r.paid))}</span></div>` : ''}
   <p class="hint" style="margin:0 0 10px">${t('goneStay')}</p>
   <label for="gw">${t('goneWhy')} <span class="req">*</span></label>
   <div class="gq">${[...quick, t('goneOther')].map((x, i) => `<button type="button" class="ghost" data-q="${i}">${x}</button>`).join('')}</div>
   <textarea id="gw" rows="3" maxlength="500" placeholder="${t('goneHint')}"></textarea><p class="err" id="ge"></p>
   <div class="tools" style="margin:12px 0 0"><button class="primary" style="flex:1;background:var(--bad)" id="gs">${ic('trash')}${t('goneGo')}</button><button class="ghost" id="gc">${t('cancel')}</button></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove(), w = $('#gw', el);
  $('#gc', el).onclick = close;
  el.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => {
    if (!w.value.trim() || quick.includes(w.value.trim())) w.value = quick[b.dataset.q] || '';
    el.querySelectorAll('[data-q]').forEach((x) => x.classList.toggle('on', x === b)); $('#ge', el).textContent = '';
    if (b.dataset.q === '2') w.focus();
  }));
  $('#gs', el).onclick = async () => {
    const why = w.value.replace(/\s+/g, ' ').trim();
    if (why.length < 3) { $('#ge', el).textContent = t('goneNeed'); return; }
    $('#gs', el).disabled = true;
    const { error } = await sb.rpc('remove_encroachment', { p_id: r.id, p_reason: why });
    $('#gs', el).disabled = false;
    if (error) { $('#ge', el).textContent = t('failedPay'); return; }
    close(); toast(t('goneDone')); paySel = null; await after();
  };
}
function drawPay() {
  if (payTab === 'gone') { drawGone(); return; }
  const m = $('#main'); const base = payList();
  const list = base.filter((r) => !payFilter.status || (payFilter.status === 'owe' ? r.pay_status !== 'paid' : r.pay_status === payFilter.status))
    .sort((a, b) => PAY_ORDER[a.pay_status] - PAY_ORDER[b.pay_status] || String(a.next_due || '9').localeCompare(String(b.next_due || '9')));
  const cnt = { '': base.length, owe: base.filter((r) => r.pay_status !== 'paid').length, late: base.filter((r) => r.pay_status === 'late').length, paid: base.filter((r) => r.pay_status === 'paid').length };
  const kp = [['', t('all'), 'list', 'c1'], ['owe', t('owe'), 'clock', 'c2'], ['late', t('late'), 'alert', 'cr'], ['paid', t('paidAll'), 'check', 'c5']];
  const got = base.reduce((a, r) => a + r.paid, 0), left = base.reduce((a, r) => a + r.left_to_pay, 0);
  const teams = [...new Set(payRows.map((r) => r.team).filter(Boolean))].sort();
  const keepFocus = document.activeElement && document.activeElement.id === 'pq';
  const tel = (r) => telOrNone(r.customer_phone);
  m.innerHTML = `${payTabs()}<div class="rev"><div>
   <div class="kp">${kp.map(([s, l, i, c]) => `<button data-st="${s}" class="${payFilter.status === s ? 'on' : ''}"><span class="ti ${c}" ${c === 'cr' ? 'style="background:var(--badbg);color:var(--bad)"' : ''}>${ic(i)}</span><span><b>${cnt[s]}</b><span>${l}</span></span></button>`).join('')}</div>
   <div class="money"><div class="g"><span>${t('received')}</span><b>${money(got)}</b></div><div><span>${t('remain')}</span><b>${money(left)}</b></div></div>
   <div class="tools"><input id="pq" type="search" placeholder="${t('searchPay')}" value="${esc(payFilter.q)}" aria-label="${t('searchPay')}">
    <select id="ptm" aria-label="${t('team')}"><option value="">${t('allTeams')}</option>${teams.map((x) => `<option ${payFilter.team === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>
    <select id="ppl" aria-label="${t('plan')}"><option value="">${t('allPlans')}</option>${[1, 2, 3].map((p) => `<option value="${p}" ${payFilter.plan === String(p) ? 'selected' : ''}>${t('p' + p)}</option>`).join('')}</select>
    <button class="ghost" id="pex">${ic('dl')}${t('exportCsv')}</button></div>
   <p class="hint" style="margin:0 0 8px">${list.length} ${t('ofLabel')} ${payRows.length}</p>
   ${narrow() ? list.map((r) => `<button class="rc ${r.pay_status === 'late' ? 'returned' : r.pay_status === 'paid' ? 'approved' : 'pending'}" data-id="${r.id}"><span class="t"><b>${esc(r.customer_name)}</b>${payChip(r)}</span>
     <span class="m2">${esc(r.task_id)} · ${t('colMeter')} <bdi dir="ltr">${esc(r.new_serial)}</bdi></span><span class="m2">${tel(r)}</span>
     <span class="m2">${r.next_due ? `${t('nextW')}: ${dmy(r.next_due)} · ` : ''}${t('leftW')} ${money(r.left_to_pay)}</span></button>`).join('')
     : `<div class="scroll"><table class="tbl"><thead><tr>${['colNo', 'colCust', 'colPhone', 'colMeter', 'colPlan', 'leftW', 'colNext', 'status'].map((k) => `<th>${t(k)}</th>`).join('')}</tr></thead>
     <tbody>${list.map((r) => `<tr class="click ${paySel === r.id ? 'sel' : ''}" data-id="${r.id}" tabindex="0"><td><b>${esc(r.task_id)}</b></td><td>${esc(r.customer_name)}</td><td>${r.customer_phone ? eqNum(r.customer_phone) : `<span class="chip pending">${t('noPhone')}</span>`}</td><td>${eqNum(r.new_serial)}</td><td>${t('p' + r.payment_plan)}</td><td>${r.left_to_pay ? eqNum(Number(r.left_to_pay).toLocaleString('en-US')) : '—'}</td><td class="${r.pay_status === 'late' ? 'lt' : ''}">${r.next_due ? `<bdi dir="ltr">${dmy(r.next_due)}</bdi>` : '—'}</td><td>${payChip(r)}</td></tr>`).join('')}</tbody></table></div>${SIDE_BAR}`}
   ${list.length ? '' : `<p class="hint">${t('empty')}</p>`}
  </div><aside class="rp" id="rp"></aside></div>`;
  keepSideBar(m, 'payments');
  wirePayTabs(m);
  $('#pq').oninput = (e) => { payFilter.q = e.target.value; drawPay(); };
  if (keepFocus) { const q = $('#pq'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
  $('#ptm').onchange = (e) => { payFilter.team = e.target.value; drawPay(); };
  $('#ppl').onchange = (e) => { payFilter.plan = e.target.value; drawPay(); };
  m.querySelectorAll('.kp button').forEach((b) => (b.onclick = () => { payFilter.status = b.dataset.st; drawPay(); }));
  $('#pex').onclick = () => exportPay(list);
  const open = (id) => { if (wideScreen()) { paySel = id; drawPay(); } else openPay(id); };
  m.querySelectorAll('.rc').forEach((el) => (el.onclick = () => open(el.dataset.id)));
  m.querySelectorAll('tr.click').forEach((tr) => { tr.onclick = () => open(tr.dataset.id); tr.onkeydown = (e) => { if (e.key === 'Enter') open(tr.dataset.id); }; });
  const rp = $('#rp'), sel = payRows.find((r) => r.id === paySel);
  if (sel) renderPayDetail(rp, sel, null); else rp.innerHTML = `<div class="empty">${ic('cash')}<div>${t('pickRecord')}</div></div>`;
}
function exportPay(list) {
  const cell = (v) => { let x = String(v ?? ''); if (/^[=+\-@]/.test(x)) x = "'" + x; return `"${x.replace(/"/g, '""')}"`; };
  const cols = [['task_id', 'Installation No.'], ['customer_name', 'Customer'], ['customer_phone', 'Phone'], ['new_serial', 'Meter number'], ['team', 'Team'], ['payment_plan', 'Instalments'], ['paid', 'Paid'], ['left_to_pay', 'Left'], ['next_due', 'Next due'], ['pay_status', 'Status']];
  const csv = '﻿' + [cols.map((c) => cell(c[1])).join(',')].concat(list.map((r) => cols.map((c) => cell(r[c[0]])).join(','))).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  a.download = `encroachment-payments-${new Date().toISOString().slice(0, 10)}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function openPay(id) {
  const r = payRows.find((x) => x.id === id); if (!r) return;
  const el = document.createElement('div'); el.className = 'modal'; el.innerHTML = '<div class="box"></div>'; document.body.appendChild(el);
  const close = () => el.remove(); el.onclick = (e) => { if (e.target === el) close(); };
  renderPayDetail($('.box', el), r, close);
}
async function renderPayDetail(box, r, close) {
  box.innerHTML = `<div class="db"><p class="hint">${t('loading')}</p></div>`;
  const [{ data: ps }, { data: inst }, { data: log }] = await Promise.all([
    sb.from('encroachment_payments').select('*').eq('installation_id', r.id).order('n'),
    sb.from('installations').select('photo_old,photo_new,photo_final,photo_seal_top,photo_seal_bottom,photo_coupon').eq('id', r.id).maybeSingle(),
    sb.from('encroachment_payment_log').select('*').order('at', { ascending: false }).limit(200)]);
  const pays = ps || [], mine = new Set(pays.map((p) => p.id));
  const logs = (log || []).filter((l) => mine.has(l.payment_id));
  const photoKeys = [['photo_old', 'pOld'], ['photo_new', 'pNew'], ['photo_final', 'pFinal'], ['photo_seal_top', 'pSealTop'], ['photo_seal_bottom', 'pSealBottom'], ['photo_coupon', 'pCoupon']].filter(([k]) => inst && inst[k]);
  const { data: urls } = photoKeys.length ? await sb.storage.from(BUCKET).createSignedUrls(photoKeys.map(([k]) => inst[k]), 3600) : { data: [] };
  const urlOf = (p) => ((urls || []).find((u) => u.path === p) || {}).signedUrl;
  const next = pays.find((p) => !p.paid_on), lastPaid = [...pays].reverse().find((p) => p.paid_on);
  const rows = pays.map((p) => { const late = !p.paid_on && p === next && r.pay_status === 'late';
    return `<div class="ins ${p.paid_on ? 'done' : late ? 'late' : ''}"><span class="n">${p.paid_on ? '✓' : p.n}</span><span class="x"><b>${t('instN').replace('{i}', p.n).replace('{n}', p.of_n)}</b>
      <span>${p.paid_on ? `${t('paidOn')} <bdi dir="ltr">${dmy(p.paid_on)}</bdi>${p.receipt_no ? ` · #${esc(p.receipt_no)}` : ''}${p.paid_place ? ` · <strong>${placeText(p.paid_place)}</strong>` : ''}` : `${t('dueWord')} <bdi dir="ltr">${dmy(p.due_date)}</bdi>`}${late ? ` · <b class="lt">${t('lateD').replace('{n}', r.days_overdue)}</b>` : ''}</span></span><span class="a">${money(p.amount)}</span></div>`; }).join('');
  box.innerHTML = `<div class="dh"><div class="t"><b>${esc(r.customer_name)}</b><span style="display:flex;gap:8px;align-items:center">${payChip(r)}${close ? `<button class="ghost small" id="cl" aria-label="${t('close')}">${ic('x')}</button>` : ''}</span></div>
    <div class="mm">${esc(r.task_id)} · ${esc(r.team)} · ${t('installedOn')} <bdi dir="ltr">${dmy(r.installed_on)}</bdi></div></div>
   <div class="db"><div class="kv"><div><span>${t('colPhone')}</span><b>${telOrNone(r.customer_phone)} <button class="ghost small" id="eph" aria-label="${t('editPhone')}" title="${t('editPhone')}">${ic('pen')}</button></b></div><div><span>${t('colMeter')}</span><b dir="ltr" style="display:block;text-align:start">${esc(r.new_serial)}</b></div>
    <div><span>${t('paidW')}</span><b>${money(r.paid)}</b></div><div><span>${t('leftW')}</span><b>${money(r.left_to_pay)}</b></div></div>
    <span class="lab">${t('instW')} · ${t('p' + r.payment_plan)}</span>${rows}
    ${logs.length ? `<span class="lab">${t('historyW')}</span>${logs.map((l) => `<p class="hint" style="margin:0 0 4px"><bdi dir="ltr">${fmtDate(l.at)}</bdi> · ${t(l.action === 'paid' ? 'logPaid' : 'logCancelled')} ${money(l.amount)}${l.paid_place ? ` · ${placeText(l.paid_place)}` : ''}${l.note ? ` · ${l.note === 'At installation' ? t('atInstall') : l.note === 'Added later by the reviewer' ? t('addedLater') : esc(l.note)}` : ''}</p>`).join('')}` : ''}
    ${photoKeys.length ? `<span class="lab">${t('photosW')}</span><div class="photos">${photoKeys.map(([k, l]) => { const u = urlOf(inst[k]); return u ? `<figure><a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${t(l)}"></a><figcaption>${t(l)}</figcaption></figure>` : ''; }).join('')}</div>` : ''}</div>
   <div class="df">${next ? `<button class="primary" id="rec">${ic('cash')}${t('record')} · ${money(next.amount)}</button>` : ''}${lastPaid ? `<button class="ghost" id="cnl">${ic('undo')}${t('cancelP')}</button>` : ''}<button class="ghost bad" id="gone">${ic('trash')}${t('goneDo')}</button></div>`;
  if (close) $('#cl', box).onclick = close;
  const after = async () => { if (close) close(); await renderPay(); if (!close) { const x = payRows.find((q) => q.id === r.id); if (x) renderPayDetail($('#rp'), x, null); } };
  if (next) $('#rec', box).onclick = () => payDialog('rec', next, r, after);
  $('#eph', box).onclick = () => phoneDialog(r, after);
  $('#gone', box).onclick = () => goneDialog(r, after);
  if (lastPaid) $('#cnl', box).onclick = () => payDialog('cancel', lastPaid, r, after);
}
const telOrNone = (ph) => ph ? `<a class="tel" href="tel:${esc(ph)}">${ic('phone')}<bdi dir="ltr">${esc(ph)}</bdi></a>` : `<span class="chip pending">${t('noPhone')}</span>`;
/** Add, change or clear an encroachment customer's phone (payments officer, office, admin). */
function phoneDialog(r, after) {
  const el = document.createElement('div'); el.className = 'modal';
  el.innerHTML = `<div class="box pad"><h3>${t('editPhone')}</h3><p class="hint" style="margin:0 0 6px">${esc(r.customer_name)} · ${esc(r.task_id)}</p>
   <label for="ph-in">${t('phone')}</label><input id="ph-in" type="tel" inputmode="numeric" dir="ltr" value="${esc(r.customer_phone || '')}" autocomplete="off"><p class="hint">${t('phoneH')}</p>
   <p class="err" id="ph-e"></p>
   <div class="tools" style="margin:12px 0 0"><button class="primary" style="flex:1" id="ph-s">${t('save')}</button><button class="ghost" style="flex:1" id="ph-c">${t('cancel')}</button></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  $('#ph-c', el).onclick = close;
  $('#ph-s', el).onclick = async () => {
    const ph = cleanPhone($('#ph-in', el).value);
    if (ph && !/^07[0-9]{9}$/.test(ph)) { $('#ph-e', el).textContent = t('needPhone'); return; }
    $('#ph-s', el).disabled = true;
    const { error } = await sb.rpc('set_encroachment_phone', { p_id: r.id, p_phone: ph || null });
    $('#ph-s', el).disabled = false;
    if (error) { $('#ph-e', el).textContent = t('failed'); return; }
    close(); toast(t('saved')); await after();
  };
}
function payDialog(kind, p, r, after) {
  const el = document.createElement('div'); el.className = 'modal';
  const today = iraqDate(new Date().toISOString());
  el.innerHTML = kind === 'rec'
    ? `<div class="box pad"><h3>${t('recordT').replace('{i}', p.n).replace('{n}', p.of_n)}</h3><p class="hint" style="margin:0 0 6px">${esc(r.customer_name)} · ${esc(r.task_id)}</p>
       <label>${t('amountW')}</label><input value="${Number(p.amount).toLocaleString('en-US')}" dir="ltr" readonly style="background:#f4f6fa;font-weight:600"><p class="hint">${t('fixedAmt')}</p>
       ${placeBox('pplace', t('placeQ'), '')}
       <div class="row"><div><label for="pd">${t('dateRecv')} <span class="req">*</span></label><input id="pd" type="date" value="${today}" min="${r.installed_on}" max="${today}"></div><div>${field('pr', t('rcpt'), 'dir="ltr"', false)}</div></div>
       ${field('pn', t('noteW'), '', false)}<p class="err" id="pe"></p>
       <div class="tools" style="margin:12px 0 0"><button class="primary okb" style="flex:1" id="ps">${ic('check')}${t('saveP')}</button><button class="ghost" id="pc">${t('cancel')}</button></div></div>`
    : `<div class="box pad"><h3>${t('cancelP')}</h3><p class="hint" style="margin:0 0 6px">${esc(r.customer_name)} · ${t('instN').replace('{i}', p.n).replace('{n}', p.of_n)} · ${money(p.amount)}</p>
       ${field('pn', t('cancelWhy'), '', true)}<p class="err" id="pe"></p>
       <div class="tools" style="margin:12px 0 0"><button class="primary" style="flex:1;background:var(--bad)" id="ps">${t('cancelDo')}</button><button class="ghost" id="pc">${t('cancel')}</button></div></div>`;
  document.body.appendChild(el);
  const close = () => el.remove(); $('#pc', el).onclick = close;
  $('#ps', el).onclick = async () => {
    const err = $('#pe', el); err.textContent = '';
    let res;
    if (kind === 'rec') { const d = $('#pd', el).value; const pl = $('input[name=pplace]:checked', el); if (!pl) { err.textContent = t('needPlace'); return; } if (!d) { err.textContent = `${t('required')}: ${t('dateRecv')}`; return; } $('#ps', el).disabled = true; res = await sb.rpc('record_encroachment_payment', { p_place: pl.value, p_payment: p.id, p_paid_on: d, p_receipt: digits($('#pr', el).value) || null, p_note: $('#pn', el).value.trim() || null }); }
    else { const why = $('#pn', el).value.trim(); if (!why) { err.textContent = `${t('required')}: ${t('cancelWhy')}`; return; } $('#ps', el).disabled = true; res = await sb.rpc('cancel_encroachment_payment', { p_payment: p.id, p_reason: why }); }
    $('#ps', el).disabled = false;
    if (res.error) { err.textContent = t('failedPay'); return; }
    close(); toast(t('saved')); after();
  };
}

/* ---------- Office: dropdown lists ---------- */
function renderLists() {
  const m = $('#main'); m.className = 'wide';
  const box = (kind, title) => `<div class="card"><h2>${title}</h2><div>${options[kind].map((o) => `<span class="pill">${esc(o.value)}<button data-del="${o.id}" aria-label="x">×</button></span>`).join('') || `<p class="hint">${t('empty')}</p>`}</div>
    <div class="tools" style="margin:12px 0 0"><input data-new="${kind}" placeholder="${t('newValue')}"><button class="ghost" data-add="${kind}">${t('addValue')}</button></div></div>`;
  const planBox = profile.role === 'admin' ? `<div class="card"><h2>${t('plansT')}</h2><p class="hint" style="margin:0 0 6px">${t('plansHint')}</p>${[1, 2, 3].map((p) => `<label for="pl${p}">${t(['onePlan', 'twoPlan', 'threePlan'][p - 1])}</label><div class="tools" style="margin:0"><input id="pl${p}" inputmode="numeric" dir="ltr" value="${Number(plans[p]).toLocaleString('en-US')}"><button class="ghost" data-plan="${p}">${t('save')}</button></div>`).join('')}</div>` : '';
  m.innerHTML = `<div class="lists">${box('team', t('teams'))}${box('feeder', t('feeders'))}${box('transformer', t('transformers'))}${planBox}</div>`;
  m.querySelectorAll('[data-plan]').forEach((b) => (b.onclick = async () => {
    const p = Number(b.dataset.plan), v = Number(digits($('#pl' + p).value).replace(/,/g, ''));
    if (!(v >= 1000)) { toast(t('failed')); return; }
    const { error } = await sb.from('encroachment_plans').update({ amount_each: v, updated_at: new Date().toISOString() }).eq('instalments', p);
    if (error) { toast(t('failed')); return; }
    plans[p] = v; toast(t('saved')); renderLists();
  }));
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
