const filterButtons = document.querySelectorAll('.filter-button');
const menuItems = document.querySelectorAll('.menu-item');
const arabicText = {
  'Concept': 'فكرتنا', 'Menu': 'القائمة', 'Gallery': 'الصور', 'Visit': 'زورونا',
  'WELCOME TO BREW BETWEEN': 'أهلاً وسهلاً في برو بتوين', 'JADARA UNIVERSITY': 'جامعة جدارا',
  'Welcome to BREW BETWEEN at Jadara University. Your little pause between classes, with coffee worth slowing down for.': 'أهلاً وسهلاً فيكم في برو بتوين بجامعة جدارا. استراحتكم الصغيرة بين المحاضرات مع قهوة بتستاهل تتمهّلوا عليها.',
  'View the menu': 'شوف القائمة', 'GO STRAIGHT TO THE MENU': 'انتقل مباشرةً إلى القائمة',
  'YOUR COFFEE, YOUR WAY': 'قهوتك على ذوقك', 'THOUGHTFULLY MADE AT JADARA': 'محضّرة بعناية في جدارا',
  'MADE FOR YOUR IN-BETWEEN': 'لأوقاتك بين المشاوير', 'A GOOD CUP, NO GUESSWORK': 'قهوة طيبة بكل بساطة',
  'Your pause,': 'استراحتك،', 'to go.': 'معك وين ما تروح.',
  'YOUR COFFEE, TO GO': 'قهوتك سفري',
  'Pick your favourites': 'اختار اللي بتحبه', 'Choose your drink, a little extra, or something from the bakery.': 'اختار مشروبك، إضافة بتحبها، أو شي طيب من المخبوزات.',
  'Choose your pickup time': 'اختار وقت الاستلام', 'Every order is takeaway. Pickup from the counter starts 10 minutes after you order.': 'كل الطلبات سفري. الاستلام من الكاونتر بعد 10 دقائق على الأقل.',
  'TAKEAWAY ONLY · BREW BETWEEN CUP INCLUDED': 'سفري فقط · كاسة برو بتوين مشمولة',
  'Place your order': 'أكد طلبك', 'We’ll get it ready. Watch the timer, then collect it at the counter.': 'منجهزه إلك. تابع العدّاد واستلمه من الكاونتر.',
  'Pickup is takeaway from the counter.': 'الطلب سفري والاستلام من الكاونتر.',
  'A LITTLE SOMETHING WITH YOUR COFFEE': 'إضافة صغيرة مع قهوتك',
  'Make it a little sweeter. Add a brownie for JOD 1.25 with any coffee.': 'حلّيها شوي: أضف براوني بسعر 1.25 د.أ مع أي قهوة.',
  'Add the brownie deal': 'أضف عرض البراوني', 'Coffee + brownie deal · Save JOD 0.50': 'عرض القهوة والبراوني · وفّرت 0.50 د.أ',
  'GOOD COFFEE. ROOM TO BREATHE.': 'قهوة طيبة. مساحة لالتقاط الأنفاس.',
  'EST. FOR THE IN-BETWEEN': 'مساحة بين مشاويرك',
  'A little space, just for you': 'مساحة صغيرة، إلك',
  'A Pause Worth Taking.': 'استراحة بتستاهلها.',
  'For the students, the daydreamers, and anyone who could use a really good cup of coffee.': 'للطلاب، والحالمين، ولكل شخص نفسه بكاسة قهوة طيبة واستراحة صغيرة.',
  'Explore the menu': 'استكشف القائمة', 'THE DAILY RITUAL': 'طقسنا اليومي',
  'MADE FOR SLOWER': 'لأوقات أهدأ', 'IN-BETWEEN MOMENTS': 'بين مشوار ومشوار',
  'SCROLL TO SETTLE IN': 'انزل وخذ راحتك', '01 — OUR LITTLE PHILOSOPHY': '01 — فلسفتنا الصغيرة',
  'CONTRAST CREATES THE PAUSE': 'التباين يصنع الاستراحة', 'A PLACE BETWEEN': 'مكان بين المشاوير',
  'WHERE YOU NEED TO BE': 'والمكان اللي بدك تكون فيه', 'A SOFTER KIND OF STOP': 'استراحة على مهلك',
  'Contrast creates': 'التباين يصنع', 'the pause.': 'الاستراحة.',
  'Between the lecture that ran long and the deadline that can wait five minutes. Between the rush outside and the quiet inside. That’s where we live.': 'بين محاضرة طولت وموعد تسليم بيقدر يستنى خمس دقايق. بين العجلة برا والهدوء جوا. هون مكاننا.',
  'Warm vanilla tones meet a little burgundy boldness. Thoughtful coffee meets a room that asks nothing of you but to stay a while.': 'دفء الفانيلا بيلتقي بجرأة البرغندي. قهوة معمولة بعناية ومكان ما بطلب منك غير إنك تضل شوي.',
  'Come find your in-between': 'تعال لاقي استراحتك', 'TAKE': 'خد', 'YOUR': 'إلك', 'TIME': 'وقتك',
  '02 — THE GOOD STUFF': '02 — أطيب الأشياء', 'MADE WITH CARE, NEVER IN A HURRY': 'محضّرة بعناية، ومن دون استعجال',
  'A CUP FOR THIS MOMENT': 'كاسة لهاللحظة', 'The ': 'قائمة الـ', 'menu.': 'قهوة.',
  'Good beans, good people, and just enough time to taste the difference.': 'بن طيب، وناس طيبين، ووقت كفاية لتذوق الفرق.',
  'Everything': 'الكل', 'Hot coffee': 'قهوة ساخنة', 'Iced': 'باردة', 'House signatures': 'توقيعنا الخاص', 'Something sweet': 'حلوى',
  'Tea & more': 'شاي ومشروبات', 'Bakery': 'مخبوزات', 'Light bites': 'وجبات خفيفة',
  'OAT MILK + JOD 0.40': 'حليب شوفان + 0.40 د.أ', 'ALWAYS AN OPTION': 'متوفر دايماً',
  'JOD 2.50': '2.50 د.أ', 'JOD 2.75': '2.75 د.أ', 'JOD 3.00': '3.00 د.أ', 'JOD 3.25': '3.25 د.أ',
  'JOD 1.75': '1.75 د.أ', 'Cortado': 'كورتادو', 'SHORT & SWEET': 'خفيفة ولذيذة',
  'JOD 2.25': '2.25 د.أ', 'JOD 1.50': '1.50 د.أ', 'JOD 2.00': '2.00 د.أ', 'JOD 1.00': '1.00 د.أ',
  'JOD 3.50': '3.50 د.أ', 'JOD 3.75': '3.75 د.أ',
  'SIMPLE & BOLD': 'بسيطة وقوية', 'Americano': 'أمريكانو', 'Double espresso topped with hot water.': 'إسبريسو مزدوج مع ماء ساخن.', 'HOT · 8 OZ': 'ساخنة · 8 أونصات',
  'A SOFT CLASSIC': 'كلاسيكية ناعمة', 'Cappuccino': 'كابتشينو', 'Espresso, steamed milk, and a deep layer of foam.': 'إسبريسو وحليب مبخّر وطبقة رغوة كثيفة.',
  'EVERYDAY FAVOURITE': 'المفضلة اليومية', 'Café latte': 'كافيه لاتيه', 'Rich espresso balanced with silky steamed milk.': 'إسبريسو غني مع حليب مبخّر ناعم.', 'HOT · 10 OZ': 'ساخنة · 10 أونصات',
  'THE LITTLE ONE': 'الصغيرة والقوية', 'Espresso': 'إسبريسو', 'A short, rich shot of our house blend.': 'جرعة قصيرة وغنية من خلطة البيت.', 'HOT · 2 OZ': 'ساخنة · أونصتان',
  'COOL & CREAMY': 'باردة وكريمية', 'Iced latte': 'لاتيه بارد', 'Espresso and cold milk over plenty of ice.': 'إسبريسو وحليب بارد فوق الثلج.', 'COLD · 12 OZ': 'باردة · 12 أونصة',
  'CHOCOLATE BREAK': 'استراحة شوكولاتة', 'Iced mocha': 'موكا باردة', 'Espresso, dark chocolate, and chilled milk.': 'إسبريسو وشوكولاتة داكنة وحليب بارد.',
  'GREEN & BRIGHT': 'خضراء ومنعشة', 'Iced matcha': 'ماتشا باردة', 'Whisked matcha, cold milk, and a little calm.': 'ماتشا مخفوقة مع حليب بارد وهدوء.',
  'FRESHLY STEEPED': 'منقوع طازج', 'Mint tea': 'شاي بالنعناع', 'Fresh mint leaves with a little green tea.': 'أوراق نعناع طازجة مع لمسة شاي أخضر.', 'HOT · 8 OZ': 'ساخنة · 8 أونصات',
  'WARM SPICE': 'بهارات دافئة', 'Chai latte': 'تشاي لاتيه', 'Black tea steeped with warming spices and milk.': 'شاي أسود منقوع مع بهارات دافئة وحليب.',
  'A GENTLE LIFT': 'نشاط هادئ', 'Matcha latte': 'ماتشا لاتيه', 'Japanese green tea whisked smooth with warm milk.': 'شاي أخضر ياباني مخفوق مع حليب دافئ.',
  'NO COFFEE NEEDED': 'من دون قهوة', 'Hot chocolate': 'شوكولاتة ساخنة', 'Real cocoa and steamed milk, finished softly.': 'كاكاو حقيقي وحليب مبخّر بلمسة ناعمة.',
  'CITRUS RESET': 'انتعاش الحمضيات', 'Fresh lemonade': 'ليموناضة طازجة', 'Fresh lemon, cold water, and just enough sweetness.': 'ليمون طازج وماء بارد وحلاوة خفيفة.',
  'BAKED THIS MORNING': 'مخبوزة هذا الصباح', 'Butter croissant': 'كرواسون بالزبدة', 'Golden, flaky layers with a soft buttery centre.': 'طبقات ذهبية مقرمشة وقلب طري بالزبدة.', 'BAKERY · 1 PIECE': 'مخبوزات · قطعة واحدة',
  'A SMALL TREAT': 'حلو بسيط', 'Chocolate cookie': 'كوكيز بالشوكولاتة', 'Soft-centred, with dark chocolate in every bite.': 'طرية من الداخل وشوكولاتة داكنة بكل قضمة.',
  'WARM FROM THE OVEN': 'دافئة من الفرن', 'Cinnamon roll': 'لفائف القرفة', 'Soft dough, cinnamon sugar, and a light glaze.': 'عجينة طرية وسكر بالقرفة وتغطية خفيفة.',
  'A LITTLE MORE FUEL': 'طاقة زيادة', 'Avocado toast': 'توست الأفوكادو', 'Smashed avocado, lemon, and chilli on sourdough.': 'أفوكادو مهروس وليمون وفلفل على خبز ساوردو.', 'LIGHT BITE · 1 SERVING': 'وجبة خفيفة · حصة واحدة',
  'COMFORT FOOD': 'أكلة بتدفّي القلب', 'Grilled cheese': 'ساندويش الجبنة المشوية', 'Toasted sourdough with melted cheese, served warm.': 'خبز ساوردو محمّص مع جبنة ذائبة، يُقدّم دافئاً.',
  'Espresso with a little steamed milk, just right.': 'إسبريسو مع شوية حليب مبخّر، مضبوط.', 'HOT · 4 OZ': 'ساخنة · 4 أونصات',
  'Brownie': 'براوني', 'A LITTLE TREAT': 'حلو بسيط', 'A soft chocolate brownie, baked fresh each morning.': 'براوني شوكولاتة طري، مخبوز طازج كل صباح.',
  'SWEET · 1 PIECE': 'حلوى · قطعة واحدة',
  'THE CLASSIC': 'الكلاسيكية', 'Flat white': 'فلات وايت', 'Velvety microfoam, double espresso, no fuss.': 'إسبريسو مزدوج مع رغوة حليب ناعمة.',
  'HOT · 6 OZ': 'ساخنة · 6 أونصات', 'Add to order': 'أضف إلى الطلب',
  'SLOW MORNING': 'صباح على مهلك', 'Slow pour': 'قهوة مقطرة', 'Single-origin, hand-poured, notes of stone fruit.': 'بن من مصدر واحد، تحضير يدوي، ونكهة فواكه.',
  'HOT · 10 OZ': 'ساخنة · 10 أونصات', 'HOUSE FAVOURITE': 'مفضلة البيت', 'Vanilla cloud': 'غيمة فانيلا',
  'Our espresso, vanilla bean, and a soft cap of cream.': 'إسبريسو مع فانيلا طبيعية ولمسة كريمة.', 'HOT · 8 OZ': 'ساخنة · 8 أونصات',
  'AFTERNOON RESET': 'استراحة العصر', 'Cold brew': 'كولد برو', 'Patiently steeped for 18 hours. Bright, never bitter.': 'منقوعة 18 ساعة؛ غنية ومن دون مرارة.',
  'COLD · 12 OZ': 'باردة · 12 أونصة', 'A LITTLE TWIST': 'لمسة مختلفة', 'Maple shaker': 'إسبريسو القيقب',
  'Shaken espresso, real maple, and a little oat milk.': 'إسبريسو مخفوق مع قيقب طبيعي وحليب شوفان.',
  'JUST BECAUSE': 'لأنك بتستاهل', 'Rose mocha': 'موكا الورد', 'Dark chocolate, espresso, and a whisper of rose.': 'شوكولاتة داكنة وإسبريسو ولمسة ورد.',
  'PLANT-BASED MILK AVAILABLE': 'حليب نباتي متوفر', 'ORDER AHEAD · PICKUP 10+ MINUTES LATER': 'اطلب مسبقاً · الاستلام بعد 10 دقائق أو أكثر',
  '03 — A FEELING, IN FOUR FRAMES': '03 — أجواء المكان', 'TAKE A LOOK AROUND': 'شوف المكان',
  'A room to ': 'مكان بترجعله ', 'come back to.': 'كل مرة.',
  'Sun on the table. Your favourite corner. One more chapter.': 'شمس عالطاولة. زاويتك المفضلة. وصفحة كمان.',
  '01 — ROOM TO LAND': '01 — مطرح ترتاح فيه', '02 — MADE WITH INTENTION': '02 — معمول بعناية',
  '03 — THE LITTLE DETAILS': '03 — تفاصيل صغيرة', '04 — TAKE YOUR TIME': '04 — خذ وقتك',
  'YOUR USUAL': 'مكانك المعتاد', 'IS WAITING': 'ناطرَك',
  '04 — YOUR PAUSE IS HERE': '04 — استراحتك هون', 'DOORS OPEN, COFFEE ON': 'أبوابنا مفتوحة والقهوة جاهزة',
  'COME AS YOU ARE': 'تعال متل ما أنت', 'Meet us': 'لاقينا', 'in between.': 'بين مشوار ومشوار.',
  'FIND US': 'وين تلاقينا', 'Jadara University': 'جامعة جدارا', 'Irbid, Jordan': 'إربد، الأردن',
  'Get directions': 'الاتجاهات', 'WHEN WE’RE HERE': 'أوقات الدوام', 'Saturday – Thursday ': 'السبت – الخميس ',
  '8 am – 4 pm': '8 صباحاً – 4 عصراً', 'STAY FOR ONE CUP.': 'كاسة وحدة؟', 'OR STAY FOR THREE.': 'أو تلاتة.',
  'A NOTE, A QUESTION, A HELLO': 'رسالة، سؤال، أو مرحبا', 'Drop us a line.': 'ابعثلنا رسالة.',
  'Your name': 'اسمك', 'What should we call you?': 'شو منناديك؟', 'Your email': 'بريدك الإلكتروني',
  'Your message': 'رسالتك', 'We’re listening...': 'نحن نسمعك...', 'Send a little note': 'أرسل رسالة صغيرة',
  'Just a friendly hello. No mailing lists, ever.': 'مجرد رسالة لطيفة. ما في رسائل تسويقية.',
  'FOLLOW THE SLOW': 'تابع لحظاتنا الهادية', 'Instagram ↗': 'إنستغرام ↗', 'TikTok ↗': 'تيك توك ↗',
  '© 2026 BREW BETWEEN': '© 2026 برو بتوين', 'MADE WITH A LITTLE MORE TIME.': 'محضّرة بوقت واهتمام.', 'BACK TO THE TOP ↑': 'للأعلى ↑',
  'A LITTLE SOMETHING TO LOOK FORWARD TO': 'شيء طيب تستناه', 'Your': 'طلبك', 'Your order': 'طلبك', 'order.': '.',
  'Choose a pickup time at least 10 minutes from now. We’ll have it ready when you arrive.': 'اختار وقت استلام بعد 10 دقائق على الأقل، ومنجهز طلبك قبل ما توصل.',
  'Your order is empty. Add a favourite from the menu.': 'طلبك فاضي. أضف مشروبك المفضل من القائمة.',
  'Subtotal': 'المجموع', 'Estimated preparation': 'وقت التحضير المتوقع', 'Pickup time': 'وقت الاستلام',
  'Anything else?': 'في شيء إضافي؟', 'Optional note': 'ملاحظة اختيارية',
  'Less sweet, extra hot, or anything we should know...': 'سكر أقل، ساخنة أكثر، أو أي ملاحظة...',
  'Place order · pay in store': 'أكّد الطلب · الدفع في المقهى',
  'Demo ordering only. Your order is saved in this browser; no payment is collected.': 'الطلب تجريبي ومحفوظ بهذا المتصفح فقط؛ لا يتم تحصيل أي مبلغ.',
  'Order placed successfully!': 'تم تقديم طلبك بنجاح!', 'ORDER CONFIRMED': 'تم تأكيد الطلب',
  'READY FOR PICKUP': 'طلبك جاهز للاستلام', 'Done': 'تم', 'YOUR NOTE IS ON ITS WAY': 'رسالتك في طريقها إلينا',
  'Message': 'تم إرسال الرسالة', 'sent!': 'بنجاح!', 'Thanks for stopping by our inbox. We’ll get back to you soon.': 'شكراً لرسالتك. رح نرد عليك قريباً.',
  'Lovely, thanks': 'يسعدنا، شكراً', 'Remove one {name}': 'احذف وحدة من {name}', 'Add one {name}': 'أضف وحدة من {name}',
  'Oat milk': 'حليب شوفان', 'Extra espresso shot': 'جرعة إسبريسو إضافية', 'Vanilla syrup': 'سيرب فانيلا',
  'Added to your order': 'انضاف لطلبك', 'Added {name} to your order. {count} {drinks} total.': 'انضاف {name} لطلبك. المجموع {count} {drinks}.',
  'drink': 'مشروب', 'drinks': 'مشروبات', 'in {minutes} min': 'خلال {minutes} دقيقة', '{minutes} min': '{minutes} دقيقة',
  'Pickup at {time} · {items}.': 'الاستلام الساعة {time} · {items}.', 'Note: {note}': 'ملاحظة: {note}',
  'Your order is ready. Collect it at the takeaway counter; your order total is ${total}.': 'طلبك جاهز. استلمه من كاونتر السفري؛ مجموع طلبك {total}.',
  'Your basket is available until this page is closed.': 'سلتك متاحة إلى أن تغلق الصفحة.',
  'Keep this page open to follow your pickup timer.': 'اترك الصفحة مفتوحة لمتابعة عدّاد الاستلام.',
  'Your language preference could not be saved.': 'تعذّر حفظ اللغة المفضلة.',
  '{quantity} × {name}': '{quantity} × {name}', '{name} ({extras})': '{name} ({extras})',
  'Switch to Arabic': 'التبديل إلى العربية', 'Switch to English': 'Switch to English',
  'Open navigation': 'افتح القائمة', 'Close navigation': 'أغلق القائمة', 'Close order': 'إغلاق الطلب', 'Main navigation': 'القائمة الرئيسية',
  'Filter drinks by category': 'تصفية المشروبات حسب الفئة', 'Brew Between home': 'الصفحة الرئيسية برو بتوين',
  'Freshly poured coffee in a sunlit specialty café': 'قهوة محضّرة طازجة في مقهى تغمره الشمس',
  'Warm, arched café interior with a quiet corner': 'داخل مقهى دافئ بقوس وزاوية هادئة',
  'Coffee being prepared by hand on a wooden counter': 'تحضير القهوة يدوياً على طاولة خشبية',
  'Thoughtful café details and afternoon light': 'تفاصيل مقهى مميزة وضوء العصر',
  'A carefully crafted latte ready to enjoy': 'لاتيه محضّر بعناية وجاهز للاستمتاع'
};
const normalizedArabicText = Object.fromEntries(Object.entries(arabicText).map(([key, value]) => [key.trim(), value.trim()]));

