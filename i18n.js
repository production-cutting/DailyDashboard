/* Translation layer for the Daily Cutting dashboard and report.
   English is the source: dictionary keys are the exact English strings that
   appear on the page. Anything not in the dictionary stays English, so a
   missing translation never breaks a screen. */
(function () {
  'use strict';

  var D = {
    ar: {
      /* shell and navigation */
      'Overview': 'نظرة عامة',
      'Cutting board': 'لوحة القص',
      'Analytics': 'التحليلات',
      'Details': 'التفاصيل',
      'Insights': 'قراءات',
      'Report': 'التقرير',
      'Users & roles': 'المستخدمون والصلاحيات',
      'Today': 'اليوم',
      'Data': 'البيانات',
      'Admin': 'الإدارة',
      'Production': 'الإنتاج',
      'Daily Cutting': 'ديلي كاتينج',
      'Dashboard': 'الرئيسية',
      'Search PO, project, batch or colour': 'ابحث في PO أو مشروع أو دفعة أو لون',
      'Search POs, projects': 'ابحث في PO أو المشاريع',
      'Account menu': 'قائمة الحساب',
      'Menu': 'القائمة',
      'Print': 'طباعة',
      'Sign out': 'تسجيل الخروج',
      'Sign in': 'تسجيل الدخول',
      'Back to sign in': 'رجوع لتسجيل الدخول',
      'Username': 'اسم المستخدم',
      'Username or email': 'اسم المستخدم أو البريد الإلكتروني',
      'Password': 'كلمة المرور',
      'Repeat password': 'تأكيد كلمة المرور',
      'Email': 'البريد الإلكتروني',
      'Your name': 'اسمك',
      'Code from the email': 'الكود اللي في الإيميل',
      'Forgot your password?': 'نسيت كلمة المرور؟',
      'Create an account': 'إنشاء حساب',
      'Use the account your administrator gave you.': 'استخدم الحساب اللي الأدمن عمله لك.',
      'Change my password': 'تغيير كلمة المرور',
      'Last sign-in': 'آخر دخول',
      'Loading the cutting data…': 'بيحمّل بيانات القص…',
      'Retry': 'إعادة المحاولة',
      'Reset': 'إعادة ضبط',
      'Reset all': 'إعادة ضبط الكل',

      /* overview */
      "Today's cutting": 'قص اليوم',
      'Cut today': 'قص اليوم',
      'Where it went': 'راح فين',
      'Key insights': 'أهم الملاحظات',
      'Qty by project': 'الكمية حسب المشروع',
      'Qty by size': 'الكمية حسب المقاس',
      'Biggest destination': 'أكبر وجهة',
      'Share of today\'s pieces': 'نسبة من قطع اليوم',
      'Avg per entry': 'المتوسط للقيد',
      'Avg per laying': 'المتوسط للفرشة',
      'Avg laying': 'متوسط الفرشة',
      'Entries': 'القيود',
      'Batches': 'الدفعات',
      'Projects': 'المشاريع',
      'Top batches': 'أكبر الدفعات',
      'Top 5': 'أول 5',
      'All': 'الكل',
      'Computed from the rows in view': 'محسوبة من الصفوف المعروضة',
      'Every entry of the day': 'كل قيد في اليوم',
      'Every entry of the day, grouped by where it was sent next.': 'كل قيد في اليوم، مجمّع حسب الوجهة اللي راح لها.',
      'Batches and laying sizes': 'الدفعات ومقاسات الفرشة',
      'Projects and orders': 'المشاريع والأوردرات',
      'Sizes': 'المقاسات',
      'Shifts': 'الورديات',
      'Access control': 'صلاحيات الدخول',

      /* table headers and common labels */
      'Column': 'العمود',
      'Columns': 'الأعمدة',
      'Type': 'النوع',
      'Filled': 'مليان',
      'Empty': 'فاضي',
      'Distinct': 'مختلف',
      'Rows': 'الصفوف',
      'Dates': 'التواريخ',
      'Total': 'الإجمالي',
      'Average': 'المتوسط',
      'Share': 'النسبة',
      'Status': 'الحالة',
      'Role': 'الصلاحية',
      'User': 'المستخدم',
      'Notes': 'ملاحظات',
      'Batch': 'الدفعة',
      'Laying': 'الفرشة',
      'Shift': 'الوردية',
      'Destination': 'الوجهة',
      'Project': 'المشروع',
      'Pieces': 'القطع',
      'Size mix': 'توزيع المقاسات',
      'Summary': 'الملخص',
      'Source and method': 'المصدر والطريقة',
      'What to fix in the record': 'اللي محتاج يتصلح في السجل',
      'What the numbers say': 'الأرقام بتقول إيه',
      'Where the day went': 'اليوم راح فين',
      'Downstream is balanced in volume, not in effort.': 'المراحل اللي بعد القص متوازنة في الكمية، مش في المجهود.',
      'Cutting analysis': 'تحليل القص',
      'Back to live data': 'رجوع للبيانات الحية',
      'Change file': 'تغيير الملف',
      'Export to Excel': 'تصدير إلى Excel',
      'Import Excel': 'استيراد Excel',
      'Upload Excel': 'تحميل Excel',
      'Pick the date column': 'اختار عمود التاريخ',
      'Use this column': 'استخدم العمود ده',
      'Type is read from the values, not the heading.': 'النوع بيتقرا من القيم، مش من عنوان العمود.',
      'The five largest numbers in that column.': 'أكبر 5 أرقام في العمود ده.',
      'Rows per month.': 'الصفوف لكل شهر.',
      'below the header': 'تحت العنوان',
      'What is in it': 'اللي جواه',
      'Viewer': 'مشاهدة فقط',
      'Manager': 'مدير',
      'Admin': 'أدمن',

      /* appearance panel */
      'Appearance': 'الشكل',
      'Appearance & colours': 'الشكل والألوان',
      'Appearance: colours and design': 'الشكل: الألوان والتصميم',
      'Close appearance': 'قفل لوحة الشكل',
      'Colours and layout, saved on this browser.': 'الألوان والتنسيق، محفوظة على المتصفح ده.',
      'Only this browser remembers it': 'المتصفح ده بس اللي فاكره',
      'Theme': 'الثيم',
      'Colour theme': 'ثيم الألوان',
      'Accent colour': 'لون الأكسنت',
      'Custom accent colour': 'لون أكسنت مخصص',
      'Any colour you like': 'أي لون تحبه',
      'Design': 'التصميم',
      'Corners': 'الحواف',
      'Spacing': 'التباعد',
      'Typeface': 'الخط',
      'Language': 'اللغة',
      'Dark': 'غامق',
      'Light': 'فاتح',
      'Dark grey': 'رمادي غامق',
      'Dark theme': 'ثيم غامق',
      'Light theme': 'ثيم فاتح',
      'Dark grey theme': 'ثيم رمادي غامق',
      'Default': 'افتراضي',
      'Glass': 'زجاج',
      '3D depth': 'عمق 3D',
      'Flat': 'مسطح',
      'Soft': 'ناعم',
      'Square': 'مربع',
      'Round': 'دائري',
      'Comfortable': 'مريح',
      'Compact': 'مضغوط',
      'Serif': 'سيريف',
      'Mono': 'مونو',
      'Amber': 'برتقالي',
      'Blue': 'أزرق',
      'Green': 'أخضر',
      'Indigo': 'نيلي',
      'Orange': 'برتقالي فاتح',
      'Pink': 'وردي',
      'Purple': 'بنفسجي',
      'Red': 'أحمر',
      'Rose': 'زهري',
      'Sky': 'سماوي',
      'Slate': 'رمادي',
      'Teal': 'تركواز',
      'Print this page (A4)': 'اطبع الصفحة دي (A4)',
      'Print this analysis (A4)': 'اطبع التحليل ده (A4)',
      'Export this analysis to an Excel workbook': 'صدّر التحليل ده كملف Excel',
      'Written analysis report for the latest cutting day': 'تقرير مكتوب لآخر يوم قص',
      "Qty cut": "الكمية المقصوصة",
      "Analysis · live from the cutting database": "التحليلات · مباشر من قاعدة بيانات القص",
      "Good morning": "صباح الخير",
      "Good afternoon": "مساء الخير",
      "Today's cutting": "قص اليوم",
      "Pieces per size across every entry in view.": "القطع لكل مقاس في كل القيود المعروضة.",
      "Pieces per batch number.": "القطع لكل رقم دفعة.",
      "Every project-colour of the day": "كل مشروع ولون في اليوم",
      "The dashed line is the average.": "الخط المتقطع هو المتوسط.",
      "Computed from the rows in view": "محسوبة من الصفوف المعروضة",
      "Busiest day:": "أكبر يوم:",
      "Largest single entry:": "أكبر قيد منفرد:",
      "Qty by destination:": "الكمية حسب الوجهة:",
      "Worth checking on the floor:": "يستاهل مراجعة على الأرض:",
      "Sizes are complete.": "المقاسات كاملة.",
      "The database holds one cutting day.": "قاعدة البيانات فيها يوم قص واحد.",
      "Output is concentrated.": "الإنتاج مركّز.",
      "One small order stands apart.": "فيه أوردر صغير مختلف عن الباقي.",
      "Two cutting patterns in one shift.": "نمطين قص في وردية واحدة.",
      "The size curve is top-heavy.": "توزيع المقاسات مايل للمقاسات الكبيرة.",
      "Sizes M–XL cover": "المقاسات M–XL بتغطي",
      "Permissions": "الصلاحيات",
      "+ Add user": "+ إضافة مستخدم",
      "New accounts wait for my approval": "الحسابات الجديدة بتستنى موافقتي",
      "Let people create their own account": "اسمح للناس تعمل حساب لوحدها",
      "Email codes are off.": "أكواد الإيميل مقفولة.",
      "Who can open this dashboard, and what each of them can do.": "مين يقدر يفتح الموقع ده، وكل واحد يقدر يعمل إيه.",
      "All 26 columns": "كل الـ26 عمود",
      "Profile": "بروفايل",
      "Filled in less than half the rows:": "مليان في أقل من نص الصفوف:",
      "across": "على",
      "in view": "في العرض",
      "of the day": "من اليوم",
      "largest": "الأكبر",
      "avg": "المتوسط",
      "row": "صف",
      "entry": "قيد",
      "entries": "قيود",
      "batch": "دفعة",
      "project": "مشروع",
      "destination": "وجهة",
      "laying": "فرشة",
      "layings": "فرشات",
      "months": "شهور",
      "month": "شهر",
      "text": "نص",
      "number": "رقم",
      "date": "تاريخ",
      "total": "الإجمالي",
      "average": "المتوسط",
      "low": "أقل",
      "high": "أعلى",
      "of total": "من الإجمالي",
      "Distinct values": "القيم المختلفة",
      "Rows per month.": "الصفوف لكل شهر.",
      "Biggest values ·": "أكبر القيم ·",
      "Over time ·": "على مدار الوقت ·"
    },
    tr: {
      /* shell and navigation */
      'Overview': 'Genel bakış',
      'Cutting board': 'Kesim panosu',
      'Analytics': 'Analizler',
      'Details': 'Ayrıntılar',
      'Insights': 'Çıkarımlar',
      'Report': 'Rapor',
      'Users & roles': 'Kullanıcılar ve roller',
      'Today': 'Bugün',
      'Data': 'Veriler',
      'Admin': 'Yönetim',
      'Production': 'Üretim',
      'Daily Cutting': 'Daily Cutting',
      'Dashboard': 'Panel',
      'Search PO, project, batch or colour': 'PO, proje, parti veya renk ara',
      'Search POs, projects': 'PO veya proje ara',
      'Account menu': 'Hesap menüsü',
      'Menu': 'Menü',
      'Print': 'Yazdır',
      'Sign out': 'Çıkış yap',
      'Sign in': 'Giriş yap',
      'Back to sign in': 'Girişe dön',
      'Username': 'Kullanıcı adı',
      'Username or email': 'Kullanıcı adı veya e-posta',
      'Password': 'Şifre',
      'Repeat password': 'Şifreyi tekrarla',
      'Email': 'E-posta',
      'Your name': 'Adınız',
      'Code from the email': 'E-postadaki kod',
      'Forgot your password?': 'Şifrenizi mi unuttunuz?',
      'Create an account': 'Hesap oluştur',
      'Use the account your administrator gave you.': 'Yöneticinizin verdiği hesabı kullanın.',
      'Change my password': 'Şifremi değiştir',
      'Last sign-in': 'Son giriş',
      'Loading the cutting data…': 'Kesim verisi yükleniyor…',
      'Retry': 'Yeniden dene',
      'Reset': 'Sıfırla',
      'Reset all': 'Tümünü sıfırla',

      /* overview */
      "Today's cutting": 'Bugünün kesimi',
      'Cut today': 'Bugün kesilen',
      'Where it went': 'Nereye gitti',
      'Key insights': 'Öne çıkanlar',
      'Qty by project': 'Projeye göre adet',
      'Qty by size': 'Bedene göre adet',
      'Biggest destination': 'En büyük varış noktası',
      'Share of today\'s pieces': 'Bugünün parçalarındaki payı',
      'Avg per entry': 'Kayıt başına ortalama',
      'Avg per laying': 'Serim başına ortalama',
      'Avg laying': 'Ortalama serim',
      'Entries': 'Kayıtlar',
      'Batches': 'Partiler',
      'Projects': 'Projeler',
      'Top batches': 'En büyük partiler',
      'Top 5': 'İlk 5',
      'All': 'Tümü',
      'Computed from the rows in view': 'Görünen satırlardan hesaplandı',
      'Every entry of the day': 'Günün her kaydı',
      'Every entry of the day, grouped by where it was sent next.': 'Günün her kaydı, bir sonraki varış noktasına göre gruplanmış.',
      'Batches and laying sizes': 'Partiler ve serim bedenleri',
      'Projects and orders': 'Projeler ve siparişler',
      'Sizes': 'Bedenler',
      'Shifts': 'Vardiyalar',
      'Access control': 'Erişim yetkileri',

      /* table headers and common labels */
      'Column': 'Sütun',
      'Columns': 'Sütunlar',
      'Type': 'Tür',
      'Filled': 'Dolu',
      'Empty': 'Boş',
      'Distinct': 'Farklı',
      'Rows': 'Satırlar',
      'Dates': 'Tarihler',
      'Total': 'Toplam',
      'Average': 'Ortalama',
      'Share': 'Pay',
      'Status': 'Durum',
      'Role': 'Rol',
      'User': 'Kullanıcı',
      'Notes': 'Notlar',
      'Batch': 'Parti',
      'Laying': 'Serim',
      'Shift': 'Vardiya',
      'Destination': 'Varış noktası',
      'Project': 'Proje',
      'Pieces': 'Parça',
      'Size mix': 'Beden dağılımı',
      'Summary': 'Özet',
      'Source and method': 'Kaynak ve yöntem',
      'What to fix in the record': 'Kayıtta düzeltilmesi gerekenler',
      'What the numbers say': 'Rakamlar ne diyor',
      'Where the day went': 'Gün nereye gitti',
      'Downstream is balanced in volume, not in effort.': 'Sonraki aşamalar hacimde dengeli, emekte değil.',
      'Cutting analysis': 'Kesim analizi',
      'Back to live data': 'Canlı veriye dön',
      'Change file': 'Dosyayı değiştir',
      'Export to Excel': "Excel'e aktar",
      'Import Excel': 'Excel içe aktar',
      'Upload Excel': 'Excel yükle',
      'Pick the date column': 'Tarih sütununu seç',
      'Use this column': 'Bu sütunu kullan',
      'Type is read from the values, not the heading.': 'Tür, başlıktan değil değerlerden okunur.',
      'The five largest numbers in that column.': 'O sütundaki en büyük beş sayı.',
      'Rows per month.': 'Aylık satır sayısı.',
      'below the header': 'başlığın altında',
      'What is in it': 'İçinde ne var',
      'Viewer': 'Görüntüleyici',
      'Manager': 'Yönetici',
      'Admin': 'Yönetici',

      /* appearance panel */
      'Appearance': 'Görünüm',
      'Appearance & colours': 'Görünüm ve renkler',
      'Appearance: colours and design': 'Görünüm: renkler ve tasarım',
      'Close appearance': 'Görünümü kapat',
      'Colours and layout, saved on this browser.': 'Renkler ve düzen, bu tarayıcıda kayıtlı.',
      'Only this browser remembers it': 'Bunu yalnızca bu tarayıcı hatırlar',
      'Theme': 'Tema',
      'Colour theme': 'Renk teması',
      'Accent colour': 'Vurgu rengi',
      'Custom accent colour': 'Özel vurgu rengi',
      'Any colour you like': 'İstediğiniz renk',
      'Design': 'Tasarım',
      'Corners': 'Köşeler',
      'Spacing': 'Aralık',
      'Typeface': 'Yazı tipi',
      'Language': 'Dil',
      'Dark': 'Koyu',
      'Light': 'Açık',
      'Dark grey': 'Koyu gri',
      'Dark theme': 'Koyu tema',
      'Light theme': 'Açık tema',
      'Dark grey theme': 'Koyu gri tema',
      'Default': 'Varsayılan',
      'Glass': 'Cam',
      '3D depth': '3B derinlik',
      'Flat': 'Düz',
      'Soft': 'Yumuşak',
      'Square': 'Kare',
      'Round': 'Yuvarlak',
      'Comfortable': 'Rahat',
      'Compact': 'Sıkı',
      'Serif': 'Serif',
      'Mono': 'Mono',
      'Amber': 'Amber',
      'Blue': 'Mavi',
      'Green': 'Yeşil',
      'Indigo': 'Çivit',
      'Orange': 'Turuncu',
      'Pink': 'Pembe',
      'Purple': 'Mor',
      'Red': 'Kırmızı',
      'Rose': 'Gül',
      'Sky': 'Gök mavisi',
      'Slate': 'Kurşuni',
      'Teal': 'Turkuaz',
      'Print this page (A4)': 'Bu sayfayı yazdır (A4)',
      'Print this analysis (A4)': 'Bu analizi yazdır (A4)',
      'Export this analysis to an Excel workbook': 'Bu analizi Excel dosyası olarak aktar',
      'Written analysis report for the latest cutting day': 'Son kesim günü için yazılı analiz raporu',
      "Qty cut": "Kesilen adet",
      "Analysis · live from the cutting database": "Analizler · kesim veritabanından canlı",
      "Good morning": "Günaydın",
      "Good afternoon": "İyi günler",
      "Pieces per size across every entry in view.": "Görünen her kayıtta bedene göre parça.",
      "Pieces per batch number.": "Parti numarasına göre parça.",
      "Every project-colour of the day": "Günün her proje rengi",
      "The dashed line is the average.": "Kesikli çizgi ortalamadır.",
      "Computed from the rows in view": "Görünen satırlardan hesaplandı",
      "Busiest day:": "En yoğun gün:",
      "Largest single entry:": "En büyük tek kayıt:",
      "Qty by destination:": "Varış noktasına göre adet:",
      "Worth checking on the floor:": "Sahada kontrol edilmeli:",
      "Sizes are complete.": "Bedenler tam.",
      "The database holds one cutting day.": "Veritabanında tek bir kesim günü var.",
      "Output is concentrated.": "Üretim belirli noktalarda toplanmış.",
      "One small order stands apart.": "Küçük bir sipariş diğerlerinden ayrılıyor.",
      "Two cutting patterns in one shift.": "Bir vardiyada iki kesim deseni.",
      "The size curve is top-heavy.": "Beden dağılımı büyük bedenlere kaymış.",
      "Sizes M–XL cover": "M–XL bedenleri kapsıyor",
      "Permissions": "Yetkiler",
      "+ Add user": "+ Kullanıcı ekle",
      "New accounts wait for my approval": "Yeni hesaplar onayımı bekler",
      "Let people create their own account": "Kişiler kendi hesabını oluşturabilsin",
      "Email codes are off.": "E-posta kodları kapalı.",
      "Who can open this dashboard, and what each of them can do.": "Bu paneli kimin açabileceği ve her birinin neler yapabileceği.",
      "All 26 columns": "26 sütunun tümü",
      "Profile": "Profil",
      "Filled in less than half the rows:": "Satırların yarısından azında dolu:",
      "across": "boyunca",
      "in view": "görünümde",
      "of the day": "günün",
      "largest": "en büyük",
      "avg": "ort.",
      "row": "satır",
      "entry": "kayıt",
      "entries": "kayıt",
      "batch": "parti",
      "project": "proje",
      "destination": "varış noktası",
      "laying": "serim",
      "layings": "serim",
      "months": "ay",
      "month": "ay",
      "text": "metin",
      "number": "sayı",
      "date": "tarih",
      "total": "toplam",
      "average": "ortalama",
      "low": "en az",
      "high": "en çok",
      "of total": "toplamın",
      "Distinct values": "Farklı değerler",
      "Biggest values ·": "En büyük değerler ·",
      "Over time ·": "Zaman içinde ·"
    }
  };

  /* units and short phrases inside generated text */
  var PAT = {
    ar: [
      [/\bpcs\b/g, 'قطعة'], [/\brows\b/g, 'صف'], [/\bentries\b/g, 'قيد'],
      [/\bprojects\b/g, 'مشاريع'], [/\bdestinations\b/g, 'وجهات'], [/\bbatches\b/g, 'دفعات'],
      [/\blayings\b/g, 'فرشات'], [/\bshift\b/g, 'وردية'], [/\bof total\b/g, 'من الإجمالي']
    ],
    tr: [
      [/\bpcs\b/g, 'adet'], [/\brows\b/g, 'satır'], [/\bentries\b/g, 'kayıt'],
      [/\bprojects\b/g, 'proje'], [/\bdestinations\b/g, 'varış noktası'], [/\bbatches\b/g, 'parti'],
      [/\blayings\b/g, 'serim'], [/\bshift\b/g, 'vardiya'], [/\bof total\b/g, 'toplamın']
    ]
  };

  var lang = 'en', obs = null, busy = false, pending = 0;

  function t(s) {
    var d = D[lang];
    if (!d) return s;
    if (Object.prototype.hasOwnProperty.call(d, s)) return d[s];
    var out = s, pats = PAT[lang] || [];
    for (var i = 0; i < pats.length; i++) out = out.replace(pats[i][0], pats[i][1]);
    return out;
  }

  function translateTextNode(n) {
    var raw = n.nodeValue;
    if (!raw) return;
    var core = raw.trim();
    if (!core || !/[A-Za-z]/.test(core)) return;
    if (n.__i18nEn === undefined) n.__i18nEn = raw;
    var en = n.__i18nEn, enCore = en.trim();
    var rep = t(enCore);
    n.nodeValue = rep === enCore ? en : en.replace(enCore, rep);
  }

  function translateAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute && el.getAttribute(a);
      if (!v || !/[A-Za-z]/.test(v)) continue;
      var key = '__i18n_' + a;
      if (el[key] === undefined) el[key] = v;
      var base = el[key], rep = t(base.trim());
      el.setAttribute(a, rep === base.trim() ? base : rep);
    }
  }
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function walk(root, fn) {
    if (!root) return;
    if (root.nodeType === 3) { fn(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.tagName && /^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(root.tagName)) return;
    if (root.nodeType === 1) translateAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (!n.parentElement || !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName)) translateTextNode(n); }
      else translateAttrs(n);
    }
  }

  function apply(root) {
    if (lang === 'en' || !root) return;
    busy = true;
    try { walk(root); } finally { busy = false; }
  }

  function setLang(l) {
    var next = (l === 'ar' || l === 'tr') ? l : 'en';
    var d = document.documentElement;
    /* restore the English source before switching, so nothing is translated twice */
    if (lang !== 'en') restore(document.body);
    lang = next;
    d.setAttribute('lang', lang === 'ar' ? 'ar' : (lang === 'tr' ? 'tr' : 'en'));
    if (lang === 'ar') d.setAttribute('dir', 'rtl'); else d.removeAttribute('dir');
    if (obs) { obs.disconnect(); obs = null; }
    if (lang !== 'en') {
      apply(document.body);
      obs = new MutationObserver(function () {
        if (busy) return;
        if (pending) return;
        pending = requestAnimationFrame(function () { pending = 0; apply(document.body); });
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  function restore(root) {
    if (!root) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) { if (n.__i18nEn !== undefined) n.nodeValue = n.__i18nEn; }
      else { for (var i = 0; i < ATTRS.length; i++) { var k = '__i18n_' + ATTRS[i]; if (n[k] !== undefined) n.setAttribute(ATTRS[i], n[k]); } }
    }
  }

  Object.assign(D.ar, {"Sample cutting analysis report, 17 Nov 2026 · Cutting Production": "تقرير تحليل قص تجريبي، 17 نوفمبر 2026 · إنتاج القص", "Sample data · 17 Nov 2026 · generated 9 Dec 2026": "بيانات تجريبية · 17 نوفمبر 2026 · اتعمل في 9 ديسمبر 2026", "What the cutting floor produced on a sample day, Tuesday 17 November 2026": "اللي طلع من قسم القص في يوم تجريبي، الثلاثاء 17 نوفمبر 2026", "Sample cutting analysis": "تحليل قص تجريبي", "A written reading of one day of cutting data: how much was cut, for which projects and orders, in what size mix, and where it went next. The figures are invented for this demonstration.": "قراءة مكتوبة ليوم قص واحد: اتقص كام، وأنهي مشاريع وأوردرات، وتوزيع المقاسات إيه، وراح فين بعد كده. الأرقام هنا متألفة للعرض ده.", "17 Nov 2026": "17 نوفمبر 2026", "Shift 1": "وردية 1", "sample data": "بيانات تجريبية", "27 layings": "27 فرشة", "Cutting date": "تاريخ القص", "Shift": "الوردية", "Recorded by": "اللي سجّله", "Entries": "القيود", "10,342 pieces were cut in 27 layings across 9 projects and 12 batches. The day is concentrated: the three largest projects are 55.2% of the volume, and NOVA-BLACK alone is 26.1%.": "اتقص 10,342 قطعة في 27 فرشة على 9 مشاريع و12 دفعة. اليوم مركّز: أكبر 3 مشاريع بيمثلوا 55.2% من الكمية، وNOVA-BLACK لوحده 26.1%.", "Sewing and printing were loaded almost equally (43.1% and 40.2% of pieces); embroidery took 16.7% in small entries. The size mix leans large: 52.7% of pieces are 2XL and above.": "الخياطة والطباعة اتشالوا تقريباً بالتساوي (43.1% و40.2% من القطع)؛ التطريز خد 16.7% في قيود صغيرة. توزيع المقاسات مايل للكبير: 52.7% من القطع 2XL وأكبر.", "The record itself is thin: one cutting day in the database, no status and no garment type on any row. The size breakdown, by contrast, is complete on all 27 entries.": "السجل نفسه ناقص: يوم قص واحد في قاعدة البيانات، ومفيش حالة ولا نوع قطعة في أي صف. لكن توزيع المقاسات كامل في الـ27 قيد.", "Sewing and printing take almost the same volume, so the two lines were loaded evenly. Embroidery carries a smaller share in fewer, smaller entries.": "الخياطة والطباعة شبه نفس الكمية، فالخطين اتشالوا بالتساوي. التطريز شايل نسبة أصغر في قيود أقل وأصغر.", "Nine projects ran on nine POs. Three of them account for 55.2% of the day, and NOVA-BLACK was cut as three identical layings of 900 pieces.": "9 مشاريع على 9 أوردرات. تلاتة منهم بيمثلوا 55.2% من اليوم، وNOVA-BLACK اتقص في 3 فرشات متطابقة بـ900 قطعة.", "The day leans to the large end: 52.7% of pieces are 2XL and above, against 46.8% in S to L and 0.5% in XS.": "اليوم مايل للمقاسات الكبيرة: 52.7% من القطع 2XL وأكبر، مقابل 46.8% من S لـL و0.5% في XS.", "2XL and above: 5,448 pcs (52.7%). S to L: 4,844 pcs (46.8%). XS: 50 pcs (0.5%). 6XL, 12-13 and 13-14 carry the same 141 pieces each, because the same size range was laid for several orders. 2XL is the tallest column of the day, with 3,192 pieces.": "2XL وأكبر: 5,448 قطعة (52.7%). من S لـL: 4,844 قطعة (46.8%). XS: 50 قطعة (0.5%). 6XL و12-13 و13-14 كل واحد فيهم نفس الـ141 قطعة، لأن نفس نطاق المقاسات اتفرد لكذا أوردر. 2XL هو أعلى عمود في اليوم، بـ3,192 قطعة.", "Laying sizes fall into two groups: a standard 200-piece laying repeated across the ATLAS range, and single large layings of 600 to 950 pieces.": "مقاسات الفرشة بتتقسم لمجموعتين: فرشة قياسية 200 قطعة متكررة على مقاسات ATLAS، وفرشات كبيرة منفردة من 600 لـ950 قطعة.", "12 of the 27 layings are exactly 200 pieces (23.2% of the volume) and 3 are exactly 900 (26.1%). The 7 layings above 600 pieces carry 53.7% of the day between them.": "12 فرشة من الـ27 بالظبط 200 قطعة (23.2% من الكمية) و3 بالظبط 900 (26.1%). الـ7 فرشات اللي فوق 600 قطعة شايلين 53.7% من اليوم.", "Output is concentrated.": "الإنتاج مركّز.", "NOVA-BLACK (2,700 pcs), MERIDIAN-RED (1,650 pcs) and ATLAS-NAVY (1,360 pcs) make up 55.2% of the day. A delay on any one of them moves the whole day's number.": "NOVA-BLACK (2,700 قطعة) وMERIDIAN-RED (1,650 قطعة) وATLAS-NAVY (1,360 قطعة) بيمثلوا 55.2% من اليوم. أي تأخير في واحد منهم بيحرّك رقم اليوم كله.", "Two cutting patterns in one shift.": "نمطين قص في وردية واحدة.", "12 layings of exactly 200 pieces (23.2% of the volume) look like a settled, repeated lay. 3 single lays of 900 pieces (26.1%) are heavy lays that each carry a whole order line.": "12 فرشة بالظبط 200 قطعة (23.2% من الكمية) شكلها فرشة ثابتة متكررة. و3 فرشات منفردة بـ900 قطعة (26.1%) فرشات تقيلة كل واحدة شايلة أوردر كامل.", "The size curve leans large.": "توزيع المقاسات مايل للكبير.", "2XL and above is 52.7% of the pieces, and 6XL, 12-13 and 13-14 alone are 423 pieces (4.1%). Core sizes S to L are 46.8%.": "2XL وأكبر بيمثلوا 52.7% من القطع، و6XL و12-13 و13-14 لوحدهم 423 قطعة (4.1%). المقاسات الأساسية من S لـL بتمثل 46.8%.", "Downstream is balanced in volume, not in effort.": "المراحل اللي بعد القص متوازنة في الكمية، مش في المجهود.", "Sewing got 4,460 pcs in 16 entries, printing 4,160 pcs in 6, embroidery 1,722 pcs in 5. Printing entries are the largest on average (693 pcs each) and sewing the smallest (279).": "الخياطة خدت 4,460 قطعة في 16 قيد، والطباعة 4,160 قطعة في 6، والتطريز 1,722 قطعة في 5. قيود الطباعة هي الأكبر في المتوسط (693 قطعة للقيد) والخياطة الأصغر (279).", "One small order stands apart.": "فيه أوردر صغير مختلف عن الباقي.", "KESTREL-GREEN (PO 5502) is 72 pieces in two layings of 24 and 48, 0.7% of the day. Small enough to be a sample or a top-up, and it still carries a full set-up.": "KESTREL-GREEN (PO 5502) عبارة عن 72 قطعة في فرشتين 24 و48، يعني 0.7% من اليوم. صغير لدرجة إنه يكون سامبل أو تكملة، وبرضه واخد تجهيز كامل.", "The sample comes from a single shift.": "العينة كلها من وردية واحدة.", "Shift 1 recorded every laying, and no name is attached to the record here. Nothing compares shifts or people, so the data cannot say which shift cuts faster.": "وردية 1 سجّلت كل فرشة، ومفيش اسم مربوط بالسجل هنا. مفيش هنا مقارنة بين ورديات أو أشخاص، فالبيانات مش هتقدر تقول أنهي وردية أسرع.", "Status is empty on all 27 rows.": "الحالة فاضية في كل الـ27 صف.", "Nothing records whether an entry has actually gone to sewing, printing or embroidery, so the dashboard can show where a laying was sent but not whether it arrived or finished.": "مفيش حاجة بتسجل إذا كان القيد راح فعلاً للخياطة أو الطباعة أو التطريز، فالموقع يقدر يوضح الفرشة راحت فين بس مش وصلت ولا خلصت.", "Garment type is empty on all 27 rows.": "نوع القطعة فاضي في كل الـ27 صف.", "Trousers, t-shirts and the rest cannot be separated in the analysis without it.": "من غير كده مش ممكن نفصل البناطلون والتيشرتات والباقي في التحليل.", "The database holds one cutting day.": "قاعدة البيانات فيها يوم قص واحد.", "The sample workbook behind this page holds 318 rows; only 17 Nov 2026 is used, so there is no trend, no daily average and no week-on-week comparison yet. A full history is the single change that would turn this report into a trend report.": "ملف الإكسل التجريبي اللي ورا الصفحة دي فيه 318 صف؛ المستخدم بس 17 نوفمبر 2026، فمفيش ترند ولا متوسط يومي ولا مقارنة أسبوع بأسبوع. تحميل التاريخ كله هو التغيير الوحيد اللي هيحوّل التقرير ده لتقرير ترند.", "Sizes are complete.": "المقاسات كاملة.", "Every one of the 27 entries carries a size breakdown, and the breakdowns add up to the entry quantity (10,342 pcs in total), so the size analysis can be trusted.": "كل الـ27 قيد فيهم توزيع مقاسات، والتوزيعات بتجمع لنفس كمية القيد (10,342 قطعة بالإجمالي)، فتحليل المقاسات موثوق.", "Worth checking on the floor:": "يستاهل مراجعة على الأرض:", "whether the three identical 900-piece layings for NOVA-BLACK could have been laid as fewer, longer lays. Marker and fabric savings there would be the biggest single lever on this day's numbers.": "لو التلات فرشات المتطابقة بـ900 قطعة لـNOVA-BLACK كان ممكن يتفردوا في فرشات أقل وأطول. التوفير في الماركر والقماش هناك هو أكبر رافعة في أرقام اليوم.", "All 27 layings behind the figures above, largest first. The last column counts the sizes recorded on each one.": "كل الـ27 فرشة اللي ورا الأرقام دي، الأكبر الأول. العمود الأخير بيعد المقاسات المسجلة في كل فرشة.", "This page is a demonstration of the report layout. The figures come from an invented sample workbook, not from the live cutting database.": "الصفحة دي عرض لشكل التقرير. الأرقام جاية من ملف إكسل تجريبي متألف، مش من قاعدة بيانات القص الحية.", "Source.": "المصدر.", " Sample Cutting Day.xlsx is an invented workbook (17 Nov 2026, 27 rows, 10,342 pieces), built for this demonstration. It is not the live cutting data.": " ملف Sample Cutting Day.xlsx متألف (17 نوفمبر 2026، 27 صف، 10,342 قطعة)، اتعمل للعرض ده. ومش بيانات القص الحية.", "Method.": "الطريقة.", "Every figure is an aggregate over the 27 rows of": "كل رقم هو تجميع على الـ27 صف في", "for 17 Nov 2026 and their size rows in": "ليوم 17 نوفمبر 2026 وصفوف مقاساتهم في", ", which add up to the same 10,342 pieces. Shares are of the day's total; averages are pieces per entry, one entry being one laying. Generated 9 Dec 2026 as a demonstration; it does not change when new days are imported.": "، واللي بتجمع لنفس الـ10,342 قطعة. النسب من إجمالي اليوم؛ والمتوسطات قطع لكل قيد، والقيد هو فرشة واحدة. اتعمل في 9 ديسمبر 2026 كعرض؛ ومش بيتغير لما أيام جديدة تتحمّل."});
  Object.assign(D.tr, {"Sample cutting analysis report, 17 Nov 2026 · Cutting Production": "Örnek kesim analizi raporu, 17 Kas 2026 · Kesim Üretimi", "Sample data · 17 Nov 2026 · generated 9 Dec 2026": "Örnek veri · 17 Kas 2026 · 9 Ara 2026'da oluşturuldu", "What the cutting floor produced on a sample day, Tuesday 17 November 2026": "Örnek bir günde kesim atölyesinin ürettiği, 17 Kasım 2026 Salı", "Sample cutting analysis": "Örnek kesim analizi", "A written reading of one day of cutting data: how much was cut, for which projects and orders, in what size mix, and where it went next. The figures are invented for this demonstration.": "Bir günlük kesim verisinin yazılı okuması: ne kadar kesildi, hangi projeler ve siparişler için, beden dağılımı nasıl ve sonra nereye gitti. Rakamlar bu gösterim için uydurulmuştur.", "17 Nov 2026": "17 Kas 2026", "Shift 1": "Vardiya 1", "sample data": "örnek veri", "27 layings": "27 serim", "Cutting date": "Kesim tarihi", "Shift": "Vardiya", "Recorded by": "Kaydeden", "Entries": "Kayıtlar", "10,342 pieces were cut in 27 layings across 9 projects and 12 batches. The day is concentrated: the three largest projects are 55.2% of the volume, and NOVA-BLACK alone is 26.1%.": "9 proje ve 12 partide 27 serimde 10.342 parça kesildi. Gün belirli noktalarda toplanmış: en büyük üç proje hacmin %55,2'i, NOVA-BLACK tek başına %26,1'i.", "Sewing and printing were loaded almost equally (43.1% and 40.2% of pieces); embroidery took 16.7% in small entries. The size mix leans large: 52.7% of pieces are 2XL and above.": "Dikim ve baskı neredeyse eşit yüklendi (parçaların %43,1 ve %40,2'si); nakış küçük kayıtlarda %16,7 aldı. Beden dağılımı büyük bedenlere kaymış: parçaların %52,7'i 2XL ve üzeri.", "The record itself is thin: one cutting day in the database, no status and no garment type on any row. The size breakdown, by contrast, is complete on all 27 entries.": "Kayıtın kendisi zayıf: veritabanında tek kesim günü var, hiçbir satırda durum ve giyim türü yok. Buna karşılık beden dökümü 27 kaydın tümünde tam.", "Sewing and printing take almost the same volume, so the two lines were loaded evenly. Embroidery carries a smaller share in fewer, smaller entries.": "Dikim ve baskı neredeyse aynı hacmi alıyor, bu yüzden iki hat dengeli yüklendi. Nakış daha az ve daha küçük kayıtlarda daha küçük bir pay taşıyor.", "Nine projects ran on nine POs. Three of them account for 55.2% of the day, and NOVA-BLACK was cut as three identical layings of 900 pieces.": "9 proje 9 PO üzerinde çalıştı. Bunlardan üçü günün %55,2'ini oluşturuyor ve NOVA-BLACK 900 parçalık üç aynı serim olarak kesildi.", "The day leans to the large end: 52.7% of pieces are 2XL and above, against 46.8% in S to L and 0.5% in XS.": "Gün büyük bedenlere kayıyor: parçaların %52,7'i 2XL ve üzeri, S–L arası %46,8, XS ise %0,5.", "2XL and above: 5,448 pcs (52.7%). S to L: 4,844 pcs (46.8%). XS: 50 pcs (0.5%). 6XL, 12-13 and 13-14 carry the same 141 pieces each, because the same size range was laid for several orders. 2XL is the tallest column of the day, with 3,192 pieces.": "2XL ve üzeri: 5.448 parça (%52,7). S–L: 4.844 parça (%46,8). XS: 50 parça (%0,5). 6XL, 12-13 ve 13-14'ün her biri aynı 141 parçayı taşıyor, çünkü birkaç sipariş için aynı beden aralığı serildi. 2XL günün en yüksek sütunu: 3.192 parça.", "Laying sizes fall into two groups: a standard 200-piece laying repeated across the ATLAS range, and single large layings of 600 to 950 pieces.": "Serim bedenleri iki gruba ayrılıyor: ATLAS aralığında tekrarlanan standart 200 parçalık serim ve 600 ile 950 parça arasındaki tek büyük serimler.", "12 of the 27 layings are exactly 200 pieces (23.2% of the volume) and 3 are exactly 900 (26.1%). The 7 layings above 600 pieces carry 53.7% of the day between them.": "27 serimin 12 tanesi tam olarak 200 parça (hacmin %23,2'i), 3 tanesi tam olarak 900 (%26,1). 600 parçanın üzerindeki 7 serim günün %53,7'ini taşıyor.", "Output is concentrated.": "Üretim belirli noktalarda toplanmış.", "NOVA-BLACK (2,700 pcs), MERIDIAN-RED (1,650 pcs) and ATLAS-NAVY (1,360 pcs) make up 55.2% of the day. A delay on any one of them moves the whole day's number.": "NOVA-BLACK (2.700 parça), MERIDIAN-RED (1.650 parça) ve ATLAS-NAVY (1.360 parça) günün %55,2'ini oluşturuyor. Bunlardan birindeki gecikme günün tamamının rakamını değiştirir.", "Two cutting patterns in one shift.": "Bir vardiyada iki kesim deseni.", "12 layings of exactly 200 pieces (23.2% of the volume) look like a settled, repeated lay. 3 single lays of 900 pieces (26.1%) are heavy lays that each carry a whole order line.": "Tam 200 parçalık 12 serim (hacmin %23,2'i) oturmuş, tekrarlanan bir serim gibi görünüyor. 900 parçalık 3 tek serim (%26,1) ise her biri tam bir sipariş satırını taşıyan ağır serimler.", "The size curve leans large.": "Beden dağılımı büyük bedenlere kaymış.", "2XL and above is 52.7% of the pieces, and 6XL, 12-13 and 13-14 alone are 423 pieces (4.1%). Core sizes S to L are 46.8%.": "2XL ve üzeri parçaların %52,7'i; 6XL, 12-13 ve 13-14 tek başına 423 parça (%4,1). Çekirdek bedenler S–L %46,8.", "Downstream is balanced in volume, not in effort.": "Sonraki aşamalar hacimde dengeli, emekte değil.", "Sewing got 4,460 pcs in 16 entries, printing 4,160 pcs in 6, embroidery 1,722 pcs in 5. Printing entries are the largest on average (693 pcs each) and sewing the smallest (279).": "Dikim 16 kayıtta 4.460 parça, baskı 6 kayıtta 4.160 parça, nakış 5 kayıtta 1.722 parça aldı. Ortalamada en büyük kayıtlar baskıda (kayıt başına 693 parça), en küçükleri dikimde (279).", "One small order stands apart.": "Küçük bir sipariş diğerlerinden ayrılıyor.", "KESTREL-GREEN (PO 5502) is 72 pieces in two layings of 24 and 48, 0.7% of the day. Small enough to be a sample or a top-up, and it still carries a full set-up.": "KESTREL-GREEN (PO 5502) 24 ve 48 parçalık iki serimde 72 parça, günün %0,7'i. Numune ya da tamamlama olacak kadar küçük, yine de tam bir hazırlık taşıyor.", "The sample comes from a single shift.": "Örnek tek bir vardiyadan geliyor.", "Shift 1 recorded every laying, and no name is attached to the record here. Nothing compares shifts or people, so the data cannot say which shift cuts faster.": "Her serimi Vardiya 1 kaydetti ve burada kayda bağlı bir isim yok. Vardiyaları ya da kişileri karşılaştıran bir şey yok, bu yüzden veri hangi vardiyanın daha hızlı kestiğini söyleyemiyor.", "Status is empty on all 27 rows.": "Durum 27 satırın tümünde boş.", "Nothing records whether an entry has actually gone to sewing, printing or embroidery, so the dashboard can show where a laying was sent but not whether it arrived or finished.": "Bir kaydın gerçekten dikime, baskıya veya nakışa gidip gitmediğini kaydeden bir şey yok; panel serimin nereye gönderildiğini gösterir ama varıp varmadığını ya da bittiğini gösteremez.", "Garment type is empty on all 27 rows.": "Giyim türü 27 satırın tümünde boş.", "Trousers, t-shirts and the rest cannot be separated in the analysis without it.": "Bu olmadan analizde pantolon, tişört ve geri kalanı ayrılamaz.", "The database holds one cutting day.": "Veritabanında tek bir kesim günü var.", "The sample workbook behind this page holds 318 rows; only 17 Nov 2026 is used, so there is no trend, no daily average and no week-on-week comparison yet. A full history is the single change that would turn this report into a trend report.": "Bu sayfanın arkasındaki örnek çalışma kitabında 318 satır var; yalnızca 17 Kas 2026 kullanılıyor, bu yüzden eğilim, günlük ortalama ve haftalık karşılaştırma yok. Tüm geçmişi yüklemek bu raporu eğilim raporuna çevirecek tek değişiklik.", "Sizes are complete.": "Bedenler tam.", "Every one of the 27 entries carries a size breakdown, and the breakdowns add up to the entry quantity (10,342 pcs in total), so the size analysis can be trusted.": "27 kaydın her biri bir beden dökümü taşıyor ve dökümler kayıt miktarına eşitleniyor (toplam 10.342 parça), bu yüzden beden analizine güvenilebilir.", "Worth checking on the floor:": "Sahada kontrol edilmeli:", "whether the three identical 900-piece layings for NOVA-BLACK could have been laid as fewer, longer lays. Marker and fabric savings there would be the biggest single lever on this day's numbers.": "NOVA-BLACK için 900 parçalık üç aynı serimin daha az ve daha uzun serim olarak serilip serilemeyeceği. Oradaki marker ve kumaş tasarrufu bu günün rakamlarındaki en büyük tek kaldıraç olurdu.", "All 27 layings behind the figures above, largest first. The last column counts the sizes recorded on each one.": "Yukarıdaki rakamların arkasındaki 27 serimin tümü, en büyük önce. Son sütun her birinde kayıtlı bedenleri sayar.", "This page is a demonstration of the report layout. The figures come from an invented sample workbook, not from the live cutting database.": "Bu sayfa rapor düzeninin bir gösterimidir. Rakamlar canlı kesim veritabanından değil, uydurulmuş bir örnek çalışma kitabından geliyor.", "Source.": "Kaynak.", " Sample Cutting Day.xlsx is an invented workbook (17 Nov 2026, 27 rows, 10,342 pieces), built for this demonstration. It is not the live cutting data.": " Sample Cutting Day.xlsx uydurma bir çalışma kitabıdır (17 Kas 2026, 27 satır, 10.342 parça) ve bu gösterim için oluşturuldu. Canlı kesim verisi değildir.", "Method.": "Yöntem.", "Every figure is an aggregate over the 27 rows of": "Her rakam şu tablonun 27 satırı üzerinde bir toplamdır:", "for 17 Nov 2026 and their size rows in": "17 Kas 2026 için ve beden satırları şurada:", ", which add up to the same 10,342 pieces. Shares are of the day's total; averages are pieces per entry, one entry being one laying. Generated 9 Dec 2026 as a demonstration; it does not change when new days are imported.": ", ve bunlar aynı 10.342 parçaya ulaşır. Paylar günün toplamına göredir; ortalamalar kayıt başına parçadır, bir kayıt bir serimdir. 9 Ara 2026'da gösterim olarak oluşturuldu; yeni günler yüklendiğinde değişmez."});
  window.I18N = { t: t, apply: apply, setLang: setLang, restore: restore, get lang() { return lang; } };
})();
