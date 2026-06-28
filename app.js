const cvInput = document.querySelector("#cvInput");
const jobInput = document.querySelector("#jobInput");
const loadCvButton = document.querySelector("#loadCvButton");
const loadJobButton = document.querySelector("#loadJobButton");
const matchScore = document.querySelector("#matchScore");
const scoreTitle = document.querySelector("#scoreTitle");
const scoreSummary = document.querySelector("#scoreSummary");
const strategyTitle = document.querySelector("#strategyTitle");
const strategyText = document.querySelector("#strategyText");
const matchedSkills = document.querySelector("#matchedSkills");
const gapList = document.querySelector("#gapList");
const projectIdea = document.querySelector("#projectIdea");
const questionList = document.querySelector("#questionList");
const actionPlan = document.querySelector("#actionPlan");
const scoreRing = document.querySelector(".score-ring");
const linkedInInput = document.querySelector("#linkedInInput");
const githubInput = document.querySelector("#githubInput");
const openLinkedInLink = document.querySelector("#openLinkedInLink");
const copyLinkedInButton = document.querySelector("#copyLinkedInButton");
const linkedInAbout = document.querySelector("#linkedInAbout");
const linkedInFeatured = document.querySelector("#linkedInFeatured");
const linkedInPost = document.querySelector("#linkedInPost");
const cvFileInput = document.querySelector("#cvFileInput");
const uploadStatus = document.querySelector("#uploadStatus");
const jobSearchInput = document.querySelector("#jobSearchInput");
const findJobsButton = document.querySelector("#findJobsButton");
const jobList = document.querySelector("#jobList");
const jobCount = document.querySelector("#jobCount");
const revisedCvOutput = document.querySelector("#revisedCvOutput");
const applicationMessage = document.querySelector("#applicationMessage");
const approveCvChange = document.querySelector("#approveCvChange");
const applyRevisionButton = document.querySelector("#applyRevisionButton");
const copyApplicationButton = document.querySelector("#copyApplicationButton");
const applyLink = document.querySelector("#applyLink");
const applicationStatus = document.querySelector("#applicationStatus");
const applicationLanguage = document.querySelector("#applicationLanguage");
const jobSource = document.querySelector("#jobSource");
const apiEndpointInput = document.querySelector("#apiEndpointInput");
const apiStatus = document.querySelector("#apiStatus");

const sampleCv = `Senior Full Stack Developer | AI destekli yazilim gelistirme

Teknik yetenekler:
C#, .NET 6+, ASP.NET MVC, Web API, Microservices, CQRS, MediatR, EF Core, Dapper, LINQ, Repository Pattern, MSSQL, Redis, MongoDB, React, Redux, TypeScript, DevExtreme, JavaScript, Docker, Git, Azure DevOps, CI/CD, Agile/Scrum, JWT, OAuth2, AI-assisted development, prompt engineering, agent workflow.

Deneyim:
Kurumsal sürdürülebilirlik platformunda survey, assessment, dashboard ve raporlama modülleri geliştirdim. Concurrency yönetimi, tab locking, distributed lock, SQL execution plan analizi, procedure refactoring ve index tuning yaptım.

Sigorta sektöründe trafik, kasko ve tamamlayıcı sağlık teklif/poliçe süreçlerinde full-stack geliştirme yaptım. Redis cache, MongoDB, React formlar, validasyon akışları, JWT authentication ve role-based authorization geliştirdim.

AI odaklı çalışma:
Prompt kalitesi, CV-iş ilanı eşleştirme, agent görev akışı ve AI destekli frontend üretkenliği üzerine küçük portfolyo projeleri hazırlıyorum.`;

const sampleJob = `Senior Full Stack Developer | AI-enabled product team

Aranan nitelikler:
.NET 6+, C#, Web API, microservice architecture, React, TypeScript, SQL Server, Redis, Docker, CI/CD, Azure DevOps, authentication, authorization, clean architecture, performance optimization, AI-assisted development, prompt engineering.

Sorumluluklar:
Kurumsal ürünlerde dashboard, raporlama ve dinamik form akışları geliştirmek. API performansını iyileştirmek, code review yapmak, teknik kararları dokümante etmek, yüksek trafikli sistemlerde güvenilirlik ve ölçeklenebilirlik sağlamak.

Artı değer:
AI destekli geliştirme araçlarını kullanmak, prompt engineering ile analiz ve dokümantasyon süreçlerini hızlandırmak, test otomasyonu, cloud deployment ve observability deneyimi.`;