let currentLanguage = 'en';
try {
  currentLanguage = localStorage.getItem('brew-between-language') === 'ar' ? 'ar' : 'en';
} catch {
  currentLanguage = 'en';
}

const initialTextNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textWalker.nextNode()) {
  const node = textWalker.currentNode;
  const match = node.nodeValue.match(/^(\s*)(.*?)(\s*)$/s);
  if (match && match[2]) initialTextNodes.push({ node, leading: match[1], text: match[2], trailing: match[3] });
}

function translate(englishText, values = {}) {
  let translated = currentLanguage === 'ar' ? (normalizedArabicText[englishText.trim()] || englishText) : englishText;
  Object.entries(values).forEach(([key, value]) => {
    translated = translated.replaceAll(`{${key}}`, String(value));
  });
  return translated;
}

function applyLanguage() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  initialTextNodes.forEach(({ node, leading, text, trailing }) => {
    if (node.isConnected) node.nodeValue = `${leading}${translate(text)}${trailing}`;
  });

  const toggle = document.querySelector('.language-toggle');
  toggle.textContent = currentLanguage === 'ar' ? 'English' : 'العربية';
  toggle.setAttribute('aria-label', translate(currentLanguage === 'ar' ? 'Switch to English' : 'Switch to Arabic'));
  document.title = currentLanguage === 'ar' ? 'برو بتوين — استراحة بتستاهلها' : 'BREW BETWEEN — A Pause Worth Taking';
  document.querySelector('meta[name="description"]').content = currentLanguage === 'ar'
    ? 'قهوة مختصة واستراحة بتستاهلها في برو بتوين.'
    : 'A pause worth taking. Specialty coffee, considered slowly, at BREW BETWEEN.';

  const attributes = [
    ['.wordmark', 'aria-label', 'Brew Between home'], ['.nav-toggle', 'aria-label', document.querySelector('.nav-toggle').getAttribute('aria-expanded') === 'true' ? 'Close navigation' : 'Open navigation'],
    ['.site-nav', 'aria-label', 'Main navigation'], ['.filter-tabs', 'aria-label', 'Filter drinks by category'],
    ['.order-close', 'aria-label', 'Close order'], ['.success-dialog .dialog-close', 'aria-label', 'Close order'], ['.order-items', 'aria-label', 'Your order'],
    ['#name', 'placeholder', 'What should we call you?'], ['#email', 'placeholder', 'you@example.com'],
    ['#message', 'placeholder', 'We’re listening...'], ['#order-note', 'placeholder', 'Less sweet, extra hot, or anything we should know...'],
    ['.hero-image img', 'alt', 'Freshly poured coffee in a sunlit specialty café'],
    ['.gallery-photo-tall img', 'alt', 'Warm, arched café interior with a quiet corner'],
    ['.gallery-photo-wide img', 'alt', 'Coffee being prepared by hand on a wooden counter'],
    ['.gallery-photo:not(.gallery-photo-tall):not(.gallery-photo-wide):not(.gallery-photo-last) img', 'alt', 'Thoughtful café details and afternoon light'],
    ['.gallery-photo-last img', 'alt', 'A carefully crafted latte ready to enjoy']
  ];
  attributes.forEach(([selector, attribute, englishText]) => {
    document.querySelectorAll(selector).forEach((element) => element.setAttribute(attribute, translate(englishText)));
  });
}

