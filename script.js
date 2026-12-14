const activities = [
  {
    title: "أصف الصورة",
    area: "النشاط اللغوي",
    time: "15 دقيقة",
    icon: "🖼️",
    color: "#ef8a72",
    light: "#fff0eb",
    place: "قاعة النشاط",
    strategy: "الحوار والمناقشة والتعلم من خلال الصورة",
    objectives: ["ذكر ثلاثة أشياء يراها الطفل في الصورة.", "تكوين جملة بسيطة لوصف أحد عناصر الصورة.", "الاستماع إلى الزملاء وانتظار الدور في الحديث."],
    method: ["تعرض المعلمة صورة حديقة وتسأل: ماذا تلاحظون؟ وأين يمكن أن يكون هذا المكان؟", "يتأمل الأطفال الصورة، ثم يصف كل طفل عنصرًا منها بجملة بسيطة.", "يختار كل طفل عنصرًا ويصفه، ثم تثني المعلمة على تنوع الإجابات."],
    evaluation: "تسمية عناصر الصورة وتكوين جمل مفهومة والاستماع للآخرين.",
    game: { question: "اختر وصفًا مناسبًا للشجرة:", options: ["الشجرة خضراء", "الشجرة تطير", "الشجرة باردة"], answer: "الشجرة خضراء" }
  },
  {
    title: "صنف الأشكال الهندسية",
    area: "النشاط الرياضي",
    time: "15 دقيقة",
    icon: "🔺",
    color: "#6d86d8",
    light: "#edf1ff",
    place: "ركن الرياضيات",
    strategy: "التعلم باللعب والتصنيف العملي",
    objectives: ["تمييز الدائرة والمربع والمثلث.", "تصنيف الأشكال وفق شكلها.", "استخدام أسماء الأشكال استخدامًا صحيحًا."],
    method: ["تعرض المعلمة الأشكال واحدة تلو الأخرى وتطلب ذكر الاسم.", "يضع الطفل شكلًا في السلة المناسبة ويذكر اسمه.", "يراجع الأطفال التصنيف ويبحثون عن أشكال تشبهها في القاعة."],
    evaluation: "التعرف على الأشكال ووضع كل شكل في المجموعة المناسبة.",
    game: { question: "في أي سلة نضع المثلث؟", options: ["سلة المثلثات", "سلة الدوائر", "سلة الألوان"], answer: "سلة المثلثات" }
  },
  {
    title: "ماذا يطفو وماذا يغوص؟",
    area: "النشاط العلمي",
    time: "20 دقيقة",
    icon: "💧",
    color: "#4ba8bd",
    light: "#eaf8fa",
    place: "ركن العلوم",
    strategy: "الاستكشاف والتجريب والتنبؤ",
    objectives: ["التنبؤ بما إذا كان الجسم سيطفو أم سيغوص.", "ملاحظة نتيجة تجربة بسيطة.", "تصنيف الأشياء إلى تطفو وتغوص."],
    method: ["تعرض المعلمة وعاء الماء والأشياء وتسأل عن توقعات الأطفال.", "يتنبأ الأطفال بالنتيجة قبل وضع كل جسم، ثم يلاحظون ما حدث.", "يصنفون صور الأشياء في مجموعتي: يطفو ويغوص."],
    evaluation: "المشاركة في التنبؤ والملاحظة وتصنيف الأشياء حسب النتيجة.",
    game: { question: "هل تتوقع أن الحجر سيطفو أم يغوص؟", options: ["يغوص", "يطفو", "يختفي"], answer: "يغوص" }
  },
  {
    title: "شجرة بأوراق ملونة",
    area: "النشاط الفني",
    time: "20 دقيقة",
    icon: "🎨",
    color: "#d79e48",
    light: "#fff5df",
    place: "ركن الفن",
    strategy: "التعلم بالممارسة والتعبير الفني الحر",
    objectives: ["استخدام الألوان والخامات في عمل فني بسيط.", "تنمية التآزر بين العين واليد.", "التعبير عن الاختيارات الفنية بحرية."],
    method: ["تعرض المعلمة شجرة وتسأل عن ألوان أوراقها.", "يختار الطفل الألوان ويلصق الأوراق حول الأغصان.", "يعرض الأطفال أعمالهم ويذكرون اللون الذي اختاروه إن أرادوا."],
    evaluation: "ملاحظة المشاركة واستخدام الخامات وتشجيع التعبير الفني.",
    game: { question: "اختر لونًا للأوراق:", options: ["أخضر", "أبيض", "شفاف"], answer: "أخضر" }
  },
  {
    title: "الأرنب الذي شارك جزرتَه",
    area: "النشاط القصصي",
    time: "15 دقيقة",
    icon: "📚",
    color: "#aa78b8",
    light: "#f6edf8",
    place: "ركن القصة",
    strategy: "السرد القصصي والحوار والتنبؤ بالأحداث",
    objectives: ["الاستماع إلى أحداث القصة بتركيز.", "ترتيب أحداث القصة ترتيبًا بسيطًا.", "استنتاج أهمية المشاركة مع الآخرين."],
    method: ["تعرض المعلمة صورة الأرنب وتحفز الأطفال على التنبؤ.", "تسرد المعلمة قصة مشاركة الأرنب جزرتَه مع السلحفاة والعصفور.", "يعيد الأطفال ترتيب الصور ويذكرون تصرف الأرنب مع أصدقائه."],
    evaluation: "انتباه الأطفال وتذكر أحد أحداث القصة وترتيب الصور.",
    game: { question: "ماذا فعل الأرنب بالجزرة؟", options: ["شاركها", "أخفها", "رمى بها"], answer: "شاركها" }
  },
  {
    title: "أغنية الألوان",
    area: "النشاط الموسيقي",
    time: "10 دقائق",
    icon: "🎵",
    color: "#ed8d9d",
    light: "#fff0f3",
    place: "قاعة النشاط",
    strategy: "الغناء والمحاكاة والإيقاع",
    objectives: ["تمييز الألوان المذكورة في الأغنية.", "تنسيق التصفيق مع الإيقاع.", "المشاركة في الغناء الجماعي."],
    method: ["تعرض المعلمة بطاقات الألوان وتطلب تسمية كل لون.", "تردد المعلمة كلمات الأغنية ويكررها الأطفال مع التصفيق.", "تعيد الأغنية بإيقاع بطئ ثم أسرع قليلًا مع وضوح الكلمات."],
    evaluation: "ملاحظة المشاركة والاستجابة للإيقاع وتمييز الألوان.",
    game: { question: "أي لون يشبه التفاح؟", options: ["أحمر", "أزرق", "أصفر"], answer: "أحمر" }
  },
  {
    title: "في عيادة الطبيب",
    area: "النشاط المسرحي",
    time: "15 دقيقة",
    icon: "🩺",
    color: "#6bb79a",
    light: "#edf8f3",
    place: "ركن اللعب التخييلي",
    strategy: "لعب الأدوار والتمثيل الحر",
    objectives: ["تبادل الأدوار مع الزملاء.", "استخدام عبارات مناسبة في موقف مألوف.", "التعبير عن احتياجات الشخصية التي يمثلها الطفل."],
    method: ["تسأل المعلمة الأطفال عما يفعله الطبيب عند زيارة طفل متعب.", "يمثل الطبيب والمريض حوارًا بسيطًا ويبدلان الأدوار.", "يتحدث الأطفال عن دور الطبيب والمريض ويستعرضون الأدوات."],
    evaluation: "ملاحظة المشاركة وتبادل الأدوار واستخدام عبارات مناسبة.",
    game: { question: "ماذا يقول المريض للطبيب؟", options: ["أشعر بألم", "أنا أحب الرسم", "هذا منزلي"], answer: "أشعر بألم" }
  },
  {
    title: "اقفز داخل الأطواق",
    area: "النشاط الحركي",
    time: "10–15 دقيقة",
    icon: "🏃",
    color: "#7da86d",
    light: "#eef7e9",
    place: "مساحة آمنة في القاعة أو الفناء",
    strategy: "اللعب الحركي والتعلم بالممارسة",
    objectives: ["القفز داخل الأطواق مع الحفاظ على التوازن.", "اتباع تعليمات الحركة البسيطة.", "انتظار الدور والحفاظ على مسافة آمنة."],
    method: ["تجمع المعلمة الأطفال وتبدأ بحركات إحماء بسيطة وقواعد السلامة.", "يتحرك كل طفل بالتتابع ويقفز داخل الأطواق.", "يستطيع الطفل المشي داخل الأطواق ويمارس الحركة بهدوء."],
    evaluation: "ملاحظة الالتزام بالتعليمات والمشاركة والحركة بأمان.",
    game: { question: "ماذا تفعل قبل القفز؟", options: ["أحافظ على توازني", "أدفع زميلي", "أركض بلا توقف"], answer: "أحافظ على توازني" }
  }
];

