// ===== فایل محتوا: فقط همین فایل را برای تغییر پروژه‌ها، لینک‌ها و ویدئو ویرایش کنید =====
// Edit only this file to update projects, links and the showreel.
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
  // ویدئوی شوریل: فایل mp4 در پوشه assets یا لینک YouTube/Vimeo. poster = تصویر کاور.
  showreel: { src: "", poster: "" },
  // برای هر پروژه: real:true وقتی کار واقعی است. thumb = مسیر تصویر، video = لینک یا mp4.
  projects: [
    { id:"industrial", real:false, thumb:"", video:"",
      title:{en:"Industrial Film", fa:"فیلم صنعتی"},
      cat:{en:"Corporate & Industrial Video", fa:"ویدیوهای شرکتی و صنعتی"},
      desc:{en:"Editing for factories, heavy industry and brand storytelling.", fa:"تدوین برای کارخانه‌ها، صنایع سنگین و روایت برند."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { id:"commercial", real:false, thumb:"", video:"",
      title:{en:"Commercial", fa:"تبلیغاتی"},
      cat:{en:"Promotional & Advertising Videos", fa:"ویدیوهای تبلیغاتی و پروموشن"},
      desc:{en:"Product storytelling, clean transitions and advertising edits.", fa:"روایت محصول، ترنزیشن‌های تمیز و تدوین تبلیغاتی."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { id:"podcast", real:false, thumb:"", video:"",
      title:{en:"Podcast", fa:"پادکست"},
      cat:{en:"Podcast & Interview Editing", fa:"تدوین پادکست و مصاحبه"},
      desc:{en:"Multi-camera editing, audio cleanup, subtitles and social cutdowns.", fa:"تدوین چنددوربینه، بهبود صدا، زیرنویس و نسخه‌های کوتاه."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} },
    { id:"ai", real:false, thumb:"", video:"",
      title:{en:"AI Video", fa:"ویدیوی هوش مصنوعی"},
      cat:{en:"AI-Assisted Video Production", fa:"تولید ویدیو با کمک هوش مصنوعی"},
      desc:{en:"Cinematic AI scenes, image animation and creative visual development.", fa:"صحنه‌های سینمایی هوش مصنوعی، متحرک‌سازی تصویر و توسعه ایده بصری."},
      details:{en:"", fa:""}, credits:{en:"", fa:""} }
  ]
};