applyLanguage();

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle('is-active', isSelected);
      filterButton.setAttribute('aria-pressed', String(isSelected));
    });

    menuItems.forEach((item) => {
      item.hidden = selectedCategory !== 'all' && item.dataset.category !== selectedCategory;
    });
  });
});

const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');

navToggle.addEventListener('click', () => {
  const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isExpanded));
  navToggle.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
  siteNav.classList.toggle('is-open', !isExpanded);
});

siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
    siteNav.classList.remove('is-open');
  }
});

const contactForm = document.querySelector('#contact-form');
const successDialog = document.querySelector('#success-dialog');
const closeDialogButtons = successDialog.querySelectorAll('.dialog-close, .dialog-done');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  successDialog.showModal();
  contactForm.reset();
});

closeDialogButtons.forEach((button) => {
  button.addEventListener('click', () => successDialog.close());
});

const orderDialog = document.querySelector('#order-dialog');
const orderOpenButton = document.querySelector('.order-open');
const orderItems = document.querySelector('.order-items');
const orderEmpty = document.querySelector('.order-empty');
const orderCartView = document.querySelector('.order-cart-view');
const orderTracker = document.querySelector('.order-tracker');
const orderCount = document.querySelector('.order-count');
const pickupTime = document.querySelector('#pickup-time');
const orderNoteField = document.querySelector('#order-note');
const placeOrderButton = document.querySelector('.place-order');
const orderPromo = document.querySelector('.order-promo');
const promoAddButton = document.querySelector('.promo-add');
const orderAnnouncement = document.querySelector('.order-announcement');
const orderStorageKey = 'brew-between-order-v1';
const cartStorageKey = 'brew-between-cart-v1';
const noteStorageKey = 'brew-between-note-v1';
const productCatalog = {
  'flat-white': { name: 'Flat white', price: 2.5, customizable: true, kind: 'coffee' },
  'slow-pour': { name: 'Slow pour', price: 2.75, customizable: true, kind: 'coffee' },
  'vanilla-cloud': { name: 'Vanilla cloud', price: 3, customizable: true, kind: 'coffee' },
  'cold-brew': { name: 'Cold brew', price: 2.75, customizable: true, kind: 'coffee' },
  'maple-shaker': { name: 'Maple shaker', price: 3, customizable: true, kind: 'coffee' },
  'rose-mocha': { name: 'Rose mocha', price: 3.25, customizable: true, kind: 'coffee' },
  cortado: { name: 'Cortado', price: 2.5, customizable: true, kind: 'coffee' },
  brownie: { name: 'Brownie', price: 1.75, customizable: false, kind: 'bakery' },
  americano: { name: 'Americano', price: 2.25, customizable: true, kind: 'coffee' },
  cappuccino: { name: 'Cappuccino', price: 2.75, customizable: true, kind: 'coffee' },
  'cafe-latte': { name: 'Café latte', price: 2.75, customizable: true, kind: 'coffee' },
  espresso: { name: 'Espresso', price: 1.75, customizable: true, kind: 'coffee' },
  'iced-latte': { name: 'Iced latte', price: 2.75, customizable: true, kind: 'coffee' },
  'iced-mocha': { name: 'Iced mocha', price: 3, customizable: true, kind: 'coffee' },
  'iced-matcha': { name: 'Iced matcha', price: 3, customizable: false, kind: 'tea' },
  'mint-tea': { name: 'Mint tea', price: 1.5, customizable: false, kind: 'tea' },
  'chai-latte': { name: 'Chai latte', price: 2.75, customizable: false, kind: 'tea' },
  'matcha-latte': { name: 'Matcha latte', price: 3, customizable: false, kind: 'tea' },
  'hot-chocolate': { name: 'Hot chocolate', price: 2.5, customizable: false, kind: 'other' },
  lemonade: { name: 'Fresh lemonade', price: 2, customizable: false, kind: 'other' },
  croissant: { name: 'Butter croissant', price: 1.5, customizable: false, kind: 'bakery' },
  'chocolate-cookie': { name: 'Chocolate cookie', price: 1, customizable: false, kind: 'bakery' },
  'cinnamon-roll': { name: 'Cinnamon roll', price: 1.75, customizable: false, kind: 'bakery' },
  'avocado-toast': { name: 'Avocado toast', price: 3.5, customizable: false, kind: 'food' },
  'grilled-cheese': { name: 'Grilled cheese', price: 3.75, customizable: false, kind: 'food' }
};
const legacyProductIds = Object.fromEntries(Object.entries(productCatalog).map(([id, product]) => [product.name, id]));
const extraOptions = [
  { id: 'oat', label: 'Oat milk', price: 0.4 },
  { id: 'shot', label: 'Extra espresso shot', price: 0.75 },
  { id: 'vanilla', label: 'Vanilla syrup', price: 0.35 }
];