const demoJobs = [
  {
    id: "fullstack-ai",
    title: "Senior Full Stack Developer | AI-enabled Product Team",
    company: "ScaleTech",
    location: "Remote / Istanbul",
    url: "https://www.linkedin.com/jobs/",
    text: sampleJob,
  },
  {
    id: "dotnet-react",
    title: "Senior .NET & React Developer",
    company: "FinNova",
    location: "Hybrid / Istanbul",
    url: "https://www.linkedin.com/jobs/",
    text: `Senior .NET & React Developer

Aranan nitelikler:
C#, .NET 6+, ASP.NET Web API, React, TypeScript, SQL Server, Redis, Docker, Azure DevOps, CI/CD, JWT, role-based authorization, performance optimization.

Sorumluluklar:
Finansal ürünlerde teklif, onay, dashboard ve raporlama akışlarını geliştirmek. API performansını ölçmek, SQL sorgularını optimize etmek, React form deneyimini iyileştirmek ve code review süreçlerine katkı sağlamak.

Artı değer:
AI-assisted development, prompt engineering, test automation ve clean architecture deneyimi.`,
  },
  {
    id: "backend-platform",
    title: "Senior Backend .NET Developer",
    company: "InsureCore",
    location: "Remote",
    url: "https://www.linkedin.com/jobs/",
    text: `Senior Backend .NET Developer

Aranan nitelikler:
.NET 6+, C#, Web API, microservices, CQRS, MediatR, SQL Server, Redis, MongoDB, distributed lock, concurrency, Docker, CI/CD, authentication, authorization.

Sorumluluklar:
Yüksek trafikli sigorta platformunda teklif ve poliçe servisleri geliştirmek. Cache stratejileri, veritabanı performansı, güvenlik ve entegrasyon API'leri üzerinde çalışmak.

Artı değer:
Observability, cloud deployment, AI tools ile teknik analiz ve dokümantasyon süreçlerini hızlandırma.`,
  },
  {
    id: "frontend-ai",
    title: "React Frontend Developer | AI Tools",
    company: "ProductLab",
    location: "Remote",
    url: "https://www.linkedin.com/jobs/",
    text: `React Frontend Developer | AI Tools

Aranan nitelikler:
React, TypeScript, JavaScript, component architecture, responsive UI, accessibility, dashboard, dynamic forms, API integration, testing, Playwright.

Sorumluluklar:
AI destekli ürünlerde kullanıcı panelleri, prompt analiz ekranları, sonuç kartları ve çok durumlu form akışları geliştirmek.

Artı değer:
.NET Web API bilgisi, prompt engineering, agent workflow ve GitHub Pages portfolyo deneyimi.`,
  },
];

let selectedJobId = demoJobs[0].id;
let currentAnalysis = null;
let apiJobs = [];

const skillGroups = [
  { label: ".NET / C#", aliases: [".net", "dotnet", "c#", "asp.net", "web api"] },
  { label: "React", aliases: ["react", "redux", "frontend"] },
  { label: "TypeScript", aliases: ["typescript", "javascript", "es6"] },
  { label: "SQL Server", aliases: ["mssql", "sql server", "procedure", "index", "trigger", "view"] },
  { label: "Performance", aliases: ["performance", "optimiz", "execution plan", "index tuning", "cache"] },
  { label: "Redis", aliases: ["redis"] },
  { label: "MongoDB", aliases: ["mongodb", "mongo"] },
  { label: "Microservices", aliases: ["microservice", "microservices", "cqrs", "mediatr"] },
  { label: "Docker", aliases: ["docker", "container"] },
  { label: "CI/CD", aliases: ["ci/cd", "azure devops", "pipeline"] },
  { label: "Security", aliases: ["jwt", "oauth", "authentication", "authorization", "role-based"] },
  { label: "AI Tools", aliases: ["ai", "prompt", "llm", "agent", "openai", "copilot"] },
  { label: "Testing", aliases: ["test", "unit test", "automation", "playwright"] },
  { label: "Cloud", aliases: ["azure", "aws", "cloud", "deployment"] },
  { label: "Observability", aliases: ["logging", "monitoring", "observability", "telemetry"] },
];

