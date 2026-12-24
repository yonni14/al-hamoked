// ==========================================
// 1. מילון התרגומים הסטטיים
// ==========================================
const staticTranslations = {
    he: {
        wl_cant: "לא תוכל להגיע?",
        wl_seller_intro: "אנו נקשר אותך עם אדם המעוניין להגיע ותוכל למכור לו את הכרטיס",
        wl_back: "חזרה לרשימת ההמתנה",
        wl_title: "רשימת המתנה",
        wl_buyer: "אני רוצה כרטיס",
        wl_seller: "לא אוכל להגיע",
        wl_name: "שם מלא *",
        wl_email: "אימייל *",
        wl_phone: "וואטסאפ / טלפון (לא חובה)",
        wl_qty: "מספר כרטיסים",
        wl_consent: "אני מסכים/ה לשמירת הפרטים לצורך התאמת כרטיסים ולשיתוף פרטי הקשר עם הצד השני לאחר אישור.",
        wl_submit: "לשליחה",
        wl_success_buyer: "הפרטים נקלטו. הצעות יישלחו באימייל. אין הבטחה לכרטיס.",
        wl_success_seller: "הפרטים נקלטו. המארגן יתאם הצעה עם רשימת ההמתנה.",
        wl_transfer: "מכירה במחיר המקורי בלבד. הצדדים יבצעו את הרכישה ביניהם; המוכר ישלח לקונה את הכרטיס (ברקוד), והוא ייסרק בכניסה.",
        reg_soon: "הרשמה בקרוב",
        reg_closed: "ההרשמה סגורה",
        wl_unconfigured: "המערכת עדיין לא פעילה. נסו שוב בהמשך.",
        wl_error: "השליחה נכשלה. נסו שוב, ואם זה חוזר, רעננו את הדף.",
        wl_captcha: "אנא המתינו לסיום בדיקת האבטחה ונסו שוב.",
        wl_close: "סגירה",
        wl_offer_title: "אישור הצעה",
        wl_confirm: "לאישור ההצעה",
        wl_confirmed: "ההצעה אושרה. השלמת הרכישה ישירות מול המוכר, והכרטיס (ברקוד) יישלח אליך.",
        wl_sold_title: "אישור מכירה",
        wl_sold: "אישור שהכרטיסים נמכרו",
        wl_sold_success: "המכירה אושרה.",
        wl_invalid: "הקישור אינו תקף או שפג תוקפו.",
        wl_tickets: "כרטיסים",
        wl_email_caption: "אימייל:",
        wl_phone_caption: "טלפון:",
        wl_offer_note: "אישור ההצעה בתוך 24 שעות. אין תשלום באתר.",
        nav_vision: "חזון",
        nav_archive: "ארכיון",
        nav_launch: "האירוע הקרוב",
        nav_future: "במורד הדרך",
        nav_contact: "צרו קשר",
        nav_about: "מי אנחנו",
        nav_register: "להרשמה",
        hero_mailing_btn: "הצטרפו לרשימת התפוצה",
        newsletter_badge: "עדכונים שוטפים",
        newsletter_title: "רשימת התפוצה",
        newsletter_desc: "היו הראשונים להתעדכן בנושאי הדיבייט הבאים, פתיחת מכירת כרטיסים ואירועים מיוחדים.",
        newsletter_email_label: "כתובת אימייל *",
        newsletter_email_placeholder: "your@email.com",
        newsletter_submit: "אישור והרשמה",
        hero_title: "על המוקד.",
        hero_sub: "פורום הדיבייט הציבורי בישראל.<br>זירה אינטלקטואלית להתמודדות ישירה עם הסוגיות המורכבות ביותר.",
        hero_main_btn: "להרשמה לאירוע הקרוב",
        hero_launch_btn: "לפרטים על האירוע הקרוב",
        hero_price_note: "כרטיס כניסה כולל מקום שמור בכניסה לאירוע, למעגלי השיח, וכיבוד קל",
        vision_title: "האמת נחשפת בקונפליקט.",
        vision_subtitle_main: "החזון שלנו",
        vision_subtitle_secondary: "מהלך האירוע",
        vision_p1: "דמוקרטיה נשענת על יכולתם של אזרחים לשקול ראיות, לאתגר הנחות יסוד ולנהל מחלוקת נוקבת מתוך כבוד. אף כי לאורך דורות, העולם היהודי והישראלי העמיד שורה ארוכה של אנשים שהקדישו את עצמם לחקירה, לוויכוח ולחיפוש אחר האמת, הבמות המזוהות ביותר עם מפגש בין רעיונות כאלה, עם ויכוח ציבורי ועם חקירה משותפת של האמת, נמצאות בעיקר מעבר לים: באוקספורד, קיימברידג' ובמוסדות ברחבי ארצות הברית.",
        vision_p2: "מתוך שאיפה לחדש את פניו של השיח הציבורי בישראל, הקמנו את פורום 'על המוקד' - זירת דיבייט סטודנטיאלית עצמאית, שנועדה להשיב את תרבות הוויכוח הביתה. בחרנו להציב את הבמה שלנו במליאת הכנסת ההיסטורית (בית פרומין - מוזיאון הכנסת), במטרה להפוך את ירושלים ואת ערש הדמוקרטיה הישראלית לנקודת מפגש בה אנשים המחזיקים בעמדות מנוגדות יכולים לדבר ישירות זה עם זה.",
        vision_badge_debate: "01 / הדיבייט במליאה:",
        vision_p_debate: "הערב נפתח במליאה בדיבייט מובנה סביב סוגיות ליבה, בהשתתפות מעצבי מדיניות, חוקרים ואנשי ציבור. הדיון מתקיים תוך מעורבות פעילה של הקהל: הנוכחים מפנים שאלות לדוברים, מאתגרים את העמדות המוצגות על הבמה, ובסיום העימות מכריעים את התוצאה בהצבעה.",
        vision_badge_rooftop: "02 / עולים לגג:",
        vision_p_rooftop: "בתום הדיבייט, עוברים הסטודנטים והדוברים אל גג בניין הכנסת להמשך הערב. בחלק זה מתקיימות שיחות בלתי פורמליות בהן סטודנטים מכל חלקי החברה נפגשים לשיחה פנים אל פנים עם הדוברים, ומנהלים דיון ישיר האחד עם השני, לצד יין, בירות ואוכל ברמה הגבוהה ביותר.",
        archive_sidebar_title: "ארכיון האירועים",
        tab_past_events: "אירועי עבר",
        tab_gallery: "גלריה",
        launch_motion_label: "הנושא המרכזי",
        modal_motion: "נושא הדיון",
        modal_votes: "קולות",
        modal_opening_vote: "הצבעת פתיחה",
        modal_closing_vote: "הצבעת סיום",
        modal_voters: "מצביעים",
        modal_abstained: "נמנעים",
        modal_full_debate: "הדיבייט המלא",
        modal_gallery: "מהאירוע",
        launch_details_hint: "+ לחצו לפרטים על נושא הדיון",
        future_title: "במוקד: עימותים קרובים",
        future_empty_1: "אנחנו עובדים על זה.",
        future_empty_2: "רוצים להציע נושא? כתבו לנו.",
        contact_label: "צרו קשר",
        contact_title: "יש לכם דיבייט שהייתם רוצים לראות?",
        contact_subtitle: "+ לחצו כאן לפתיחת טופס הפנייה",
        form_name: "שם מלא *",
        form_name_placeholder: "הכנס שם מלא",
        form_debate_title: "כותרת הדיון המוצע",
        form_debate_title_placeholder: "איזה נושא הייתם רוצים לראות?",
        form_speakers: "דוברים אפשריים",
        form_speakers_placeholder: "מי מתאים לייצג את הצדדים?",
        form_message: "פרטים נוספים *",
        form_message_placeholder: "למה זה נושא מעניין? למה עם הדוברים האלה?",
        form_contact_info: "איך ניתן ליצור איתך קשר",
        form_contact_info_placeholder: "אימייל או מספר טלפון",
        form_error_missing_field: "יש למלא לפחות כותרת דיון או דוברים אפשריים.",
        form_submit: "שליחה",
        footer_title: "יש עוד אירועים בקרוב!<br>בואו נהיה בקשר:",
        footer_copyright: "על המוקד © 2026"
    },
    en: {
        wl_cant: "Can't make it?",
        wl_seller_intro: "We'll connect you with someone who wants to attend, and you can sell them your ticket.",
        wl_back: "Back to the waiting list",
        wl_title: "Waiting list",
        wl_buyer: "I want a ticket",
        wl_seller: "I can't make it",
        wl_name: "Full name *",
        wl_email: "Email *",
        wl_phone: "WhatsApp / phone (optional)",
        wl_qty: "Number of tickets",
        wl_consent: "I consent to storing these details for ticket matching and sharing contact details with the other party after confirmation.",
        wl_submit: "Submit",
        wl_success_buyer: "You are on the list. Offers will arrive by email. A ticket is not guaranteed.",
        wl_success_seller: "Your listing was received. The organizer will coordinate an offer with the waiting list.",
        wl_transfer: "Original price only. The parties complete the purchase between themselves; the seller sends the buyer the ticket (barcode), which is scanned at entry.",
        reg_soon: "Registration opens soon",
        reg_closed: "Registration closed",
        wl_unconfigured: "This service is not active yet. Please try again later.",
        wl_error: "Submission failed. Please try again, and if it keeps happening, reload the page.",
        wl_captcha: "Please wait for the security check to finish, then try again.",
        wl_close: "Close",
        wl_offer_title: "Confirm offer",
        wl_confirm: "Confirm this offer",
        wl_confirmed: "Offer confirmed. Complete the purchase directly with the seller, who will send you the ticket (barcode).",
        wl_sold_title: "Confirm sale",
        wl_sold: "Confirm the tickets were sold",
        wl_sold_success: "Sale confirmed.",
        wl_invalid: "This link is invalid or has expired.",
        wl_tickets: "Tickets",
        wl_email_caption: "Email:",
        wl_phone_caption: "Phone:",
        wl_offer_note: "Confirm within 24 hours. No payment is taken on this site.",
        nav_vision: "Vision",
        nav_archive: "Archive",
        nav_launch: "Next Event",
        nav_future: "Upcoming",
        nav_contact: "Contact Us",
        nav_about: "About Us",
        nav_register: "Register",
        hero_mailing_btn: "Join our Mailing List",
        newsletter_badge: "Stay Updated",
        newsletter_title: "Mailing List",
        newsletter_desc: "Be the first to know about upcoming debate topics, ticket sales, and special announcements.",
        newsletter_email_label: "Email Address *",
        newsletter_email_placeholder: "your@email.com",
        newsletter_submit: "Subscribe",
        hero_title: "THE SPOTLIGHT.",
        hero_sub: "Israel's Public Debate Forum.<br>An intellectual arena for tackling the most complex issues.",
        hero_main_btn: "Register for Next Event",
        hero_launch_btn: "Event Details",
        hero_price_note: "Ticket includes reserved seating, discussion circles, and light refreshments",
        vision_title: "Truth Emerges in Conflict.",
        vision_subtitle_main: "Our Vision",
        vision_subtitle_secondary: "Event Schedule",
        vision_p1: "Democracy relies on the ability of citizens to weigh evidence, challenge assumptions, and engage in sharp yet respectful disagreement. Although throughout history the Jewish and Israeli worlds have produced generations of individuals dedicated to inquiry, debate, and the pursuit of truth, the stages most synonymous with such intellectual clashes, public discourse, and collective inquiry are predominantly overseas: in Oxford, Cambridge, and institutions across the United States.",
        vision_p2: "Seeking to revitalize public discourse in Israel, we established 'THE SPOTLIGHT' — an independent student debate forum designed to bring the culture of debate back home. We chose to set our stage in the historic Knesset plenum (Beit Frumin – The Knesset Museum), aiming to make Jerusalem and the birthplace of Israeli democracy a meeting place where people with opposing views can engage in direct dialogue.",
        vision_badge_debate: "01 / The Debate:",
        vision_p_debate: "The evening begins in the plenum with a structured debate on core issues, featuring policymakers, researchers, and public figures. The debate involves active audience participation: attendees pose questions, challenge positions presented on stage, and ultimately decide the outcome by vote.",
        vision_badge_rooftop: "02 / Going Up to the Roof:",
        vision_p_rooftop: "Following the debate, students and speakers head to the rooftop of the Knesset building for the second part of the evening. Here, informal discussions take place as students from all corners of society interact face-to-face with the speakers and engage in direct dialogue with one another, accompanied by quality wine, beer, and top-tier refreshments.", archive_sidebar_title: "Event Archive",
        tab_past_events: "Past Events",
        tab_gallery: "Gallery",
        launch_motion_label: "Main Topic",
        modal_motion: "Motion",
        modal_votes: "Votes",
        modal_opening_vote: "Opening vote",
        modal_closing_vote: "Closing vote",
        modal_voters: "voters",
        modal_abstained: "Abstained",
        modal_full_debate: "Full Debate",
        modal_gallery: "From the event",
        launch_details_hint: "+ Click for motion details",
        future_title: "In Focus: Upcoming Debates",
        future_empty_1: "We are working on it.",
        future_empty_2: "Want to suggest a topic? Write to us.",
        contact_label: "Contact Us",
        contact_title: "Is there a debate you'd like to see?",
        contact_subtitle: "+ Click here to open the contact form",
        form_name: "Full Name *",
        form_name_placeholder: "Enter full name",
        form_debate_title: "Proposed Debate Title",
        form_debate_title_placeholder: "What topic would you like to see?",
        form_speakers: "Potential Speakers",
        form_speakers_placeholder: "Who should represent the sides?",
        form_message: "Additional Details *",
        form_message_placeholder: "Why is this interesting? Why these speakers?",
        form_contact_info: "How can we contact you?",
        form_contact_info_placeholder: "Email or phone number",
        form_error_missing_field: "Please fill in either a debate title or potential speakers.",
        form_submit: "Send",
        footer_title: "More events coming soon!<br>Let's stay in touch:",
        footer_copyright: "THE SPOTLIGHT © 2026"
    },
    ar: {
        wl_cant: "لا تستطيع الحضور؟",
        wl_seller_intro: "سنربطك بشخص يرغب في الحضور وبإمكانك بيع التذكرة له.",
        wl_back: "العودة إلى قائمة الانتظار",
        wl_title: "قائمة الانتظار",
        wl_buyer: "أريد تذكرة",
        wl_seller: "لا أستطيع الحضور",
        wl_name: "الاسم الكامل *",
        wl_email: "البريد الإلكتروني *",
        wl_phone: "واتساب / هاتف (اختياري)",
        wl_qty: "عدد التذاكر",
        wl_consent: "أوافق على حفظ هذه البيانات لمطابقة التذاكر ومشاركة بيانات الاتصال مع الطرف الآخر بعد التأكيد.",
        wl_submit: "إرسال",
        wl_success_buyer: "تم تسجيلك. ستصل العروض بالبريد الإلكتروني. لا يوجد ضمان لتذكرة.",
        wl_success_seller: "تم استلام العرض. سينسق المنظم مع قائمة الانتظار.",
        wl_transfer: "البيع بالسعر الأصلي فقط. يُنجز الطرفان عملية الشراء فيما بينهما؛ يرسل البائع التذكرة (الباركود) إلى المشتري ويتم مسحها عند الدخول.",
        reg_soon: "يفتح التسجيل قريباً",
        reg_closed: "التسجيل مغلق",
        wl_unconfigured: "الخدمة غير مفعلة بعد. حاول لاحقاً.",
        wl_error: "تعذر الإرسال. حاول مجدداً، وإذا تكرر ذلك فأعد تحميل الصفحة.",
        wl_captcha: "يرجى انتظار اكتمال الفحص الأمني ثم المحاولة مجدداً.",
        wl_close: "إغلاق",
        wl_offer_title: "تأكيد العرض",
        wl_confirm: "تأكيد هذا العرض",
        wl_confirmed: "تم التأكيد. أتمم الشراء مباشرة مع البائع، وسيرسل لك التذكرة (الباركود).",
        wl_sold_title: "تأكيد البيع",
        wl_sold: "تأكيد بيع التذاكر",
        wl_sold_success: "تم تأكيد البيع.",
        wl_invalid: "الرابط غير صالح أو انتهت صلاحيته.",
        wl_tickets: "تذاكر",
        wl_email_caption: "البريد الإلكتروني:",
        wl_phone_caption: "الهاتف:",
        wl_offer_note: "أكد خلال 24 ساعة. لا يتم الدفع في الموقع.",
        nav_vision: "رؤية",
        nav_archive: "أرشيف",
        nav_launch: "الحدث القادم",
        nav_future: "مستقبلا",
        nav_contact: "اتصل بنا",
        nav_about: "من نحن",
        nav_register: "تسجيل",
        hero_mailing_btn: "انضموا إلى القائمة البريدية",
        newsletter_badge: "تحديثات مستمرة",
        newsletter_title: "القائمة البريدية",
        newsletter_desc: "كونوا أول من يعلم بمواضيع المناظرات القادمة، فتح حجز التذاكر، والإعلانات الخاصة.",
        newsletter_email_label: "البريد الإلكتروني *",
        newsletter_email_placeholder: "your@email.com",
        newsletter_submit: "اشتراك",
        hero_title: "في البؤرة.",
        hero_sub: "منتدى النقاش العام في إسرائيل.<br>ساحة فكرية للتعامل المباشر مع أكثر القضايا تعقيداً.",
        hero_main_btn: "التسجيل للحدث القادم",
        hero_launch_btn: "تفاصيل الحدث",
        hero_price_note: "تذكرة الدخول تشمل مقعداً محجوزاً، دوائر النقاش، ومرطبات",
        vision_title: "الحقيقة تظهر في الصراع.",
        vision_subtitle_main: "رؤيتنا",
        vision_subtitle_secondary: "برنامج الحدث",
        vision_p1: "ترتكز الديمقراطية على قدرة المواطنين على فحص الأدلة، وتحدي الافتراضات، وإدارة الاختلافات الحادة بروح من الاحترام المتبادل. ورغم أن العالمين اليهودي والإسرائيلي أنتجا عبر الأجيال رواداً كرّسوا أنفسهم للبحث والمناظرة والسعي وراء الحقيقة، إلا أن المنصات الأكثر ارتباطاً بتلاقي الأفكار، والنقاش العام، والبحث المشترك عن الحقيقة، تقع في المقام الأول خارج البلاد: في أكسفورد، وكامبريدג'، ومؤسسات مختلفة في جميع أنحاء الولايات المتحدة.",
        vision_p2: "وسعياً منا لتجديد ملامح الخطاب العام في إسرائيل، أنشأنا منتدى 'في البؤرة' - ساحة مناظرات طلابية مستقلة تهدف إلى إعادة ثقافة الحوار والمناظرة إلى موطنها. اخترنا إقامة منصتنا في القاعة العامة للكنيست التاريخي (بيت فرومين - متحف الكنيست)، بهدف تحويل القدس ومهد الديمقراطية الإسرائيلية إلى نقطة التقاء يتحدث فيها أصحاب الآراء المتعارضة مباشرة مع بعضهم البعض.",
        vision_badge_debate: "01 / المناظرة في القاعة العامة:",
        vision_p_debate: "تبدأ الأمسية في القاعة بمناظرة منظمة حول القضايا الجوهرية، بمشاركة صُنّاع القرار، والباحثين، وشخصيات عامة. يجري النقاش بمشاركة فعالة من الجمهور، حيث يوجّه الحاضرون الأسئلة للمتحدثين، ويتحدون المواقف المطروحة على المنصة، وفي ختام المواجهة يحسمون النتيجة عبر التصويت.",
        vision_badge_rooftop: "02 / الصعود إلى السطح:",
        vision_p_rooftop: "في ختام المناظرة، يصعد الطلاب والمتحدثون إلى سطح مبنى الكنيست لمواصلة الأمسية. يتضمن هذا الجزء حوارات غير رسمية يلتقي فيها الطلاب من كافة أطياف المجتمع وجهاً لوجه مع المتحدثين، ويخوضون نقاشاً مباشراً مع بعضهم البعض، إلى جانب المشروبات والضيافة الراقية.",
        archive_sidebar_title: "أرشيف الأحداث",
        tab_past_events: "أحداث سابقة",
        tab_gallery: "معرض الصور",
        launch_motion_label: "الموضوع الرئيسي",
        modal_motion: "موضوع النقاش",
        modal_votes: "أصوات",
        modal_opening_vote: "التصويت الافتتاحي",
        modal_closing_vote: "التصويت الختامي",
        modal_voters: "مصوّتًا",
        modal_abstained: "امتنعوا",
        modal_full_debate: "النقاش الكامل",
        modal_gallery: "من الحدث",
        launch_details_hint: "+ اضغط لمعرفة تفاصيل النقاش",
        future_title: "في التركيز: مناظرات قادمة",
        future_empty_1: "نحن نعمل على ذلك.",
        future_empty_2: "هل تريد اقتراح موضوع؟ اكتب لنا.",
        contact_label: "اتصل بنا",
        contact_title: "هل هناك مناظرة تود رؤيتها؟",
        contact_subtitle: "+ اضغط هنا لفتح نموذج الاتصال",
        form_name: "الاسم الكامل *",
        form_name_placeholder: "أدخل الاسم الكامل",
        form_debate_title: "عنوان المناظرة المقترح",
        form_debate_title_placeholder: "ما هو الموضوع الذي تود رؤيته؟",
        form_speakers: "متحدثون محتملون",
        form_speakers_placeholder: "من يجب أن يمثل الأطراف؟",
        form_message: "تفاصيل إضافية *",
        form_message_placeholder: "لماذا هذا الموضوع مثير للاهتمام؟",
        form_contact_info: "كيف يمكننا التواصل معك؟",
        form_contact_info_placeholder: "البريد الإلكتروني أو رقم الهاتف",
        form_error_missing_field: "يرجى ملء عنوان المناظرة أو المتحدثين المحتملين على الأقل.",
        form_submit: "إرسال",
        footer_title: "المزيد من الأحداث قريباً!<br>دعونا نبقى على تواصل:",
        footer_copyright: "في البؤرة © 2026"
    }
};