function readStoredValue(key, fallback) {
  try {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : fallback;
  } catch {
    return fallback;
  }
}

function productName(productId) {
  return translate(productCatalog[productId]?.name || productId);
}

function formatPrice(amount) {
  const locale = currentLanguage === 'ar' ? 'ar-JO' : 'en-JO';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'JOD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
}

let cart = readStoredValue(cartStorageKey, []);
let activeOrder = readStoredValue(orderStorageKey, null);
if (!Array.isArray(cart)) cart = [];
if (!activeOrder || !Number.isFinite(activeOrder.pickupAt)) activeOrder = null;
cart = cart.map((item) => {
  const productId = item?.id || legacyProductIds[item?.name];
  if (!productId || !productCatalog[productId] || !Number.isFinite(item.quantity)) return null;
  return { ...item, id: productId, name: productCatalog[productId].name, price: productCatalog[productId].price };
}).filter(Boolean);
cart.forEach((item) => {
  item.extras = Array.isArray(item.extras) ? item.extras.filter((extraId) => extraOptions.some((extra) => extra.id === extraId)) : [];
});
if (activeOrder && Array.isArray(activeOrder.items)) {
  activeOrder.items = activeOrder.items.map((item) => {
    const productId = item?.id || legacyProductIds[item?.name];
    if (!productId || !productCatalog[productId]) return null;
    const extras = Array.isArray(item.extras) ? item.extras.filter((extraId) => extraOptions.some((extra) => extra.id === extraId)) : [];
    return { ...item, id: productId, name: productCatalog[productId].name, price: productCatalog[productId].price, extras };
  }).filter(Boolean);
  activeOrder.total = calculateOrderTotal(activeOrder.items);
}
let orderNote = readStoredValue(noteStorageKey, '');
if (typeof orderNote !== 'string') orderNote = '';
orderNoteField.value = orderNote;

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    localStorage.setItem(noteStorageKey, JSON.stringify(orderNote));
  } catch {
    orderAnnouncement.textContent = translate('Your basket is available until this page is closed.');
  }
}