function normalize(text) {
  return text.toLocaleLowerCase("tr-TR");
}

function hasAny(text, aliases) {
  return aliases.some((alias) => text.includes(alias.toLocaleLowerCase("tr-TR")));
}

function activeJobs() {
  return jobSource.value === "api" && apiJobs.length ? apiJobs : demoJobs;
}

function getAnalysis(cvValue, jobValue) {
  const cvText = normalize(cvValue);
  const jobText = normalize(jobValue);
  const wanted = skillGroups.filter((skill) => hasAny(jobText, skill.aliases));
  const matched = wanted.filter((skill) => hasAny(cvText, skill.aliases));
  const missing = wanted.filter((skill) => !hasAny(cvText, skill.aliases));
  const baseScore = wanted.length ? Math.round((matched.length / wanted.length) * 100) : 0;
  const seniorBonus = /senior|manager|lead|lider|code review|architecture|mimari/.test(cvText) ? 6 : 0;
  const score = Math.min(100, baseScore + seniorBonus);

  return { score, matched, missing, wanted };
}

function analyze() {
  currentAnalysis = getAnalysis(cvInput.value, jobInput.value);
  const { score, matched, missing } = currentAnalysis;

  renderScore(score, matched, missing);
  renderMatched(matched);
  renderGaps(missing);
  renderProjectIdea(missing, matched);
  renderQuestions(missing, matched);
  renderActionPlan(score, missing);
  renderLinkedIn(score, matched, missing);
  renderApplication(score, matched, missing);
  renderJobMatches();
}

function renderScore(score, matched, missing) {
  matchScore.textContent = score;
  scoreRing.style.setProperty("--score-angle", `${score * 3.6}deg`);

  if (score >= 85) {
    scoreTitle.textContent = "Çok güçlü eşleşme";
    scoreSummary.textContent = `${matched.length} ana beceri doğrudan örtüşüyor. Başvuruda full-stack teknik liderlik, performans ve AI destekli geliştirme pratiğini öne çıkar.`;
    strategyTitle.textContent = "Full Stack + AI anlatımı";
    strategyText.textContent = "CV özetinde .NET, React, performans kazanımı ve AI araçlarıyla üretkenlik artışını birlikte göster.";
    return;
  }

  if (score >= 65) {
    scoreTitle.textContent = "Güçlü ama tamamlanabilir eşleşme";
    scoreSummary.textContent = `${matched.length} beceri eşleşiyor, ${missing.length} alan zayıf görünüyor. Eksikleri AI destekli küçük GitHub projeleriyle kanıtlamak iyi olur.`;
    strategyTitle.textContent = "Eksikleri projeye çevir";
    strategyText.textContent = "İlanda geçen ama CV'de az görünen konuları demo proje, README ve kısa vaka anlatımıyla destekle.";
    return;
  }

  scoreTitle.textContent = "Hedef pozisyonu netleştir";
  scoreSummary.textContent = "CV ile ilan arasında belirgin farklar var. Başvurmadan önce full-stack ana odağını koruyan, AI tarafını destekleyici anlatan bir CV özeti gerekir.";
  strategyTitle.textContent = "Odak daralt";
  strategyText.textContent = "Full-stack, backend veya frontend ağırlığını seçip CV ve GitHub profilini aynı hikayeye bağla.";
}

function renderMatched(matched) {
  matchedSkills.replaceChildren(
    ...matched.map((skill) => {
      const item = document.createElement("span");
      item.className = "chip";
      item.textContent = skill.label;
      return item;
    }),
  );
}

function renderGaps(missing) {
  const items = missing.length
    ? missing.slice(0, 6).map((skill) => gapItem(skill.label))
    : [successItem("İlanda aranan ana beceriler CV içinde güçlü görünüyor. Şimdi bunları ölçülebilir başarı cümleleriyle destekle.")];
  gapList.replaceChildren(...items);
}

function gapItem(label) {
  const li = document.createElement("li");
  li.innerHTML = `<strong>${label}</strong> alanı ilanda geçiyor ama CV'de yeterince görünmüyor. README, proje açıklaması veya CV özetinde kanıt ekle.`;
  return li;
}