// ==========================================
// 2. ניהול החלפת שפות
// ==========================================
const LANGUAGE_STORAGE_KEY = 'alhamoked.language';
const SUPPORTED_LANGUAGES = Object.keys(staticTranslations);
let hasExplicitLanguageChoice = false;
let eventsRequestVersion = 0;
let languageInitialized = false;
const IP_COUNTRY_ENDPOINT = 'https://ipwho.is/?fields=success,country_code';
const IP_LOOKUP_TIMEOUT_MS = 2500;
// Explicit country mapping for the approved Arabic-country fallback.
const ARABIC_COUNTRIES = new Set([
    'DZ', 'BH', 'KM', 'DJ', 'EG', 'IQ', 'JO', 'KW', 'LB', 'LY', 'MR',
    'MA', 'OM', 'PS', 'QA', 'SA', 'SO', 'SD', 'SY', 'TN', 'AE', 'YE'
]);

function languageForCountry(country) {
    if (typeof country !== 'string' || !/^[A-Z]{2}$/i.test(country)) return null;
    const code = country.toUpperCase();
    if (code === 'IL') return 'he';
    return ARABIC_COUNTRIES.has(code) ? 'ar' : 'en';
}

async function detectLanguageByIP() {
    // Called only for an unsupported/missing browser language, without a saved choice.
    // The provider receives the visitor's IP. No location permission, cookies,
    // coordinates, page URL, or precise location are sent by this feature.
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), IP_LOOKUP_TIMEOUT_MS);
    try {
        const response = await fetch(IP_COUNTRY_ENDPOINT, {
            signal: controller.signal,
            credentials: 'omit',
            referrerPolicy: 'no-referrer'
        });
        if (!response.ok) return null;
        const result = await response.json();
        return result?.success === true ? languageForCountry(result.country_code) : null;
    } catch {
        // Offline, timeout, blocked API, bad JSON or rate limit: keep the default.
        return null;
    } finally {
        clearTimeout(timeout);
    }
}