function saveActiveOrder() {
  try {
    if (activeOrder) {
      localStorage.setItem(orderStorageKey, JSON.stringify(activeOrder));
    } else {
      localStorage.removeItem(orderStorageKey);
    }
  } catch {
    orderAnnouncement.textContent = translate('Keep this page open to follow your pickup timer.');
  }
}

function itemCount() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function itemExtrasTotal(item) {
  return (item.extras || []).reduce((total, extraId) => {
    const extra = extraOptions.find((option) => option.id === extraId);
    return total + (extra ? extra.price : 0);
  }, 0);
}

function hasCoffee(items) {
  return items.some((item) => productCatalog[item.id]?.kind === 'coffee');
}

function brownieDiscount(item, items) {
  if (item.id !== 'brownie' || !hasCoffee(items)) return 0;
  return Math.min(1, item.quantity) * 0.5;
}

function calculateLineTotal(item, items) {
  return (item.price + itemExtrasTotal(item)) * item.quantity - brownieDiscount(item, items);
}

function calculateOrderTotal(items) {
  return items.reduce((total, item) => total + calculateLineTotal(item, items), 0);
}

function preparationMinutes() {
  return Math.max(10, 5 + itemCount() * 2);
}

function formatTime(timestamp) {
  const locale = currentLanguage === 'ar' ? 'ar-JO' : 'en-JO';
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(timestamp));
}