function successItem(text) {
  const li = document.createElement("li");
  li.innerHTML = `<strong>İyi sinyal:</strong> ${text}`;
  return li;
}

function renderProjectIdea(missing, matched) {
  const needsAi = missing.some((skill) => skill.label === "AI Tools");
  const needsTesting = missing.some((skill) => skill.label === "Testing");
  const needsCloud = missing.some((skill) => skill.label === "Cloud");
  const hasInsurance = /sigorta|kasko|trafik|poliçe|teklif/i.test(cvInput.value);

  const title = hasInsurance ? "AI Insurance Quote Insight" : "AI Job Match Dashboard";
  const focus = needsAi
    ? "full-stack becerileri AI destekli analiz ve açıklanabilir skor mantığıyla birleştirmek"
    : "kurumsal dashboard, performans analizi ve karar destek ekranı";
  const extras = [
    needsTesting ? "Playwright veya unit test senaryosu ekle" : "README içinde karar mantığını açıkla",
    needsCloud ? "GitHub Pages yayını ve deployment notu ekle" : "GitHub Pages demo linki hazırla",
    matched.some((skill) => skill.label === "SQL Server") ? "SQL performans senaryosunu vaka olarak anlat" : "örnek veri setiyle sonuç üret",
  ];

  projectIdea.innerHTML = `
    <h3>${title}</h3>
    <p><strong>Odak:</strong> ${focus}.</p>
    <ul>
      <li>CV ve ilan metninden beceri eşleşmesi çıkarır.</li>
      <li>Eksik becerileri proje önerisine dönüştürür.</li>
      <li>${extras[0]}.</li>
      <li>${extras[1]}.</li>
      <li>${extras[2]}.</li>
    </ul>
  `;
}

function renderQuestions(missing, matched) {
  const baseQuestions = [
    "Yüksek trafikli bir API'de performans sorununu nasıl teşhis edersin?",
    "React form akışında validasyon, loading ve error state tasarımını nasıl kurarsın?",
    "JWT ve role-based authorization yapısında hangi güvenlik risklerine dikkat edersin?",
    "AI araçlarını full-stack geliştirme sürecinde nasıl kontrollü ve verimli kullanırsın?",
  ];
  const gapQuestions = missing.slice(0, 3).map((skill) => `${skill.label} deneyimini işte nasıl kullanacağını örnekle anlatır mısın?`);
  const seniorQuestion = matched.length > 6 ? ["Teknik kararlarını ekip ve iş birimleriyle nasıl görünür hale getirirsin?"] : [];
  const questions = [...baseQuestions, ...gapQuestions, ...seniorQuestion].slice(0, 6);

  questionList.replaceChildren(
    ...questions.map((question) => {
      const li = document.createElement("li");
      li.textContent = question;
      return li;
    }),
  );
}