function normalizeLanguage(value) {
    if (typeof value !== 'string') return null;
    const language = value.trim().toLowerCase().split(/[-_]/)[0];
    // Legacy Hebrew language tag used by some browsers.
    const normalized = language === 'iw' ? 'he' : language;
    return SUPPORTED_LANGUAGES.includes(normalized) ? normalized : null;
}

function readSavedLanguage() {
    try {
        // Saved choices must be exact supported values, not partial/invalid tags.
        const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        return SUPPORTED_LANGUAGES.includes(saved) ? saved : null;
    } catch {
        // Storage may be blocked in private browsing or by browser policy.
        return null;
    }
}

async function initializeLanguage() {
    if (languageInitialized) return;
    languageInitialized = true;
    const saved = readSavedLanguage();
    hasExplicitLanguageChoice = Boolean(saved);
    const browser = normalizeLanguage(navigator.language);
    switchLanguage(saved || browser || 'he', { persist: false });
    if (saved || browser) return;
    const locationLanguage = await detectLanguageByIP();
    // Do not overwrite a user's selection while the network request was pending.
    if (locationLanguage && !hasExplicitLanguageChoice && !readSavedLanguage()) {
        switchLanguage(locationLanguage, { persist: false });
    }
}

function switchLanguage(lang, { persist = true } = {}) {
    if (!SUPPORTED_LANGUAGES.includes(lang)) return;
    if (persist) {
        hasExplicitLanguageChoice = true;
        try {
            localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
        } catch {
            // Manual choice still applies for this visit when storage is unavailable.
        }
    }

    // עדכון כיוון המסמך
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'en') ? 'ltr' : 'rtl';

    // עדכון טקסטים סטטיים
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (staticTranslations[lang] && staticTranslations[lang][key]) {
            el.innerHTML = staticTranslations[lang][key];
        }
    });

    // עדכון Placeholders בטפסים
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (staticTranslations[lang] && staticTranslations[lang][key]) {
            el.placeholder = staticTranslations[lang][key];
        }
    });

    // סנכרון כל כפתורי בחירת השפה במסך (דסקטופ והמבורגר)
    document.querySelectorAll('.lang-selector').forEach(s => s.value = lang);

    // טעינת הנתונים הדינמיים מה-JSON בהתאם לשפה
    loadEventsData(lang);
    window.AlhamokedTickets?.setLanguage(lang);
}

// ==========================================
// 3. משיכת נתונים דינמיים (JSON) ורינדור
// ==========================================
/*
Hemicycle geometry adapted from parliamentarch
https://github.com/Gouvernathor/parliamentarch
BSD 3-Clause License

Copyright (c) 2024, Gouvernathor

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

*/
function voteSideColor(results, key) {
    const color = results?.[key]?.color;
    return typeof color === 'string' && CSS.supports('color', color)
        ? color : (key === 'sideA' ? '#90ED7D' : '#7CB5EC');
}