function renderPickupOptions() {
  const earliestMinute = Math.max(10, preparationMinutes());
  const firstSlot = Math.ceil((Date.now() + earliestMinute * 60_000) / 600_000) * 600_000;
  pickupTime.replaceChildren();

  for (let slot = 0; slot < 6; slot += 1) {
    const pickupAt = firstSlot + slot * 10 * 60_000;
    const option = document.createElement('option');
    option.value = String(pickupAt);
    option.textContent = `${formatTime(pickupAt)} · ${translate('in {minutes} min', { minutes: Math.ceil((pickupAt - Date.now()) / 60_000) })}`;
    pickupTime.append(option);
  }
}

function renderCart() {
  orderItems.replaceChildren();
  let subtotal = 0;

  cart.forEach((item) => {
    const itemTotal = calculateLineTotal(item, cart);
    subtotal += itemTotal;
    const row = document.createElement('li');
    row.className = 'order-line';

    const name = document.createElement('span');
    name.className = 'order-line-name';
    name.textContent = productName(item.id);

    const price = document.createElement('span');
    price.className = 'order-line-price';
    price.textContent = formatPrice(itemTotal);

    const controls = document.createElement('span');
    controls.className = 'quantity-controls';
    const decreaseButton = document.createElement('button');
    decreaseButton.type = 'button';
    decreaseButton.dataset.cartAction = 'decrease';
    decreaseButton.dataset.item = item.id;
    decreaseButton.setAttribute('aria-label', translate('Remove one {name}', { name: productName(item.id) }));
    decreaseButton.textContent = '−';
    const quantity = document.createElement('span');
    quantity.textContent = String(item.quantity);
    const increaseButton = document.createElement('button');
    increaseButton.type = 'button';
    increaseButton.dataset.cartAction = 'increase';
    increaseButton.dataset.item = item.id;
    increaseButton.setAttribute('aria-label', translate('Add one {name}', { name: productName(item.id) }));
    increaseButton.textContent = '+';
    controls.append(decreaseButton, quantity, increaseButton);

    const extras = document.createElement('div');
    extras.className = 'order-extras';
    (productCatalog[item.id]?.customizable ? extraOptions : []).forEach((extra) => {
      const label = document.createElement('label');
      label.className = 'order-extra';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.dataset.extra = extra.id;
      checkbox.dataset.item = item.id;
      checkbox.checked = item.extras.includes(extra.id);
      const text = document.createElement('span');
      text.textContent = `${translate(extra.label)} +${formatPrice(extra.price)}`;
      label.append(checkbox, text);
      extras.append(label);
    });

    row.append(name, price, controls);
    if (brownieDiscount(item, cart) > 0) {
      const promoLabel = document.createElement('span');
      promoLabel.className = 'order-line-promo';
      promoLabel.textContent = translate('Coffee + brownie deal · Save JOD 0.50');
      row.append(promoLabel);
    }
    row.append(extras);
    orderItems.append(row);
  });

  orderEmpty.hidden = cart.length > 0;
  orderItems.hidden = cart.length === 0;
  document.querySelector('.order-subtotal').textContent = formatPrice(subtotal);
  document.querySelector('.prep-estimate').textContent = translate('{minutes} min', { minutes: preparationMinutes() });
  orderCount.textContent = String(itemCount());
  placeOrderButton.disabled = cart.length === 0;
  orderPromo.hidden = !hasCoffee(cart) || cart.some((item) => item.id === 'brownie');
  renderPickupOptions();
}