function renderActionPlan(score, missing) {
  const plan = [
    ["Gün 1", "CV özetini Full Stack + AI destekli geliştirme odağıyla yeniden yaz."],
    ["Gün 2", "GitHub projesinin README dosyasına problem, çözüm ve özellikleri ekle."],
    ["Gün 3", missing.length ? `${missing[0].label} için küçük bir demo veya açıklama ekle.` : "En güçlü üç beceriyi ölçülebilir başarı cümlesine çevir."],
    ["Gün 4", "Projeye ekran görüntüsü, demo linki ve kurulum adımı ekle."],
    ["Gün 5", "Mülakat sorularına STAR formatında kısa cevaplar hazırla."],
    ["Gün 6", "LinkedIn başlığını Senior Full Stack Developer | AI-assisted Development çizgisine taşı."],
    ["Gün 7", score >= 70 ? "Başvuru listesini oluştur ve güçlü eşleşmelerden başla." : "Hedef pozisyonu daralt ve bir proje daha ekle."],
  ];

  actionPlan.replaceChildren(
    ...plan.map(([day, text]) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>${day}</strong><br />${text}`;
      return li;
    }),
  );
}

function renderLinkedIn(score, matched, missing) {
  const matchedLabels = matched.slice(0, 6).map((skill) => skill.label);
  const missingLabels = missing.slice(0, 3).map((skill) => skill.label);
  const strongestSkills = matchedLabels.length ? matchedLabels.join(", ") : ".NET, React ve SQL";
  const profileUrl = linkedInInput.value.trim() || "https://www.linkedin.com/in/cigdemaltinel";
  const projectUrl = githubInput.value.trim() || "GitHub proje linki";

  openLinkedInLink.href = profileUrl;

  linkedInAbout.textContent =
    `Senior Full Stack Developer olarak .NET, React, TypeScript ve SQL Server odakli kurumsal uygulamalar geliştiriyorum. ` +
    `Sigorta, sürdürülebilirlik, dashboard, dinamik form ve performans optimizasyonu deneyimimi AI-assisted development, prompt engineering ve agent workflow pratikleriyle birleştiriyorum.`;

  linkedInFeatured.textContent =
    `AI Job Match Dashboard: Full-stack adaylar için CV ve iş ilanı metinlerini karşılaştırarak ${score}% uyum skoru, güçlü beceri eşleşmeleri, eksik alan analizi, mülakat soruları ve başvuru planı üreten AI odaklı responsive frontend projesi. Demo/GitHub: ${projectUrl}`;

  linkedInPost.textContent =
    `Yeni portfolyo projem: AI Job Match Dashboard. CV ile iş ilanını karşılaştırıp teknik uyum skoru, güçlü beceriler ve gelişim alanları çıkarıyor. ` +
    `Öne çıkan eşleşmeler: ${strongestSkills}. ` +
    `${missingLabels.length ? `Gelişim odağı: ${missingLabels.join(", ")}. ` : ""}` +
    `Proje, full-stack geliştirme deneyimini AI destekli analiz ve karar destek yaklaşımıyla birleştirmek için hazırlandı. ${projectUrl}`;
}

function getFilteredJobs() {
  const query = normalize(jobSearchInput.value);
  const terms = query.split(/\s+/).filter(Boolean);

  return activeJobs()
    .filter((job) => {
      const haystack = normalize(`${job.title} ${job.company} ${job.location} ${job.text}`);
      return terms.length === 0 || terms.some((term) => haystack.includes(term));
    })
    .map((job) => ({
      ...job,
      analysis: getAnalysis(cvInput.value, job.text),
    }))
    .sort((a, b) => b.analysis.score - a.analysis.score);
}

function renderJobMatches() {
  const jobs = getFilteredJobs();
  jobCount.textContent = `${jobs.length} ilan`;

  jobList.replaceChildren(
    ...jobs.map((job) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "job-card";
      button.setAttribute("aria-pressed", String(job.id === selectedJobId));
      button.innerHTML = `
        <h3>${job.title}</h3>
        <p>${job.company} - ${job.location}</p>
        <div class="job-meta">
          <span>${job.analysis.score}% uyum</span>
          <span>${job.analysis.matched.length} eşleşme</span>
          <span>${job.analysis.missing.length} eksik</span>
        </div>
      `;
      button.addEventListener("click", () => selectJob(job.id));
      return button;
    }),
  );
}

function selectJob(jobId) {
  const job = activeJobs().find((item) => item.id === jobId);
  if (!job) return;

  selectedJobId = job.id;
  jobInput.value = job.text;
  approveCvChange.checked = false;
  applicationStatus.textContent = "Onay bekliyor";
  applyLink.href = job.url;
  analyze();
}

function renderApplication(score, matched, missing) {
  const selectedJob = activeJobs().find((job) => job.id === selectedJobId) || activeJobs()[0] || demoJobs[0];
  const missingLabels = missing.map((skill) => skill.label);
  const matchedLabels = matched.slice(0, 7).map((skill) => skill.label).join(", ");
  const isEnglish = applicationLanguage.value === "en";
  const additions = missingLabels.length
    ? `\n\nBu ilan icin guclendirilecek alanlar:\n${missingLabels.map((label) => `- ${label}: ilgili deneyim, proje veya ogrenme planiyla desteklenmeli.`).join("\n")}`
    : "\n\nBu ilan icin temel teknik eslesme guclu gorunuyor; olculebilir basari cumleleri one cikarilmali.";
  const englishAdditions = missingLabels.length
    ? `\n\nAreas to strengthen for this role:\n${missingLabels.map((label) => `- ${label}: support with relevant project work, experience notes, or a clear learning plan.`).join("\n")}`
    : "\n\nThe core technical match looks strong for this role. Emphasize measurable outcomes and business impact.";

  if (isEnglish) {
    revisedCvOutput.value =
      `Senior Full Stack Developer | .NET & React | AI-assisted Development\n\n` +
      `Full-stack developer experienced in building enterprise applications with C#, .NET 6+, Web API, React, TypeScript, SQL Server, Redis, MongoDB, and CI/CD practices. ` +
      `Strong background in dashboards, dynamic forms, reporting, performance optimization, authentication/authorization, and high-traffic API workflows. ` +
      `Uses AI-assisted development, prompt engineering, and agent workflow practices to improve analysis, documentation, and decision-support processes.` +
      englishAdditions;

    applicationMessage.value =
      `Hello,\n\nI am interested in the ${selectedJob.title} role. My full-stack experience with .NET, React, TypeScript, SQL Server, and performance-focused enterprise applications aligns well with this position.\n\n` +
      `Estimated match score for this role: ${score}%. Key matches: ${matchedLabels || "full-stack development, APIs, and enterprise dashboard experience"}.\n\n` +
      `I also use AI-assisted development and prompt engineering practices to improve analysis, documentation, and delivery quality in software development workflows.\n\n` +
      `I would be happy to discuss how my experience can contribute to your team.\n\nBest regards,\nCigdem Altinel`;
  } else {
    revisedCvOutput.value =
      `Senior Full Stack Developer | .NET & React | AI-assisted Development\n\n` +
      `C#, .NET 6+, Web API, React, TypeScript, SQL Server, Redis, MongoDB ve CI/CD deneyimiyle kurumsal uygulamalar gelistiren full-stack developer. ` +
      `Dashboard, dinamik form, raporlama, performans optimizasyonu, authentication/authorization ve yuksek trafikli API akislarinda deneyimli. ` +
      `AI-assisted development, prompt engineering ve agent workflow pratiklerini analiz, dokumantasyon ve karar destek sureclerini hizlandirmak icin kullanir.` +
      additions;

    applicationMessage.value =
      `Merhaba,\n\n${selectedJob.title} pozisyonu ile ilgileniyorum. .NET, React, TypeScript, SQL Server ve performans optimizasyonu odakli full-stack deneyimimin bu rol ile guclu sekilde ortustugunu dusunuyorum.\n\n` +
      `Bu ilan icin analiz edilen uyum skoru: ${score}%. One cikan eslesmeler: ${matchedLabels || "full-stack gelistirme, API ve kurumsal dashboard deneyimi"}.\n\n` +
      `AI-assisted development ve prompt engineering pratiklerini yazilim gelistirme surecinde daha hizli analiz, daha net dokumantasyon ve daha kontrollu teslimatlar icin kullaniyorum.\n\n` +
      `Gorusme firsati olursa detaylari paylasmaktan memnun olurum.\n\nTesekkurler,\nCigdem Altinel`;
  }

  applyLink.href = selectedJob.url;
}

function setApiStatus(message, type = "") {
  apiStatus.textContent = message;
  apiStatus.className = `api-status${type ? ` ${type}` : ""}`;
}

function normalizeApiJob(item, index) {
  const title = item.title || item.position || item.role || "Untitled job";
  const company = item.company?.display_name || item.company || item.organization || "Unknown company";
  const location =
    item.location?.display_name ||
    item.location ||
    item.city ||
    item.country ||
    "Remote / Not specified";
  const description = item.description || item.text || item.summary || "";
  const url = item.redirect_url || item.url || item.applyUrl || "#";

  return {
    id: `api-${item.id || index}`,
    title,
    company,
    location,
    url,
    text: `${title}\n\nCompany: ${company}\nLocation: ${location}\n\n${description}`,
  };
}

async function fetchApiJobs() {
  const endpoint = apiEndpointInput.value.trim();

  if (jobSource.value !== "api") {
    apiJobs = [];
    selectedJobId = demoJobs[0].id;
    selectJob(selectedJobId);
    setApiStatus("Demo ilanlar kullanılıyor. Gerçek API için güvenli bir proxy endpoint ekle.");
    return;
  }

  if (!endpoint) {
    apiJobs = [];
    renderJobMatches();
    setApiStatus("API proxy seçildi ama endpoint girilmedi. Örnek: https://your-domain.com/api/jobs", "warning");
    return;
  }

  try {
    setApiStatus("API'den ilanlar alınıyor...");
    const url = new URL(endpoint);
    url.searchParams.set("query", jobSearchInput.value.trim());
    url.searchParams.set("profile", "full-stack-ai");

    const response = await fetch(url.toString());
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const rawJobs = Array.isArray(data) ? data : data.results || data.jobs || [];
    apiJobs = rawJobs.map(normalizeApiJob).filter((job) => job.text.trim().length > 0);

    if (!apiJobs.length) {
      setApiStatus("API yanıt verdi ama uygun ilan bulunamadı. Demo ilanlarla devam edebilirsin.", "warning");
      renderJobMatches();
      return;
    }

    selectedJobId = apiJobs[0].id;
    jobInput.value = apiJobs[0].text;
    approveCvChange.checked = false;
    setApiStatus(`${apiJobs.length} gerçek ilan API'den alındı.`, "success");
    analyze();
  } catch (error) {
    apiJobs = [];
    renderJobMatches();
    setApiStatus(`API bağlantısı başarısız: ${error.message}. Endpoint/CORS/proxy ayarını kontrol et.`, "warning");
  }
}

async function copyLinkedInText() {
  const text = [
    "LinkedIn About:",
    linkedInAbout.textContent,
    "",
    "Featured Proje Açıklaması:",
    linkedInFeatured.textContent,
    "",
    "Paylaşım Metni:",
    linkedInPost.textContent,
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    copyLinkedInButton.textContent = "Kopyalandı";
    setTimeout(() => {
      copyLinkedInButton.textContent = "Metni kopyala";
    }, 1300);
  } catch {
    copyLinkedInButton.textContent = "Seçerek kopyala";
  }
}

async function copyApplicationText() {
  const text = [
    "Revize CV Özeti:",
    revisedCvOutput.value,
    "",
    "Başvuru Mesajı:",
    applicationMessage.value,
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    copyApplicationButton.textContent = "Kopyalandı";
    setTimeout(() => {
      copyApplicationButton.textContent = "Başvuru metnini kopyala";
    }, 1300);
  } catch {
    copyApplicationButton.textContent = "Seçerek kopyala";
  }
}

function applyCvRevision() {
  if (!approveCvChange.checked) {
    applicationStatus.textContent = "Önce onay gerekli";
    approveCvChange.focus();
    return;
  }

  cvInput.value = revisedCvOutput.value;
  applicationStatus.textContent = "CV güncellendi";
  analyze();
}

function handleCvUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  if (file.type === "application/pdf" || file.name.toLocaleLowerCase("tr-TR").endsWith(".pdf")) {
    uploadStatus.textContent = "PDF seçildi. Bu statik demo PDF metni çıkarmaz; CV metnini alana yapıştır veya TXT yükle.";
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    cvInput.value = String(reader.result || "");
    uploadStatus.textContent = `${file.name} yüklendi. İlanlar CV metnine göre yeniden sıralandı.`;
    analyze();
  });
  reader.readAsText(file);
}