// Build a hemicycle from vote data. Coordinates use the same annulus geometry
// as the current parliamentarch export: 360 x 185, with a 175px outer radius.
function buildVoteChart(results, sides, isRTL) {
    const a = results?.sideA?.votes;
    const b = results?.sideB?.votes;
    const ab = results?.abstain;
    const hasAbstain = Number.isSafeInteger(ab) && ab > 0;
    if (![a, b].every(n => Number.isSafeInteger(n) && n >= 0) || a + b + (hasAbstain ? ab : 0) > 2000) {
        return null; // Missing/invalid counts retain the legacy SVG path.
    }
    const total = a + b + (hasAbstain ? ab : 0);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '360');
    svg.setAttribute('height', '185');
    svg.setAttribute('viewBox', '0 0 360 185');
    const colors = ['sideA', 'sideB'].map(key => voteSideColor(results, key));
    const positions = [];
    let rows = 1, capacities;
    do {
        const thickness = 1 / (4 * rows - 2);
        capacities = Array.from({ length: rows }, (_, i) =>
            Math.floor(Math.PI * (0.5 + 2 * i * thickness) / (2 * thickness)));
        if (capacities.reduce((sum, n) => sum + n, 0) >= total) break;
        rows++;
    } while (true);
    const thickness = 1 / (4 * rows - 2);
    const capacity = capacities.reduce((sum, n) => sum + n, 0);
    const dotRadius = 175 * thickness * 0.8;
    for (let row = 0; row < rows; row++) {
        const count = row === rows - 1 ? total - positions.length
            : Math.round(total * capacities[row] / capacity);
        const radius = 0.5 + 2 * row * thickness;
        const margin = Math.asin(thickness / radius);
        for (let seat = 0; seat < count; seat++) {
            const angle = count === 1 ? Math.PI / 2
                : margin + seat * (Math.PI - 2 * margin) / (count - 1);
            positions.push({ angle, x: 180 + 175 * radius * Math.cos(angle),
                y: 180 - 175 * radius * Math.sin(angle) });
        }
    }
    // Assign contiguous groups from left to right; labels reverse in RTL.
    positions.sort((p, q) => q.angle - p.angle);
    const groups = ['sideA', 'sideB'].map((key, i) => {
        const group = document.createElementNS(ns, 'g');
        group.setAttribute('fill', colors[i]);
        const title = document.createElementNS(ns, 'title');
        title.textContent = `${sides?.[key]?.name || key}: ${results[key].votes}`;
        group.appendChild(title);
        svg.appendChild(group);
        return group;
    });
    if (hasAbstain) {
        const group = document.createElementNS(ns, 'g');
        group.setAttribute('fill', '#FFFFFF');
        const title = document.createElementNS(ns, 'title');
        const lang = document.documentElement.lang;
        const label = (typeof staticTranslations !== 'undefined' && staticTranslations[lang] && staticTranslations[lang].modal_abstained) || 'Abstained';
        title.textContent = `${label}: ${ab}`;
        group.appendChild(title);
        svg.appendChild(group);
        groups.push(group);
    }
    const leftCount = isRTL ? b : a;
    const midCount = hasAbstain ? ab : 0;
    positions.forEach((position, index) => {
        const side = index < leftCount ? (isRTL ? 1 : 0)
            : index < leftCount + midCount ? 2
            : (isRTL ? 0 : 1);
        const circle = document.createElementNS(ns, 'circle');
        circle.setAttribute('cx', position.x.toFixed(2));
        circle.setAttribute('cy', position.y.toFixed(2));
        circle.setAttribute('r', dotRadius.toFixed(2));
        groups[side].appendChild(circle);
    });
    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', '180');
    text.setAttribute('y', '175');
    text.setAttribute('fill', '#FFFFFF');
    text.setAttribute('style', 'font-size:36px;font-weight:bold;text-anchor:middle;font-family:sans-serif');
    text.textContent = total;
    svg.appendChild(text);
    return svg;
}

function paintVoteDashboard(dashboard, results, sides) {
    dashboard.classList.add('has-results');
    dashboard.style.display = 'flex';
    ['A', 'B'].forEach(label => {
        const key = `side${label}`;
        const result = results?.[key];
        dashboard.querySelector(`[data-vote-name="${label}"], #resName${label}`).textContent = sides?.[key]?.name || '';
        const votes = dashboard.querySelector(`[data-vote-total="${label}"], #resVotes${label}`);
        votes.textContent = result?.votes ?? '';
        votes.style.color = voteSideColor(results, key);
    });
    const abstain = results?.abstain;
    const hasAbstain = Number.isSafeInteger(abstain) && abstain > 0;
    dashboard.classList.toggle('has-abstain', hasAbstain);
    dashboard.querySelectorAll('.res-abstain-num').forEach(el => { el.textContent = hasAbstain ? abstain : ''; });
}

function appendRoundSummary(wrap, results, sides, heading, labels) {
    const counts = [results.sideA.votes, results.abstain || 0, results.sideB.votes];
    const total = counts.reduce((sum, n) => sum + n, 0);
    const summary = document.createElement('p');
    summary.className = 'vote-round-summary';
    summary.dataset.voteRoundExtra = '';
    const title = document.createElement('strong');
    title.textContent = heading;
    summary.append(title, ` (${total} ${labels.modal_voters}): `);
    [sides?.sideA?.name, labels.modal_abstained, sides?.sideB?.name].forEach((label, i) => {
        if (i > 0) summary.append(' · ');
        const choice = document.createElement('span');
        choice.className = 'round-choice';
        const value = document.createElement('bdi');
        const percent = total ? Math.round(counts[i] * 100 / total) : 0;
        value.textContent = `${percent}% (${counts[i]})`;
        choice.append(`${label || ''} `, value);
        summary.append(choice);
    });
    wrap.append(summary);
}

function makeVoteRoundHeading(title) {
    const heading = document.createElement('h4');
    heading.className = 'motion-label vote-round-title';
    heading.dataset.voteRoundExtra = '';
    heading.textContent = title;
    return heading;
}

function makeOpeningVoteComparison(results, sides, labels) {
    const comparison = document.createElement('div');
    comparison.className = 'opening-vote-comparison';
    comparison.dataset.voteRoundExtra = '';
    comparison.dataset.voteRound = 'opening';
    const total = results.sideA.votes + results.sideB.votes + results.abstain;
    for (const key of ['sideA', 'sideB']) {
        const votes = results[key].votes;
        const percent = total ? votes * 100 / total : 0;
        const row = document.createElement('div');
        row.className = 'vote-bar-row';
        row.dataset.voteSide = key;
        const caption = document.createElement('div');
        caption.className = 'vote-bar-label';
        const name = sides?.[key]?.name || '';
        const measure = document.createElement('bdi');
        measure.textContent = `${Math.round(percent)}% (${votes})`;
        measure.style.color = voteSideColor(results, key);
        caption.append(name, measure);
        const track = document.createElement('div');
        track.className = 'vote-bar-track';
        track.setAttribute('aria-hidden', 'true');
        const fill = document.createElement('span');
        fill.className = 'vote-bar-fill';
        fill.style.width = `${percent}%`;
        fill.style.backgroundColor = voteSideColor(results, key);
        track.append(fill);
        row.append(caption, track);
        comparison.append(row);
    }
    const meta = document.createElement('p');
    meta.className = 'opening-vote-meta';
    const abstain = document.createElement('bdi');
    abstain.textContent = results.abstain;
    const voterCount = document.createElement('bdi');
    voterCount.textContent = total;
    const note = document.createElement('span');
    note.append(` · `, voterCount, ` ${labels.modal_voters}`);
    meta.append(abstain, ` ${labels.modal_abstained}`, note);
    comparison.append(meta);
    return comparison;
}

function renderEventVoteResults(event) {
    const wrap = document.getElementById('modalVoteResults');
    const dashboard = document.getElementById('modalResultsDashboard');
    const image = document.getElementById('resChartImg');
    if (!dashboard || !image) return;
    wrap?.querySelectorAll('[data-vote-round-extra]').forEach(el => el.remove());
    wrap?.classList.remove('vote-rounds');
    dashboard.removeAttribute('data-vote-round');
    image.hidden = false;
    image.removeAttribute('src');
    const results = event.results;
    const isRTL = document.documentElement.dir === 'rtl';
    const labels = staticTranslations[document.documentElement.lang] || staticTranslations.he;
    const closingChart = buildVoteChart(results, event.sides, isRTL);
    const opening = results?.opening;
    const openingResults = opening && {
        sideA: { ...results.sideA, votes: opening.sideA },
        sideB: { ...results.sideB, votes: opening.sideB },
        abstain: opening.abstain
    };
    const validOpening = openingResults && [opening.sideA, opening.sideB, opening.abstain]
        .every(n => Number.isSafeInteger(n) && n >= 0);
    if (wrap && closingChart && validOpening) {
        wrap.classList.add('vote-rounds');
        wrap.insertBefore(makeVoteRoundHeading(labels.modal_closing_vote), dashboard);
        dashboard.dataset.voteRound = 'closing';
        closingChart.classList.add('archive-vote-chart');
        closingChart.setAttribute('style', image.getAttribute('style'));
        closingChart.setAttribute('role', 'img');
        closingChart.setAttribute('aria-label', labels.modal_closing_vote);
        image.hidden = true;
        closingChart.dataset.voteRoundExtra = '';
        image.before(closingChart);
        paintVoteDashboard(dashboard, results, event.sides);
        wrap.append(makeVoteRoundHeading(labels.modal_opening_vote), makeOpeningVoteComparison(openingResults, event.sides, labels));
        appendRoundSummary(wrap, openingResults, event.sides, labels.modal_opening_vote, labels);
        appendRoundSummary(wrap, results, event.sides, labels.modal_closing_vote, labels);
        return;
    }
    const chartSource = closingChart
        ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(closingChart))
        : (isRTL ? results?.svgImage : results?.svgImageLtr || results?.svgImage);
    if (chartSource) {
        image.src = chartSource;
        paintVoteDashboard(dashboard, results, event.sides);
    } else {
        dashboard.classList.remove('has-results', 'has-abstain');
        dashboard.style.display = 'none';
    }
}

// ==========================================
// Live events overlay: events managed in the admin (Supabase) are merged over the static JSON.
// Any failure leaves the static JSON untouched.
// ==========================================
const LIVE_EVENTS_URL = 'https://fhwrnscmpojwjnigzjch.supabase.co/rest/v1/rpc/alhamoked_site_events_public';
const LIVE_EVENTS_KEY = 'sb_publishable_jRww9AQNE0T0J334o_ztMg_JUnaFNes';
let liveEventsPromise = null;
const LIVE_AVATAR = "data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3E%3Crect%20width='100'%20height='100'%20fill='%23dfe7e9'/%3E%3Ccircle%20cx='50'%20cy='38'%20r='18'%20fill='%239fb2b8'/%3E%3Cellipse%20cx='50'%20cy='92'%20rx='32'%20ry='28'%20fill='%239fb2b8'/%3E%3C/svg%3E";