function updateOrderTimer() {
  if (!activeOrder) return;
  const remainingMs = activeOrder.pickupAt - Date.now();
  const countdown = document.querySelector('.tracker-countdown');
  const status = document.querySelector('.tracker-status');
  const finishButton = document.querySelector('.finish-order');
  const trackerCopy = document.querySelector('.tracker-copy');
  const trackerNote = document.querySelector('.tracker-note');

  document.querySelector('.tracker-number').textContent = `${currentLanguage === 'ar' ? 'الطلب' : 'ORDER'} ${activeOrder.id}`;
  trackerNote.hidden = !activeOrder.note;
  trackerNote.textContent = activeOrder.note ? translate('Note: {note}', { note: activeOrder.note }) : '';
  if (remainingMs <= 0) {
    status.textContent = translate('READY FOR PICKUP');
    countdown.textContent = '00:00';
    trackerCopy.textContent = translate('Your order is ready. Collect it at the takeaway counter; your order total is ${total}.', { total: formatPrice(activeOrder.total) });
    finishButton.hidden = false;
    return;
  }

  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  countdown.textContent = hours > 0
    ? `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  status.textContent = translate('ORDER CONFIRMED');
  const itemSummary = activeOrder.items.map((item) => {
    const extras = (item.extras || []).map((extraId) => {
      const extra = extraOptions.find((option) => option.id === extraId);
      return extra ? translate(extra.label) : '';
    }).filter(Boolean);
    const name = productName(item.id);
    return extras.length
      ? translate('{name} ({extras})', { name, extras: extras.join('، ') })
      : translate('{quantity} × {name}', { quantity: item.quantity, name });
  }).join('، ');
  trackerCopy.textContent = `${translate('Pickup at {time} · {items}.', { time: formatTime(activeOrder.pickupAt), items: itemSummary })} ${translate('Pickup is takeaway from the counter.')}`;
  finishButton.hidden = true;
}

function renderOrderDialog() {
  orderCartView.hidden = Boolean(activeOrder);
  orderTracker.hidden = !activeOrder;
  if (activeOrder) {
    updateOrderTimer();
  } else {
    renderCart();
  }
}

document.querySelector('.menu-grid').addEventListener('click', (event) => {
  const addButton = event.target.closest('.add-to-order');
  if (!addButton) return;

  const menuItem = addButton.closest('.menu-item');
  const productId = menuItem.dataset.product;
  const product = productCatalog[productId];
  if (!product) return;
  const name = productName(productId);
  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, name: product.name, price: product.price, quantity: 1, extras: [] });
  }

  saveCart();
  renderCart();
  const feedback = menuItem.querySelector('.add-feedback');
  feedback.textContent = translate('Added to your order');
  feedback.hidden = false;
  window.setTimeout(() => { feedback.hidden = true; }, 2500);
  orderAnnouncement.textContent = translate('Added {name} to your order. {count} {drinks} total.', {
    name,
    count: itemCount(),
    drinks: translate(itemCount() === 1 ? 'drink' : 'drinks')
  });
});

orderOpenButton.addEventListener('click', () => {
  renderOrderDialog();
  orderDialog.showModal();
});

promoAddButton.addEventListener('click', () => {
  const brownie = cart.find((item) => item.id === 'brownie');
  if (brownie) return;
  const product = productCatalog.brownie;
  cart.push({ id: 'brownie', name: product.name, price: product.price, quantity: 1, extras: [] });
  saveCart();
  renderCart();
  orderAnnouncement.textContent = translate('Added {name} to your order. {count} {drinks} total.', {
    name: productName('brownie'),
    count: itemCount(),
    drinks: translate(itemCount() === 1 ? 'drink' : 'drinks')
  });
});

orderDialog.addEventListener('click', (event) => {
  if (event.target === orderDialog || event.target.closest('.order-close')) orderDialog.close();

  const quantityButton = event.target.closest('[data-cart-action]');
  if (!quantityButton) return;
  const item = cart.find((cartItem) => cartItem.id === quantityButton.dataset.item);
  if (!item) return;
  if (quantityButton.dataset.cartAction === 'increase') {
    item.quantity += 1;
  } else if (item.quantity > 1) {
    item.quantity -= 1;
  } else {
    cart = cart.filter((cartItem) => cartItem !== item);
  }
  saveCart();
  renderCart();
});

orderDialog.addEventListener('change', (event) => {
  const checkbox = event.target.closest('[data-extra]');
  if (!checkbox) return;
  const item = cart.find((cartItem) => cartItem.id === checkbox.dataset.item);
  if (!item) return;
  if (checkbox.checked && !item.extras.includes(checkbox.dataset.extra)) {
    item.extras.push(checkbox.dataset.extra);
  } else {
    item.extras = item.extras.filter((extraId) => extraId !== checkbox.dataset.extra);
  }
  saveCart();
  renderCart();
});

orderNoteField.addEventListener('input', () => {
  orderNote = orderNoteField.value.trim();
  saveCart();
});

document.querySelector('.language-toggle').addEventListener('click', () => {
  currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
  try {
    localStorage.setItem('brew-between-language', currentLanguage);
  } catch {
    orderAnnouncement.textContent = translate('Your language preference could not be saved.');
  }
  applyLanguage();
  renderCart();
  if (activeOrder) updateOrderTimer();
});

placeOrderButton.addEventListener('click', () => {
  if (cart.length === 0 || activeOrder) return;
  const pickupAt = Number(pickupTime.value);
  const minimumPickupAt = Date.now() + preparationMinutes() * 60_000;
  if (!Number.isFinite(pickupAt) || pickupAt < minimumPickupAt) {
    renderCart();
    return;
  }

  const total = calculateOrderTotal(cart);
  activeOrder = {
    id: Math.random().toString(36).slice(2, 8).toUpperCase(),
    pickupAt,
    total,
    note: orderNote,
    items: cart.map((item) => ({ ...item, extras: [...item.extras] }))
  };
  cart = [];
  orderNote = '';
  orderNoteField.value = '';
  saveCart();
  saveActiveOrder();
  renderOrderDialog();
});

document.querySelector('.finish-order').addEventListener('click', () => {
  activeOrder = null;
  saveActiveOrder();
  renderOrderDialog();
  orderDialog.close();
});

document.querySelector('.order-close').addEventListener('click', () => orderDialog.close());

renderCart();
window.setInterval(updateOrderTimer, 1000);
