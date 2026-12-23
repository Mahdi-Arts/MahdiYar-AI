
export const translations: Record<string, unknown> = {
  fa: {
    mahdiyar: {
      app: {
        title: "مَهدی‌یار",
        subtitle: "دستیار متنی مهدی‌آرتس",
        tagline: "راهنمای عمومی و مشاور پروژه"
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
        welcome: "سلام علیکم و رحمة الله. اتصال پاسخ‌گوی هوشمند مَهدی‌یار هنوز پیکربندی نشده است و محتوایی به مدل ارسال نمی‌شود. برای آشنایی، از زبانهٔ پیش‌نمایشِ ساختگی استفاده کنید.",
        error_generic: "خطایی رخ داد",
        error_network: "متاسفانه در برقراری ارتباط خطایی رخ داد. لطفاً اتصال اینترنت خود را بررسی کنید.",
        ai_unavailable: "سرویس هوش مصنوعی هنوز از طریق سرور امن پیکربندی نشده است؛ هیچ محتوایی ارسال نشد.",
        provider_rate_limited: "سرویس فعلاً درخواست‌های زیادی دریافت کرده است. کمی بعد دوباره تلاش کنید.",
        provider_timeout: "پاسخ سرویس بیش از حد طول کشید. متن شما در کادر نوشتن باقی مانده و می‌توانید بعداً دوباره تلاش کنید.",
        provider_invalid_response: "سرویس پاسخ قابل‌خواندن برنگرداند. متن شما باقی مانده است؛ کمی بعد دوباره تلاش کنید.",
        request_cancelled: "درخواست متوقف شد. متن شما در کادر نوشتن باقی مانده است.",
        provider_unavailable: "سرویس موقتاً پاسخ نداد. متن شما در کادر نوشتن باقی مانده؛ کمی بعد دوباره تلاش کنید.",
        diagnostic_id: "شناسهٔ پیگیری",
        sources: "منابع مورد استفاده:",
        sources_unavailable: "برای این پرسش هنوز منبع دینیِ بررسی‌شده و تأییدشده‌ای در دسترس نیست؛ بنابراین پاسخی ساخته یا حدس زده نشد.",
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
        live_chat: "گفتگوی زنده",
        cancel: "لغو درخواست"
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
        label: "حالت گفت‌وگو",
        research: "پژوهشی (دقیق + منابع)",
        deep: "تفکر عمیق (پیچیده)",
        fast: "گفت‌وگوی عمومی (بدون منبع)",
        project: "مشاور پروژه",
        product: "راهنمای محصولات با ارجاع",
        religious: "پرسش دینی (تا آماده‌شدن منابع، غیرفعال)"
      },
      live: {
        connecting: "در حال اتصال...",
        connected: "مکالمه زنده با مَهدی‌یار",
        listening: "در حال گوش دادن... صحبت کنید.",
        muted: "میکروفون خاموش است",
        wait: "لطفاً صبر کنید",
        error: "خطا در اتصال",
        unavailable: "سرویس هوش مصنوعی امن هنوز پیکربندی نشده است. میکروفون فعال یا صدایی ارسال نشد.",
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
          delete_all_confirm: "آیا از حذف تمام اطلاعات، تنظیمات و تاریخچه اطمینان دارید؟ این عملیات غیرقابل بازگشت است."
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
        subtitle: "MahdiArts text assistant",
        tagline: "General guidance and project planning"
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
        welcome: "The MahdiYar AI response service is not configured yet, and no content is sent to a model. Use the synthetic Preview tab to explore the interface.",
        error_generic: "An error occurred",
        error_network: "Unfortunately, a connection error occurred. Please check your internet connection.",
        ai_unavailable: "The AI service is not configured through a secure server yet; no content was sent.",
        provider_rate_limited: "The service is receiving too many requests right now. Please try again shortly.",
        provider_timeout: "The service took too long to respond. Your text remains in the input so you can retry later.",
        provider_invalid_response: "The service returned an unreadable response. Your text remains available; please try again shortly.",
        request_cancelled: "The request was stopped. Your text remains in the input.",
        provider_unavailable: "The service did not respond. Your text remains in the input; please try again shortly.",
        diagnostic_id: "Reference ID",
        sources: "Sources used:",
        sources_unavailable: "No reviewed and approved religious source is available for this question, so no answer was generated.",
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
        live_chat: "Live Chat",
        cancel: "Cancel request"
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
        label: "Chat mode",
        research: "Research (Accurate + Sources)",
        deep: "Deep Think (Complex)",
        fast: "General chat (No sources)",
        project: "Project consultant",
        product: "Product guide with links",
        religious: "Religious questions (unavailable until sources are reviewed)"
      },
      live: {
        connecting: "Connecting...",
        connected: "Live Chat with MahdiYar",
        listening: "Listening... Please speak.",
        muted: "Microphone is muted",
        wait: "Please wait",
        error: "Connection Error",
        unavailable: "Secure AI service is not configured yet. No microphone or audio was used.",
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
          delete_all_confirm: "Are you sure you want to delete all data, settings, and history? This cannot be undone."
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
  }
};
