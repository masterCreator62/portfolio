(() => {
  "use strict";

  const HERO_FPS = 30;

  const I18N = {
    en: {
      pageTitle: "Sergey Korzhakov — Senior Video Editor & AI Video Director",
      skipLink: "Skip to content",
      brandName: "Sergey Korzhakov",
      brandRole: "Senior Video Editor & AI Video Director",
      navWork: "Work",
      navControl: "Before / After",
      navPipelines: "Pipelines",
      navAbout: "About",
      navCooperation: "Cooperation",
      navContact: "Contact",
      availabilityStatus: "Available for immediate start · Minsk (UTC+3) · Direct reply < 2h",
      heroTitle: "Sergey Korzhakov",
      heroLead:
        "Senior Video Editor & AI Video Director. 3D-controlled visuals, commercial cuts, and automated production pipelines built for tight deadlines.",
      ctaShowreel: "Watch Full Showreel (39s)",
      ctaCv: "Download CV (PDF)",
      heroPause: "❚❚ Pause",
      heroPlay: "▶ Play",
      heroPauseAria: "Pause background loop",
      heroPlayAria: "Play background loop",
      workTitle: "Selected Work",
      workSub:
        "Hover featured cuts on desktop for a silent preview, or tap any project to play the full master with breakdown.",
      extraTitle: "Additional Commercial Formats",
      controlTitle: "Engineering & Control",
      controlSub:
        "Drag the divider to inspect how 3D rigs, camera tracking, and Blender 5.3 blocking govern every AI pass.",
      pipelinesTitle: "Automated Production Pipelines",
      pipelinesSub:
        "Built for high-volume output on one workstation with Python, FFmpeg, local ComfyUI, and automated QA gates.",
      colSystem: "System",
      colScope: "Workflow",
      colOutput: "Verified Output",
      colStack: "Stack",
      aboutTitle: "Background & Stack",
      aboutSub:
        "8+ years of video editing, 2+ years in AI production, and 8+ years in commercial marketplace leadership.",
      aboutBio:
        "I direct and edit commercial AI videos, 3D+AI hybrid shots, and automated channel production pipelines. My background combines 8+ years of video editing (since 2018) with 8+ years of commercial leadership at major e-commerce marketplaces (managing teams up to 18 people). Every cut starts from what the viewer needs to understand or act on, backed by strict technical QA.",
      stack1Title: "Editing, Motion & 3D",
      stack1Body:
        "Premiere Pro, After Effects, DaVinci Resolve, CapCut, Blender 5.3 (Python API, IK rigging, camera tracking, MCP), Figma, Illustrator",
      stack2Title: "AI Video, Image & Audio",
      stack2Body:
        "Kling, Seedance, Veo, Higgsfield, Nano Banana, ComfyUI (FLUX, Z-Image-Turbo), ElevenLabs, Suno, Whisper ASR, Demucs, loudness mastering (−14 LUFS)",
      stack3Title: "Automation & Engineering",
      stack3Body:
        "Claude Code (skills, sub-agents, MCP), Python, FFmpeg, automated QA gates, Git",
      eduTitle: "Education",
      eduBody:
        "Moscow Power Engineering Institute (MPEI), Electrical Technology Engineer (Honours, 2014). Russian New University (RosNOU), Finance & Credit (Honours, 2019).",
      coopTitle: "Working Together",
      coopSub:
        "Clear engagement formats for studios, agencies, and product teams — built for speed and predictable delivery.",
      contactTitle: "Ready for urgent cuts and high-volume production.",
      contactLead:
        "Direct contact, fast turnaround, and autonomous execution. Open to full-time remote roles, agency retainers, and commercial production contracts.",
      copyTg: "Copy @",
      copiedTg: "Copied @",
      copyEmail: "Copy email",
      copiedEmail: "Copied",
      copiedTgLive: "Telegram handle copied to clipboard",
      copiedEmailLive: "Email address copied to clipboard",
      ctaTelegram: "Message on Telegram",
      cvEnLink: "CV (EN)",
      cvRuLink: "CV (RU)",
      billingTitle: "Contracting & Billing",
      billingBody:
        "Entity: Independent Contractor / Registered Sole Proprietor (Sergey Korzhakov) · Direct contract, NDA & full commercial IP transfer · Billing: international invoicing & flexible cross-border payouts (USD / EUR) · Full legal & billing details issued upon booking.",
      briefTitle: "Quick Brief",
      briefSub:
        "Select a format, add 1–2 lines about your task, and launch a pre-filled message.",
      chipFulltime: "Full-Time Role",
      chipRetainer: "Monthly Retainer",
      chipProject: "Single Project",
      briefLabel: "Task summary",
      briefPlaceholder: "Role, volume, deadline, or reference link...",
      briefSendTg: "Send via Telegram",
      briefSendMail: "Open Email Draft",
      briefPrefix: "Hi Sergey! Interested in:",
      briefSubjectPrefix: "Portfolio inquiry —",
      footerCopy: "© 2026 Sergey Korzhakov",
      footerLoc: "Minsk (UTC+3) / Remote Worldwide / US East Overlap",
      footerTop: "↑ Top",
      modalClose: "Close (Esc)",
      ariaPrevCase: "Previous case",
      ariaNextCase: "Next case",
      showreelTitle: "AI Video & 3D Hybrid Showreel 2026 (39s)",
      metaTask: "Task",
      metaPipeline: "Pipeline",
      metaRole: "Role",
      metaStack: "Stack",
      metaTurnaround: "Turnaround",
      ariaNav: "Primary navigation",
      ariaMobileNav: "Section shortcuts",
      ariaBrand: "Sergey Korzhakov Home",
      ariaProcess: "Production workflow steps",
      ariaBriefChips: "Engagement format",
      ariaLang: "Language selector",
      ariaCompareTabs: "Before and after comparisons",
      ariaCompareRange: "Compare before and after",
      cvFile: "assets/cv/Sergey_Korzhakov_CV_EN.pdf",
      cvDownloadName: "Sergey_Korzhakov_CV_EN.pdf",
      heroShots: [
        { end: 3.0, label: "APEX Night GT / Commercial Auto Spec" },
        { end: 5.8, label: "Rybak / Blender 3D Rig to Photoreal AI" },
        { end: 8.6, label: "Miniature St. Petersburg / 3D Tracking + Cycles" },
        { end: 11.2, label: "Chronograph Macro / Luxury Product Spec" },
        { end: 14.0, label: "NINE LIVES / Blender 5.3 Clay to Seedance" }
      ]
    },
    ru: {
      pageTitle: "Сергей Коржаков — Видеомонтажёр (Senior) и AI Video Director",
      skipLink: "Перейти к содержимому",
      brandName: "Сергей Коржаков",
      brandRole: "Видеомонтажёр (Senior) и AI Video Director",
      navWork: "Работы",
      navControl: "До / После",
      navPipelines: "Пайплайны",
      navAbout: "Опыт и стек",
      navCooperation: "Условия",
      navContact: "Связаться",
      availabilityStatus: "Готов приступить в ближайшее время · Минск (UTC+3) · Ответ < 2 ч",
      heroTitle: "Сергей Коржаков",
      heroLead:
        "Видеомонтажёр (Senior, 8+ лет) и AI Video Director. Управляемая 3D+AI графика, коммерческий монтаж и автоматизированное производство под сжатые сроки.",
      ctaShowreel: "Смотреть полный шоурил (39 с)",
      ctaCv: "Скачать резюме (PDF)",
      heroPause: "❚❚ Пауза",
      heroPlay: "▶ Старт",
      heroPauseAria: "Поставить фоновый ролик на паузу",
      heroPlayAria: "Запустить фоновый ролик",
      workTitle: "Избранные работы",
      workSub:
        "На компьютере наведите на кадр для беззвучного превью или нажмите на любой проект, чтобы открыть полный мастер со звуком и разбором.",
      extraTitle: "Дополнительные коммерческие форматы",
      controlTitle: "Инженерный контроль: До / После",
      controlSub:
        "Потяните шторку, чтобы увидеть, как 3D-риги, трекинг камеры и болванки Blender 5.3 управляют финальной картинкой.",
      pipelinesTitle: "Автоматизированные пайплайны",
      pipelinesSub:
        "Потоковый выпуск роликов на одной рабочей станции: Python, FFmpeg, локальный ComfyUI и автоматический контроль качества.",
      colSystem: "Система",
      colScope: "Процесс",
      colOutput: "Подтверждённый результат",
      colStack: "Стек",
      aboutTitle: "Опыт и инструменты",
      aboutSub:
        "Более 8 лет монтажа видео, более 2 лет плотной работы с AI-видео и 8+ лет в коммерческом управлении.",
      aboutBio:
        "Делаю рекламные AI-ролики, гибридный 3D+AI визуал и автоматические пайплайны производства видео полного цикла. Сочетаю 8+ лет видеомонтажа (с 2018 года) с 8+ годами управления в крупных маркетплейсах (руководитель отдела продаж до 18 человек): каждый ролик строится от задачи бизнеса и проходит строгий технический контроль до сдачи.",
      stack1Title: "Монтаж, моушн и 3D",
      stack1Body:
        "Premiere Pro, After Effects, DaVinci Resolve, CapCut, Blender 5.3 (Python API, IK-риг, трекинг камеры, MCP), Figma, Illustrator",
      stack2Title: "AI-видео, графика и звук",
      stack2Body:
        "Kling, Seedance, Veo, Higgsfield, Nano Banana, ComfyUI (FLUX, Z-Image-Turbo), ElevenLabs, Suno, Whisper ASR, Demucs, сведение по громкости (−14 LUFS)",
      stack3Title: "Автоматизация и код",
      stack3Body:
        "Claude Code (навыки, субагенты, MCP), Python, FFmpeg, автоматические QA-проверки, Git",
      eduTitle: "Образование",
      eduBody:
        "МЭИ (ТУ), инженер-электротехнолог (красный диплом, 2014). РосНОУ, «Финансы и кредит» (красный диплом, 2019).",
      coopTitle: "Форматы сотрудничества",
      coopSub:
        "Понятные условия для студий, агентств и брендов — скорость, стабильный поток и прозрачный процесс.",
      contactTitle: "Готов к срочному монтажу и большим объёмам.",
      contactLead:
        "Прямая связь без посредников, быстрый запуск и предсказуемый результат. Открыт к постоянной удалённой работе, абонементам и проектам.",
      copyTg: "Скопировать @",
      copiedTg: "Скопировано @",
      copyEmail: "Скопировать email",
      copiedEmail: "Скопировано",
      copiedTgLive: "Ник Telegram скопирован в буфер обмена",
      copiedEmailLive: "Адрес почты скопирован в буфер обмена",
      ctaTelegram: "Написать в Telegram",
      cvEnLink: "CV (EN)",
      cvRuLink: "Резюме (RU)",
      billingTitle: "Оформление и реквизиты",
      billingBody:
        "Статус: ИП Коржаков Сергей Сергеевич (РФ, НПД) · Официальный договор, NDA, передача прав, чеки и акты · Оплата: безналичный расчёт (РФ) и международные переводы (USD / EUR) · Полные реквизиты для договора (ИНН/счёт) — по запросу в Telegram или на почту.",
      briefTitle: "Быстрый запрос",
      briefSub:
        "Выберите формат, напишите 1–2 строки о задаче — откроется готовое сообщение без лишних форм.",
      chipFulltime: "Постоянная работа",
      chipRetainer: "Абонемент",
      chipProject: "Разовый проект",
      briefLabel: "Описание задачи",
      briefPlaceholder: "Вакансия или задача, объём, дедлайн, ссылка на референс...",
      briefSendTg: "Отправить в Telegram",
      briefSendMail: "Открыть письмо",
      briefPrefix: "Сергей, здравствуйте! Формат:",
      briefSubjectPrefix: "Запрос с портфолио —",
      footerCopy: "© 2026 Сергей Коржаков",
      footerLoc: "Минск (UTC+3) / Удалённо по миру / Перекрытие США",
      footerTop: "↑ Наверх",
      modalClose: "Закрыть (Esc)",
      ariaPrevCase: "Предыдущий кейс",
      ariaNextCase: "Следующий кейс",
      showreelTitle: "Шоурил 2026 — AI-видео и 3D-гибрид (39 с)",
      metaTask: "Задача",
      metaPipeline: "Пайплайн",
      metaRole: "Роль",
      metaStack: "Стек",
      metaTurnaround: "Срок",
      ariaNav: "Основная навигация",
      ariaMobileNav: "Разделы страницы",
      ariaBrand: "Сергей Коржаков — наверх",
      ariaProcess: "Этапы работы",
      ariaBriefChips: "Формат сотрудничества",
      ariaLang: "Выбор языка",
      ariaCompareTabs: "Сравнение до и после",
      ariaCompareRange: "Ползунок сравнения до и после",
      cvFile: "assets/cv/Sergey_Korzhakov_CV_RU.pdf",
      cvDownloadName: "Sergey_Korzhakov_CV_RU.pdf",
      heroShots: [
        { end: 3.0, label: "APEX Night GT / Коммерческий авто-ролик" },
        { end: 5.8, label: "Рыбак / 3D-риг Blender в фотореалистичный AI" },
        { end: 8.6, label: "Миниатюрный Петербург / 3D-трекинг + Cycles" },
        { end: 11.2, label: "Chronograph Macro / Предметная люкс-съёмка" },
        { end: 14.0, label: "NINE LIVES / Глина Blender 5.3 в Seedance" }
      ]
    }
  };

  const CASES = [
    {
      id: "commercial-spec",
      tier: "primary",
      format: "16:9",
      duration: "00:10",
      poster: "assets/media/case-00-poster.jpg",
      preview: "assets/media/case-00-prev.mp4",
      full: "assets/media/case-00-full.mp4",
      en: {
        title: "Commercial Spec: Auto & Luxury",
        category: "Photoreal AI Cinema",
        desc: "Broadcast-grade commercial 16:9 shots — a matte hypercar tracking through a wet night tunnel and a macro tourbillon watch on wet basalt.",
        stack: "Nano Banana 3 (2K Keys) / Kling 4.5 Preview / Native Audio / −14 LUFS",
        task: "Deliver agency-grade photoreal commercial visuals with locked geometry, realistic reflections, and zero text artifacts.",
        pipeline: "2K keyframe lookdev (Nano Banana 3) → 1080p cinema motion (Kling 4.5 Preview) → color & broadcast mix (−14 LUFS).",
        role: "Art direction, keyframe lookdev, motion generation, edit, sound",
        turnaround: "2 hours (same day)"
      },
      ru: {
        title: "Коммерческое кино: Авто и Люкс",
        category: "Фотореалистичное AI-кино",
        desc: "Два рекламных 16:9-шота коммерческого уровня: матовый гиперкар в мокром ночном тоннеле и макросъёмка механических часов на базальте.",
        stack: "Nano Banana 3 (2K-кадры) / Kling 4.5 Preview / Звук −14 LUFS",
        task: "Показать фотореалистичную рекламную картинку агентского уровня со стабильной геометрией, отражениями и без артефактов.",
        pipeline: "2K-кадры (Nano Banana 3) → кинодвижение 1080p (Kling 4.5 Preview) → цветокоррекция и сведение звука (−14 LUFS).",
        role: "Арт-дирекшн, 2K-кадры, генерация движения, монтаж, звук",
        turnaround: "2 часа (в тот же день)"
      }
    },
    {
      id: "st-petersburg",
      tier: "primary",
      format: "16:9",
      duration: "00:13",
      poster: "assets/media/case-02-poster.jpg",
      preview: "assets/media/case-02-prev.mp4",
      full: "assets/media/case-02-full.mp4",
      en: {
        title: "Miniature St. Petersburg",
        category: "3D Camera Tracking / VFX",
        desc: "Moving 3D miniature city with canal and tram tracked onto the floor of live palace footage with a new camera move. $0 AI generation credits.",
        stack: "Python Camera Solver / BiRefNet / Blender 5.3 Cycles",
        task: "Place a moving 3D architectural miniature into live video with a new camera path while keeping the real person intact.",
        pipeline: "Python camera solve (0.2–0.4 px) → BiRefNet foreground matte → clean-plate hall projection → Blender 5.3 Cycles render.",
        role: "Camera tracking, matting, 3D layout, Cycles render, comp",
        turnaround: "1 day ($0 AI)"
      },
      ru: {
        title: "Миниатюрный Петербург",
        category: "3D-трекинг и VFX",
        desc: "Движущаяся 3D-улица с каналом и трамваем, вписанная в живую съёмку зала с новым движением камеры. 0 ₽ на платные генерации.",
        stack: "Python Camera Solver / BiRefNet / Blender 5.3 Cycles",
        task: "Встроить живую 3D-миниатюру на пол реального зала с новым пролётом камеры, сохранив человека из исходной съёмки.",
        pipeline: "Python-трекер камеры (0,2–0,4 px) → маска BiRefNet → проекция чистого зала → рендер Blender 5.3 Cycles и композ.",
        role: "Трекинг, маска, 3D-сцена, рендер Cycles, композитинг",
        turnaround: "1 день (0 ₽ AI)"
      }
    },
    {
      id: "rybak",
      tier: "secondary",
      format: "9:16",
      duration: "00:06",
      poster: "assets/media/case-03-poster.jpg",
      preview: "assets/media/case-03-prev.mp4",
      full: "assets/media/case-03-full.mp4",
      en: {
        title: "Rybak: 3D Rig to AI",
        category: "Motion Control",
        desc: "Grey Blender 5.3 head rig driving exact facial acting, wink timing, and framing in photorealistic AI video.",
        stack: "Blender 5.3 / ICT-FaceKit (MIT) / Higgsfield Motion Control",
        task: "Drive exact facial expressions and timing in generative video directly from 3D geometry instead of prompt roulette.",
        pipeline: "ICT-FaceKit (MIT) head animated in Blender 5.3 → fisherman character sheet → Higgsfield Motion Control transfer.",
        role: "3D facial animation, lookdev, motion transfer, CC0 audio",
        turnaround: "4 hours"
      },
      ru: {
        title: "Рыбак: 3D-риг в AI",
        category: "Управление движением",
        desc: "Серый 3D-риг головы из Blender 5.3 точно управляет мимикой, подмигиванием и композицией в фотореалистичном AI-видео.",
        stack: "Blender 5.3 / ICT-FaceKit (MIT) / Higgsfield Motion Control",
        task: "Задать точную актёрскую мимику и тайминг в генеративном видео напрямую через 3D-геометрию.",
        pipeline: "Анимация ICT-FaceKit (MIT) в Blender 5.3 → лист персонажа → перенос через Higgsfield Motion Control → CC0-звук.",
        role: "3D-анимация лица, образ, перенос движения, звук",
        turnaround: "4 часа"
      }
    },
    {
      id: "nord-roast",
      tier: "secondary",
      format: "9:16",
      duration: "00:20",
      poster: "assets/media/case-04-poster.jpg",
      preview: "assets/media/case-04-prev.mp4",
      full: "assets/media/case-04-full.mp4",
      en: {
        title: "NORD ROAST",
        category: "Commercial Spec Ad",
        desc: "Vertical D2C coffee brand commercial produced without a camera shoot: beans, golden pour, clean packshot, and offer.",
        stack: "Nano Banana / Kling / Original Music / Premiere Pro",
        task: "Build a crisp 20s vertical product commercial from scratch with consistent lighting, clean packshot, and safe captions.",
        pipeline: "Beat sheet → stills in Nano Banana → 480p motion drafts → 1080p finals in Kling → original track, −14 LUFS mix.",
        role: "Direction, script, generation, editing, typography, mix",
        turnaround: "Same day (2–4h)"
      },
      ru: {
        title: "NORD ROAST",
        category: "Концепт-реклама D2C",
        desc: "Вертикальная реклама кофейного бренда без съёмок: обжарка, пролив кофе, чистый пэкшот и оффер в безопасной зоне.",
        stack: "Nano Banana / Kling / Свой трек / Premiere Pro",
        task: "Собрать 20-секундный коммерческий ролик с нуля с цельным светом, чистой упаковкой и мобильными титрами.",
        pipeline: "Раскадровка → стоп-кадры Nano Banana → тесты 480p → финал Kling 1080p → своя музыка, −14 LUFS, EN и RU.",
        role: "Режиссура, сценарий, генерация, монтаж, титры, сведение",
        turnaround: "В тот же день (2–4 ч)"
      }
    },
    {
      id: "pipelines-case",
      tier: "secondary",
      format: "16:9",
      duration: "00:07",
      poster: "assets/media/case-05-poster.jpg",
      preview: "assets/media/case-05-prev.mp4",
      full: "assets/media/case-05-full.mp4",
      en: {
        title: "Video Pipelines",
        category: "Scale & Engineering",
        desc: "Automated end-to-end production system combining JSON briefs, ElevenLabs narration, ComfyUI art, FFmpeg assembly, and automated QA.",
        stack: "Python / FFmpeg / ElevenLabs / ComfyUI / Claude Code",
        task: "Scale repeatable YouTube and Shorts output on one workstation without losing loudness, timing, or visual consistency.",
        pipeline: "JSON brief → script & fact check → ElevenLabs voice → custom graphics / ComfyUI → word captions → automated QA.",
        role: "Pipeline architect, Python/FFmpeg, templates, QA automation",
        turnaround: "Daily automated"
      },
      ru: {
        title: "Видеопайплайны",
        category: "Масштаб и код",
        desc: "Автоматическая система выпуска видео: JSON-брифы, озвучка ElevenLabs, графика ComfyUI, сборка на FFmpeg и встроенный авто-QA.",
        stack: "Python / FFmpeg / ElevenLabs / ComfyUI / Claude Code",
        task: "Поставить на поток выпуск YouTube-роликов и Shorts на одном ПК без потери громкости и качества картинки.",
        pipeline: "JSON-бриф → сценарий → озвучка ElevenLabs → инфографика и ComfyUI → пословные титры → авто-QA (−14 LUFS).",
        role: "Архитектор пайплайнов, Python/FFmpeg, шаблоны, авто-QA",
        turnaround: "Ежедневный поток"
      }
    },
    {
      id: "nine-lives",
      tier: "extra",
      format: "16:9",
      duration: "00:30",
      poster: "assets/media/case-01-poster.jpg",
      full: "assets/media/case-01-full.mp4",
      en: {
        title: "NINE LIVES",
        category: "3D + AI Character Show (30s)",
        desc: "Original 3D DJ cat character animated with IK rigging and an audio-reactive equalizer in Blender 5.3, finished through Seedance 2.5.",
        stack: "Z-Image-Turbo / TRELLIS.2 / Blender 5.3 / Seedance 2.5",
        task: "Keep one original character consistent across camera angles and concert lighting through a 30s music cut.",
        pipeline: "ComfyUI concept → TRELLIS.2 3D mesh → Blender 5.3 IK rig + spectrum equalizer → Seedance 2.5 finish + 9s breakdown.",
        role: "Concept, 3D rigging, AI finishing, editing, sound mix",
        turnaround: "2 days"
      },
      ru: {
        title: "NINE LIVES",
        category: "3D + AI шоу персонажа (30 с)",
        desc: "Оригинальный 3D-кот-диджей с IK-ригом и аудиореактивным эквалайзером в Blender 5.3, доведённый через Seedance 2.5.",
        stack: "Z-Image-Turbo / TRELLIS.2 / Blender 5.3 / Seedance 2.5",
        task: "Удержать образ оригинального персонажа, свет и геометрию сцены на всех планах 30-секундного ролика.",
        pipeline: "Концепт ComfyUI → 3D-меш TRELLIS.2 → IK-риг и эквалайзер от трека в Blender 5.3 → Seedance 2.5 + 9-секундный разбор.",
        role: "Концепт, 3D-риг, AI-финиш, монтаж, звук",
        turnaround: "2 дня"
      }
    },
    {
      id: "game-hooks",
      tier: "extra",
      format: "9:16",
      duration: "00:10",
      poster: "assets/media/case-06-poster.jpg",
      full: "assets/media/case-06-full.mp4",
      en: {
        title: "Mobile Game UGC Hook",
        category: "UA Performance Hook (10s)",
        desc: "Fast-paced 10s vertical performance creative built without actors or location shoots.",
        stack: "Kling / Nano Banana / Premiere Pro",
        task: "Deliver scroll-stopping 10s user acquisition hooks for mobile gaming campaigns.",
        pipeline: "Hook concept → keyframe generation → dynamic motion cut → punchy sound & captions.",
        role: "Concept, AI generation, editing, sound",
        turnaround: "2 hours"
      },
      ru: {
        title: "UGC-хук для мобильной игры",
        category: "Перформанс-креатив (10 с)",
        desc: "Динамичный 10-секундный вертикальный рекламный скетч без актёров и съёмочной площадки.",
        stack: "Kling / Nano Banana / Premiere Pro",
        task: "Сделать цепляющий 10-секундный рекламный хук для закупки трафика мобильных игр.",
        pipeline: "Идея хука → ключевые кадры → динамичный монтаж → плотный звук и титры.",
        role: "Идея, генерация, монтаж, звук",
        turnaround: "2 часа"
      }
    },
    {
      id: "nika",
      tier: "extra",
      format: "9:16",
      duration: "00:15",
      poster: "assets/media/case-07-poster.jpg",
      full: "assets/media/case-07-full.mp4",
      en: {
        title: "Nika — Bilingual AI Presenter",
        category: "Lip-Sync Avatar (EN / RU, 15s)",
        desc: "Consistent recurring presenter speaking naturally in both Russian and English with matched lip-sync.",
        stack: "Character Sheet / ElevenLabs / Lip-Sync Pipeline",
        task: "Create a brand-safe recurring virtual presenter capable of delivering bilingual scripts cleanly.",
        pipeline: "Consistent portrait sheet → studio lighting lock → multilingual TTS & lip-sync → final cut.",
        role: "Character design, voice & lip-sync, editing",
        turnaround: "Same day"
      },
      ru: {
        title: "Ника — двуязычная AI-ведущая",
        category: "Липсинк RU / EN (15 с)",
        desc: "Единый образ постоянной ведущей с чистым липсинком на русском и английском языках.",
        stack: "Лист персонажа / ElevenLabs / Lip-Sync",
        task: "Создать стабильного виртуального ведущего для регулярных выпусков на двух языках.",
        pipeline: "Единый лист персонажа → фиксация света → двуязычная озвучка и липсинк → монтаж.",
        role: "Образ персонажа, озвучка и липсинк, монтаж",
        turnaround: "В тот же день"
      }
    }
  ];

  const COMPARISONS = [
    {
      id: "rybak",
      isSquare: true,
      before: "assets/compare/rybak-before.jpg",
      after: "assets/compare/rybak-after.jpg",
      en: {
        tab: "Rybak: 3D Rig / AI",
        title: "Blender 5.3 Rig to Photoreal AI",
        leftTag: "Blender 3D Rig",
        rightTag: "Photoreal AI Output",
        desc: "Exact eye-wink, smile asymmetry, and head angle come directly from Blender 5.3 animation controllers — zero random facial drift.",
        specs: [
          ["Control Source", "ICT-FaceKit (MIT) animated in Blender 5.3"],
          ["Transfer Model", "Higgsfield Motion Control"],
          ["Frame Sync", "1:1 pixel-aligned facial pose & timing"],
          ["Turnaround", "4 hours (same day)"]
        ]
      },
      ru: {
        tab: "Рыбак: 3D-риг / AI",
        title: "3D-риг Blender 5.3 → Фотореалистичный AI",
        leftTag: "3D-риг Blender",
        rightTag: "Фотореалистичный AI",
        desc: "Точное подмигивание, асимметрия улыбки и угол головы заданы контроллерами в Blender 5.3 — никаких случайных искажений мимики.",
        specs: [
          ["Источник движения", "ICT-FaceKit (MIT), анимация в Blender 5.3"],
          ["Перенос движения", "Higgsfield Motion Control"],
          ["Синхронизация", "Точное совпадение позы и тайминга 1:1"],
          ["Срок сборки", "4 часа (в тот же день)"]
        ]
      }
    },
    {
      id: "spb",
      isSquare: false,
      before: "assets/compare/spb-before.jpg",
      after: "assets/compare/spb-after.jpg",
      en: {
        tab: "St. Petersburg: Plate / Cycles",
        title: "3D Camera Tracking into Live Footage",
        leftTag: "Original Live Plate",
        rightTag: "3D Track + Cycles",
        desc: "Live palace floor solved in Python (0.2–0.4 px error), person isolated with BiRefNet matte, and a moving 3D miniature city lit in Cycles.",
        specs: [
          ["Camera Solve", "Custom Python solver (0.2–0.4 px error)"],
          ["Matting", "BiRefNet clean foreground isolation"],
          ["Render Engine", "Blender 5.3 Cycles (matched shadows & grain)"],
          ["AI Generation Cost", "$0 (pure VFX/3D workflow)"]
        ]
      },
      ru: {
        tab: "Петербург: Исходник / Cycles",
        title: "3D-трекинг в живую съёмку",
        leftTag: "Исходная съёмка",
        rightTag: "3D-трекинг + Cycles",
        desc: "Пол зала решён Python-трекером (0,2–0,4 px), человек вырезан маской BiRefNet, а движущаяся 3D-улица с трамваем отрендерена в Cycles.",
        specs: [
          ["Трекинг камеры", "Свой Python-солвер (ошибка 0,2–0,4 px)"],
          ["Маска человека", "BiRefNet, чистый передний план"],
          ["Рендер", "Blender 5.3 Cycles (совпадение теней и зерна)"],
          ["Затраты на AI", "0 ₽ (чистый VFX / 3D пайплайн)"]
        ]
      }
    },
    {
      id: "ninelives",
      isSquare: false,
      before: "assets/compare/ninelives-before.jpg",
      after: "assets/compare/ninelives-after.jpg",
      en: {
        tab: "NINE LIVES: Clay / Seedance",
        title: "Blender 5.3 Clay Blocking to AI Finish",
        leftTag: "Blender 5.3 Clay",
        rightTag: "Seedance 2.5 Finish",
        desc: "Character silhouette, DJ deck perspective, and spectrum-driven equalizer bars are locked in Blender 5.3 clay before the AI lighting & texture pass.",
        specs: [
          ["3D Blocking", "TRELLIS.2 mesh + Blender 5.3 IK rig"],
          ["Audio Sync", "Equalizer bars driven by real track spectrum"],
          ["AI Pass", "Seedance 2.5 video_edit over clay geometry"],
          ["Consistency", "Locked logo, pose, and camera across 30s"]
        ]
      },
      ru: {
        tab: "NINE LIVES: Глина / Seedance",
        title: "Глина Blender 5.3 → Финал Seedance 2.5",
        leftTag: "Blender 5.3 Глина",
        rightTag: "Финал Seedance 2.5",
        desc: "Силуэт героя, перспектива пульта и столбцы эквалайзера от спектра музыки жёстко зафиксированы в Blender 5.3 до AI-прохода по свету и материалам.",
        specs: [
          ["3D-блокинг", "TRELLIS.2 меш + IK-риг в Blender 5.3"],
          ["Аудио-синхрон", "Эквалайзер управляется реальным треком"],
          ["AI-финиш", "Seedance 2.5 video_edit поверх 3D-геометрии"],
          ["Стабильность", "Сохранены логотип, поза и камера на всех 30 с"]
        ]
      }
    }
  ];

  const PIPELINES = {
    en: [
      {
        name: "GAME PULSE",
        scope: "JSON brief → script → ElevenLabs voiceover → animated infographics → word captions → QA gate → YouTube upload",
        output: "49 videos in first 4 days; 60+ total (Shorts + up to 14.5 min)",
        stack: "Python / FFmpeg / ElevenLabs / Claude Code"
      },
      {
        name: "Historical Facts DYK",
        scope: "Fact-checked scripts → consistent narration → academic ComfyUI visuals + maps → dual EN & RU masters",
        output: "20 topics, 120 videos total (60 EN + 60 RU)",
        stack: "Python / FFmpeg / ComfyUI / Whisper ASR"
      },
      {
        name: "Local ComfyUI Studio",
        scope: "Offline CLI image generation using commercial-safe Apache-2.0 models with full prompt, seed, and license logging",
        output: "1,500+ assets at $0/image on RTX 3060 Ti",
        stack: "ComfyUI / Z-Image-Turbo / FLUX.1 schnell"
      },
      {
        name: "Pre-Delivery QA System",
        scope: "Automated loudness (−14 LUFS / −2.0 dBTP), mobile safe-area overlay, contact sheets, and ASR re-check before shipping",
        output: "−14 LUFS / −2.0 dBTP verified in final .mp4; 0 safe-zone & watermark leaks",
        stack: "FFmpeg / Whisper / Python QA scripts"
      }
    ],
    ru: [
      {
        name: "GAME PULSE",
        scope: "JSON-бриф → сценарий → озвучка ElevenLabs → анимированная инфографика → титры по словам → авто-QA → загрузка",
        output: "49 роликов за первые 4 дня; 60+ всего (Shorts и выпуски до 14,5 мин)",
        stack: "Python / FFmpeg / ElevenLabs / Claude Code"
      },
      {
        name: "Historical Facts DYK",
        scope: "Проверенные сценарии → единый голос → академическая графика ComfyUI и карты → две сборки EN и RU",
        output: "20 тем, 120 видео суммарно (60 EN + 60 RU)",
        stack: "Python / FFmpeg / ComfyUI / Whisper ASR"
      },
      {
        name: "Локальный ComfyUI",
        scope: "Офлайн-генерация через CLI на открытых моделях Apache-2.0 с журналом промптов, сидов и лицензий",
        output: "1 500+ изображений за 0 ₽ на RTX 3060 Ti",
        stack: "ComfyUI / Z-Image-Turbo / FLUX.1 schnell"
      },
      {
        name: "Система авто-QA",
        scope: "Автопроверка громкости (−14 LUFS / −2,0 dBTP), безопасных зон титров, листов кадров и повторного распознавания речи",
        output: "−14 LUFS / −2,0 dBTP в готовом .mp4; 0 брака по титрам и правам",
        stack: "FFmpeg / Whisper / Python-скрипты QA"
      }
    ]
  };

  const TIMELINE_GROUPS = {
    en: [
      {
        heading: "Video & AI Production (2018 – Present)",
        items: [
          {
            dates: "Nov 2024 – Present",
            role: "AI Video Director & Content Producer",
            org: "Independent (Sole Proprietor, Remote Worldwide)",
            note: "Full-time commercial AI video, Blender 5.3 + AI hybrid production, and automated Python/FFmpeg/Claude Code pipelines (initial AI workflows since late 2023; 2+ years in AI production)."
          },
          {
            dates: "Sep 2018 – Oct 2024",
            role: "Commercial & Social Video Editor",
            org: "Client Production & Executive Forum Video (industrial.market)",
            note: "Commercial and social editing (Premiere Pro, After Effects, DaVinci Resolve, CapCut since 2020): pacing, cuts, color grading, sound cleanup, captions, motion graphics, and executive video presentations for industry forums."
          }
        ]
      },
      {
        heading: "Commercial Leadership Background (2016 – 2024)",
        items: [
          {
            dates: "Aug 2022 – Nov 2024",
            role: "Head of Sales",
            org: "industrial.market (Severstal B2B Marketplace, Moscow)",
            note: "Led a B2B marketplace sales team of up to 18 people, defended nationwide category strategies, onboarded 70+ suppliers, and partnered with marketing on Workshop 2024."
          },
          {
            dates: "Jun 2016 – Aug 2022",
            role: "Senior / Key Account Category Manager",
            org: "VseInstrumenti.ru, Megamarket, Stroitelny Dvor",
            note: "Led category teams (7 direct reports at Megamarket, scaling assortment from 0 to 200,000 SKUs), onboarded 150+ partners, and ran visual & promotional campaigns with marketing."
          }
        ]
      }
    ],
    ru: [
      {
        heading: "Видеопроизводство и AI (2018 – сейчас)",
        items: [
          {
            dates: "Ноя 2024 – сейчас",
            role: "AI Video Director и видеомонтажёр (ИП)",
            org: "Свои проекты и коммерческие заказы (удалённо)",
            note: "Полная занятость в коммерческом AI-видео, гибридной графике Blender 5.3 + AI и автоматизированных пайплайнах (первые AI-проекты с конца 2023; стаж с нейросетями более 2 лет)."
          },
          {
            dates: "Сен 2018 – окт 2024",
            role: "Коммерческий видеомонтажёр",
            org: "Проектный монтаж и видео для форумов (industrial.market)",
            note: "Монтаж коммерческих и соцсетевых видео (Premiere Pro, After Effects, DaVinci Resolve, CapCut с 2020): ритм, склейки, цвет, чистка звука, титры, моушн-графика и видеопрезентации руководителей на форумы."
          }
        ]
      },
      {
        heading: "Коммерческое управление (2016 – 2024)",
        items: [
          {
            dates: "Авг 2022 – ноя 2024",
            role: "Руководитель отдела продаж",
            org: "industrial.market (B2B-маркетплейс «Северстали», Москва)",
            note: "Руководил отделом продаж до 18 человек, защищал стратегию на всю страну, подключил 70+ поставщиков и готовил кампании и Workshop 2024 вместе с маркетингом."
          },
          {
            dates: "Июн 2016 – авг 2022",
            role: "Старший категорийный менеджер",
            org: "ВсеИнструменты.ру, Мегамаркет, Строительный Двор",
            note: "Управление командой (7 человек в Мегамаркете, рост с 0 до 200 000 SKU), подключение 150+ партнёров, продвижение карточек и спецпроекты с маркетингом."
          }
        ]
      }
    ]
  };

  const COOP_FORMATS = {
    en: [
      {
        index: "01",
        tag: "Immediate start",
        title: "Full-Time Remote",
        points: [
          "Senior Video Editor / AI Video Director role in product teams, agencies, or studios.",
          "Built for high-volume sprints, tight launch schedules, and reliable delivery under pressure.",
          "Time-zone overlap with RU, EU, MENA, and US East Coast until 01:00 UTC+3."
        ]
      },
      {
        index: "02",
        tag: "45–60 cuts / mo",
        title: "Agency Retainer",
        points: [
          "Steady monthly output of 45–60 short-form commercial videos (higher with automation).",
          "First cut of a 15s commercial reel delivered same day (from 2h after assets).",
          "Fast revision rounds within 1 hour, async-first in English or Russian."
        ]
      },
      {
        index: "03",
        tag: "End-to-end",
        title: "Commercial & Pipeline Build",
        points: [
          "Turnkey 3D+AI commercial videos (Blender 5.3 + AI motion + −14 LUFS broadcast mix).",
          "Custom Python / FFmpeg / ComfyUI video production pipelines built for your channel.",
          "Full commercial IP transfer, source files, and automated pre-delivery QA gates."
        ]
      }
    ],
    ru: [
      {
        index: "01",
        tag: "Быстрый старт",
        title: "Постоянная работа (удалённо)",
        points: [
          "Роль Senior Video Editor / AI Video Director в студии, агентстве или продукте.",
          "Готов к быстрому выходу, высоким объёмам и жёстким срокам запусков без потери качества.",
          "Перекрытие графиков РФ, ЕС, ОАЭ и Восточного побережья США до 01:00 UTC+3."
        ]
      },
      {
        index: "02",
        tag: "45–60 роликов / мес",
        title: "Абонемент для агентств и брендов",
        points: [
          "Стабильный поток 45–60 коротких роликов в месяц и выше с автоматизацией.",
          "Первая версия 15-секундного коммерческого ролика в день обращения (от 2 ч после исходников).",
          "Круг правок в течение 1 часа, прямая оперативная связь в Telegram."
        ]
      },
      {
        index: "03",
        tag: "Под ключ",
        title: "Проектный продакшен и пайплайны",
        points: [
          "Рекламные 3D+AI ролики под ключ (Blender 5.3 + AI + сведение звука −14 LUFS).",
          "Сборка автоматического видеопайплайна на Python / FFmpeg / ComfyUI под ваш бренд.",
          "Официальный договор ИП, NDA, передача прав, исходники и авто-QA перед сдачей."
        ]
      }
    ]
  };

  const PROCESS_STEPS = {
    en: [
      ["01", "Brief & Refs"],
      ["02", "Same-Day Cut / 480p Motion Draft"],
      ["03", "1h Revision Rounds"],
      ["04", "Master −14 LUFS + Sources"]
    ],
    ru: [
      ["01", "Бриф и референсы"],
      ["02", "Сборка в тот же день / 480p-драфт"],
      ["03", "Круг правок до 1 ч"],
      ["04", "Мастер −14 LUFS + исходники"]
    ]
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("lang") || "").toLowerCase();
      if (q === "ru" || q === "en") return q;
      const saved = window.localStorage.getItem("sk_portfolio_lang");
      if (saved === "ru" || saved === "en") return saved;
    } catch (_) {}
    return "en";
  }

  let currentLang = detectInitialLang();
  let currentCompareId = "spb";
  let currentBriefFormat = "fulltime";
  let activeCaseIndex = -1;
  let lastFocusedEl = null;
  let heroWasPlayingBeforeModal = false;
  let rafId = null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const heroVideo = document.getElementById("heroVideo");
  const heroTimecode = document.getElementById("heroTimecode");
  const heroShotLabel = document.getElementById("heroShotLabel");
  const toggleHeroPlay = document.getElementById("toggleHeroPlay");
  const heroPlayState = document.getElementById("heroPlayState");
  const heroCvBtn = document.getElementById("heroCvBtn");

  const primaryNav = document.getElementById("primaryNav");
  const langSwitch = document.getElementById("langSwitch");
  const workPrimary = document.getElementById("workPrimary");
  const workSecondary = document.getElementById("workSecondary");
  const workExtra = document.getElementById("workExtra");

  const compareTabs = document.getElementById("compareTabs");
  const compareShell = document.getElementById("compareShell");
  const compareStage = document.getElementById("compareStage");
  const compareBeforeImg = document.getElementById("compareBeforeImg");
  const compareAfterImg = document.getElementById("compareAfterImg");
  const compareLeftTag = document.getElementById("compareLeftTag");
  const compareRightTag = document.getElementById("compareRightTag");
  const compareRange = document.getElementById("compareRange");
  const compareDetails = document.getElementById("compareDetails");

  const pipelineRows = document.getElementById("pipelineRows");
  const timelineGroups = document.getElementById("timelineGroups");
  const coopGrid = document.getElementById("coopGrid");
  const processStrip = document.getElementById("processStrip");

  const videoModal = document.getElementById("videoModal");
  const modalDialog = document.getElementById("modalDialog");
  const modalTitle = document.getElementById("modalTitle");
  const modalVideo = document.getElementById("modalVideo");
  const modalMeta = document.getElementById("modalMeta");
  const modalNav = document.getElementById("modalNav");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const modalCounter = document.getElementById("modalCounter");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const openShowreelBtn = document.getElementById("openShowreelBtn");
  const copyTgBtn = document.getElementById("copyTgBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyLiveStatus = document.getElementById("copyLiveStatus");
  const briefChips = document.getElementById("briefChips");
  const briefInput = document.getElementById("briefInput");
  const briefTgLink = document.getElementById("briefTgLink");
  const briefMailLink = document.getElementById("briefMailLink");

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makePlaySvg() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 12 12");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M2.5 1.5v9l8-4.5-8-4.5z");
    svg.appendChild(path);
    return svg;
  }

  function formatTimecode(sec) {
    const totalFrames = Math.floor(sec * HERO_FPS);
    const frames = totalFrames % HERO_FPS;
    const totalSec = Math.floor(sec);
    const s = totalSec % 60;
    const m = Math.floor(totalSec / 60) % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `TC 00:${pad(m)}:${pad(s)}:${pad(frames)}`;
  }

  function updateHeroTelemetry(mediaTime) {
    if (!heroVideo) return;
    const t = typeof mediaTime === "number" ? mediaTime : heroVideo.currentTime || 0;
    heroTimecode.textContent = formatTimecode(t);
    const shots = I18N[currentLang].heroShots;
    const active = shots.find((s) => t < s.end) || shots[shots.length - 1];
    heroShotLabel.textContent = active.label;
  }

  function startTelemetryLoop() {
    if (!heroVideo) return;
    if (typeof heroVideo.requestVideoFrameCallback === "function") {
      if (rafId !== null) return;
      const onFrame = (_now, meta) => {
        updateHeroTelemetry(meta.mediaTime);
        if (!heroVideo.paused && !heroVideo.ended) {
          rafId = heroVideo.requestVideoFrameCallback(onFrame);
        } else {
          rafId = null;
        }
      };
      rafId = heroVideo.requestVideoFrameCallback(onFrame);
      return;
    }
    if (rafId !== null) return;
    const tick = () => {
      updateHeroTelemetry();
      if (heroVideo && !heroVideo.paused && !heroVideo.ended) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };
    rafId = window.requestAnimationFrame(tick);
  }

  function stopTelemetryLoop() {
    if (rafId !== null) {
      if (heroVideo && typeof heroVideo.cancelVideoFrameCallback === "function") {
        heroVideo.cancelVideoFrameCallback(rafId);
      } else {
        window.cancelAnimationFrame(rafId);
      }
      rafId = null;
    }
  }

  function syncHeroPlayLabel() {
    if (!heroVideo) return;
    const dict = I18N[currentLang];
    const isPaused = heroVideo.paused;
    heroPlayState.textContent = isPaused ? dict.heroPlay : dict.heroPause;
    toggleHeroPlay.setAttribute("aria-label", isPaused ? dict.heroPlayAria : dict.heroPauseAria);
  }

  function bindCardActivation(node, handler) {
    node.addEventListener("click", handler);
    node.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handler();
      }
    });
  }

  function renderWork() {
    workPrimary.replaceChildren();
    workSecondary.replaceChildren();
    workExtra.replaceChildren();

    CASES.forEach((item) => {
      const copy = item[currentLang];
      if (item.tier === "extra") {
        const card = el("article", "extra-item");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        bindCardActivation(card, () => openCaseModal(item));

        const thumbWrap = el("div", "extra-thumb-wrap");
        const img = el("img", "extra-thumb");
        img.src = item.poster;
        img.alt = copy.title;
        img.loading = "lazy";
        const playDot = el("span", "extra-play-dot");
        playDot.setAttribute("aria-hidden", "true");
        playDot.appendChild(makePlaySvg());
        thumbWrap.append(img, playDot);

        const info = el("div");
        info.appendChild(el("h4", "extra-name", copy.title));
        info.appendChild(el("p", "extra-meta", `${copy.category} / ${item.format}`));

        card.append(thumbWrap, info);
        workExtra.appendChild(card);
        return;
      }

      const card = el("article", "work-card");
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      bindCardActivation(card, () => openCaseModal(item));

      const media = el("div", "work-media");
      const poster = el("img", "work-poster");
      poster.src = item.poster;
      poster.alt = copy.title;
      poster.loading = "lazy";

      const prev = el("video", "work-preview");
      prev.muted = true;
      prev.loop = true;
      prev.playsInline = true;
      prev.preload = "none";
      prev.dataset.src = item.preview;

      const badges = el("div", "work-badge-row");
      badges.appendChild(el("span", "work-format mono", item.format));
      badges.appendChild(el("span", "work-duration mono", item.duration));

      const playHint = el("span", "work-play-hint");
      playHint.setAttribute("aria-hidden", "true");
      playHint.appendChild(makePlaySvg());

      media.append(poster, prev, badges, playHint);

      const startPreview = () => {
        if (prefersReducedMotion) return;
        if (!prev.src && prev.dataset.src) {
          prev.src = prev.dataset.src;
        }
        const playPromise = prev.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise
            .then(() => card.classList.add("is-playing"))
            .catch(() => {});
        } else {
          card.classList.add("is-playing");
        }
      };

      const stopPreview = () => {
        card.classList.remove("is-playing");
        prev.pause();
      };

      card.addEventListener("mouseenter", startPreview);
      card.addEventListener("mouseleave", stopPreview);
      card.addEventListener("focus", startPreview);
      card.addEventListener("blur", stopPreview);

      const body = el("div", "work-body");
      const header = el("div", "work-header");
      header.appendChild(el("h3", "work-title", copy.title));
      header.appendChild(el("span", "work-category", copy.category));

      body.appendChild(header);
      body.appendChild(el("p", "work-desc", copy.desc));
      body.appendChild(el("div", "work-stack mono", copy.stack));

      card.append(media, body);
      if (item.tier === "primary") {
        workPrimary.appendChild(card);
      } else {
        workSecondary.appendChild(card);
      }
    });
  }

  function updateCompareTags(posVal) {
    const pos = Number(posVal);
    if (compareLeftTag) compareLeftTag.classList.toggle("is-hidden", pos < 18);
    if (compareRightTag) compareRightTag.classList.toggle("is-hidden", pos > 82);
  }

  function selectCompareTab(id, shouldFocus) {
    currentCompareId = id;
    compareTabs.querySelectorAll(".compare-tab").forEach((btn) => {
      const active = btn.dataset.compareId === id;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
      if (active && shouldFocus) btn.focus();
    });
    renderCompareStage();
  }

  function renderCompareTabs() {
    compareTabs.replaceChildren();
    COMPARISONS.forEach((comp, idx) => {
      const active = comp.id === currentCompareId;
      const btn = el("button", "compare-tab", comp[currentLang].tab);
      btn.type = "button";
      btn.role = "tab";
      btn.dataset.compareId = comp.id;
      btn.setAttribute("aria-selected", String(active));
      btn.tabIndex = active ? 0 : -1;
      btn.addEventListener("click", () => selectCompareTab(comp.id, false));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const delta = e.key === "ArrowRight" ? 1 : -1;
          const next = COMPARISONS[(idx + delta + COMPARISONS.length) % COMPARISONS.length];
          selectCompareTab(next.id, true);
        }
      });
      compareTabs.appendChild(btn);
    });
  }

  function renderCompareStage() {
    const comp = COMPARISONS.find((c) => c.id === currentCompareId) || COMPARISONS[0];
    const copy = comp[currentLang];
    const sq = Boolean(comp.isSquare);
    compareShell.classList.toggle("is-square", sq);
    compareStage.classList.toggle("is-square", sq);
    compareBeforeImg.src = comp.before;
    compareBeforeImg.alt = copy.leftTag;
    compareAfterImg.src = comp.after;
    compareAfterImg.alt = copy.rightTag;
    compareLeftTag.textContent = copy.leftTag;
    compareRightTag.textContent = copy.rightTag;

    compareStage.style.setProperty("--pos", "50%");
    compareRange.value = "50";
    updateCompareTags(50);

    compareDetails.replaceChildren();
    compareDetails.appendChild(el("h3", "", copy.title));
    compareDetails.appendChild(el("p", "", copy.desc));

    const dl = el("dl", "spec-list");
    copy.specs.forEach(([k, v]) => {
      const row = el("div", "spec-row");
      row.appendChild(el("dt", "mono", k));
      row.appendChild(el("dd", "", v));
      dl.appendChild(row);
    });
    compareDetails.appendChild(dl);
  }

  function renderPipelines() {
    pipelineRows.replaceChildren();
    PIPELINES[currentLang].forEach((row) => {
      const tr = el("tr");
      tr.appendChild(el("td", "pipeline-name", row.name));
      tr.appendChild(el("td", "pipeline-desc", row.scope));
      tr.appendChild(el("td", "pipeline-output mono", row.output));
      tr.appendChild(el("td", "pipeline-stack mono", row.stack));
      pipelineRows.appendChild(tr);
    });
  }

  function renderTimeline() {
    timelineGroups.replaceChildren();
    TIMELINE_GROUPS[currentLang].forEach((group) => {
      const wrap = el("div", "timeline-group");
      wrap.appendChild(el("h3", "timeline-group-title", group.heading));
      const ol = el("ol", "timeline");
      group.items.forEach((item) => {
        const li = el("li", "timeline-item");
        li.appendChild(el("div", "timeline-dates mono", item.dates));
        const body = el("div");
        body.appendChild(el("h4", "timeline-role", item.role));
        body.appendChild(el("p", "timeline-org", item.org));
        body.appendChild(el("p", "timeline-note", item.note));
        li.appendChild(body);
        ol.appendChild(li);
      });
      wrap.appendChild(ol);
      timelineGroups.appendChild(wrap);
    });
  }

  function renderCooperation() {
    if (coopGrid) {
      coopGrid.replaceChildren();
      COOP_FORMATS[currentLang].forEach((fmt) => {
        const card = el("article", "coop-card");
        const head = el("div", "coop-head");
        head.appendChild(el("span", "coop-index mono", fmt.index));
        head.appendChild(el("span", "coop-tag mono", fmt.tag));
        card.appendChild(head);
        card.appendChild(el("h3", "coop-title", fmt.title));
        const ul = el("ul", "coop-list");
        fmt.points.forEach((pt) => ul.appendChild(el("li", "", pt)));
        card.appendChild(ul);
        coopGrid.appendChild(card);
      });
    }
    if (processStrip) {
      processStrip.replaceChildren();
      PROCESS_STEPS[currentLang].forEach(([num, label]) => {
        const li = el("li", "process-step");
        li.appendChild(el("span", "process-num mono", num));
        li.appendChild(el("span", "process-text", label));
        processStrip.appendChild(li);
      });
    }
  }

  function getBriefFormatLabel() {
    const dict = I18N[currentLang];
    if (currentBriefFormat === "retainer") return dict.chipRetainer;
    if (currentBriefFormat === "project") return dict.chipProject;
    return dict.chipFulltime;
  }

  function updateBriefLinks() {
    if (!briefTgLink || !briefMailLink) return;
    const dict = I18N[currentLang];
    const fmtLabel = getBriefFormatLabel();
    const note = (briefInput ? briefInput.value : "").trim();
    const body = note
      ? `${dict.briefPrefix} ${fmtLabel}\n\n${note}`
      : `${dict.briefPrefix} ${fmtLabel}`;
    const subject = `${dict.briefSubjectPrefix} ${fmtLabel}`;
    briefTgLink.href = `https://t.me/SergeySergeevichBusiness?text=${encodeURIComponent(body)}`;
    briefMailLink.href = `mailto:korzhakovsergeywork@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === "ru" ? "ru" : "en";
    if (persist) {
      try {
        window.localStorage.setItem("sk_portfolio_lang", currentLang);
      } catch (_) {}
    }

    document.documentElement.lang = currentLang;
    const dict = I18N[currentLang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key]) node.textContent = dict[key];
    });

    if (primaryNav) primaryNav.setAttribute("aria-label", dict.ariaNav);
    const mobileNavEl = document.getElementById("mobileNav");
    if (mobileNavEl) mobileNavEl.setAttribute("aria-label", dict.ariaMobileNav);
    const brandLinkEl = document.getElementById("brandLink");
    if (brandLinkEl) brandLinkEl.setAttribute("aria-label", dict.ariaBrand);
    if (processStrip) processStrip.setAttribute("aria-label", dict.ariaProcess);
    if (briefChips) briefChips.setAttribute("aria-label", dict.ariaBriefChips);
    if (langSwitch) langSwitch.setAttribute("aria-label", dict.ariaLang);
    if (compareTabs) compareTabs.setAttribute("aria-label", dict.ariaCompareTabs);
    if (compareRange) compareRange.setAttribute("aria-label", dict.ariaCompareRange);
    if (modalPrevBtn) modalPrevBtn.setAttribute("aria-label", dict.ariaPrevCase);
    if (modalNextBtn) modalNextBtn.setAttribute("aria-label", dict.ariaNextCase);
    if (briefInput) briefInput.placeholder = dict.briefPlaceholder;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
    });

    heroCvBtn.href = dict.cvFile;
    heroCvBtn.download = dict.cvDownloadName;

    syncHeroPlayLabel();
    renderWork();
    renderCompareTabs();
    renderCompareStage();
    renderPipelines();
    renderTimeline();
    renderCooperation();
    updateBriefLinks();
    updateHeroTelemetry();
  }

  function openModal({ title, src, poster = "", isVertical = false, metaRows, caseIndex = -1, preserveFocus = false }) {
    if (!preserveFocus) {
      lastFocusedEl = document.activeElement;
      if (heroVideo) {
        heroWasPlayingBeforeModal = !heroVideo.paused;
        heroVideo.pause();
      }
    }

    activeCaseIndex = caseIndex;
    modalTitle.textContent = title;
    modalVideo.pause();
    if (poster) {
      modalVideo.poster = poster;
    } else {
      modalVideo.removeAttribute("poster");
    }
    modalVideo.src = src;
    modalVideo.currentTime = 0;

    const hasMeta = Boolean(metaRows && metaRows.length > 0);
    modalDialog.classList.toggle("is-showreel", !hasMeta);
    modalDialog.classList.toggle("is-vertical", Boolean(hasMeta && isVertical));
    if (modalNav) {
      const showNav = caseIndex >= 0 && CASES.length > 1;
      modalNav.hidden = !showNav;
      if (showNav && modalCounter) {
        modalCounter.textContent = `${caseIndex + 1} / ${CASES.length}`;
      }
    }

    modalMeta.replaceChildren();
    if (hasMeta) {
      modalMeta.hidden = false;
      metaRows.forEach(([label, val]) => {
        const cell = el("div", "meta-cell");
        cell.appendChild(el("dt", "mono", label));
        cell.appendChild(el("dd", "", val));
        modalMeta.appendChild(cell);
      });
    } else {
      modalMeta.hidden = true;
    }

    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (!preserveFocus) closeModalBtn.focus();
    const p = modalVideo.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  }

  function openCaseModal(item, preserveFocus = false) {
    const idx = CASES.findIndex((c) => c.id === item.id);
    const copy = item[currentLang];
    const dict = I18N[currentLang];
    openModal({
      title: `${copy.title} (${item.format}, ${item.duration})`,
      src: item.full,
      poster: item.poster || "",
      isVertical: item.format === "9:16",
      caseIndex: idx,
      preserveFocus,
      metaRows: [
        [dict.metaTask, copy.task],
        [dict.metaPipeline, copy.pipeline],
        [dict.metaRole, copy.role],
        [dict.metaStack, copy.stack],
        [dict.metaTurnaround, copy.turnaround]
      ]
    });
  }

  function stepCaseModal(delta) {
    if (activeCaseIndex < 0 || CASES.length < 2) return;
    const nextIdx = (activeCaseIndex + delta + CASES.length) % CASES.length;
    openCaseModal(CASES[nextIdx], true);
  }

  function closeModal() {
    if (!videoModal.classList.contains("is-open")) return;
    activeCaseIndex = -1;
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.removeAttribute("poster");
    modalVideo.load();
    videoModal.classList.remove("is-open");
    modalDialog.classList.remove("is-showreel", "is-vertical");
    if (modalNav) modalNav.hidden = true;
    videoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (heroVideo && heroWasPlayingBeforeModal && !prefersReducedMotion) {
      heroVideo.play().catch(() => {});
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function copyWithFeedback(value, btn, defaultKey, copiedKey, liveKey) {
    const flashCopied = () => {
      if (btn._copyTimer) window.clearTimeout(btn._copyTimer);
      btn.textContent = I18N[currentLang][copiedKey];
      if (copyLiveStatus) copyLiveStatus.textContent = I18N[currentLang][liveKey];
      btn._copyTimer = window.setTimeout(() => {
        btn.textContent = I18N[currentLang][defaultKey];
        btn._copyTimer = null;
      }, 1800);
    };
    const fallbackCopy = () => {
      try {
        const ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) flashCopied();
      } catch (_) {}
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(flashCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  // Event wiring
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
  });

  if (compareRange) {
    const updateSlider = () => {
      compareStage.style.setProperty("--pos", `${compareRange.value}%`);
      updateCompareTags(compareRange.value);
    };
    compareRange.addEventListener("input", updateSlider);
    compareRange.addEventListener("change", updateSlider);
  }

  if (heroVideo) {
    if (prefersReducedMotion) {
      heroVideo.removeAttribute("autoplay");
      heroVideo.pause();
    }
    heroVideo.addEventListener("play", () => {
      syncHeroPlayLabel();
      startTelemetryLoop();
    });
    heroVideo.addEventListener("pause", () => {
      syncHeroPlayLabel();
      stopTelemetryLoop();
      updateHeroTelemetry();
    });
    heroVideo.addEventListener("timeupdate", () => updateHeroTelemetry());
    toggleHeroPlay.addEventListener("click", () => {
      if (heroVideo.paused) {
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
      syncHeroPlayLabel();
    });
  }

  openShowreelBtn.addEventListener("click", () => {
    openModal({
      title: I18N[currentLang].showreelTitle,
      src: "assets/media/showreel.mp4",
      poster: "assets/media/hero-poster.jpg",
      metaRows: [],
      caseIndex: -1
    });
  });

  if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => stepCaseModal(-1));
  if (modalNextBtn) modalNextBtn.addEventListener("click", () => stepCaseModal(1));

  closeModalBtn.addEventListener("click", closeModal);
  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!videoModal.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key === "ArrowLeft" && activeCaseIndex >= 0 && document.activeElement !== modalVideo) {
      e.preventDefault();
      stepCaseModal(-1);
      return;
    }
    if (e.key === "ArrowRight" && activeCaseIndex >= 0 && document.activeElement !== modalVideo) {
      e.preventDefault();
      stepCaseModal(1);
      return;
    }
    if (e.key === "Tab") {
      const focusable = Array.from(
        videoModal.querySelectorAll(
          'button:not([disabled]), video[controls], a[href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((node) => !node.closest("[hidden]") && node.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  if (copyTgBtn) {
    copyTgBtn.addEventListener("click", () => {
      copyWithFeedback("@SergeySergeevichBusiness", copyTgBtn, "copyTg", "copiedTg", "copiedTgLive");
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", () => {
      copyWithFeedback("korzhakovsergeywork@gmail.com", copyEmailBtn, "copyEmail", "copiedEmail", "copiedEmailLive");
    });
  }

  if (briefChips) {
    briefChips.querySelectorAll(".brief-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        currentBriefFormat = chip.dataset.format || "fulltime";
        briefChips.querySelectorAll(".brief-chip").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === chip));
        });
        updateBriefLinks();
      });
    });
  }

  if (briefInput) {
    briefInput.addEventListener("input", updateBriefLinks);
  }

  applyLanguage(currentLang, false);
  if (heroVideo) {
    heroVideo.addEventListener("seeked", () => updateHeroTelemetry());
    if (!heroVideo.paused) {
      startTelemetryLoop();
    }
  }
})();
