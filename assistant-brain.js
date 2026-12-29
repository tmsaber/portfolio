/**
 * Frontend Client for Saber AI Backend (/api/chat)
 * Contains UI localization strings, context-aware starter prompts,
 * and the real Gemini API client (no API keys or static fallback answers).
 */

const UI_TEXT = {
  en: {
    dockBadge: 'Ask Saber AI',
    dockAria: 'Open 3D AI Portfolio Assistant',
    heroBtn: 'Ask 3D AI Assistant',
    title: 'Saber AI · 3D Assistant',
    statusReady: 'Gemini AI · Grounded in CV & 6 projects',
    statusThinking: 'Thinking with Gemini…',
    statusSpeaking: 'Responding…',
    statusError: 'Connection issue · Retry available',
    poseWave: 'Wave',
    poseExplain: 'Explain',
    poseScan: 'Scan',
    poseCelebrate: 'Celebrate',
    poseReset: 'Reset 3D',
    dragHint: 'Drag robot to rotate 360° · Double-click to reset',
    placeholder: 'Ask anything about Mohamed’s projects, skills, CV…',
    send: 'Send',
    voiceOn: 'Voice ON',
    voiceOff: 'Voice OFF',
    micAria: 'Speak your question',
    motionPause: 'Pause 3D motion',
    motionResume: 'Resume 3D motion',
    clearChat: 'Clear chat',
    closeAria: 'Close assistant',
    retry: 'Retry',
    errorPrefix: 'Gemini AI error:',
    welcome:
      "Hi! I'm **Saber AI**, Mohamed Saber TATA's 3D assistant powered by Google Gemini. Ask me anything about his ML/DL projects, OR-Tools solver, Darija NLP, Port d'Annaba internship, or ask me to open a section or project!"
  },
  fr: {
    dockBadge: 'Assistant IA 3D',
    dockAria: "Ouvrir l'assistant IA 3D du portfolio",
    heroBtn: 'Assistant IA 3D',
    title: 'Saber IA · Assistant 3D',
    statusReady: 'Gemini IA · Basé sur le CV et 6 projets',
    statusThinking: 'Réflexion avec Gemini…',
    statusSpeaking: 'Réponse en cours…',
    statusError: 'Erreur API · Réessai disponible',
    poseWave: 'Saluer',
    poseExplain: 'Expliquer',
    poseScan: 'Scanner',
    poseCelebrate: 'Célébrer',
    poseReset: 'Réinit. 3D',
    dragHint: 'Glisser pour pivoter à 360° · Double-clic pour réinitialiser',
    placeholder: 'Posez n’importe quelle question sur le portfolio…',
    send: 'Envoyer',
    voiceOn: 'Voix ON',
    voiceOff: 'Voix OFF',
    micAria: 'Dicter votre question',
    motionPause: 'Mettre la 3D en pause',
    motionResume: 'Reprendre la 3D',
    clearChat: 'Effacer',
    closeAria: "Fermer l'assistant",
    retry: 'Réessayer',
    errorPrefix: 'Erreur Gemini IA :',
    welcome:
      "Bonjour ! Je suis **Saber IA**, l'assistant 3D de Mohamed Saber TATA propulsé par Google Gemini. Posez-moi vos questions sur ses projets ML/DL, son stage au Port d'Annaba ou demandez-moi d'ouvrir un projet !"
  },
  ar: {
    dockBadge: 'اسأل المساعد 3D',
    dockAria: 'فتح المساعد الذكي ثلاثي الأبعاد',
    heroBtn: 'المساعد الذكي 3D',
    title: 'مساعد صابر الذكي 3D',
    statusReady: 'Gemini AI · مبني على السيرة و6 مشاريع',
    statusThinking: 'جاري التفكير عبر Gemini…',
    statusSpeaking: 'يتحدث الآن…',
    statusError: 'خطأ في الاتصال · يمكن إعادة المحاولة',
    poseWave: 'تحية',
    poseExplain: 'شرح',
    poseScan: 'فحص',
    poseCelebrate: 'احتفال',
    poseReset: 'إعادة 3D',
    dragHint: 'اسحب الروبوت للتدوير 360° · نقر مزدوج للإرجاع',
    placeholder: 'اسأل أي سؤال عن المشاريع أو المهارات أو السيرة…',
    send: 'إرسال',
    voiceOn: 'الصوت مفعل',
    voiceOff: 'الصوت صامت',
    micAria: 'تحدث بسؤالك',
    motionPause: 'إيقاف حركة 3D',
    motionResume: 'استئناف حركة 3D',
    clearChat: 'مسح المحادثة',
    closeAria: 'إغلاق المساعد',
    retry: 'إعادة المحاولة',
    errorPrefix: 'خطأ في Gemini:',
    welcome:
      'مرحباً! أنا **مساعد صابر الذكي 3D** المدعوم بـ Google Gemini. اسألني أي سؤال حول مشاريع محمد صابر تاتة في علم البيانات والذكاء الاصطناعي، أو اطلب مني فتح أي قسم أو مشروع!'
  }
};

