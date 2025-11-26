
export const translations: Record<string, any> = {
  fa: {
    mahdiyar: {
      app: {
        title: "مَهدی‌یار",
        subtitle: "دستیار هوشمند اسلامی",
        tagline: "پاسخ‌گوی سؤالات اسلامی شما"
      },
      nav: {
        chat: "گفتگو",
        proposal: "درباره پروژه",
        profile: "پروفایل"
      },
      chat: {
        placeholder: "سؤال خود را بپرسید...",
        search_placeholder: "جستجو در گفتگو...",
        no_results: "موردی یافت نشد",
        send: "ارسال",
        listening: "در حال شنیدن...",
        processing: "در حال پردازش صوت...",
        thinking: "در حال تفکر عمیق...",
        writing: "در حال نوشتن...",
        mic_error: "دسترسی به میکروفون امکان‌پذیر نیست."
      },
      messages: {
        welcome: "سلام علیکم و رحمة الله. من مَهدی‌یار هستم، دستیار هوشمند شما. هر سوالی در زمینه معارف اسلامی، احکام یا تاریخ اسلام دارید بپرسید تا با استفاده از منابع معتبر پاسخ دهم.",
        error_generic: "خطایی رخ داد",
        error_network: "متاسفانه در برقراری ارتباط خطایی رخ داد. لطفاً اتصال اینترنت خود را بررسی کنید.",
        sources: "منابع مورد استفاده:",
        transcription_failed: "تبدیل صدا به متن ناموفق بود."
      },
      actions: {
        start: "شروع گفتگو",
        clear: "پاک کردن تاریخچه",
        clear_confirm: "آیا از پاک کردن تاریخچه گفتگو اطمینان دارید؟",
        copy: "کپی کردن",
        copied: "کپی شد",
        share: "اشتراک‌گذاری",
        share_title: "پاسخ مَهدی‌یار",
        read_aloud: "خواندن متن",
        live_chat: "گفتگوی زنده"
      },
      settings: {
        title: "تنظیمات صدا",
        voice: "انتخاب گوینده",
        voice_tooltip: "برای انتخاب این گوینده کلیک کنید",
        speed: "سرعت پخش",
        speed_tooltip: "تنظیم سرعت خواندن متن توسط دستیار صوتی",
        reset: "بازنشانی پیش‌فرض",
        confirm_reset: "آیا مطمئنید؟",
        close: "بستن",
        voice_names: {
          Kore: "مریم",
          Puck: "علی",
          Charon: "محمد",
          Fenrir: "رضا",
          Zephyr: "فاطمه"
        }
      },
      modes: {
        research: "پژوهشی (دقیق + منابع)",
        deep: "تفکر عمیق (پیچیده)",
        fast: "سریع (بدون منبع)"
      },
      live: {
        connecting: "در حال اتصال...",
        connected: "مکالمه زنده با مَهدی‌یار",
        listening: "در حال گوش دادن... صحبت کنید.",
        muted: "میکروفون خاموش است",
        wait: "لطفاً صبر کنید",
        error: "خطا در اتصال",
        back: "بازگشت"
      },
      profile: {
          title: "پروفایل کاربری",
          guest: "کاربر مهمان",
          joined: "تاریخ عضویت",
          personal_info: "اطلاعات شخصی",
          name_label: "نام نمایشی",
          name_placeholder: "نام خود را وارد کنید",
          save: "ذخیره تغییرات",
          preferences: "تنظیمات عمومی",
          language: "زبان برنامه",
          appearance: "ظاهر برنامه",
          theme_light: "روشن",
          theme_dark: "تاریک",
          stats: "آمار فعالیت",
          total_msg: "تعداد پیام‌ها",
          last_active: "آخرین فعالیت",
          recent_activity: "فعالیت‌های اخیر",
          no_history: "هنوز فعالیتی ثبت نشده است.",
          new_chat: "گفتگوی جدید",
          delete_msg: "حذف پیام",
          delete_msg_confirm: "آیا از حذف این پیام اطمینان دارید؟",
          data_privacy: "مدیریت داده‌ها",
          export_chat: "خروجی گرفتن از گفتگو",
          danger_zone: "منطقه حساس",
          delete_all: "بازنشانی کامل برنامه",
          delete_all_confirm: "آیا از حذف تمام اطلاعات، تنظیمات و تاریخچه اطمینان دارید؟ این عملیات غیرقابل بازگشت است.",
          change_avatar: "تغییر عکس پروفایل",
          avatar_men: "آقایان",
          avatar_women: "خانم‌ها"
      },
      footer: {
        rights: "تمامی حقوق محفوظ است",
        developed_by: "طراحی و توسعه توسط مهدی باغبان‌پور"
      },
      proposal: {
        title: "مَهدی‌یار: دستیار هوش مصنوعی اسلامی",
        subtitle: "مبتنی بر معماری RAG جهت ارائه پاسخ‌های مستند و قابل اتکا",
        executor: "مجری پروژه: مهدی باغبانپور بروجنی",
        sec1_title: "۱. چکیده اجرایی",
        sec1_text: "پروژه «مَهدی‌یار» یک سامانه هوش مصنوعی محاوره‌محور است که برای ارائه پاسخ‌های دقیق، مستند و اخلاقی به پرسش‌های دینی و مذهبی کاربران فارسی‌زبان طراحی شده. چالش اصلی مدل‌های زبانی بزرگ (LLMs) عمومی، تولید اطلاعات نادرست (Hallucination) و عدم استناد به منابع معتبر است. «مَهدی‌یار» این چالش را با بهره‌گیری از معماری پیشرفته بازیابی-افزایش-تولید (RAG) برطرف می‌کند.",
        sec2_title: "۲. مقدمه و بیان مسئله",
        sec2_text: "در عصر دیجیتال، عموم مردم – به‌ویژه نسل جوان – پاسخ پرسش‌های خود را از طریق اینترنت جستجو می‌کنند. متأسفانه، چت‌بات‌های عمومی مستعد ارائه اطلاعات نادرست در حوزه‌های حساس دینی هستند.",
        sec2_problem_label: "مسئله اصلی:",
        sec2_problem_text: "فقدان یک ابزار هوش مصنوعی قابل اعتماد، مستند و اخلاق‌مدار که بتواند به پرسش‌های دینی کاربران بر اساس منابع اصیل اسلامی پاسخ دهد.",
        sec3_title: "۳. اهداف پروژه",
        sec3_main_goal: "هدف اصلی: توسعه و استقرار یک دستیار هوش مصنوعی اسلامی که پاسخ‌های خود را با استناد دقیق ارائه می‌دهد.",
        sec3_sub_goals: "اهداف فرعی:",
        sec3_list1: "ایجاد پایگاه دانش وکتورایز شده از متون اسلامی.",
        sec3_list2: "پیاده‌سازی معماری RAG.",
        sec3_list3: "تضمین دقت پاسخ‌ها با استناددهی.",
        sec3_list4: "ارائه رابط کاربری ساده و دسترس‌پذیر.",
        sec3_list5: "ترویج فرهنگ اسلامی با فناوری نوین.",
        sec5_title: "۵. روش‌شناسی و معماری فنی",
        sec5_text: "پروژه بر پایه معماری Retrieval-Augmented Generation (RAG) پیاده‌سازی می‌شود.",
        sec5_diagram_label: "دیاگرام گردش کار سیستم",
        sec5_step1: "پرسش کاربر",
        sec5_step2: "جستجوی معنایی",
        sec5_step3: "بازیابی منابع",
        sec5_step4: "تولید پاسخ با LLM",
        sec5_step5: "پاسخ مستند",
        sec5_label_kb: "پایگاه دانش اسلامی",
        sec5_label_web: "جستجوی وب (به‌روز)",
        sec5_label_rag: "موتور پردازش RAG"
      }
    }
  },
  en: {
    mahdiyar: {
      app: {
        title: "MahdiYar",
        subtitle: "Smart Religious Advisor",
        tagline: "Your Islamic Questions Answered"
      },
      nav: {
        chat: "Chat",
        proposal: "About Project",
        profile: "Profile"
      },
      chat: {
        placeholder: "Ask your question...",
        search_placeholder: "Search conversation...",
        no_results: "No results found",
        send: "Send",
        listening: "Listening...",
        processing: "Processing audio...",
        thinking: "Thinking deeply...",
        writing: "Writing...",
        mic_error: "Microphone access denied."
      },
      messages: {
        welcome: "Peace be upon you. I am MahdiYar, your smart assistant. Ask any question regarding Islamic teachings, rulings, or history, and I will answer using authentic sources.",
        error_generic: "An error occurred",
        error_network: "Unfortunately, a connection error occurred. Please check your internet connection.",
        sources: "Sources used:",
        transcription_failed: "Audio transcription failed."
      },
      actions: {
        start: "Start Conversation",
        clear: "Clear History",
        clear_confirm: "Are you sure you want to clear the chat history?",
        copy: "Copy",
        "copied": "Copied",
        share: "Share",
        share_title: "MahdiYar Response",
        read_aloud: "Read Aloud",
        live_chat: "Live Chat"
      },
      settings: {
        title: "Audio Settings",
        voice: "Select Voice",
        voice_tooltip: "Click to select this voice",
        speed: "Playback Speed",
        speed_tooltip: "Adjust the speech playback speed",
        reset: "Reset Default",
        confirm_reset: "Are you sure?",
        close: "Close",
        voice_names: {
          Kore: "Sarah",
          Puck: "Michael",
          Charon: "David",
          Fenrir: "James",
          Zephyr: "Emma"
        }
      },
      modes: {
        research: "Research (Accurate + Sources)",
        deep: "Deep Think (Complex)",
        fast: "Fast (No Sources)"
      },
      live: {
        connecting: "Connecting...",
        connected: "Live Chat with MahdiYar",
        listening: "Listening... Please speak.",
        muted: "Microphone is muted",
        wait: "Please wait",
        error: "Connection Error",
        back: "Back"
      },
      profile: {
          title: "User Profile",
          guest: "Guest User",
          joined: "Joined",
          personal_info: "Personal Info",
          name_label: "Display Name",
          name_placeholder: "Enter your name",
          save: "Save Changes",
          preferences: "General Preferences",
          language: "App Language",
          appearance: "Appearance",
          theme_light: "Light",
          theme_dark: "Dark",
          stats: "Activity Stats",
          total_msg: "Total Messages",
          last_active: "Last Active",
          recent_activity: "Recent Activity",
          no_history: "No activity recorded yet.",
          new_chat: "New Chat",
          delete_msg: "Delete Message",
          delete_msg_confirm: "Are you sure you want to delete this message?",
          data_privacy: "Data Management",
          export_chat: "Export Chat History",
          danger_zone: "Danger Zone",
          delete_all: "Factory Reset App",
          delete_all_confirm: "Are you sure you want to delete all data, settings, and history? This cannot be undone.",
          change_avatar: "Change Profile Picture",
          avatar_men: "Gentlemen",
          avatar_women: "Ladies"
      },
      footer: {
        rights: "All rights reserved",
        developed_by: "Designed and Developed by Mahdi Baghbanpour"
      },
      proposal: {
        title: "MahdiYar: Islamic AI Assistant",
        subtitle: "Based on RAG architecture for authentic and reliable answers",
        executor: "Project Executor: Mahdi Baghbanpour Boroujeni",
        sec1_title: "1. Executive Summary",
        sec1_text: "The 'MahdiYar' project is a conversational AI system designed to provide accurate, documented, and ethical answers to religious questions. The main challenge of general LLMs is hallucination. MahdiYar solves this using RAG architecture, basing answers solely on controlled Islamic sources.",
        sec2_title: "2. Introduction & Problem Statement",
        sec2_text: "In the digital age, people seek answers online. General chatbots are prone to providing incorrect information in sensitive religious areas.",
        sec2_problem_label: "Main Problem:",
        sec2_problem_text: "Lack of a reliable, documented, and ethical AI tool for answering religious questions based on authentic Islamic sources.",
        sec3_title: "3. Project Goals",
        sec3_main_goal: "Main Goal: Developing 'MahdiYar', an Islamic AI assistant providing cited answers.",
        sec3_sub_goals: "Sub-goals:",
        sec3_list1: "Creating a vectorized Knowledge Base of Islamic texts.",
        sec3_list2: "Implementing RAG architecture.",
        sec3_list3: "Ensuring accuracy via citation.",
        sec3_list4: "Providing a simple accessible UI.",
        sec3_list5: "Promoting Islamic culture via technology.",
        sec5_title: "5. Methodology & Architecture",
        sec5_text: "The project is implemented based on Retrieval-Augmented Generation (RAG).",
        sec5_diagram_label: "System Workflow Diagram",
        sec5_step1: "User Query",
        sec5_step2: "Semantic Search",
        sec5_step3: "Retrieval",
        sec5_step4: "LLM Generation",
        sec5_step5: "Cited Response",
        sec5_label_kb: "Islamic Knowledge Base",
        sec5_label_web: "Web Search (Live)",
        sec5_label_rag: "RAG Processing Engine"
      }
    }
  },
  ar: {
    mahdiyar: {
      app: {
        title: "مهدي‌يار",
        subtitle: "المستشار الديني الذكي",
        tagline: "إجابات لأسئلتك الإسلامية"
      },
      nav: {
        chat: "محادثة",
        proposal: "حول المشروع",
        profile: "الملف الشخصي"
      },
      chat: {
        placeholder: "اطرح سؤالك...",
        search_placeholder: "البحث في المحادثة...",
        no_results: "لا توجد نتائج",
        send: "إرسال",
        listening: "جاري الاستماع...",
        processing: "معالجة الصوت...",
        thinking: "تفكير عميق...",
        writing: "جاري الكتابة...",
        mic_error: "تم رفض الوصول إلى الميكروفون."
      },
      messages: {
        welcome: "السلام عليكم ورحمة الله. أنا مهدي‌يار، مساعدك الذكي. اسأل أي سؤال بخصوص التعاليم الإسلامية أو الأحكام أو التاريخ، وسأجيب باستخدام مصادر موثوقة.",
        error_generic: "حدث خطأ",
        error_network: "للأسف حدث خطأ في الاتصال. يرجى التحقق من اتصالك بالإنترنت.",
        sources: "المصادر المستخدمة:",
        transcription_failed: "فشل تحويل الصوت إلى نص."
      },
      actions: {
        start: "بدء المحادثة",
        clear: "محو السجل",
        clear_confirm: "هل أنت متأكد أنك تريد مسح سجل المحادثة؟",
        copy: "نسخ",
        copied: "تم النسخ",
        share: "مشاركة",
        share_title: "رد مهدي‌يار",
        read_aloud: "قراءة بصوت عالٍ",
        live_chat: "محادثة مباشرة"
      },
      settings: {
        title: "إعدادات الصوت",
        voice: "اختيار القارئ",
        voice_tooltip: "اضغط لاختيار هذا الصوت",
        speed: "سرعة التشغيل",
        speed_tooltip: "ضبط سرعة قراءة النص",
        reset: "إعادة تعيين",
        confirm_reset: "هل أنت متأكد؟",
        close: "إغلاق",
        voice_names: {
          Kore: "فاطمة",
          Puck: "أحمد",
          Charon: "عمر",
          Fenrir: "يوسف",
          Zephyr: "خديجة"
        }
      },
      modes: {
        research: "بحث (دقيق + مصادر)",
        deep: "تفكير عميق (معقد)",
        fast: "سريع (بدون مصادر)"
      },
      live: {
        connecting: "جاري الاتصال...",
        connected: "محادثة مباشرة مع مهدي‌يار",
        listening: "جاري الاستماع... تحدث من فضلك.",
        muted: "الميكروفون مكتوم",
        wait: "يرجى الانتظار",
        error: "خطأ في الاتصال",
        back: "رجوع"
      },
      profile: {
          title: "الملف الشخصي",
          guest: "مستخدم زائر",
          joined: "تاريخ الانضمام",
          personal_info: "المعلومات الشخصية",
          name_label: "اسم العرض",
          name_placeholder: "أدخل اسمك",
          save: "حفظ",
          preferences: "التفضيلات العامة",
          language: "لغة التطبيق",
          appearance: "مظهر",
          theme_light: "ضوء",
          theme_dark: "داكن",
          stats: "إحصائيات النشاط",
          total_msg: "إجمالي الرسائل",
          last_active: "آخر نشاط",
          recent_activity: "النشاط الأخير",
          no_history: "لا يوجد نشاط مسجل حتى الآن.",
          new_chat: "محادثة جديدة",
          delete_msg: "حذف الرسالة",
          delete_msg_confirm: "هل أنت متأكد أنك تريد حذف هذه الرسالة؟",
          data_privacy: "إدارة البيانات",
          export_chat: "تصدير المحادثة",
          danger_zone: "منطقة الخطر",
          delete_all: "إعادة ضبط المصنع",
          delete_all_confirm: "هل أنت متأكد من حذف جميع البيانات؟",
          change_avatar: "تغيير صورة الملف الشخصي",
          avatar_men: "رجال",
          avatar_women: "السيدات"
      },
      footer: {
        rights: "جميع الحقوق محفوظة",
        developed_by: "تصميم وتطوير مهدی باغبانپور"
      },
      proposal: {
        title: "مهدي‌يار: مساعد الذكاء الاصطناعي الإسلامي",
        subtitle: "مبني على بنية RAG لتقديم إجابات موثقة وموثوقة",
        executor: "منفذ المشروع: مهدي باغبانپور بروجنی",
        sec1_title: "١. الملخص التنفيذي",
        sec1_text: "مشروع 'مهدي‌يار' هو نظام ذكاء اصطناعي للمحادثة مصمم لتقديم إجابات دقيقة وموثقة وأخلاقية للأسئلة الدينية. التحدي الرئيسي لنماذج اللغة الكبيرة العامة هو الهلوسة. يحل مهدي‌يار هذه المشكلة باستخدام بنية RAG، معتمداً في الإجابات فقط على المصادر الإسلامية المراقبة.",
        sec2_title: "٢. المقدمة وبيان المشكلة",
        sec2_text: "في العصر الرقمي، يبحث الناس عن الإجابات عبر الإنترنت. روبوتات الدردشة العامة عرضة لتقديم معلومات غير صحيحة في المجالات الدينية الحساسة.",
        sec2_problem_label: "المشكلة الرئيسية:",
        sec2_problem_text: "نقص أداة ذكاء اصطناعي موثوقة وموثقة وأخلاقية للإجابة على الأسئلة الدينية بناءً على المصادر الإسلامية الأصيلة.",
        sec3_title: "٣. أهداف المشروع",
        sec3_main_goal: "الهدف الرئيسي: تطوير 'مهدي‌يار'، مساعد إسلامي بالذكاء الاصطناعي يقدم إجابات مستشهد بها.",
        sec3_sub_goals: "الأهداف الفرعية:",
        sec3_list1: "إنشاء قاعدة معرفية موجهة للنصوص الإسلامية.",
        sec3_list2: "تنفيذ بنية RAG.",
        sec3_list3: "ضمان دقة الإجابات عبر الاستشهاد.",
        sec3_list4: "توفير واجهة مستخدم بسيطة ويمكن الوصول إليها.",
        sec3_list5: "تعزيز الثقافة الإسلامية عبر التكنولوجيا.",
        sec5_title: "٥. المنهجية والبنية التقنية",
        sec5_text: "يتم تنفيذ المشروع بناءً على التوليد المعزز بالاسترجاع (RAG).",
        sec5_diagram_label: "مخطط سير عمل النظام",
        sec5_step1: "سؤال المستخدم",
        sec5_step2: "البحث الدلالي",
        sec5_step3: "الاسترجاع",
        sec5_step4: "توليد LLM",
        sec5_step5: "إجابة موثقة",
        sec5_label_kb: "قاعدة المعرفة الإسلامية",
        sec5_label_web: "بحث الويب (مباشر)",
        sec5_label_rag: "محرك معالجة RAG"
      }
    }
  },
  tr: {
    mahdiyar: {
      app: {
        title: "MahdiYar",
        subtitle: "Akıllı Dini Danışman",
        tagline: "İslami Sorularınızın Cevabı"
      },
      nav: {
        chat: "Sohbet",
        proposal: "Proje Hakkında",
        profile: "Profil"
      },
      chat: {
        placeholder: "Sorunuzu sorun...",
        search_placeholder: "Konuşmada ara...",
        no_results: "Sonuç bulunamadı",
        send: "Gönder",
        listening: "Dinleniyor...",
        processing: "Ses işleniyor...",
        thinking: "Derin düşünülüyor...",
        writing: "Yazılıyor...",
        mic_error: "Mikrofona erişim reddedildi."
      },
      messages: {
        welcome: "Selamun Aleyküm. Ben MahdiYar, akıllı asistanınız. İslami öğretiler, hükümler veya tarihle ilgili herhangi bir sorunuzu sorun, güvenilir kaynaklar kullanarak cevaplayayım.",
        error_generic: "Bir hata oluştu",
        error_network: "Maalesef bir bağlantı hatası oluştu. Lütfen internet bağlantınızı kontrol edin.",
        sources: "Kullanılan kaynaklar:",
        transcription_failed: "Sesli metne dönüştürme başarısız oldu."
      },
      actions: {
        start: "Sohbeti Başlat",
        clear: "Geçmişi Temizle",
        clear_confirm: "Sohbet geçmişini temizlemek istediğinizden emin misiniz?",
        copy: "Kopyala",
        copied: "Kopyalandı",
        share: "Paylaş",
        share_title: "MahdiYar Yanıtı",
        read_aloud: "Sesli Oku",
        live_chat: "Canlı Sohbet"
      },
      settings: {
        title: "Ses Ayarları",
        voice: "Ses Seç",
        voice_tooltip: "Bu sesi seçmek için tıklayın",
        speed: "Oynatma Hızı",
        speed_tooltip: "Konuşma hızını ayarla",
        reset: "Varsayılana Sıfırla",
        confirm_reset: "Emin misiniz?",
        close: "Kapat",
        voice_names: {
          Kore: "Ayşe",
          Puck: "Ahmet",
          Charon: "Mehmet",
          Fenrir: "Can",
          Zephyr: "Zeynep"
        }
      },
      modes: {
        research: "Araştırma (Doğru + Kaynaklı)",
        deep: "Derin Düşünce (Karmaşık)",
        fast: "Hızlı (Kaynaksız)"
      },
      live: {
        connecting: "Bağlanıyor...",
        connected: "MahdiYar ile Canlı Sohbet",
        listening: "Dinleniyor... Lütfen konuşun.",
        muted: "Mikrofon kapalı",
        wait: "Lütfen bekleyin",
        error: "Bağlantı Hatası",
        back: "Geri"
      },
      profile: {
          title: "Kullanıcı Profili",
          guest: "Misafir Kullanıcı",
          joined: "Katılma Tarihi",
          personal_info: "Kişisel Bilgiler",
          name_label: "Görünen Ad",
          name_placeholder: "Adınızı girin",
          save: "Kaydet",
          preferences: "Genel Tercihler",
          language: "Uygulama Dili",
          appearance: "Görünüm",
          theme_light: "Açık",
          theme_dark: "Koyu",
          stats: "Aktivite İstatistikleri",
          total_msg: "Toplam Mesajlar",
          last_active: "Son Aktivite",
          recent_activity: "Son Aktiviteler",
          no_history: "Henüz kaydedilmiş bir aktivite yok.",
          new_chat: "Yeni Sohbet",
          delete_msg: "Mesajı Sil",
          delete_msg_confirm: "Bu mesajı silmek istediğinizden emin misiniz?",
          data_privacy: "Veri Yönetimi",
          export_chat: "Sohbeti Dışa Aktar",
          danger_zone: "Tehlike Bölgesi",
          delete_all: "Uygulamayı Sıfırla",
          delete_all_confirm: "Tüm verileri silmek istediğinizden emin misiniz?",
          change_avatar: "Profil Resmini Değiştir",
          avatar_men: "Beyler",
          avatar_women: "Bayanlar"
      },
      footer: {
        rights: "Tüm hakları saklıdır",
        developed_by: "Tasarım ve Geliştirme: Mahdi Baghbanpour"
      },
      proposal: {
        title: "MahdiYar: İslami Yapay Zeka Asistanı",
        subtitle: "Otantik ve güvenilir cevaplar için RAG mimarisine dayalı",
        executor: "Proje Yürütücüsü: Mahdi Baghbanpour Boroujeni",
        sec1_title: "1. Yönetici Özeti",
        sec1_text: "'MahdiYar' projesi, dini sorulara doğru, belgeli ve etik cevaplar sağlamak için tasarlanmış bir konuşma yapay zeka sistemidir. Genel LLM'lerin ana zorluğu halüsinasyondur. MahdiYar, RAG mimarisini kullanarak cevapları yalnızca kontrollü İslami kaynaklara dayandırarak bu sorunu çözer.",
        sec2_title: "2. Giriş ve Sorun Tanımı",
        sec2_text: "Dijital çağda insanlar cevapları çevrimiçi arıyor. Genel sohbet robotları, hassas dini alanlarda yanlış bilgi vermeye meyillidir.",
        sec2_problem_label: "Ana Sorun:",
        sec2_problem_text: "Otantik İslami kaynaklara dayalı dini soruları cevaplamak için güvenilir, belgeli ve etik bir yapay zeka aracının eksikliği.",
        sec3_title: "3. Proje Hedefleri",
        sec3_main_goal: "Ana Hedef: Kaynaklı cevaplar sağlayan İslami bir yapay zeka asistanı olan 'MahdiYar'ı geliştirmek.",
        sec3_sub_goals: "Alt hedefler:",
        sec3_list1: "İslami metinlerden vektörel bir Bilgi Tabanı oluşturmak.",
        sec3_list2: "RAG mimarisini uygulamak.",
        sec3_list3: "Alıntı yoluyla doğruluğu sağlamak.",
        sec3_list4: "Basit ve erişilebilir bir arayüz sağlamak.",
        sec3_list5: "Teknoloji yoluyla İslami kültürü teşvik etmek.",
        sec5_title: "5. Metodoloji ve Mimari",
        sec5_text: "Proje, Geri Getirme-Artırılmış Üretim (RAG) temelinde uygulanmaktadır.",
        sec5_diagram_label: "Sistem İş Akışı Diyagramı",
        sec5_step1: "Kullanıcı Sorgusu",
        sec5_step2: "Anlamsal Arama",
        sec5_step3: "Geri Getirme",
        sec5_step4: "LLM Üretimi",
        sec5_step5: "Alıntılı Cevap",
        sec5_label_kb: "İslami Bilgi Tabanı",
        sec5_label_web: "Web Araması (Canlı)",
        sec5_label_rag: "RAG İşleme Motoru"
      }
    }
  },
  de: {
    mahdiyar: {
      app: {
        title: "MahdiYar",
        subtitle: "Intelligenter religiöser Berater",
        tagline: "Ihre islamischen Fragen beantwortet"
      },
      nav: {
        chat: "Chat",
        proposal: "Über das Projekt",
        profile: "Profil"
      },
      chat: {
        placeholder: "Stellen Sie Ihre Frage...",
        search_placeholder: "Gespräch durchsuchen...",
        no_results: "Keine Ergebnisse gefunden",
        send: "Senden",
        listening: "Zuhören...",
        processing: "Audio wird verarbeitet...",
        thinking: "Tiefes Nachdenken...",
        writing: "Schreiben...",
        mic_error: "Mikrofonzugriff verweigert."
      },
      messages: {
        welcome: "Friede sei mit Ihnen. Ich bin MahdiYar, Ihr intelligenter Assistent. Stellen Sie Fragen zu islamischen Lehren, Urteilen oder Geschichte, und ich werde unter Verwendung authentischer Quellen antworten.",
        error_generic: "Ein Fehler ist aufgetreten",
        error_network: "Leider ist ein Verbindungsfehler aufgetreten. Bitte überprüfen Sie Ihre Internetverbindung.",
        sources: "Verwendete Quellen:",
        transcription_failed: "Audio-Transkription fehlgeschlagen."
      },
      actions: {
        start: "Gespräch beginnen",
        clear: "Verlauf löschen",
        clear_confirm: "Sind Sie sicher, dass Sie den Chatverlauf löschen möchten?",
        copy: "Kopieren",
        copied: "Kopiert",
        share: "Teilen",
        share_title: "MahdiYar Antwort",
        read_aloud: "Vorlesen",
        live_chat: "Live-Chat"
      },
      settings: {
        title: "Audio-Einstellungen",
        voice: "Stimme wählen",
        voice_tooltip: "Klicken, um diese Stimme zu wählen",
        speed: "Wiedergabegeschwindigkeit",
        speed_tooltip: "Sprechgeschwindigkeit anpassen",
        reset: "Standard zurücksetzen",
        confirm_reset: "Sind Sie sicher?",
        close: "Schließen",
        voice_names: {
          Kore: "Hannah",
          Puck: "Lukas",
          Charon: "Max",
          Fenrir: "Leon",
          Zephyr: "Sophie"
        }
      },
      modes: {
        research: "Forschung (Genau + Quellen)",
        deep: "Tiefes Denken (Komplex)",
        fast: "Schnell (Keine Quellen)"
      },
      live: {
        connecting: "Verbinden...",
        connected: "Live-Chat mit MahdiYar",
        listening: "Zuhören... Bitte sprechen Sie.",
        muted: "Mikrofon stummgeschaltet",
        wait: "Bitte warten",
        error: "Verbindungsfehler",
        back: "Zurück"
      },
      profile: {
          title: "Benutzerprofil",
          guest: "Gastbenutzer",
          joined: "Beigetreten",
          personal_info: "Persönliche Informationen",
          name_label: "Anzeigename",
          name_placeholder: "Geben Sie Ihren Namen ein",
          save: "Speichern",
          preferences: "Allgemeine Einstellungen",
          language: "App-Sprache",
          appearance: "Aussehen",
          theme_light: "Hell",
          theme_dark: "Dunkel",
          stats: "Aktivitätsstatistiken",
          total_msg: "Gesamtnachrichten",
          last_active: "Zuletzt aktiv",
          recent_activity: "Letzte Aktivität",
          no_history: "Noch keine Aktivität aufgezeichnet.",
          new_chat: "Neuer Chat",
          delete_msg: "Nachricht löschen",
          delete_msg_confirm: "Sind Sie sicher, dass Sie diese Nachricht löschen möchten?",
          data_privacy: "Datenmanagement",
          export_chat: "Chat exportieren",
          danger_zone: "Gefahrenzone",
          delete_all: "App zurücksetzen",
          delete_all_confirm: "Sind Sie sicher, dass Sie alle Daten löschen möchten?",
          change_avatar: "Profilbild ändern",
          avatar_men: "Herren",
          avatar_women: "Damen"
      },
      footer: {
        rights: "Alle Rechte vorbehalten",
        developed_by: "Design und Entwicklung von Mahdi Baghbanpour"
      },
      proposal: {
        title: "MahdiYar: Islamischer KI-Assistent",
        subtitle: "Basierend auf der RAG-Architektur für authentische und zuverlässige Antworten",
        executor: "Projektleiter: Mahdi Baghbanpour Boroujeni",
        sec1_title: "1. Zusammenfassung",
        sec1_text: "Das Projekt 'MahdiYar' ist ein KI-Dialogsystem, das entwickelt wurde, um genaue, dokumentierte und ethische Antworten auf religiöse Fragen zu geben. Die Hauptherausforderung allgemeiner LLMs ist Halluzination. MahdiYar löst dies mit der RAG-Architektur und stützt Antworten ausschließlich auf kontrollierte islamische Quellen.",
        sec2_title: "2. Einführung & Problemstellung",
        sec2_text: "Im digitalen Zeitalter suchen Menschen online nach Antworten. Allgemeine Chatbots neigen dazu, in sensiblen religiösen Bereichen falsche Informationen zu liefern.",
        sec2_problem_label: "Hauptproblem:",
        sec2_problem_text: "Mangel an einem zuverlässigen, dokumentierten und ethischen KI-Tool zur Beantwortung religiöser Fragen auf der Grundlage authentischer islamischer Quellen.",
        sec3_title: "3. Projektziele",
        sec3_main_goal: "Hauptziel: Entwicklung von 'MahdiYar', einem islamischen KI-Assistenten, der zitierte Antworten liefert.",
        sec3_sub_goals: "Teilziele:",
        sec3_list1: "Erstellung einer vektorisierten Wissensdatenbank islamischer Texte.",
        sec3_list2: "Implementierung der RAG-Architektur.",
        sec3_list3: "Sicherstellung der Genauigkeit durch Zitate.",
        sec3_list4: "Bereitstellung einer einfachen, zugänglichen Benutzeroberfläche.",
        sec3_list5: "Förderung der islamischen Kultur durch Technologie.",
        sec5_title: "5. Methodik & Architektur",
        sec5_text: "Das Projekt wird auf Basis von Retrieval-Augmented Generation (RAG).",
        sec5_diagram_label: "System-Workflow-Diagramm",
        sec5_step1: "Benutzeranfrage",
        sec5_step2: "Semantische Suche",
        sec5_step3: "Abruf",
        sec5_step4: "LLM-Generierung",
        sec5_step5: "Zitierte Antwort",
        sec5_label_kb: "Islamische Wissensdatenbank",
        sec5_label_web: "Websuche (Live)",
        sec5_label_rag: "RAG-Verarbeitungs-Engine"
      }
    }
  },
  fr: {
    mahdiyar: {
      app: {
        title: "MahdiYar",
        subtitle: "Conseiller religieux intelligent",
        tagline: "Vos questions islamiques répondues"
      },
      nav: {
        chat: "Discussion",
        proposal: "À propos du projet",
        profile: "Profil"
      },
      chat: {
        placeholder: "Posez votre question...",
        search_placeholder: "Rechercher dans la conversation...",
        no_results: "Aucun résultat trouvé",
        send: "Envoyer",
        listening: "Écoute...",
        processing: "Traitement audio...",
        thinking: "Réflexion approfondie...",
        writing: "Écriture...",
        mic_error: "Accès au microphone refusé."
      },
      messages: {
        welcome: "Que la paix soit sur vous. Je suis MahdiYar, votre assistant intelligent. Posez n'importe quelle question concernant les enseignements islamiques, les règles ou l'histoire, et je répondrai en utilisant des sources authentiques.",
        error_generic: "Une erreur s'est produite",
        error_network: "Malheureusement, une erreur de connexion s'est produite. Veuillez vérifier votre connexion Internet.",
        sources: "Sources utilisées :",
        transcription_failed: "La transcription audio a échoué."
      },
      actions: {
        start: "Commencer la discussion",
        clear: "Effacer l'historique",
        clear_confirm: "Êtes-vous sûr de vouloir effacer l'historique de discussion ?",
        copy: "Copier",
        copied: "Copié",
        share: "Partager",
        share_title: "Réponse de MahdiYar",
        read_aloud: "Lire à voix haute",
        live_chat: "Chat en direct"
      },
      settings: {
        title: "Paramètres audio",
        voice: "Sélectionner la voix",
        voice_tooltip: "Cliquez pour sélectionner cette voix",
        speed: "Vitesse de lecture",
        speed_tooltip: "Ajuster la vitesse de lecture",
        reset: "Rétablir par défaut",
        confirm_reset: "Êtes-vous sûr ?",
        close: "Fermer",
        voice_names: {
          Kore: "Marie",
          Puck: "Pierre",
          Charon: "Louis",
          Fenrir: "Thomas",
          Zephyr: "Camille"
        }
      },
      modes: {
        research: "Recherche (Précis + Sources)",
        deep: "Réflexion (Complexe)",
        fast: "Rapide (Sans sources)"
      },
      live: {
        connecting: "Connexion...",
        connected: "Chat en direct avec MahdiYar",
        listening: "Écoute... Veuillez parler.",
        muted: "Microphone coupé",
        wait: "Veuillez patienter",
        error: "Erreur de connexion",
        back: "Retour"
      },
      profile: {
          title: "Profil utilisateur",
          guest: "Utilisateur invité",
          joined: "Rejoint le",
          personal_info: "Informations personnelles",
          name_label: "Nom d'affichage",
          name_placeholder: "Entrez votre nom",
          save: "Enregistrer",
          preferences: "Préférences générales",
          language: "Langue de l'application",
          appearance: "Apparence",
          theme_light: "Clair",
          theme_dark: "Sombre",
          stats: "Statistiques d'activité",
          total_msg: "Total des messages",
          last_active: "Dernière activité",
          recent_activity: "Activité récente",
          no_history: "Aucune activité enregistrée pour le moment.",
          new_chat: "Nouveau chat",
          delete_msg: "Supprimer le message",
          delete_msg_confirm: "Êtes-vous sûr de vouloir supprimer ce message ?",
          data_privacy: "Gestion des données",
          export_chat: "Exporter le chat",
          danger_zone: "Zone de danger",
          delete_all: "Réinitialiser l'application",
          delete_all_confirm: "Êtes-vous sûr de vouloir supprimer toutes les données ?",
          change_avatar: "Changer la photo de profil",
          avatar_men: "Hommes",
          avatar_women: "Femmes"
      },
      footer: {
        rights: "Tous droits réservés",
        developed_by: "Conçu et développé par Mahdi Baghbanpour"
      },
      proposal: {
        title: "MahdiYar : Assistant IA Islamique",
        subtitle: "Basé sur l'architecture RAG pour des réponses authentiques et fiables",
        executor: "Chef de projet : Mahdi Baghbanpour Boroujeni",
        sec1_title: "1. Résumé exécutif",
        sec1_text: "Le projet 'MahdiYar' est un système d'IA conversationnelle conçu pour fournir des réponses précises, documentées et éthiques aux questions religieuses. Le principal défi des LLM généraux est l'hallucination. MahdiYar résout ce problème en utilisant l'architecture RAG, basant les réponses uniquement sur des sources islamiques contrôlées.",
        sec2_title: "2. Introduction et énoncé du problème",
        sec2_text: "À l'ère numérique, les gens cherchent des réponses en ligne. Les chatbots généraux sont enclins à fournir des informations incorrectes dans les domaines religieux sensibles.",
        sec2_problem_label: "Problème principal :",
        sec2_problem_text: "Manque d'un outil d'IA fiable, documenté et éthique pour répondre aux questions religieuses basées sur des sources islamiques authentiques.",
        sec3_title: "3. Objectifs du projet",
        sec3_main_goal: "Objectif principal : Développer 'MahdiYar', un assistant IA islamique fournissant des réponses citées.",
        sec3_sub_goals: "Sous-objectifs :",
        sec3_list1: "Création d'une base de connaissances vectorisée de textes islamiques.",
        sec3_list2: "Mise en œuvre de l'architecture RAG.",
        sec3_list3: "Garantir l'exactitude via la citation.",
        sec3_list4: "Fournir une interface utilisateur simple et accessible.",
        sec3_list5: "Promouvoir la culture islamique via la technologie.",
        sec5_title: "5. Méthodologie et architecture",
        sec5_text: "Le projet est mis en œuvre sur la base de la génération augmentée par récupération (RAG).",
        sec5_diagram_label: "Diagramme de flux de travail du système",
        sec5_step1: "Requête utilisateur",
        sec5_step2: "Recherche sémantique",
        sec5_step3: "Récupération",
        sec5_step4: "Génération LLM",
        sec5_step5: "Réponse citée",
        sec5_label_kb: "Base de connaissances islamique",
        sec5_label_web: "Recherche Web (En direct)",
        sec5_label_rag: "Moteur de traitement RAG"
      }
    }
  },
  es: {
    mahdiyar: {
      app: {
        title: "MahdiYar",
        subtitle: "Asesor Religioso Inteligente",
        tagline: "Tus preguntas islámicas respondidas"
      },
      nav: {
        chat: "Chat",
        proposal: "Sobre el Proyecto",
        profile: "Perfil"
      },
      chat: {
        placeholder: "Haz tu pregunta...",
        search_placeholder: "Buscar en la conversación...",
        no_results: "No se encontraron resultados",
        send: "Enviar",
        listening: "Escuchando...",
        processing: "Procesando audio...",
        thinking: "Pensando profundamente...",
        writing: "Escribiendo...",
        mic_error: "Acceso al micrófono denegado."
      },
      messages: {
        welcome: "La paz sea contigo. Soy MahdiYar, tu asistente inteligente. Haz cualquier pregunta sobre enseñanzas islámicas, normas o historia, y responderé utilizando fuentes auténticas.",
        error_generic: "Ocurrió un error",
        error_network: "Desafortunadamente, ocurrió un error de conexión. Por favor verifica tu conexión a internet.",
        sources: "Fuentes utilizadas:",
        transcription_failed: "Falló la transcripción de audio."
      },
      actions: {
        start: "Iniciar conversación",
        clear: "Borrar historial",
        clear_confirm: "¿Estás seguro de que quieres borrar el historial de chat?",
        copy: "Copiar",
        copied: "Copiado",
        share: "Compartir",
        share_title: "Respuesta de MahdiYar",
        read_aloud: "Leer en voz alta",
        live_chat: "Chat en vivo"
      },
      settings: {
        title: "Ajustes de audio",
        voice: "Seleccionar voz",
        voice_tooltip: "Haz clic para seleccionar esta voz",
        speed: "Velocidad de reproducción",
        speed_tooltip: "Ajustar la velocidad del habla",
        reset: "Restablecer predeterminado",
        confirm_reset: "¿Estás seguro?",
        close: "Cerrar",
        voice_names: {
          Kore: "María",
          Puck: "Juan",
          Charon: "Carlos",
          Fenrir: "Luis",
          Zephyr: "Ana"
        }
      },
      modes: {
        research: "Investigación (Preciso + Fuentes)",
        deep: "Pensamiento Profundo (Complejo)",
        fast: "Rápido (Sin fuentes)"
      },
      live: {
        connecting: "Conectando...",
        connected: "Chat en vivo con MahdiYar",
        listening: "Escuchando... Por favor habla.",
        muted: "Micrófono silenciado",
        wait: "Por favor espera",
        error: "Error de conexión",
        back: "Volver"
      },
      profile: {
          title: "Perfil de usuario",
          guest: "Usuario invitado",
          joined: "Se unió",
          personal_info: "Información personal",
          name_label: "Nombre para mostrar",
          name_placeholder: "Ingresa tu nombre",
          save: "Guardar",
          preferences: "Preferencias generales",
          language: "Idioma de la aplicación",
          appearance: "Apariencia",
          theme_light: "Claro",
          theme_dark: "Oscuro",
          stats: "Estadísticas de actividad",
          total_msg: "Mensajes totales",
          last_active: "Última actividad",
          recent_activity: "Actividad reciente",
          no_history: "No se ha registrado actividad todavía.",
          new_chat: "Nuevo chat",
          delete_msg: "Eliminar mensaje",
          delete_msg_confirm: "¿Estás seguro de que quieres eliminar este mensaje?",
          data_privacy: "Gestión de datos",
          export_chat: "Exportar chat",
          danger_zone: "Zona de peligro",
          delete_all: "Restablecer aplicación",
          delete_all_confirm: "¿Está seguro de que desea eliminar todos los datos?",
          change_avatar: "Cambiar foto de perfil",
          avatar_men: "Caballeros",
          avatar_women: "Damas"
      },
      footer: {
        rights: "Todos los derechos reservados",
        developed_by: "Diseñado y desarrollado por Mahdi Baghbanpour"
      },
      proposal: {
        title: "MahdiYar: Asistente de IA Islámico",
        subtitle: "Basado en arquitectura RAG para respuestas auténticas y confiables",
        executor: "Ejecutor del Proyecto: Mahdi Baghbanpour Boroujeni",
        sec1_title: "1. Resumen Ejecutivo",
        sec1_text: "El proyecto 'MahdiYar' es un sistema de IA conversacional diseñado para proporcionar respuestas precisas, documentadas y éticas a preguntas religiosas. El principal desafío de los LLM generales es la alucinación. MahdiYar resuelve esto utilizando la arquitectura RAG, basando las respuestas únicamente en fuentes islámicas controladas.",
        sec2_title: "2. Introducción y Planteamiento del Problema",
        sec2_text: "En la era digital, la gente busca respuestas en línea. Los chatbots generales son propensos a proporcionar información incorrecta en áreas religiosas sensibles.",
        sec2_problem_label: "Problema Principal:",
        sec2_problem_text: "Falta de una herramienta de IA confiable, documentada y ética para responder preguntas religiosas basadas en fuentes islámicas auténticas.",
        sec3_title: "3. Objetivos del Proyecto",
        sec3_main_goal: "Objetivo Principal: Desarrollar 'MahdiYar', un asistente de IA islámico que proporcione respuestas citadas.",
        sec3_sub_goals: "Sub-objetivos:",
        sec3_list1: "Crear una Base de Conocimiento vectorizada de textos islámicos.",
        sec3_list2: "Implementar arquitectura RAG.",
        sec3_list3: "Asegurar la precisión mediante citas.",
        sec3_list4: "Proporcionar una interfaz de usuario simple y accesible.",
        sec3_list5: "Promover la cultura islámica a través de la tecnología.",
        sec5_title: "5. Metodología y Arquitectura",
        sec5_text: "El proyecto se implementa basado en Generación Aumentata por Recuperación (RAG).",
        sec5_diagram_label: "Diagrama de Flujo de Trabajo del Sistema",
        sec5_step1: "Consulta del Usuario",
        sec5_step2: "Búsqueda Semántica",
        sec5_step3: "Recuperación",
        sec5_step4: "Generación LLM",
        sec5_step5: "Respuesta Citada",
        sec5_label_kb: "Base de Conocimiento Islámica",
        sec5_label_web: "Búsqueda Web (En vivo)",
        sec5_label_rag: "Motor de Procesamiento RAG"
      }
    }
  },
  ru: {
    mahdiyar: {
      app: {
        title: "МахдиЯр",
        subtitle: "Умный религиозный советник",
        tagline: "Ответы на ваши исламские вопросы"
      },
      nav: {
        chat: "Чат",
        proposal: "О проекте",
        profile: "Профиль"
      },
      chat: {
        placeholder: "Задайте свой вопрос...",
        search_placeholder: "Поиск в беседе...",
        no_results: "Результатов не найдено",
        send: "Отправить",
        listening: "Слушаю...",
        processing: "Обработка аудио...",
        thinking: "Глубокое размышление...",
        writing: "Печатает...",
        mic_error: "Доступ к микрофону запрещен."
      },
      messages: {
        welcome: "Мир вам. Я МахдиЯр, ваш умный помощник. Задавайте любые вопросы об исламских учениях, правилах или истории, и я отвечу, используя достоверные источники.",
        error_generic: "Произошла ошибка",
        error_network: "К сожалению, произошла ошибка подключения. Пожалуйста, проверьте подключение к Интернету.",
        sources: "Использованные источники:",
        transcription_failed: "Ошибка транскрипции аудио."
      },
      actions: {
        start: "Начать беседу",
        clear: "Очистить историю",
        clear_confirm: "Вы уверены, что хотите очистить историю чата?",
        copy: "Копировать",
        copied: "Скопировано",
        share: "Поделиться",
        share_title: "Ответ МахдиЯра",
        read_aloud: "Читать вслух",
        live_chat: "Живой чат"
      },
      settings: {
        title: "Настройки звука",
        voice: "Выбрать голос",
        voice_tooltip: "Нажмите, чтобы выбрать этот голос",
        speed: "Скорость воспроизведения",
        speed_tooltip: "Регулировка скорости речи",
        reset: "Сброс по умолчанию",
        confirm_reset: "Вы уверены?",
        close: "Закрыть",
        voice_names: {
          Kore: "Анна",
          Puck: "Иван",
          Charon: "Дмитрий",
          Fenrir: "Алексей",
          Zephyr: "Мария"
        }
      },
      modes: {
        research: "Исследование (Точно + Источники)",
        deep: "Глубокое мышление (Сложное)",
        fast: "Быстро (Без источников)"
      },
      live: {
        connecting: "Подключение...",
        connected: "Живой чат с МахдиЯром",
        listening: "Слушаю... Пожалуйста, говорите.",
        muted: "Микрофон выключен",
        wait: "Пожалуйста, подождите",
        error: "Ошибка подключения",
        back: "Назад"
      },
      profile: {
          title: "Профиль пользователя",
          guest: "Гость",
          joined: "Присоединился",
          personal_info: "Личная информация",
          name_label: "Отображаемое имя",
          name_placeholder: "Введите ваше имя",
          save: "Сохранить",
          preferences: "Общие настройки",
          language: "Язык приложения",
          appearance: "Внешний вид",
          theme_light: "Светлый",
          theme_dark: "Темный",
          stats: "Статистика активности",
          total_msg: "Всего сообщений",
          last_active: "Последняя активность",
          recent_activity: "Недавняя активность",
          no_history: "Активность пока не зарегистрирована.",
          new_chat: "Новый чат",
          delete_msg: "Удалить сообщение",
          delete_msg_confirm: "Вы уверены, что хотите удалить это сообщение?",
          data_privacy: "Управление данными",
          export_chat: "Экспорт чата",
          danger_zone: "Опасная зона",
          delete_all: "Сброс приложения",
          delete_all_confirm: "Вы уверены, что хотите удалить все данные?",
          change_avatar: "Изменить аватар",
          avatar_men: "Мужчины",
          avatar_women: "Женщины"
      },
      footer: {
        rights: "Все права защищены",
        developed_by: "Дизайн и разработка: Махди Багбанпур"
      },
      proposal: {
        title: "МахдиЯр: Исламский ИИ-помощник",
        subtitle: "На основе архитектуры RAG для достоверных и надежных ответов",
        executor: "Исполнитель проекта: Махди Багбанпур Боруджени",
        sec1_title: "1. Резюме",
        sec1_text: "Проект «МахдиЯр» — это разговорная система ИИ, разработанная для предоставления точных, документированных и этичных ответов на религиозные вопросы. Основная проблема общих LLM — галлюцинации. МахдиЯр решает эту проблему, используя архитектуру RAG, основывая ответы исключительно на контролируемых исламских источниках.",
        sec2_title: "2. Введение и постановка проблемы",
        sec2_text: "В цифровую эпоху люди ищут ответы в Интернете. Общие чат-боты склонны предоставлять неверную информацию в чувствительных религиозных областях.",
        sec2_problem_label: "Основная проблема:",
        sec2_problem_text: "Отсутствие надежного, документированного и этичного инструмента ИИ для ответов на религиозные вопросы на основе достоверных исламских источников.",
        sec3_title: "3. Цели проекта",
        sec3_main_goal: "Основная цель: Разработка «МахдиЯра», исламского ИИ-помощника, предоставляющего цитируемые ответы.",
        sec3_sub_goals: "Подцели:",
        sec3_list1: "Создание векторизованной базы знаний исламских текстов.",
        sec3_list2: "Внедрение архитектуры RAG.",
        sec3_list3: "Обеспечение точности через цитирование.",
        sec3_list4: "Предоставление простого и доступного интерфейса.",
        sec3_list5: "Продвижение исламской культуры через технологии.",
        sec5_title: "5. Методология и архитектура",
        sec5_text: "Проект реализован на основе генерации с дополненной выборкой (RAG).",
        sec5_diagram_label: "Диаграмма рабочего процесса системы",
        sec5_step1: "Запрос пользователя",
        sec5_step2: "Семантический поиск",
        sec5_step3: "Извлечение",
        sec5_step4: "Генерация LLM",
        sec5_step5: "Цитируемый ответ",
        sec5_label_kb: "Исламская база знаний",
        sec5_label_web: "Веб-поиск (Живой)",
        sec5_label_rag: "Движок обработки RAG"
      }
    }
  },
  zh: {
    mahdiyar: {
      app: {
        title: "MahdiYar",
        subtitle: "智能宗教顾问",
        tagline: "回答您的伊斯兰问题"
      },
      nav: {
        chat: "聊天",
        proposal: "关于项目",
        profile: "轮廓"
      },
      chat: {
        placeholder: "提出您的问题...",
        search_placeholder: "搜索对话...",
        no_results: "未找到结果",
        send: "发送",
        listening: "正在聆听...",
        processing: "处理音频...",
        thinking: "深度思考中...",
        writing: "正在输入...",
        mic_error: "麦克风访问被拒绝。"
      },
      messages: {
        welcome: "愿和平降临于你。我是 MahdiYar，您的智能助手。询问任何关于伊斯兰教义、律法或历史的问题，我将使用权威来源回答。",
        error_generic: "发生错误",
        error_network: "遗憾的是，发生了连接错误。请检查您的互联网连接。",
        sources: "使用的来源：",
        transcription_failed: "音频转录失败。"
      },
      actions: {
        start: "开始对话",
        clear: "清除历史",
        clear_confirm: "您确定要清除聊天记录吗？",
        copy: "复制",
        copied: "已复制",
        share: "分享",
        share_title: "MahdiYar 回复",
        read_aloud: "朗读",
        live_chat: "实时聊天"
      },
      settings: {
        title: "音频设置",
        voice: "选择声音",
        voice_tooltip: "点击选择此声音",
        speed: "播放速度",
        speed_tooltip: "调整语音播放速度",
        reset: "重置默认",
        confirm_reset: "您确定吗？",
        close: "关闭",
        voice_names: {
          Kore: "敏 (Min)",
          Puck: "伟 (Wei)",
          Charon: "强 (Qiang)",
          Fenrir: "磊 (Lei)",
          Zephyr: "娜 (Na)"
        }
      },
      modes: {
        research: "研究 (准确 + 来源)",
        deep: "深度思考 (复杂)",
        fast: "快速 (无来源)"
      },
      live: {
        connecting: "正在连接...",
        connected: "与 MahdiYar 实时聊天",
        listening: "正在聆听... 请说话。",
        muted: "麦克风已静音",
        wait: "请稍候",
        error: "连接错误",
        back: "返回"
      },
      profile: {
          title: "用户资料",
          guest: "访客用户",
          joined: "加入时间",
          personal_info: "个人信息",
          name_label: "显示名称",
          name_placeholder: "输入您的姓名",
          save: "保存",
          preferences: "常规首选项",
          language: "应用语言",
          appearance: "外观",
          theme_light: "光",
          theme_dark: "暗",
          stats: "活动统计",
          total_msg: "消息总数",
          last_active: "最后活跃",
          recent_activity: "最近活动",
          no_history: "暂无活动记录。",
          new_chat: "新聊天",
          delete_msg: "删除消息",
          delete_msg_confirm: "您确定要删除此消息吗？",
          data_privacy: "数据管理",
          export_chat: "导出聊天",
          danger_zone: "危险区域",
          delete_all: "重置应用",
          delete_all_confirm: "您确定要删除所有数据吗？",
          change_avatar: "更改头像",
          avatar_men: "先生们",
          avatar_women: "女士们"
      },
      footer: {
        rights: "版权所有",
        developed_by: "设计与开发：Mahdi Baghbanpour"
      },
      proposal: {
        title: "MahdiYar：伊斯兰人工智能助手",
        subtitle: "基于 RAG 架构，提供真实可靠的答案",
        executor: "项目执行人：Mahdi Baghbanpour Boroujeni",
        sec1_title: "1. 执行摘要",
        sec1_text: "‘MahdiYar’项目是一个对话式人工智能系统，旨在为宗教问题提供准确、有据可查且合乎道德的答案。通用 LLM 的主要挑战是幻觉。MahdiYar 利用 RAG 架构解决这一问题，仅根据受控的伊斯兰来源提供答案。",
        sec2_title: "2. 介绍与问题陈述",
        sec2_text: "在数字时代，人们在线寻求答案。通用聊天机器人在敏感的宗教领域容易提供错误信息。",
        sec2_problem_label: "主要问题：",
        sec2_problem_text: "缺乏可靠、有据可查且合乎道德的 AI 工具来根据权威伊斯兰来源回答宗教问题。",
        sec3_title: "3. 项目目标",
        sec3_main_goal: "主要目标：开发‘MahdiYar’，一个提供引用答案的伊斯兰 AI 助手。",
        sec3_sub_goals: "子目标：",
        sec3_list1: "创建伊斯兰文本的矢量化知识库。",
        sec3_list2: "实施 RAG 架构。",
        sec3_list3: "通过引用确保准确性。",
        sec3_list4: "提供简单易用的用户界面。",
        sec3_list5: "通过技术推广伊斯兰文化。",
        sec5_title: "5. 方法论与架构",
        sec5_text: "该项目基于检索增强生成 (RAG) 实施。",
        sec5_diagram_label: "系统工作流图",
        sec5_step1: "用户查询",
        sec5_step2: "语义搜索",
        sec5_step3: "检索",
        sec5_step4: "LLM 生成",
        sec5_step5: "引用回答",
        sec5_label_kb: "伊斯兰知识库",
        sec5_label_web: "网络搜索 (实时)",
        sec5_label_rag: "RAG 处理引擎"
      }
    }
  },
  it: {
    mahdiyar: {
      app: {
        title: "MahdiYar",
        subtitle: "Consulente religioso intelligente",
        tagline: "Risposte alle tue domande islamiche"
      },
      nav: {
        chat: "Chat",
        proposal: "Sul progetto",
        profile: "Profilo"
      },
      chat: {
        placeholder: "Fai la tua domanda...",
        search_placeholder: "Cerca nella conversazione...",
        no_results: "Nessun risultato trovato",
        send: "Invia",
        listening: "Ascolto...",
        processing: "Elaborazione audio...",
        thinking: "Pensiero profondo...",
        writing: "Scrivendo...",
        mic_error: "Accesso al microfono negato."
      },
      messages: {
        welcome: "La pace sia con te. Sono MahdiYar, il tuo assistente intelligente. Fai qualsiasi domanda su insegnamenti islamici, regole o storia, e risponderò utilizzando fonti autentiche.",
        error_generic: "Si è verificato un errore",
        error_network: "Sfortunatamente, si è verificato un errore di connessione. Controlla la tua connessione internet.",
        sources: "Fonti utilizzate:",
        transcription_failed: "Trascrizione audio fallita."
      },
      actions: {
        start: "Inizia conversazione",
        clear: "Cancella cronologia",
        clear_confirm: "Sei sicuro di voler cancellare la cronologia della chat?",
        copy: "Copia",
        copied: "Copiato",
        share: "Condividi",
        share_title: "Risposta di MahdiYar",
        read_aloud: "Leggi ad alta voce",
        live_chat: "Chat dal vivo"
      },
      settings: {
        title: "Impostazioni audio",
        voice: "Seleziona voce",
        voice_tooltip: "Clicca per selezionare questa voce",
        speed: "Velocità di riproduzione",
        speed_tooltip: "Regola la velocità del parlato",
        reset: "Ripristina predefinito",
        confirm_reset: "Sei sicuro?",
        close: "Chiudi",
        voice_names: {
          Kore: "Maria",
          Puck: "Marco",
          Charon: "Luigi",
          Fenrir: "Paolo",
          Zephyr: "Sofia"
        }
      },
      modes: {
        research: "Ricerca (Accurato + Fonti)",
        deep: "Pensiero Profondo (Complesso)",
        fast: "Veloce (Senza fonti)"
      },
      live: {
        connecting: "Connessione...",
        connected: "Chat dal vivo con MahdiYar",
        listening: "Ascolto... Per favore parla.",
        muted: "Microfono disattivato",
        wait: "Attendere prego",
        error: "Errore di connessione",
        back: "Indietro"
      },
      profile: {
          title: "Profilo Utente",
          guest: "Utente Ospite",
          joined: "Iscritto",
          personal_info: "Informazioni Personali",
          name_label: "Nome visualizzato",
          name_placeholder: "Inserisci il tuo nome",
          save: "Salva",
          preferences: "Preferenze Generali",
          language: "Lingua App",
          appearance: "Aspetto",
          theme_light: "Chiaro",
          theme_dark: "Scuro",
          stats: "Statistiche Attività",
          total_msg: "Messaggi Totali",
          last_active: "Ultima Attività",
          recent_activity: "Attività Recente",
          no_history: "Nessuna attività registrata ancora.",
          new_chat: "Nuova chat",
          delete_msg: "Elimina messaggio",
          delete_msg_confirm: "Sei sicuro di voler eliminare questo messaggio?",
          data_privacy: "Gestione Dati",
          export_chat: "Esporta Chat",
          danger_zone: "Zona Pericolosa",
          delete_all: "Ripristina App",
          delete_all_confirm: "Sei sicuro di voler eliminare tutti i dati?",
          change_avatar: "Cambia immagine del profilo",
          avatar_men: "Signori",
          avatar_women: "Signore"
      },
      footer: {
        rights: "Tutti i diritti riservati",
        developed_by: "Progettato e sviluppato da Mahdi Baghbanpour"
      },
      proposal: {
        title: "MahdiYar: Assistente AI Islamico",
        subtitle: "Basato sull'architettura RAG per risposte autentiche e affidabili",
        executor: "Esecutore del progetto: Mahdi Baghbanpour Boroujeni",
        sec1_title: "1. Riepilogo esecutivo",
        sec1_text: "Il progetto 'MahdiYar' è un sistema di intelligenza artificiale conversazionale progettato per fornire risposte precise, documentate ed etiche a domande religiose. La sfida principale degli LLM generali è l'allucinazione. MahdiYar risolve questo problema utilizzando l'architettura RAG, basando le risposte esclusivamente su fonti islamiche controllate.",
        sec2_title: "2. Introduzione e dichiarazione del problema",
        sec2_text: "Nell'era digitale, le persone cercano risposte online. I chatbot generali sono inclini a fornire informazioni errate in aree religiose sensibili.",
        sec2_problem_label: "Problema principale:",
        sec2_problem_text: "Mancanza di uno strumento di intelligenza artificiale affidabile, documentato ed etico per rispondere a domande religiose basate su fonti islamiche autentiche.",
        sec3_title: "3. Obiettivi del progetto",
        sec3_main_goal: "Obiettivo principale: Sviluppare 'MahdiYar', un assistente AI islamico che fornisce risposte citate.",
        sec3_sub_goals: "Sotto-obiettivi:",
        sec3_list1: "Creazione di una Knowledge Base vettorizzata di testi islamici.",
        sec3_list2: "Implementazione dell'architettura RAG.",
        sec3_list3: "Garantire l'accuratezza tramite citazione.",
        sec3_list4: "Fornire un'interfaccia utente semplice e accessibile.",
        sec3_list5: "Promuovere la cultura islamica attraverso la tecnologia.",
        sec5_title: "5. Metodologia e architettura",
        sec5_text: "Il progetto è implementato sulla base della Generazione Aumentata dal Recupero (RAG).",
        sec5_diagram_label: "Diagrama del flusso di lavoro del sistema",
        sec5_step1: "Query utente",
        sec5_step2: "Ricerca semantica",
        sec5_step3: "Recupero",
        sec5_step4: "Generazione LLM",
        sec5_step5: "Risposta citata",
        sec5_label_kb: "Knowledge Base Islamica",
        sec5_label_web: "Ricerca Web (Dal vivo)",
        sec5_label_rag: "Motore di elaborazione RAG"
      }
    }
  }
};