function fetchLiveEvents() {
    if (!liveEventsPromise) {
        liveEventsPromise = (async () => {
            const ctl = new AbortController();
            const timer = setTimeout(() => ctl.abort(), 4000);
            try {
                const res = await fetch(LIVE_EVENTS_URL, {
                    method: 'POST',
                    headers: { apikey: LIVE_EVENTS_KEY, Authorization: 'Bearer ' + LIVE_EVENTS_KEY, 'Content-Type': 'application/json' },
                    body: '{}',
                    signal: ctl.signal
                });
                if (!res.ok) return null;
                const rows = await res.json();
                return Array.isArray(rows) ? rows : null;
            } catch (e) {
                return null;
            } finally {
                clearTimeout(timer);
            }
        })();
    }
    return liveEventsPromise;
}

function liveYoutubeEmbed(v) {
    v = String(v || '').trim();
    if (!v) return '';
    const m = v.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([\w-]{6,})/);
    return m ? 'https://www.youtube.com/embed/' + m[1] : v;
}

function liveDefaultTimeline(time, place, lang) {
    const t = /^\d{1,2}:\d{2}$/.test(time || '') ? time : '20:00';
    const [h, mi] = t.split(':').map(Number);
    const total = (h * 60 + mi - 30 + 1440) % 1440;
    const arrive = String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
    const L = {
        he: ['התכנסות', 'אירוע דיבייט'],
        en: ['Arrival', 'Debate'],
        ar: ['التجمع', 'مناظرة']
    }[lang] || ['התכנסות', 'אירוע דיבייט'];
    return [
        { time: arrive, title: L[0], desc: place || '' },
        { time: t, title: L[1], type: 'debate_core' }
    ];
}

function liveRowToEvent(row, lang, base) {
    const c = (row.content && row.content[lang]) || {};
    const x = row.extra || {};
    const real = v => (v && v !== 'inline') ? v : '';
    const ev = Object.assign({}, base || {});
    ev.id = row.id;
    ev.status = row.status;
    if (row.date) ev.date = row.date;
    if (c.title) ev.title = c.title;
    if (c.type) ev.eventType = /:\s*$/.test(c.type) ? c.type : c.type + ':';
    if (c.motion) ev.motion = c.motion;
    if (c.place) ev.locationName = c.place;
    if (row.map_link) ev.locationLink = row.map_link;
    if (row.register_link) ev.registerLink = row.register_link;
    if (row.reg) ev.registrationState = row.reg;
    if (x.cover === '-') ev.coverImage = '';
    else { const cover = real(x.cover) || real(x.coverImage); if (cover) ev.coverImage = cover; }
    const yt = liveYoutubeEmbed(x.youtube) || x.youtubeLink;
    if (yt) ev.youtubeLink = yt;
    if (x.results) ev.results = Object.assign({}, ev.results || {}, x.results);
    const tl = x.timeline && x.timeline[lang];
    if (Array.isArray(tl) && tl.length) ev.timeline = tl;
    else if (!ev.timeline && row.status === 'next') ev.timeline = liveDefaultTimeline(row.time, ev.locationName, lang);
    if (typeof ev.speakersStatus !== 'string') ev.speakersStatus = '';
    const sides = {};
    ['sideA', 'sideB'].forEach((sd, si) => {
        const cs = c[sd];
        const bs = (base && base.sides && base.sides[sd]) || {};
        if (!cs) { if (bs.name !== undefined) sides[sd] = bs; return; }
        const speakers = (cs.speakers || []).map((sp, i) => {
            const bsp = (bs.speakers || [])[i] || {};
            const sv = x.spk && x.spk[sd] && x.spk[sd][i];
            const img = sv === '-' ? LIVE_AVATAR : (real(sv) || real(x.speakerImgs && x.speakerImgs[si] && x.speakerImgs[si][i]) || real(bsp.img) || LIVE_AVATAR);
            return Object.assign({}, bsp, { name: sp.name || bsp.name || '', role: sp.role || bsp.role || '', img });
        });
        sides[sd] = Object.assign({}, bs, { name: cs.name || bs.name || '', speakers });
    });
    if (sides.sideA || sides.sideB) ev.sides = sides;
    return ev;
}

async function mergeLiveEvents(baseEvents, lang) {
    try {
        const rows = await fetchLiveEvents();
        if (!rows) return baseEvents;
        const byId = {};
        baseEvents.forEach(e => { byId[e.id] = e; });
        const out = [];
        const used = {};
        baseEvents.forEach(e => {
            const row = rows.find(r => r.id === e.id);
            if (!row) { out.push(e); return; }
            used[row.id] = 1;
            if (row.status === 'hidden') return;
            out.push(liveRowToEvent(row, lang, e));
        });
        rows.forEach(row => {
            if (used[row.id] || row.status === 'hidden') return;
            out.push(liveRowToEvent(row, lang, null));
        });
        return out;
    } catch (e) {
        return baseEvents;
    }
}

