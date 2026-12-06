// ===== فایل محتوا: برای تغییر ویدیوها، پروژه‌ها، لینک‌ها و رزومه فقط همین فایل را ویرایش کنید =====
// Edit only this file to update videos, projects, links and the profile.
window.SITE = {
  email: "tadvinbashi@gmail.com",
  // اگر لینکی خالی باشد، دکمه‌اش نمایش داده نمی‌شود.
  social: {
    whatsapp:  "https://wa.me/989016769826",
    telegram:  "https://t.me/TadvinBashi",
    instagram: "https://instagram.com/tadvinbashi",
    linkedin:  "",
    youtube:   "",
    vimeo:     ""
  },
  // آیدی فرم را از formspree.io بگیرید (مثلاً https://formspree.io/f/abcdwxyz)
  formEndpoint: "",
  // شوریل: src = لینک یوتیوب/ویمئو یا mp4 (صفحه انگلیسی)، srcFa = لینک آپارات (صفحه فارسی)
  showreel: { src: "", srcFa: "", poster: "" },

  // هر پروژه:
  //   group: industrial | commercial | podcast | ai | gaming | reels | design | beforeafter
  //   format: "wide" (ویدیوی افقی) | "vertical" (ویدیوی عمودی) | "image" (طراحی) | "compare" (قبل و بعد)
  //   ویدیو: video = یوتیوب/ویمئو/mp4 ، videoFa = آپارات (برای صفحه فارسی)
  //   تصویر طراحی: image = مسیر عکس (مثلاً "assets/poster1.jpg")
  //   قبل و بعد: before و after = مسیر دو عکس
  //   thumb = تصویر کاور کارت | real:true وقتی کار واقعی است (برچسب «مفهومی» برداشته می‌شود)
  projects: [
    { group:"industrial", format:"wide", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Industrial Film", fa:"فیلم صنعتی"},
      cat:{en:"Corporate & Industrial Video", fa:"ویدیوهای شرکتی و صنعتی"},
      desc:{en:"Editing for factories, heavy industry and brand storytelling.", fa:"تدوین برای کارخانه‌ها، صنایع سنگین و روایت برند."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"commercial", format:"wide", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Commercial", fa:"تبلیغاتی"},
      cat:{en:"Promotional & Advertising Videos", fa:"ویدیوهای تبلیغاتی و پروموشن"},
      desc:{en:"Product storytelling, clean transitions and advertising edits.", fa:"روایت محصول، ترنزیشن‌های تمیز و تدوین تبلیغاتی."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"podcast", format:"wide", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Podcast", fa:"پادکست"},
      cat:{en:"Podcast & Interview Editing", fa:"تدوین پادکست و مصاحبه"},
      desc:{en:"Multi-camera editing, audio cleanup, subtitles and social cutdowns.", fa:"تدوین چنددوربینه، بهبود صدا، زیرنویس و نسخه‌های کوتاه."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"ai", format:"wide", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"AI Video", fa:"ویدیوی هوش مصنوعی"},
      cat:{en:"AI-Assisted Video Production", fa:"تولید ویدیو با کمک هوش مصنوعی"},
      desc:{en:"Cinematic AI scenes, image animation and creative visual development.", fa:"صحنه‌های سینمایی هوش مصنوعی، متحرک‌سازی تصویر و توسعه ایده بصری."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"gaming", format:"wide", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Gaming Montage", fa:"مونتاژ گیمینگ"},
      cat:{en:"Gaming Video Editing", fa:"تدوین ویدیوهای گیمینگ"},
      desc:{en:"Montages, highlights and YouTube content for gamers and teams.", fa:"مونتاژ، هایلایت و محتوای یوتیوب برای گیمرها و تیم‌ها."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"reels", format:"wide", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Titles & Lower Thirds", fa:"تیتر و لوئر‌ثرد"},
      cat:{en:"Motion Graphics", fa:"موشن‌گرافیک"},
      desc:{en:"Animated titles, lower thirds and branded motion elements.", fa:"تیتراژ متحرک، لوئر‌ثرد و المان‌های موشن برند."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"beforeafter", format:"compare", real:false, thumb:"", before:"", after:"",
      title:{en:"Color Grading", fa:"اصلاح رنگ"},
      cat:{en:"Before / After", fa:"قبل و بعد"},
      desc:{en:"Raw footage next to the graded result. Drag to compare.", fa:"فوتیج خام کنار نتیجه نهایی. برای مقایسه بکشید."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    // ----- ویدیوهای عمودی (9:16) -----
    { group:"reels", format:"vertical", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Food Reel", fa:"ریل غذا"},
      cat:{en:"Vertical Video", fa:"ویدیوی عمودی"},
      desc:{en:"Short vertical food content for restaurants and cafes.", fa:"ریل کوتاه عمودی برای رستوران‌ها و کافه‌ها."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"reels", format:"vertical", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Product Reel", fa:"ریل محصول"},
      cat:{en:"Vertical Video", fa:"ویدیوی عمودی"},
      desc:{en:"Vertical product storytelling with clean transitions.", fa:"روایت عمودی محصول با ترنزیشن‌های تمیز."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"reels", format:"vertical", real:false, thumb:"", video:"", videoFa:"",
      title:{en:"Motion Graphics", fa:"موشن‌گرافیک"},
      cat:{en:"Motion Graphics", fa:"موشن‌گرافیک"},
      desc:{en:"Animated typography and short motion pieces.", fa:"تایپوگرافی متحرک و کارهای کوتاه موشن."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    // ----- طراحی -----
    { group:"design", format:"image", real:false, thumb:"", image:"",
      title:{en:"YouTube Thumbnail", fa:"تامنیل یوتیوب"},
      cat:{en:"Cover Design", fa:"طراحی کاور"},
      desc:{en:"Thumbnails designed to match the video style.", fa:"تامنیل هماهنگ با سبک ویدیو."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"design", format:"image", real:false, thumb:"", image:"",
      title:{en:"Poster", fa:"پوستر"},
      cat:{en:"Poster Design", fa:"طراحی پوستر"},
      desc:{en:"Posters and flyers for events and brands.", fa:"پوستر و فلایر برای رویدادها و برندها."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"design", format:"image", real:false, thumb:"", image:"",
      title:{en:"Podcast Cover", fa:"کاور پادکست"},
      cat:{en:"Cover Design", fa:"طراحی کاور"},
      desc:{en:"Cover art and episode graphics.", fa:"کاور پادکست و گرافیک اپیزودها."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { group:"design", format:"image", real:false, thumb:"", image:"",
      title:{en:"Story Cover", fa:"کاور استوری"},
      cat:{en:"Social Graphics", fa:"گرافیک شبکه اجتماعی"},
      desc:{en:"Highlight covers and story templates.", fa:"کاور هایلایت و قالب استوری."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} }
  ],

  // رزومه و معرفی: وقتی متن واقعی را نوشتید enabled را true کنید. چیزی که واقعی نیست ننویسید.
  profile: {
    enabled: false,
    name:  { en: "", fa: "" },
    title: { en: "", fa: "" },
    bio:   { en: [], fa: [] },
    skills:{ en: [], fa: [] },
    tools: [],
    experience: [],
    resume: { en: "", fa: "" }
  }
};