export function getUiText(lang) {
  return UI_TEXT[lang] || UI_TEXT.en;
}

export function getContextSuggestions(lang, currentSlug) {
  if (currentSlug === 'satim') {
    if (lang === 'fr') return ['Métriques WAPE de SATIM ?', 'Quel était son rôle sur SATIM ?', 'Comment fonctionne TreeSHAP ici ?', 'Comparer SATIM et Cloud Optimizer'];
    if (lang === 'ar') return ['ما هي نتائج WAPE لمشروع SATIM؟', 'ما كان دوره في SATIM؟', 'كيف تم استخدام TreeSHAP؟', 'أرني مشروعاً آخر'];
    return ['What were SATIM WAPE scores?', 'What did Mohamed build in SATIM?', 'How is CQR uncertainty used?', 'Compare SATIM and Cloud Optimizer'];
  }
  if (currentSlug === 'pedagogique') {
    if (lang === 'fr') return ['Comment fonctionne le solveur OR-Tools ?', 'Rôles RBAC de la plateforme ?', 'Parle-moi du classement BiTHack 2.0'];
    if (lang === 'ar') return ['كيف يعمل محرك OR-Tools؟', 'ما هي صلاحيات المنصة؟', 'أخبرني عن جائزة BiTHack 2.0'];
    return ['How does the OR-Tools solver work?', 'Explain the 5 RBAC portals', 'Tell me about BiTHack 2.0 Top 3'];
  }
  if (lang === 'fr') {
    return [
      'Présente-moi Mohamed Saber',
      'Détaille le projet SATIM (DevFest)',
      'Solveur OR-Tools (Top 3 BiTHack)',
      'Compétences & stack technique',
      'Télécharger le CV / Contact'
    ];
  }
  if (lang === 'ar') {
    return [
      'عرّفني بمحمد صابر تاتة',
      'تفاصيل مشروع SATIM للتنبؤ',
      'منصة Engineers Pédagogique (BiTHack)',
      'ما هي مهاراته التقنية؟',
      'تحميل السيرة الذاتية والتواصل'
    ];
  }
  return [
    'Who is Mohamed Saber TATA?',
    'Explain the SATIM forecast project',
    'Top 3 BiTHack OR-Tools platform',
    'Show NLP & Vision projects',
    'Skills, internship & contact'
  ];
}

export async function askAssistant(message, history, lang, currentSlug) {
  let response;
  try {
    response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        history,
        lang,
        currentSlug
      })
    });
  } catch {
    throw new Error('Unable to reach the Saber AI backend server.');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    throw new Error(`Server returned invalid response (${response.status}).`);
  }

  if (!response.ok) {
    throw new Error(data?.error || `Gemini API request failed (${response.status}).`);
  }

  if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
    throw new Error('Empty response received from Gemini.');
  }

  return {
    text: data.reply,
    mood: data.mood || 'speaking',
    actions: Array.isArray(data.actions) ? data.actions : [],
    model: data.model || ''
  };
}