async function loadEventsData(lang = 'he') {
    const requestVersion = ++eventsRequestVersion;
    try {
        const response = await fetch(`data/events_${lang}.json`);
        if (!response.ok) throw new Error(`שגיאה בטעינת קובץ events_${lang}.json`);

        const staticEventsData = await response.json();
        const debatesData = await mergeLiveEvents(staticEventsData, lang);
        // Ignore responses for an earlier language after a rapid switch.
        if (requestVersion !== eventsRequestVersion) return;

        // פונקציית עזר לבניית צד בדיבייט
        const buildSideHTML = (sideData) => {
            if (!sideData) return '';
            let html = `<div class="side"><h4>${sideData.name}</h4>`;
            sideData.speakers.forEach(speaker => {
                if (speaker.placeholder) {
                    html += `<div class="speaker"><div class="speaker-placeholder">${speaker.name}</div></div>`;
                    return;
                }
                html += `
                    <div class="speaker">
                        <img src="${speaker.img}" alt="${speaker.name}" class="speaker-img" loading="lazy" decoding="async">
                        <div class="speaker-info">
                            <p>${speaker.name}</p>
                            <span>${speaker.role}</span>
                        </div>
                    </div>`;
            });
            html += `</div>`;
            return html;
        };

        // --- א. האירוע הקרוב (Launch) ---
        const upcomingEvent = debatesData.find(event => event.status === 'next');
        // אין הרשמה פתוחה (soon / closed) = אותו מצב כמו שאין אירוע קרוב: הסקשן והכפתורים מוסתרים, ובהירו רק כפתור רשימת תפוצה
        const nextEvent = upcomingEvent && !['soon', 'closed'].includes(upcomingEvent.registrationState) ? upcomingEvent : undefined;
        const elements = {
            section: document.getElementById('launch'),
            navLink: document.getElementById('navLaunchLink'),
            heroBtn: document.getElementById('heroLaunchBtn'),
            priceNote: document.getElementById('heroPriceNote'),
            mainBtn: document.getElementById('heroMainBtn'),
            headerBtn: document.getElementById('headerRegisterBtn'),
            cardRegisterBtn: document.getElementById('launchCardRegisterBtn')
        };


        window.AlhamokedTickets?.configureEvent(nextEvent, lang);
        if (nextEvent) {
            if (elements.section) elements.section.style.display = 'flex';
            if (elements.navLink) elements.navLink.style.display = 'inline-block';
            if (elements.heroBtn) elements.heroBtn.style.display = 'inline-block';
            if (elements.priceNote) elements.priceNote.style.display = 'block';

            if (elements.mainBtn) {
                // כשיש אירוע: כפתור ראשי רגיל שמפנה להרשמה לאירוע ומסיר את המודאל
                elements.mainBtn.classList.remove('btn-secondary', 'open-newsletter-btn');
                elements.mainBtn.textContent = staticTranslations[lang]?.hero_main_btn || "להרשמה לאירוע הקרוב";
                elements.mainBtn.href = nextEvent.registerLink || "#";
            }

            if (elements.headerBtn) {
                elements.headerBtn.style.display = 'inline-block';
                elements.headerBtn.textContent = staticTranslations[lang]?.nav_register || "להרשמה";
                elements.headerBtn.href = nextEvent.registerLink || "#";
            }
            if (elements.cardRegisterBtn) {
                elements.cardRegisterBtn.href = nextEvent.registerLink || "#";
            }

            window.AlhamokedTickets?.applyCTA(nextEvent, lang, elements);

            // עדכון כותרות בסיס
            if (document.getElementById('launchDate')) document.getElementById('launchDate').textContent = `${staticTranslations[lang]?.nav_launch || 'האירוע הקרוב'} • ${nextEvent.date}`;
            if (document.getElementById('launchTitle')) document.getElementById('launchTitle').textContent = nextEvent.title;
            if (document.getElementById('launchLocationText')) document.getElementById('launchLocationText').textContent = nextEvent.locationName || staticTranslations[lang]?.default_location || "מוזיאון הכנסת, ירושלים";
            if (document.getElementById('launchLocationLink')) document.getElementById('launchLocationLink').href = nextEvent.locationLink || "https://maps.google.com/?q=מוזיאון+הכנסת+ירושלים";

            // פונקציית עזר לבניית ליבת האירוע (הנושא והדוברים)
            const renderEventCore = (event) => {
                let coreHTML = `<div class="t-inner-debate">`;
                if (event.motion) {
                    coreHTML += `
            <span class="motion-label" data-i18n="launch_motion_label">${staticTranslations[lang]?.launch_motion_label || "הנושא המרכזי"}</span>
            <p class="motion-text" style="font-size: 1.8rem; margin-bottom: 25px;">${event.motion}</p>`;
                }
                if (event.sides) {
                    coreHTML += `
            <div class="sides-grid">
                ${buildSideHTML(event.sides.sideA)}
                ${buildSideHTML(event.sides.sideB)}
            </div>`;
                }
                coreHTML += `</div>`;
                return coreHTML;
            };

            // רינדור ה-Timeline הדינמי
            const programGrid = document.getElementById('launchProgramGrid') || document.getElementById('launchTimeline');

            if (programGrid && nextEvent && nextEvent.timeline) {
                programGrid.innerHTML = '';

                // פונקציית עזר מובנית לבניית כרטיסיות הדוברים
                const renderSideHTML = (sideData) => {
                    if (!sideData) return '';
                    const speakersHTML = (sideData.speakers || []).map(sp => `
                        <div class="speaker">
                            <img src="${sp.img || LIVE_AVATAR}" alt="${sp.name || ''}" class="speaker-img" loading="lazy" decoding="async">
                            <div class="speaker-info">
                                <p>${sp.name || ''}</p>
                                <span>${sp.role || ''}</span>
                            </div>
                        </div>
                    `).join('');

                    return `
                        <div class="side">
                           <h4>${sideData.name || sideData.title || ''}</h4>
                            <div class="speakers-list">${speakersHTML}</div>
                        </div>
                    `;
                };

                nextEvent.timeline.forEach(step => {
                    const isCore = step.type === 'debate_core' || step.type === 'keynote_core';

                    if (isCore) {
                        const sidesHTML = nextEvent.sides
                            ? `<div class="sides-grid">${renderSideHTML(nextEvent.sides.sideA)}${renderSideHTML(nextEvent.sides.sideB)}</div>`
                            : '';

                        programGrid.innerHTML += `
                            <div class="program-row is-core">
                                <!-- עמודת השעה נטו -->
                                <div class="program-time-col">
                                    <span class="program-time">${step.time || ''}</span>
                                </div>
                                <!-- עמודת התוכן: כותרת + תיאור + דיבייט -->
                                <div class="program-content-col">
                                    <h4 class="program-title">${step.title || ''}</h4>
                                    <div class="program-body">
                                        <div class="debate-core-block">
                                            <span class="motion-label">${staticTranslations[lang]?.launch_motion_label || "MAIN TOPIC"}</span>
                                            <p class="motion-text">${nextEvent.motion || ''}</p>
                                            ${sidesHTML}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `;
                    } else {
                        programGrid.innerHTML += `
                            <div class="program-row">
                                <!-- עמודת השעה נטו -->
                                <div class="program-time-col">
                                    <span class="program-time">${step.time || ''}</span>
                                </div>
                                <!-- עמודת התוכן: כותרת + תיאור -->
                                <div class="program-content-col">
                                    <h4 class="program-title">${step.title || ''}</h4>
                                    <div class="program-body">
                                        <p>${step.desc || ''}</p>
                                    </div>
                                </div>
                            </div>
                        `;
                    }
                });
            }
        } else {
            [elements.mainBtn, elements.headerBtn, elements.cardRegisterBtn].forEach(el => window.AlhamokedTickets?.clearCTA(el));
            // מצב שאין אירוע קרוב: כאן ורק כאן הוא הופך לכפתור תפוצה שפותח את המודאל
            ['section', 'navLink', 'heroBtn', 'priceNote', 'headerBtn'].forEach(key => {
                if (elements[key]) elements[key].style.display = 'none';
            });

            if (elements.mainBtn) {
                elements.mainBtn.classList.add('btn-secondary', 'open-newsletter-btn');
                elements.mainBtn.textContent = staticTranslations[lang]?.hero_mailing_btn || "הצטרפו לרשימת התפוצה";
                elements.mainBtn.href = "#";
            }
        }
        // ניהול מודאל רשימת תפוצה
        const newsletterModal = document.getElementById('newsletterModal');
        const newsletterCloseBtn = document.getElementById('newsletterModalClose');
        const newsletterBackdrop = document.getElementById('newsletterModalBackdrop');

        function openNewsletterModal() {
            if (newsletterModal) {
                newsletterModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }



        function closeNewsletterModal() {
            if (newsletterModal) {
                newsletterModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }



        // האזנה לכל כפתור עם המחלקה open-newsletter-btn (עובד גם על כפתורים שמתעדכנים דינמית)
        document.addEventListener('click', (e) => {
            const trigger = e.target.closest('.open-newsletter-btn');
            if (trigger) {
                e.preventDefault();
                openNewsletterModal();
            }
        });

        if (newsletterCloseBtn) newsletterCloseBtn.addEventListener('click', closeNewsletterModal);
        if (newsletterBackdrop) newsletterBackdrop.addEventListener('click', closeNewsletterModal);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && newsletterModal && newsletterModal.classList.contains('active')) {
                closeNewsletterModal();
            }
        });

        // Lazy card covers: a cover image is fetched only when its card approaches the viewport.
        const lazyCover = (el, url) => {
            if (!el || !url) return;
            if (!('IntersectionObserver' in window)) { el.style.backgroundImage = `url('${url}')`; return; }
            const io = new IntersectionObserver((entries, obs) => {
                entries.forEach(en => { if (en.isIntersecting) { el.style.backgroundImage = `url('${url}')`; obs.disconnect(); } });
            }, { rootMargin: '400px' });
            io.observe(el);
        };

        // --- ב. ארכיון אירועי עבר ---
        const track = document.getElementById('archiveTrack');
        const template = document.getElementById('archive-card-template');
        const pastEvents = debatesData.filter(event => event.status === 'past');

        if (track && template) {
            // ניקוי כרטיסיות דינמיות בלבד (משאיר את תבנית המקור וכרטיסיות סטטיות כמו התקשורת)
            document.querySelectorAll('.event-card-img:not(template .event-card-img):not(.static-card)').forEach(el => el.remove());

            pastEvents.forEach(event => {
                const clone = template.content.cloneNode(true);
                const card = clone.querySelector('.event-card-img');
                if (card) card.id = 'event-' + event.id;
                const dateEl = clone.querySelector('.event-date');
                const titleEl = clone.querySelector('.event-card-title');

                if (card) lazyCover(card, event.coverImage);
                if (dateEl) dateEl.textContent = event.date;
                if (titleEl) titleEl.innerHTML = `${event.eventType || ''}<br>${event.title}`;

                if (card) {
                    card.addEventListener('click', (e) => {
                        e.preventDefault();

                        // עדכון פרטי המודל
                        document.getElementById('modalTitle').textContent = event.title;
                        document.getElementById('modalVideo').src = event.youtubeLink || '';
                        document.getElementById('modalMotion').textContent = event.motion;

                        // עדכון תוצאות הצבעה
                        renderEventVoteResults(event);

                        // עדכון צדדים בדיבייט במודל
                        const sidesContainer = document.getElementById('modalSides');
                        if (sidesContainer && event.sides) {
                            sidesContainer.innerHTML = buildSideHTML(event.sides.sideA) + buildSideHTML(event.sides.sideB);
                        }

                        if (window.renderEventGallery) window.renderEventGallery(event.gallery);
                        document.getElementById('eventModal').classList.add('active');
                        if (history.replaceState) history.replaceState(null, '', '#event-' + event.id);
                    });
                }
                track.prepend(clone);
            });

            // קישור ישיר: פתיחת העמוד עם ‎#event-<id>‎ פותחת את המודאל של אותו אירוע
            if (location.hash.indexOf('#event-') === 0) {
                const linkedCard = document.getElementById(location.hash.slice(1));
                if (linkedCard) linkedCard.click();
            }
        }

        // --- ג. אירועים עתידיים ---
        const futureContainer = document.getElementById('futureEventsContainer');
        const futureEvents = debatesData.filter(event => event.status === 'future');

        if (futureContainer) {
            futureContainer.innerHTML = '';

            const futureEmptyEl = document.getElementById('futureEmpty');
            if (futureEmptyEl) futureEmptyEl.hidden = futureEvents.length > 0;

            futureEvents.forEach(event => {
                let speakersHTML = '';
                if (event.keynote) {
                    speakersHTML = `
                        <div class="draft" style="margin: 20px 0; padding: 20px; background: rgba(0,0,0,0.03); border-radius: 8px;">
                            <strong style="display:block; margin-bottom: 10px; color: var(--accent-red);">keynote speaker:</strong>
                            <div class="future-speaker">
                                <img src="${event.keynote.img}" alt="${event.keynote.name}" class="future-speaker-img" loading="lazy">
                                <div>
                                    <p style="font-size: 1.5rem; font-weight: bold; margin-bottom: 0;">${event.keynote.name}</p>
                                    <span style="font-size: 1.1rem; color: #475569;">${event.keynote.role}</span>
                                </div>
                            </div>
                        </div>`;
                } else if (event.sides) {
                    speakersHTML = `<div class="sides-grid">${buildSideHTML(event.sides.sideA)}${buildSideHTML(event.sides.sideB)}</div>`;
                }

                const eventRow = document.createElement('div');
                eventRow.className = 'event-row';
                eventRow.onclick = function () { this.classList.toggle('open'); };
                eventRow.innerHTML = `
                    <div class="event-header">
                        <div class="event-header-titles">
                            <span class="event-date">${event.date || ''}</span>
                            <h3>${event.title}</h3>
                        </div>
                        <div class="toggle-icon">+</div>
                    </div>
                    <div class="event-details">
                        <div class="event-details-content">
                            <p>${event.motion}</p>
                            <p style="font-weight: 700; color: var(--accent-red); margin: 15px 0;">${event.speakersStatus}</p>
                            ${speakersHTML}
                            <span class="status">${staticTranslations[lang]?.['reg_' + event.registrationState] || (event.registrationState === 'open' ? staticTranslations[lang]?.nav_register : event.registrationState === 'waitlist' ? staticTranslations[lang]?.wl_title : event.registrationStatus) || ''}</span>
                        </div>
                    </div>
                `;
                futureContainer.appendChild(eventRow);
            });
        }
    } catch (error) {
        console.error("בעיה במשיכת הנתונים:", error);
    }
}