const activitiesEl = document.getElementById("activities");
const detailEl = document.getElementById("detail");
const detailContent = document.getElementById("detailContent");
const viewed = new Set(JSON.parse(localStorage.getItem("viewedActivities") || "[]"));

function renderCards() {
  activitiesEl.innerHTML = activities.map((activity, index) => `
    <button class="activity-card ${viewed.has(index) ? "completed" : ""}" style="--card-color:${activity.color}" data-index="${index}" aria-label="فتح ${activity.title}">
      <div class="activity-card__top">
        <span class="activity-card__number">${index + 1}</span>
        <span class="activity-card__icon">${activity.icon}</span>
      </div>
      <h2>${activity.title}</h2>
      <p>${activity.area} • ${activity.time}</p>
      <span class="activity-card__status">${viewed.has(index) ? "✓" : "○"}</span>
    </button>
  `).join("");
  updateProgress();
}

function openActivity(index) {
  const activity = activities[index];
  viewed.add(index);
  localStorage.setItem("viewedActivities", JSON.stringify([...viewed]));
  renderCards();

  detailContent.innerHTML = `
    <div class="detail-header" style="--detail-color:${activity.color};--detail-light:${activity.light}">
      <div class="detail-header__icon">${activity.icon}</div>
      <div>
        <h2>${activity.title}</h2>
        <p>${activity.area} • ${activity.place} • ${activity.time}</p>
      </div>
    </div>
    <div class="detail-grid" style="--detail-color:${activity.color};--detail-light:${activity.light}">
      <div class="detail-box">
        <h3>الأهداف السلوكية</h3>
        <ul>${activity.objectives.map(item => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="detail-box detail-box--wide">
        <h3>طريقة تقديم النشاط</h3>
        <ul>${activity.method.map(item => `<li>${item}</li>`).join("")}</ul>
      </div>
      <div class="detail-box">
        <h3>الاستراتيجية والوسيلة</h3>
        <p>${activity.strategy}</p>
        <p>مكان التنفيذ: ${activity.place}</p>
      </div>
      <div class="detail-box detail-box--wide">
        <h3>التقويم</h3>
        <p>${activity.evaluation}</p>
      </div>
    </div>
    <div class="mini-game" style="--detail-color:${activity.color};--detail-light:${activity.light}">
      <strong>اختبار صغير: ${activity.game.question}</strong>
      <div class="mini-options">
        ${activity.game.options.map(option => `<button type="button" data-answer="${option}" data-correct="${activity.game.answer}">${option}</button>`).join("")}
      </div>
    </div>
    <div class="detail-actions">
      <button class="primary-btn" type="button" id="nextActivity" style="--detail-color:${activity.color}">${index === activities.length - 1 ? "العودة للنشاط الأول" : "النشاط التالي"}</button>
      <button class="secondary-btn" type="button" id="printActivity">طباعة النشاط</button>
    </div>
  `;

  detailEl.classList.add("open");
  detailEl.style.setProperty("--detail-color", activity.color);
  detailEl.style.setProperty("--detail-light", activity.light);

  document.querySelectorAll(".mini-options button").forEach(button => {
    button.addEventListener("click", () => {
      const isCorrect = button.dataset.answer === button.dataset.correct;
      button.classList.add(isCorrect ? "correct" : "wrong");
      if (!isCorrect) {
        setTimeout(() => button.classList.remove("wrong"), 800);
      }
    });
  });

  document.getElementById("nextActivity").addEventListener("click", () => openActivity((index + 1) % activities.length));
  document.getElementById("printActivity").addEventListener("click", () => window.print());
  detailEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

function updateProgress() {
  const count = viewed.size;
  document.getElementById("progressLabel").textContent = `${count} من 8`;
  document.getElementById("progressFill").style.width = `${count / 8 * 100}%`;
  const track = document.querySelector(".progress-track");
  track.setAttribute("aria-valuenow", count);
}

activitiesEl.addEventListener("click", event => {
  const card = event.target.closest(".activity-card");
  if (card) openActivity(Number(card.dataset.index));
});

document.getElementById("closeDetail").addEventListener("click", () => {
  detailEl.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderCards();