loadCvButton.addEventListener("click", () => {
  cvInput.value = sampleCv;
  analyze();
});

loadJobButton.addEventListener("click", () => {
  selectJob("fullstack-ai");
  analyze();
});

cvInput.addEventListener("input", analyze);
jobInput.addEventListener("input", analyze);
linkedInInput.addEventListener("input", analyze);
githubInput.addEventListener("input", analyze);
copyLinkedInButton.addEventListener("click", copyLinkedInText);
cvFileInput.addEventListener("change", handleCvUpload);
findJobsButton.addEventListener("click", () => {
  if (jobSource.value === "api") {
    fetchApiJobs();
    return;
  }
  renderJobMatches();
  setApiStatus("Demo ilanlar yeniden listelendi.");
});
jobSearchInput.addEventListener("input", renderJobMatches);
jobSource.addEventListener("change", fetchApiJobs);
apiEndpointInput.addEventListener("change", fetchApiJobs);
applyRevisionButton.addEventListener("click", applyCvRevision);
copyApplicationButton.addEventListener("click", copyApplicationText);
approveCvChange.addEventListener("change", () => {
  applicationStatus.textContent = approveCvChange.checked ? "Onaylandı" : "Onay bekliyor";
});
applicationLanguage.addEventListener("change", analyze);

cvInput.value = sampleCv;
selectJob(selectedJobId);
analyze();