// ==========================================
// 4. אינטראקציות וניהול אירועי ממשק
// ==========================================

// אנימציות חשיפה בגלילה (Reveal)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ניהול מודל (סגירה וניקוי וידאו)
const modal = document.getElementById('eventModal');
const modalVideo = document.getElementById('modalVideo');

function closeModal() {
    if (modal) {
        modal.classList.remove('active');
        if (modalVideo) modalVideo.src = '';
        if (history.replaceState && location.hash.indexOf('#event-') === 0) history.replaceState(null, '', location.pathname + location.search);
    }
}

document.getElementById('eventModalClose')?.addEventListener('click', closeModal);
document.getElementById('eventModalBackdrop')?.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });


// ==========================================
// 5. אתחול ראשוני (פועל בעליית העמוד)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {

    // א. טעינת נתונים ותרגום ראשוני (פותר את הבעיה של ארכיון ריק בהתחלה)
    initializeLanguage();

    // ב. מאזינים למחליף שפה
    document.querySelectorAll('.lang-selector').forEach(selector => {
        selector.addEventListener('change', (e) => switchLanguage(e.target.value));
        // ד. מנגנון טאבים לארכיון
        const tabBtns = document.querySelectorAll('.archive-tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // מסיר 'active' מכל הכפתורים והמסילות
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));

                // מוסיף 'active' לכפתור שנלחץ ולמסילה המתאימה לו
                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
                if (targetId === 'archiveTrack') document.getElementById('archiveScroll').scrollLeft = 0;
            });
        });

        // ה. ואלידציה לטופס יצירת קשר (מוודא שלפחות כותרת או דובר מולאו)
        const suggestForm = document.getElementById('suggestForm');
        if (suggestForm) {
            suggestForm.addEventListener('submit', function (e) {
                const titleVal = document.getElementById('debate_title').value.trim();
                const speakersVal = document.getElementById('speakers').value.trim();
                const errorMsg = document.getElementById('formErrorMsg');

                if (!titleVal && !speakersVal) {
                    e.preventDefault(); // עוצר את שליחת הטופס
                    errorMsg.style.display = 'block'; // מציג את השגיאה
                } else {
                    errorMsg.style.display = 'none'; // מעלים את השגיאה אם הכל תקין
                }
            });
        }
    });
    // ==========================================
    // גלילה אוטומטית של הגלריה בלבד
    // ==========================================
    const archiveContainer = document.getElementById('archiveScroll');

    const galleryTrack = document.getElementById('galleryTrack');
    const pastTrack = document.getElementById('archiveTrack');

    if (archiveContainer && galleryTrack && pastTrack) {
        let scrollSpeed = 0.8; // מהירות הגלילה (פיקסלים לפריים)
        let isAutoScrolling = true;
        let animationFrameId;

        function autoScroll() {
            if (isAutoScrolling && galleryTrack.classList.contains('active')) {
                const isRTL = document.documentElement.dir === 'rtl';

                // חישוב הקצה המקסימלי האפשרי לגלילה
                const maxScroll = archiveContainer.scrollWidth - archiveContainer.clientWidth;

                if (isRTL) {
                    archiveContainer.scrollLeft -= scrollSpeed;
                    // חזרה להתחלה כשהגלילה מגיעה לקצה השמאלי
                    if (Math.abs(archiveContainer.scrollLeft) >= maxScroll - 10) {
                        archiveContainer.scrollLeft = 0;
                    }
                } else {
                    archiveContainer.scrollLeft += scrollSpeed;
                    // חזרה להתחלה כשהגלילה מגיעה לקצה הימני (LTR)
                    // שימוש ב-Math.ceil מונע מהגלילה להיתקע על שברי פיקסלים
                    if (Math.ceil(archiveContainer.scrollLeft) >= maxScroll - 10) {
                        archiveContainer.scrollLeft = 0;
                    }
                }
            }
            animationFrameId = requestAnimationFrame(autoScroll);
        }

        // הפעלת לולאת הגלילה
        animationFrameId = requestAnimationFrame(autoScroll);

        // השהיית הגלילה כשמרחפים עם העכבר מעל התמונות
        archiveContainer.addEventListener('mouseenter', () => {
            isAutoScrolling = false;
        });
        archiveContainer.addEventListener('mouseleave', () => {
            isAutoScrolling = true;
        });

        // השהייה בעת מגע במסכי מגע (מובייל) וחזרה לתנועה לאחר עזיבה
        archiveContainer.addEventListener('touchstart', () => {
            isAutoScrolling = false;
        }, { passive: true });

        archiveContainer.addEventListener('touchend', () => {
            setTimeout(() => {
                isAutoScrolling = true;
            }, 1200);
        }, { passive: true });

        // Mouse drag on the archive only. Touch and trackpads use native scrolling.
        let drag = null;
        let suppressDragClick = false;
        archiveContainer.addEventListener('pointerdown', event => {
            suppressDragClick = false;
            if (!pastTrack.classList.contains('active') || event.pointerType !== 'mouse' || event.button !== 0) return;
            drag = { id: event.pointerId, x: event.clientX, left: archiveContainer.scrollLeft, moved: false };
        });
        window.addEventListener('pointermove', event => {
            if (!drag || drag.id !== event.pointerId) return;
            if (!(event.buttons & 1)) { drag = null; return; }
            const distance = event.clientX - drag.x;
            if (!drag.moved && Math.abs(distance) < 6) return;
            event.preventDefault();
            drag.moved = suppressDragClick = true;
            archiveContainer.scrollLeft = drag.left - distance;
        });
        archiveContainer.addEventListener('dragstart', event => {
            if (drag) event.preventDefault();
        });
        ['pointerup', 'pointercancel', 'blur'].forEach(type => {
            window.addEventListener(type, () => { drag = null; });
        });
        archiveContainer.addEventListener('click', event => {
            if (!suppressDragClick || !event.detail) return;
            suppressDragClick = false;
            event.preventDefault();
            event.stopPropagation();
        }, true);
    }

    // ג. הפעלת תפריט המבורגר במובייל
    const hamburgerBtn = document.querySelector('.hamburger');
    const navWrapper = document.querySelector('.header-nav-wrapper');

    if (hamburgerBtn && navWrapper) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navWrapper.classList.toggle('active');
        });

        navWrapper.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navWrapper.classList.remove('active');
            });
        });
    }
});

// Modal scroll indicator: faint dots with one sliding pill that follows the scroll position.
(function () {
    var N = 5, GAP = 14, H = 22;
    function attach(content) {
        var host = content.parentElement;
        var box = document.createElement('div');
        box.className = 'scroll-dots';
        box.setAttribute('aria-hidden', 'true');
        box.style.height = ((N - 1) * GAP + H) + 'px';
        for (var i = 0; i < N; i++) {
            var d = document.createElement('i');
            d.style.top = (i * GAP + (H - 6) / 2) + 'px';
            box.appendChild(d);
        }
        var pill = document.createElement('b');
        box.appendChild(pill);
        host.appendChild(box);
        var timer;
        function place() {
            var visible = content.getClientRects().length > 0;
            var max = content.scrollHeight - content.clientHeight;
            if (!visible || max <= 2) { box.classList.remove('on'); return; }
            var r = content.getBoundingClientRect();
            box.style.left = (r.left + 10) + 'px';
            box.style.top = (r.top + r.height / 2 - parseFloat(box.style.height) / 2) + 'px';
            pill.style.top = (Math.min(1, Math.max(0, content.scrollTop / max)) * (N - 1) * GAP) + 'px';
            box.classList.add('on');
        }
        function onScroll() {
            place();
            pill.classList.add('moving');
            clearTimeout(timer);
            timer = setTimeout(function () { pill.classList.remove('moving'); }, 180);
        }
        content.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', place);
        if (window.ResizeObserver) new ResizeObserver(place).observe(content);
        new MutationObserver(place).observe(host, { attributes: true, attributeFilter: ['class', 'hidden', 'style'] });
        new MutationObserver(place).observe(content, { childList: true, subtree: true, attributes: true });
        place();
    }
    function init() { document.querySelectorAll('.event-modal-content').forEach(attach); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();


// Event gallery: photo strip inside the past-event modal + lightbox with paging, dots and original download.
(function () {
    var list = [], cur = 0;
    var wrap, strip, lb, img, dl, dots;
    var MAXDOTS = 15, dotStart = 0; // the dot row shows a sliding window so long galleries do not overflow
    function $(id) { return document.getElementById(id); }
    function renderDots() {
        var n = Math.min(list.length, MAXDOTS);
        dots.innerHTML = '';
        for (var k = 0; k < n; k++) { var d = document.createElement('i'); d.style.left = (k * 14 + 8) + 'px'; dots.appendChild(d); }
        var p = document.createElement('b'); dots.appendChild(p);
        dots.style.width = ((n - 1) * 14 + 22) + 'px';
    }
    function show(i, dir) {
        cur = (i + list.length) % list.length;
        img.src = list[cur].src;
        if (dir) {
            img.style.transition = 'none';
            img.style.transform = 'translateX(' + (dir * 28) + 'px)';
            img.style.opacity = '0.4';
            requestAnimationFrame(function () { requestAnimationFrame(function () {
                img.style.transition = ''; img.style.transform = ''; img.style.opacity = '';
            }); });
        }
        if (list[cur].full) { dl.href = list[cur].full; dl.setAttribute('data-orig', '1'); }
        else { dl.removeAttribute('data-orig'); dl.href = list[cur].src; }
        // Quietly prefetch the immediate neighbours so paging feels instant; runs only while the lightbox is open.
        [1, -1].forEach(function (o) {
            var n = list[(cur + o + list.length) % list.length];
            if (n && n.src) { var pf = new Image(); pf.src = n.src; }
        });
        // Keep the active dot centered in the window, except near the start and end.
        var maxStart = Math.max(0, list.length - MAXDOTS);
        dotStart = cur - Math.floor(MAXDOTS / 2);
        if (dotStart < 0) dotStart = 0;
        if (dotStart > maxStart) dotStart = maxStart;
        Array.prototype.forEach.call(dots.children, function (d, k) { if (d.tagName === 'I') d.classList.toggle('on', k === cur - dotStart); });
        var pill = dots.querySelector('b');
        if (pill) pill.style.transform = 'translateX(' + ((cur - dotStart) * 14) + 'px)';
    }
    function open(i) {
        lb.hidden = false; document.body.classList.add('eg-open');
        dotStart = 0;
        renderDots();
        dots.style.display = list.length > 1 ? '' : 'none';
        show(i);
    }
    function close() { lb.hidden = true; document.body.classList.remove('eg-open'); img.removeAttribute('src'); }
    window.renderEventGallery = function (items) {
        wrap = wrap || $('modalGallery'); if (!wrap) return;
        strip = $('egStrip'); lb = $('egLightbox'); img = $('egImg'); dl = $('egDownload'); dots = $('egDots');
        list = Array.isArray(items) ? items : [];
        strip.innerHTML = '';
        strip.scrollLeft = 0;
        wrap.hidden = list.length === 0;
        list.forEach(function (it, i) {
            var b = document.createElement('button');
            b.type = 'button'; b.className = 'eg-thumb';
            var t = document.createElement('img');
            t.src = it.src; t.loading = 'lazy'; t.decoding = 'async'; t.alt = '';
            b.appendChild(t);
            b.addEventListener('click', function () { open(i); });
            strip.appendChild(b);
        });
    };
    document.addEventListener('DOMContentLoaded', function () {
        var c = $('egClose'); if (!c) return;
        lb = $('egLightbox'); img = $('egImg'); dl = $('egDownload'); dots = $('egDots');
        c.addEventListener('click', close);
        $('egBackdrop').addEventListener('click', close);
        $('egPrev').addEventListener('click', function () { show(cur - 1, -1); });
        $('egNext').addEventListener('click', function () { show(cur + 1, 1); });
        document.addEventListener('keydown', function (e) {
            if (!lb || lb.hidden) return;
            if (e.key === 'Escape') { e.stopPropagation(); close(); }
            else if (e.key === 'ArrowLeft') show(cur + 1, 1);
            else if (e.key === 'ArrowRight') show(cur - 1, -1);
        }, true);
        // Full-screen photo view: the photo trails the finger or the mouse with light
        // easing (half-smooth), releasing past 15% of the width pages one photo, and a
        // fast flick keeps gliding through several photos at once instead of one per swipe.
        // Any second finger (pinch) or an active browser zoom kills the gesture until every
        // finger lifts, so zooming or panning a zoomed photo can never turn into photo paging.
        var drag = null;
        function zoomed() { return window.visualViewport && visualViewport.scale > 1.05; }
        function stopFollow() { if (drag && drag.raf) { cancelAnimationFrame(drag.raf); drag.raf = 0; } }
        function killDrag() {
            if (!drag) return;
            stopFollow();
            if (drag.live) { img.style.transition = ''; img.style.transform = ''; }
            drag = null;
        }
        // While the browser is zoomed, let it pan the photo in every direction natively;
        // at normal zoom horizontal drags are ours (vertical stays native page scroll).
        function syncTouchAction() {
            var ta = zoomed() ? 'pan-x pan-y pinch-zoom' : 'pan-y pinch-zoom';
            img.style.touchAction = ta;
            lb.style.touchAction = ta; // gestures starting off the photo still reach our handlers
        }
        if (window.visualViewport) {
            visualViewport.addEventListener('resize', syncTouchAction);
            visualViewport.addEventListener('scroll', syncTouchAction);
            syncTouchAction();
        }
        function startDrag(x, y) {
            drag = { sx: x, sy: y, dx: 0, shown: 0, hist: [], live: false, raf: 0 };
        }
        // The follow loop eases the shown offset toward the real drag position; that lag
        // is what makes the movement feel half-smooth instead of glued to the pointer.
        function follow() {
            if (!drag) return;
            drag.shown += (drag.dx - drag.shown) * 0.35;
            img.style.transform = 'translateX(' + drag.shown + 'px)';
            drag.raf = requestAnimationFrame(follow);
        }
        function moveDrag(x, y) {
            var now = performance.now(); // e.timeStamp is unreliable across mobile browsers
            var dx = x - drag.sx, dy = y - drag.sy;
            if (!drag.live) {
                if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return false;
                if (Math.abs(dy) > Math.abs(dx)) { killDrag(); return false; }
                drag.live = true;
                drag.lt = now;
                img.style.transition = 'none';
                follow();
            }
            drag.dx = dx;
            // Keep the last ~150ms of movement so release speed comes from a window,
            // not single-event timing jitter.
            drag.hist.push({ dx: dx, t: now });
            while (drag.hist.length > 2 && drag.hist[0].t < now - 150) drag.hist.shift();
            return true;
        }
        function endDrag() {
            if (!drag) return;
            var dx = drag.dx, live = drag.live, vx = 0;
            var h = drag.hist;
            // Window speed from the recent samples, tolerant of sparse/coalesced streams.
            if (h.length >= 2 && h[h.length - 1].t - h[0].t >= 30) {
                vx = (h[h.length - 1].dx - h[0].dx) / (h[h.length - 1].t - h[0].t);
            }
            // Whole-gesture speed as a floor: a fast flick stays fast even when the
            // final events arrive late or batched on a real touchscreen.
            if (live && drag.lt) {
                var total = performance.now() - drag.lt;
                if (total >= 30) {
                    var avg = dx / total;
                    if (Math.abs(avg) > Math.abs(vx)) vx = avg;
                }
            }
            stopFollow();
            drag = null;
            img.style.transition = '';
            if (!live) { img.style.transform = ''; return; }
            var w = lb.clientWidth || 320;
            var flick = Math.abs(vx) > 0.9;
            if (Math.abs(dx) > w * 0.15 || flick) {
                var dir = dx < 0 ? 1 : -1;
                // A fast release keeps gliding: the quicker the flick, the more photos it
                // passes, capped so a wild swipe never skips the whole event. A deliberate
                // drag stays one photo, and a long drag of full screen widths pages too.
                var steps = Math.max(1, Math.round(Math.abs(dx) / w));
                if (flick) steps = Math.max(steps, Math.round(Math.abs(vx) * 1.8));
                steps = Math.min(8, steps);
                img.style.transform = 'translateX(' + (-dir * w) + 'px)'; // glide out the way it was dragged
                setTimeout(function () { show(cur + dir * steps, dir); }, 140);
            } else {
                img.style.transform = ''; // short drag: settle back in place
            }
        }
        lb.addEventListener('touchstart', function (e) {
            if (e.touches.length !== 1 || zoomed()) { killDrag(); return; }
            startDrag(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });
        lb.addEventListener('touchmove', function (e) {
            if (e.touches.length !== 1 || !drag || zoomed()) { killDrag(); return; }
            if (moveDrag(e.touches[0].clientX, e.touches[0].clientY)) e.preventDefault();
        }, { passive: false });
        lb.addEventListener('touchend', function (e) {
            if (e.touches.length > 0) { killDrag(); return; } // one finger still down after a pinch: gesture stays dead
            endDrag();
        });
        lb.addEventListener('touchcancel', killDrag);
        // The same gesture with a mouse on desktop: a plain click stays a click because the
        // drag only goes live past a few pixels of horizontal movement.
        lb.addEventListener('mousedown', function (e) {
            if (e.button !== 0 || zoomed()) return;
            startDrag(e.clientX, e.clientY);
        });
        lb.addEventListener('mousemove', function (e) {
            if (!drag || zoomed()) return;
            if (moveDrag(e.clientX, e.clientY)) e.preventDefault();
        });
        lb.addEventListener('mouseup', endDrag);
        lb.addEventListener('mouseleave', endDrag);
        lb.addEventListener('dragstart', function (e) { e.preventDefault(); });
    });
})();
