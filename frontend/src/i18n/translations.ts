import { LanguageCode } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  newChat: string;
  dashboard: string;
  researchGaps: string;
  paperSearch: string;
  projects: string;
  uploadedPapers: string;
  reports: string;
  settings: string;
  profile: string;
  logout: string;
  recentConversations: string;
  voiceInput: string;
  listening: string;

  // Dashboard
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  searchBtn: string;
  indexedPubs: string;
  unresolvedGaps: string;
  gapClusters: string;
  v2Proposals: string;
  peerReviewedBadge: string;
  highImpactBadge: string;
  synergyBadge: string;
  publicationHorizonBadge: string;

  // Research Page
  researchPageTitle: string;
  researchPageSubtitle: string;
  tabAllGaps: string;
  tab3DGraph: string;
  tabClusters: string;
  tabV2Ideas: string;
  filterPlaceholder: string;
  taxonomyLabel: string;
  generateProposalsBtn: string;

  // Papers Page
  papersPageTitle: string;
  papersPageSubtitle: string;
  uploadPdfBtn: string;
  dropzoneTitle: string;
  dropzoneSubtitle: string;
  tabAuditedManuscripts: string;
  tabGlobalSearch: string;

  // Reports Page
  reportsPageTitle: string;
  reportsPageSubtitle: string;
  synthesizeReportHeader: string;
  reportTitlePlaceholder: string;
  synthesizePdfBtn: string;
  downloadPdfBtn: string;

  // Projects Page
  projectsPageTitle: string;
  projectsPageSubtitle: string;
  newProjectBtn: string;
  projectTitleLabel: string;
  domainLabel: string;
  descriptionLabel: string;
  createBtn: string;
  cancelBtn: string;

  // Chat Page
  copilotTitle: string;
  copilotSubtitle: string;
  consultCopilotBtn: string;
  askPlaceholder: string;
  methodologyAuditPrompt: string;
  v2SynthesisPrompt: string;

  // Settings Page
  settingsTitle: string;
  settingsSubtitle: string;
  interfaceLanguage: string;
  reasoningDepth: string;
  audioFeedback: string;
  savePrefsBtn: string;
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    appName: "ResearchGap AI",
    tagline: "Scientific Literature Gap & Peer-Review Auditor",
    newChat: "New AI Consultation",
    dashboard: "Executive Dashboard",
    researchGaps: "Research Gap Matrix",
    paperSearch: "Literature Search",
    projects: "Research Workspaces",
    uploadedPapers: "Manuscript Vault",
    reports: "Syntheses & Reports",
    settings: "Scholar Settings",
    profile: "Scholar Profile",
    logout: "Log Out",
    recentConversations: "Recent Consultations",
    voiceInput: "Voice Input",
    listening: "Listening to speech...",

    heroTitle: "Academic Research Intelligence & Gap Matrix",
    heroSubtitle: "Correlate methodological weaknesses across peer-reviewed publications, identify empirical dataset bottlenecks in 3D space, and synthesize high-impact V2 project proposals.",
    searchPlaceholder: "Query scholarly literature e.g. Cross-Modal Deepfake Forensics, ViT Generalization...",
    searchBtn: "Search Literature",
    indexedPubs: "Indexed Publications",
    unresolvedGaps: "Unresolved Limitations",
    gapClusters: "Limitation Clusters",
    v2Proposals: "V2 Novelty Ideas",
    peerReviewedBadge: "Peer-Reviewed & arXiv",
    highImpactBadge: "High Impact",
    synergyBadge: "Multi-Domain Synergy",
    publicationHorizonBadge: "High Publication Horizon",

    researchPageTitle: "Literature Gap Analysis & Synthesis Hub",
    researchPageSubtitle: "Audit recurring limitations in peer-reviewed publications, investigate 3D topological citation clusters, and synthesize high-novelty V2 solutions.",
    tabAllGaps: "All Gaps",
    tab3DGraph: "3D Constellation",
    tabClusters: "Clusters",
    tabV2Ideas: "V2 Solutions",
    filterPlaceholder: "Filter limitation keywords, datasets, or papers...",
    taxonomyLabel: "Taxonomy:",
    generateProposalsBtn: "Synthesize Proposals",

    papersPageTitle: "Literature & Peer-Reviewed Repository",
    papersPageSubtitle: "Upload scientific manuscripts (PDF/DOCX) or query global digital libraries (arXiv, CrossRef, PubMed) for heuristic limitation parsing.",
    uploadPdfBtn: "Upload Scientific PDF",
    dropzoneTitle: "Drag & drop scientific publications or PDFs directly here",
    dropzoneSubtitle: "PDF, DOCX, TXT format supported with automatic methodology limitation extraction",
    tabAuditedManuscripts: "Audited Manuscripts",
    tabGlobalSearch: "Global Scientific Literature Search",

    reportsPageTitle: "Literature Syntheses & Academic Reports",
    reportsPageSubtitle: "Generate and export formal peer-review literature reviews, taxonomy comparison matrices, and gap analysis papers in PDF format.",
    synthesizeReportHeader: "Synthesize Publication-Grade Academic Literature Review",
    reportTitlePlaceholder: "Report Title e.g. Systematic Literature Review on Deepfake Forensics & Neural Bottlenecks",
    synthesizePdfBtn: "Synthesize PDF Report",
    downloadPdfBtn: "Download PDF",

    projectsPageTitle: "Research Projects Workspaces",
    projectsPageSubtitle: "Organize papers, chats, gap analyses, and reports into distinct research projects.",
    newProjectBtn: "New Project",
    projectTitleLabel: "Project Title",
    domainLabel: "Domain / Category",
    descriptionLabel: "Description",
    createBtn: "Create Project",
    cancelBtn: "Cancel",

    copilotTitle: "Academic Research Copilot",
    copilotSubtitle: "Interrogate published literature limitations, extract unresolved methodology gaps, correlate multi-paper datasets, or generate publication-ready abstracts.",
    consultCopilotBtn: "Consult Copilot",
    askPlaceholder: "Inquire on methodology, request limitation extraction, or formulate novel thesis...",
    methodologyAuditPrompt: "Audit key methodology limitations across all uploaded papers.",
    v2SynthesisPrompt: "Formulate a novel V2 proposal addressing cross-modal deepfake generalization.",

    settingsTitle: "Portal Preferences & AI Reasoning Parameters",
    settingsSubtitle: "Customize synthesis depth, reasoning parameters, and audio feedback",
    interfaceLanguage: "Interface Language",
    reasoningDepth: "Academic Synthesis Reasoning Depth",
    audioFeedback: "Micro-Interaction Audio Cues",
    savePrefsBtn: "Save Scholar Configuration"
  },
  kn: {
    appName: "ResearchGap AI",
    tagline: "ವೈಜ್ಞಾನಿಕ ಸಾಹಿತ್ಯ ಅಂತರ ಮತ್ತು ಪೀರ್-ವಿಮರ್ಶೆ ತಪಾಸಕ",
    newChat: "ಹೊಸ AI ಸಮಾಲೋಚನೆ",
    dashboard: "ಮುಖ್ಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    researchGaps: "ಸಂಶೋಧನಾ ಅಂತರ ಮಾತೃಕೆ",
    paperSearch: "ಸಾಹಿತ್ಯ ಹುಡುಕಾಟ",
    projects: "ಸಂಶೋಧನಾ ಕಾರ್ಯಕ್ಷೇತ್ರಗಳು",
    uploadedPapers: "ಹಸ್ತಪ್ರತಿ ಸಂಗ್ರಹ",
    reports: "ವರದಿಗಳು ಮತ್ತು ಸಂಶ್ಲೇಷಣೆ",
    settings: "ವಿದ್ವಾಂಸ ಸಂರಚನೆಗಳು",
    profile: "ವಿದ್ವಾಂಸ ಪ್ರೊಫೈಲ್",
    logout: "ಸೈನ್ ಔಟ್",
    recentConversations: "ಇತ್ತೀಚಿನ ಸಮಾಲೋಚನೆಗಳು",
    voiceInput: "ಧ್ವನಿ ಇನ್‌ಪುಟ್",
    listening: "ಮಾತನ್ನು ಆಲಿಸಲಾಗುತ್ತಿದೆ...",

    heroTitle: "ಶೈಕ್ಷಣಿಕ ಸಂಶೋಧನಾ ಬುದ್ಧಿವಂತಿಕೆ ಮತ್ತು ಅಂತರ ಮಾತೃಕೆ",
    heroSubtitle: "ಸಾಹಿತ್ಯಿಕ ಪ್ರಕಟಣೆಗಳಲ್ಲಿನ ಪದ್ಧತಿಯ ಕೊರತೆಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ, 3D ಯಲ್ಲಿ ಡೇಟಾಸೆಟ್ ಮಿತಿಗಳನ್ನು ಗುರುತಿಸಿ ಮತ್ತು ಹೊಸ V2 ಯೋಜನೆಗಳನ್ನು ರಚಿಸಿ.",
    searchPlaceholder: "ವೈಜ್ಞಾನಿಕ ಸಾಹಿತ್ಯವನ್ನು ಹುಡುಕಿ ಉದಾ. AI ಡೀಪ್‌ಫೇಕ್ ತನಿಖೆ...",
    searchBtn: "ಸಾಹಿತ್ಯ ಹುಡುಕಿ",
    indexedPubs: "ನಮೂದಿಸಿದ ಪ್ರಕಟಣೆಗಳು",
    unresolvedGaps: "ಪರಿಹರಿಸಲಾಗದ ಮಿತಿಗಳು",
    gapClusters: "ಮಿತಿ ಗುಂಪುಗಳು",
    v2Proposals: "V2 ಹೊಸ ಆಲೋಚನೆಗಳು",
    peerReviewedBadge: "ಪೀರ್-ವಿಮರ್ಶಿತ ಮತ್ತು arXiv",
    highImpactBadge: "ಉನ್ನತ ಪ್ರಭಾವ",
    synergyBadge: "ಬಹು-ಕ್ಷೇತ್ರ ಸಿನರ್ಜಿ",
    publicationHorizonBadge: "ಉನ್ನತ ಪ್ರಕಟಣೆಯ ಶ್ರೇಣಿ",

    researchPageTitle: "ಸಾಹಿತ್ಯ ಅಂತರ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಸಂಶ್ಲೇಷಣ ಕೇಂದ್ರ",
    researchPageSubtitle: "ಪ್ರಕಟಣೆಗಳಲ್ಲಿನ ಮಿತಿಗಳನ್ನು ತಪಾಸಿಸಿ, 3D ಸೈಟೇಶನ್ ಗುಂಪುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಹೊಸ V2 ಪರಿಹಾರಗಳನ್ನು ಸಂಶ್ಲೇಷಿಸಿ.",
    tabAllGaps: "ಎಲ್ಲಾ ಅಂತರಗಳು",
    tab3DGraph: "3D ನಕ್ಷತ್ರಪುಂಜ",
    tabClusters: "ಗುಂಪುಗಳು",
    tabV2Ideas: "V2 ಪರಿಹಾರಗಳು",
    filterPlaceholder: "ಕೀವರ್ಡ್‌ಗಳು, ಡೇಟಾಸೆಟ್‌ಗಳು ಅಥವಾ ಪತ್ರಿಕೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ...",
    taxonomyLabel: "ವರ್ಗೀಕರಣ:",
    generateProposalsBtn: "ಪ್ರಸ್ತಾಪಗಳನ್ನು ರಚಿಸಿ",

    papersPageTitle: "ಸಾಹಿತ್ಯ ಮತ್ತು ಪೀರ್-ವಿಮರ್ಶಿತ ಸಂಗ್ರಹ",
    papersPageSubtitle: "ವೈಜ್ಞಾನಿಕ ಪತ್ರಿಕೆಗಳನ್ನು (PDF/DOCX) ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಜಾಗತಿಕ ಡಿಜಿಟಲ್ ಗ್ರಂಥಾಲಯಗಳನ್ನು ಹುಡುಕಿ.",
    uploadPdfBtn: "ವೈಜ್ಞಾನಿಕ PDF ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    dropzoneTitle: "ವೈಜ್ಞಾನಿಕ ಪ್ರಕಟಣೆಗಳು ಅಥವಾ PDF ಗಳನ್ನು ಇಲ್ಲಿ ನೇರವಾಗಿ ಎಳೆಯಿರಿ",
    dropzoneSubtitle: "PDF, DOCX, TXT ಸ್ವರೂಪಗಳನ್ನು ಬೆಂಬಲಿಸಲಾಗುತ್ತದೆ",
    tabAuditedManuscripts: "ತಪಾಸಿಸಿದ ಹಸ್ತಪ್ರತಿಗಳು",
    tabGlobalSearch: "ಜಾಗತಿಕ ವೈಜ್ಞಾನಿಕ ಸಾಹಿತ್ಯ ಹುಡುಕಾಟ",

    reportsPageTitle: "ಸಾಹಿತ್ಯ ಸಂಶ್ಲೇಷಣೆ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ವರದಿಗಳು",
    reportsPageSubtitle: "ಪೀರ್-ವಿಮರ್ಶೆ ಸಾಹಿತ್ಯ ಸಮೀಕ್ಷೆಗಳು ಮತ್ತು ಅಂತರ ವಿಶ್ಲೇಷಣೆ ವರದಿಗಳನ್ನು PDF ರೂಪದಲ್ಲಿ ರಫ್ತು ಮಾಡಿ.",
    synthesizeReportHeader: "ಪ್ರಕಟಣೆ-ದರ್ಜೆಯ ಶೈಕ್ಷಣಿಕ ಸಾಹಿತ್ಯ ಸಮೀಕ್ಷೆಯನ್ನು ರಚಿಸಿ",
    reportTitlePlaceholder: "ವರದಿಯ ಶೀರ್ಷಿಕೆ ಉದಾ. ಡೀಪ್‌ಫೇಕ್ ತನಿಖೆಯ ಸಾಹಿತ್ಯ ಸಮೀಕ್ಷೆ",
    synthesizePdfBtn: "PDF ವರದಿ ರಚಿಸಿ",
    downloadPdfBtn: "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",

    projectsPageTitle: "ಸಂಶೋಧನಾ ಯೋಜನೆಗಳ ಕಾರ್ಯಕ್ಷೇತ್ರ",
    projectsPageSubtitle: "ಪತ್ರಿಕೆಗಳು, ಚಾಟ್‌ಗಳು, ಅಂತರ ವಿಶ್ಲೇಷಣೆಗಳನ್ನು ಯೋಜನೆಗಳಲ್ಲಿ ಸಂಘಟಿಸಿ.",
    newProjectBtn: "ಹೊಸ ಯೋಜನೆ",
    projectTitleLabel: "ಯೋಜನೆಯ ಶೀರ್ಷಿಕೆ",
    domainLabel: "ಕ್ಷೇತ್ರ / ವರ್ಗ",
    descriptionLabel: "ವಿವರಣೆ",
    createBtn: "ಯೋಜನೆ ರಚಿಸಿ",
    cancelBtn: "ರದ್ದುಮಾಡಿ",

    copilotTitle: "ಶೈಕ್ಷಣಿಕ ಸಂಶೋಧನಾ ಸಹಾಯಕ",
    copilotSubtitle: "ಪ್ರಕಟಿತ ಸಾಹಿತ್ಯಿಕ ಮಿತಿಗಳನ್ನು ಪ್ರಶ್ನಿಸಿ, ಪದ್ಧತಿಯ ಅಂತರಗಳನ್ನು ಹೊರತೆಗೆಯಿರಿ ಮತ್ತು ಪ್ರಕಟಣೆಗೆ ಸಿದ್ಧವಾಗಿರುವ ವಿವರಣೆಗಳನ್ನು ರಚಿಸಿ.",
    consultCopilotBtn: "ಸಹಾಯಕರನ್ನು ಸಂಪರ್ಕಿಸಿ",
    askPlaceholder: "ಪದ್ಧತಿಯ ಬಗ್ಗೆ ಕೇಳಿ, ಮಿತಿ ಹೊರತೆಗೆಯಲು ವಿನಂತಿಸಿ, ಅಥವಾ ಹೊಸ ಸಿದ್ಧಾಂತ ರೂಪಿಸಿ...",
    methodologyAuditPrompt: "ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ ಎಲ್ಲಾ ಪತ್ರಿಕೆಗಳಲ್ಲಿನ ಪ್ರಮುಖ ಪದ್ಧತಿ ಮಿತಿಗಳನ್ನು ತಪಾಸಿಸಿ.",
    v2SynthesisPrompt: "ಡೀಪ್‌ಫೇಕ್ ಸಾಮರ್ಥ್ಯವನ್ನು ಉದ್ದೇಶಿಸಿ ಹೊಸ V2 ಪ್ರಸ್ತಾಪವನ್ನು ರೂಪಿಸಿ.",

    settingsTitle: "ಪೋರ್ಟಲ್ ಸಂರಚನೆಗಳು ಮತ್ತು AI ನಿಯತಾಂಕಗಳು",
    settingsSubtitle: "ಸಂಶ್ಲೇಷಣೆಯ ಆಳ, ತಾರ್ಕಿಕ ನಿಯತಾಂಕಗಳು ಮತ್ತು ಧ್ವನಿ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ",
    interfaceLanguage: "ಇಂಟರ್ಫೇಸ್ ಭಾಷೆ",
    reasoningDepth: "ಶೈಕ್ಷಣಿಕ ಸಂಶ್ಲೇಷಣೆ ತಾರ್ಕಿಕ ಆಳ",
    audioFeedback: "ಧ್ವನಿ ಸೂಚನೆಗಳು",
    savePrefsBtn: "ಸಂರಚನೆಗಳನ್ನು ಉಳಿಸಿ"
  },
  hi: {
    appName: "ResearchGap AI",
    tagline: "वैज्ञानिक साहित्य गैप और सहकर्मी-समीक्षा लेखा परीक्षक",
    newChat: "नया एआई परामर्श",
    dashboard: "मुख्य डैशबोर्ड",
    researchGaps: "शोध अंतर मैट्रिक्स",
    paperSearch: "साहित्य खोज",
    projects: "शोध कार्यक्षेत्र",
    uploadedPapers: "पांडुलिपि तिजोरी",
    reports: "संश्लेषण और रिपोर्ट",
    settings: "विद्वान सेटिंग्स",
    profile: "विद्वान प्रोफ़ाइल",
    logout: "लॉग आउट",
    recentConversations: "हाल के परामर्श",
    voiceInput: "वॉइस इनपुट",
    listening: "आवाज सुन रहा है...",

    heroTitle: "अकादमिक अनुसंधान बुद्धिमत्ता और गैप मैट्रिक्स",
    heroSubtitle: "साहित्यिक प्रकाशनों में पद्धतिगत कमियों का विश्लेषण करें, 3D में डेटासेट बाधाओं की पहचान करें और नए V2 प्रस्तावों का संश्लेषण करें।",
    searchPlaceholder: "वैज्ञानिक साहित्य खोजें जैसे एआई डीपफेक फॉरेंसिक्स...",
    searchBtn: "साहित्य खोजें",
    indexedPubs: "अनुक्रमित प्रकाशन",
    unresolvedGaps: "असुलझी सीमाएं",
    gapClusters: "सीमा क्लस्टर",
    v2Proposals: "V2 नए विचार",
    peerReviewedBadge: "सहकर्मी-समीक्षित और arXiv",
    highImpactBadge: "उच्च प्रभाव",
    synergyBadge: "बहु-क्षेत्रीय तालमेल",
    publicationHorizonBadge: "उच्च प्रकाशन क्षितिज",

    researchPageTitle: "साहित्य अंतर विश्लेषण और संश्लेषण केंद्र",
    researchPageSubtitle: "प्रकाशनों में सीमाओं का ऑडिट करें, 3D उद्धरण क्लस्टरों की जांच करें और नए V2 समाधानों का संश्लेषण करें।",
    tabAllGaps: "सभी गैप्स",
    tab3DGraph: "3D तारामंडल",
    tabClusters: "क्लस्टर",
    tabV2Ideas: "V2 समाधान",
    filterPlaceholder: "कीवर्ड, डेटासेट या पेपर फ़िल्टर करें...",
    taxonomyLabel: "वर्गीकरण:",
    generateProposalsBtn: "प्रस्ताव उत्पन्न करें",

    papersPageTitle: "साहित्य और सहकर्मी-समीक्षित भंडार",
    papersPageSubtitle: "वैज्ञानिक पांडुलिपियां (PDF/DOCX) अपलोड करें या वैश्विक डिजिटल पुस्तकालयों को खोजें।",
    uploadPdfBtn: "वैज्ञानिक PDF अपलोड करें",
    dropzoneTitle: "वैज्ञानिक प्रकाशनों या PDF को सीधे यहाँ खींचें और छोड़ें",
    dropzoneSubtitle: "PDF, DOCX, TXT प्रारूप समर्थित हैं",
    tabAuditedManuscripts: "ऑडिट की गई पांडुलिपियां",
    tabGlobalSearch: "वैश्विक वैज्ञानिक साहित्य खोज",

    reportsPageTitle: "साहित्य संश्लेषण और अकादमिक रिपोर्ट",
    reportsPageSubtitle: "सहकर्मी-समीक्षा साहित्य समीक्षा और अंतर विश्लेषण रिपोर्ट PDF प्रारूप में निर्यात करें।",
    synthesizeReportHeader: "प्रकाशन-श्रेणी की अकादमिक साहित्य समीक्षा का संश्लेषण करें",
    reportTitlePlaceholder: "रिपोर्ट शीर्षक उदा. डीपफेक फॉरेंसिक्स पर व्यवस्थित साहित्य समीक्षा",
    synthesizePdfBtn: "PDF रिपोर्ट उत्पन्न करें",
    downloadPdfBtn: "PDF डाउनलोड करें",

    projectsPageTitle: "अनुसंधान परियोजना कार्यक्षेत्र",
    projectsPageSubtitle: "कागजात, चैट और अंतर विश्लेषणों को परियोजनाओं में व्यवस्थित करें।",
    newProjectBtn: "नया प्रोजेक्ट",
    projectTitleLabel: "प्रोजेक्ट शीर्षक",
    domainLabel: "क्षेत्र / श्रेणी",
    descriptionLabel: "विवरण",
    createBtn: "प्रोजेक्ट बनाएं",
    cancelBtn: "रद्द करें",

    copilotTitle: "अकादमिक अनुसंधान सह-पायलट",
    copilotSubtitle: "प्रकाशित साहित्यिक सीमाओं से पूछताछ करें, पद्धतिगत कमियों को निकालें और प्रकाशन-तैयार सार उत्पन्न करें।",
    consultCopilotBtn: "सह-पायलट से परामर्श लें",
    askPlaceholder: "पद्धति पर पूछताछ करें, सीमा निष्कर्षण का अनुरोध करें, या नया सिद्धांत तैयार करें...",
    methodologyAuditPrompt: "सभी अपलोड किए गए शोध पत्रों में मुख्य पद्धतिगत सीमाओं का ऑडिट करें।",
    v2SynthesisPrompt: "डीपफेक सामान्यीकरण को संबोधित करते हुए एक नया V2 प्रस्ताव तैयार करें।",

    settingsTitle: "पोर्टल प्राथमिकताएं और एआई पैरामीटर",
    settingsSubtitle: "संश्लेषण गहराई, तर्क पैरामीटर और ऑडियो फीडबैक को अनुकूलित करें",
    interfaceLanguage: "इंटरफ़ेस भाषा",
    reasoningDepth: "अकादमिक तर्क गहराई",
    audioFeedback: "ऑडियो संकेत",
    savePrefsBtn: "सेटिंग्स सहेजें"
  },
  te: {
    appName: "ResearchGap AI",
    tagline: "శాస్త్రీయ సాహిత్య గ్యాప్ & పీర్-రివ్యూ ఆడిటర్",
    newChat: "కొత్త AI సంప్రదింపులు",
    dashboard: "ప్రధాన డాష్‌బోర్డ్",
    researchGaps: "పరిశోధనా ఖాళీల మాతృక",
    paperSearch: "సాహిత్య శోధన",
    projects: "పరిశోధన కార్యక్షేత్రాలు",
    uploadedPapers: "హస్తప్రతి ఖజానా",
    reports: "సంశ్లేషణ & నివేదికలు",
    settings: "పండితుల సెట్టింగ్‌లు",
    profile: "పండితుల ప్రొఫైల్",
    logout: "లాగ్ అవుట్",
    recentConversations: "ఇటీవలి సంప్రదింపులు",
    voiceInput: "వాయిస్ ఇన్‌పుట్",
    listening: "వినబడుతోంది...",

    heroTitle: "అకాడమిక్ రీసెర్చ్ ఇంటెలిజెన్స్ & గ్యాప్ మాతృక",
    heroSubtitle: "ప్రచురణలలోని పద్ధతుల లోపాలను విశ్లేషించండి, 3Dలో డేటాసెట్ పరిమితులను గుర్తించండి మరియు కొత్త V2 ప్రాజెక్ట్ ప్రతిపాదనలను రూపొందించండి.",
    searchPlaceholder: "శాస్త్రీయ సాహిత్యాన్ని శోధించండి ఉదా. AI డీప్‌ఫేక్ ఫోరెన్సిక్స్...",
    searchBtn: "సాహిత్యాన్ని శోధించండి",
    indexedPubs: "సూచిక చేసిన ప్రచురణలు",
    unresolvedGaps: "పరిష్కారం కాని పరిమితులు",
    gapClusters: "పరిమితి క్లస్టర్లు",
    v2Proposals: "V2 కొత్త ఆలోచనలు",
    peerReviewedBadge: "పీర్-రివ్యూడ్ & arXiv",
    highImpactBadge: "అధిక ప్రభావం",
    synergyBadge: "బహుళ-రంగాల సినర్జీ",
    publicationHorizonBadge: "ఉన్నత ప్రచురణ పరిధి",

    researchPageTitle: "సాహిత్య గ్యాప్ విశ్లేషణ & సంశ్లేషణ కేంద్రం",
    researchPageSubtitle: "ప్రచురణలలోని పరిమితులను ఆడిట్ చేయండి, 3D క్లస్టర్‌లను పరిశోధించండి మరియు కొత్త V2 పరిష్కారాలను రూపొందించండి.",
    tabAllGaps: "అన్ని ఖాళీలు",
    tab3DGraph: "3D నక్షత్రరాశి",
    tabClusters: "క్లస్టర్లు",
    tabV2Ideas: "V2 పరిష్కారాలు",
    filterPlaceholder: "కీవర్డ్‌లు, డేటాసెట్‌లు లేదా పేపర్‌లను ఫిల్టర్ చేయండి...",
    taxonomyLabel: "వర్గీకరణ:",
    generateProposalsBtn: "ప్రతిపాదనలను రూపొందించండి",

    papersPageTitle: "సాహిత్యం & పీర్-రివ్యూడ్ రిపోజిటరీ",
    papersPageSubtitle: "శాస్త్రీయ పేపర్లను (PDF/DOCX) అప్‌లోడ్ చేయండి లేదా గ్లోబల్ డిజిటల్ లైబ్రరీలను శోధించండి.",
    uploadPdfBtn: "శాస్త్రీయ PDF అప్‌లోడ్ చేయండి",
    dropzoneTitle: "శాస్త్రీయ ప్రచురణలు లేదా PDFలను నేరుగా ఇక్కడకు లాగండి",
    dropzoneSubtitle: "PDF, DOCX, TXT ఫార్మాట్‌లకు మద్దతు ఉంది",
    tabAuditedManuscripts: "ఆడిట్ చేసిన హస్తప్రతులు",
    tabGlobalSearch: "గ్లోబల్ సైంటిఫిక్ లిటరేచర్ సెర్చ్",

    reportsPageTitle: "సాహిత్య సంశ్లేషణలు & అకాడమిక్ నివేదికలు",
    reportsPageSubtitle: "పీర్-రివ్యూ సాహిత్య సమీక్షలు మరియు విశ్లేషణ నివేదికలను PDF రూపంలో ఎగుమతి చేయండి.",
    synthesizeReportHeader: "అకాడమిక్ లిటరేచర్ రివ్యూను రూపొందించండి",
    reportTitlePlaceholder: "నివేదిక శీర్షిక ఉదా. డీప్‌ఫేక్ ఫోరెన్సిక్స్‌పై సాహిత్య సమీక్ష",
    synthesizePdfBtn: "PDF నివేదికను రూపొందించండి",
    downloadPdfBtn: "PDF డౌన్‌లోడ్ చేయండి",

    projectsPageTitle: "పరిశోధన ప్రాజెక్టుల కార్యక్షేత్రం",
    projectsPageSubtitle: "పేపర్‌లు, చాట్‌లు మరియు విశ్లేషణలను ప్రాజెక్ట్‌లుగా నిర్వహించండి.",
    newProjectBtn: "కొత్త ప్రాజెక్ట్",
    projectTitleLabel: "ప్రాజెక్ట్ శీర్షిక",
    domainLabel: "రంగం / వర్గం",
    descriptionLabel: "వివరణ",
    createBtn: "ప్రాజెక్ట్ చేయండి",
    cancelBtn: "రద్దు చేయండి",

    copilotTitle: "అకాడమిక్ రీసెర్చ్ కోపైలట్",
    copilotSubtitle: "ప్రచురిత సాహిత్య పరిమితులను ప్రశ్నించండి, పద్ధతుల ఖాళీలను తీయండి మరియు సిద్ధంగా ఉన్న వివరాలను రూపొందించండి.",
    consultCopilotBtn: "కోపైలట్‌ను సంప్రదించండి",
    askPlaceholder: "పద్ధతిపై విచారించండి, పరిమితి వెలికితీతను అభ్యర్థించండి, లేదా కొత్త ప్రతిపాదన చేయండి...",
    methodologyAuditPrompt: "అప్‌లోడ్ చేసిన అన్ని పేపర్‌లలోని పద్ధతి పరిమితులను ఆడిట్ చేయండి.",
    v2SynthesisPrompt: "డీప్‌ఫేక్ సాధారణీకరణను పరిష్కరించే కొత్త V2 ప్రతిపాదనను రూపొందించండి.",

    settingsTitle: "పోర్టల్ ప్రాధాన్యతలు & AI పారామితులు",
    settingsSubtitle: "సంశ్లేషణ లోతు, తార్కిక పారామితులు మరియు ఆడియో అభిప్రాయాన్ని అనుకూలీకరించండి",
    interfaceLanguage: "ఇంటర్‌ఫేస్ భాష",
    reasoningDepth: "అకాడమిక్ తార్కిక లోతు",
    audioFeedback: "ఆడియో సంకేతాలు",
    savePrefsBtn: "సెట్టింగ్‌లను సేవ్ చేయండి"
  },
  ta: {
    appName: "ResearchGap AI",
    tagline: "அறிவியல் இலக்கிய இடைவெளி & மதிப்பாய்வு தணிக்கையாளர்",
    newChat: "புதிய AI ஆலோசனை",
    dashboard: "முதன்மை டாஷ்போர்டு",
    researchGaps: "ஆராய்ச்சி இடைவெளி மேட்ரிக்ஸ்",
    paperSearch: "இலக்கியத் தேடல்",
    projects: "ஆராய்ச்சி பணியிடங்கள்",
    uploadedPapers: "கையெழுத்துப் பிரதி பெட்டகம்",
    reports: "தொகுப்புகள் & அறிக்கைகள்",
    settings: "அறிஞர் அமைப்புகள்",
    profile: "அறிஞர் சுயவிவரம்",
    logout: "வெளியேறு",
    recentConversations: "சமீபத்திய ஆலோசனைகள்",
    voiceInput: "குரல் உள்ளீடு",
    listening: "கேட்கிறது...",

    heroTitle: "ஆராய்ச்சி நுண்ணறிவு & இடைவெளி மேட்ரிக்ஸ்",
    heroSubtitle: "வெளியீடுகளில் உள்ள வழிமுறை బలவீனங்களை பகுப்பாய்வு செய்து, 3D இல் தரவுத்தொகுப்பு தடைகளை கண்டறிந்து புதிய V2 திட்டங்களை உருவாக்குங்கள்.",
    searchPlaceholder: "அறிவியல் இலக்கியங்களைத் தேடுங்கள் எ.கா. AI டீப்ஃபேக் தடயவியல்...",
    searchBtn: "இலக்கியத் தேடல்",
    indexedPubs: "வரிசைப்படுத்தப்பட்ட வெளியீடுகள்",
    unresolvedGaps: "தீர்க்கப்படாத வரம்புகள்",
    gapClusters: "வரம்புக் குழுக்கள்",
    v2Proposals: "V2 புதிய யோசனைகள்",
    peerReviewedBadge: "மதிப்பாய்வு செய்யப்பட்டது & arXiv",
    highImpactBadge: "உயர் ప్రభావம்",
    synergyBadge: "பல டொமைன் சினெர்ஜி",
    publicationHorizonBadge: "உயர் வெளியீட்டு எல்லை",

    researchPageTitle: "இலக்கிய இடைவெளி பகுப்பாய்வு மையம்",
    researchPageSubtitle: "வெளியீடுகளின் வரம்புகளைத் தணிக்கை செய்து, 3D குழுக்களை ஆராய்ந்து புதிய V2 தீர்வுகளை உருவாக்குங்கள்.",
    tabAllGaps: "அனைத்து இடைவெளிகள்",
    tab3DGraph: "3D விண்மீன் கூட்டம்",
    tabClusters: "குழுக்கள்",
    tabV2Ideas: "V2 தீர்வுகள்",
    filterPlaceholder: "முக்கிய வார்த்தைகள் அல்லது கட்டுரைகளை வடிகட்டவும்...",
    taxonomyLabel: "வகைப்பாடு:",
    generateProposalsBtn: "முன்மொழிவுகளை உருவாக்கு",

    papersPageTitle: "இலக்கியம் & மதிப்பாய்வு செய்யப்பட்ட பெட்டகம்",
    papersPageSubtitle: "அறிவியல் கட்டுரைகளை (PDF/DOCX) பதிவேற்றவும் அல்லது உலகளாவிய டிஜிட்டல் நூலகங்களைத் தேடவும்.",
    uploadPdfBtn: "அறிவியல் PDF பதிவேற்று",
    dropzoneTitle: "அறிவியல் வெளியீடுகள் அல்லது PDFகளை நேரடியாக இங்கே இழுத்து விடவும்",
    dropzoneSubtitle: "PDF, DOCX, TXT வடிவங்கள் ஆதரிக்கப்படுகின்றன",
    tabAuditedManuscripts: "தணிக்கை செய்யப்பட்ட கட்டுரைகள்",
    tabGlobalSearch: "உலகளாவிய அறிவியல் இலக்கியத் தேடல்",

    reportsPageTitle: "இலக்கியத் தொகுப்புகள் & ஆய்வறிக்கைகள்",
    reportsPageSubtitle: "மதிப்பாய்வு செய்யப்பட்ட இலக்கிய மதிப்புரைகள் மற்றும் பகுப்பாய்வு அறிக்கைகளை PDF வடிவில் ஏற்றுமதி செய்யவும்.",
    synthesizeReportHeader: "ஆய்வுத்தர இலக்கிய மதிப்பாய்வை உருவாக்குங்கள்",
    reportTitlePlaceholder: "அறிக்கை தலைப்பு எ.கா. டீப்ஃபேக் தடயவியல் பற்றிய இலக்கிய மதிப்பாய்வு",
    synthesizePdfBtn: "PDF அறிக்கையை உருவாக்கு",
    downloadPdfBtn: "PDF பதிவிறக்கவும்",

    projectsPageTitle: "ஆராய்ச்சி திட்டங்கள் பணியிடம்",
    projectsPageSubtitle: "கட்டுரைகள், அரட்டைகள் மற்றும் பகுப்பாய்வுகளை திட்டங்களாக ஒழுங்கமைக்கவும்.",
    newProjectBtn: "புதிய திட்டம்",
    projectTitleLabel: "திட்டத் தலைப்பு",
    domainLabel: "டொமைன் / வகை",
    descriptionLabel: "விளக்கம்",
    createBtn: "திட்டத்தை உருவாக்கு",
    cancelBtn: "ரத்து செய்",

    copilotTitle: "ஆராய்ச்சி உதவி பைலட்",
    copilotSubtitle: "வெளியிடப்பட்ட இலக்கிய வரம்புகளை வினவவும், வழிமுறை இடைவெளிகளைப் பிரித்தெடுக்கவும்.",
    consultCopilotBtn: "பைலட்டைக் கலந்தாலோசிக்கவும்",
    askPlaceholder: "வழிமுறை பற்றி விசாரிக்கவும், வரம்பு பிரித்தெடுக்க கோரவும்...",
    methodologyAuditPrompt: "பதிவேற்றப்பட்ட அனைத்து கட்டுரைகளிலும் முக்கிய வழிமுறை வரம்புகளைத் தணிக்கை செய்யவும்.",
    v2SynthesisPrompt: "டீப்ஃபேக் பொதுமைப்படுத்துதலை நிவர்த்தி செய்யும் புதிய V2 முன்மொழிவை உருவாக்குங்கள்.",

    settingsTitle: "அமைப்புகள் & AI அளவுருக்கள்",
    settingsSubtitle: "தொகுப்பு ஆழம், தர்க்க அளவுருக்கள் மற்றும் ஆடியோ கருத்துகளைத் தனிப்பயனாக்குங்கள்",
    interfaceLanguage: "இடைமுக மொழி",
    reasoningDepth: "ஆய்வுத் தர்க்க ஆழம்",
    audioFeedback: "ஆடியோ குறிப்புகள்",
    savePrefsBtn: "அமைப்புகளைச் சேமி"
  },
  ml: {
    appName: "ResearchGap AI",
    tagline: "ശാസ്ത്രീയ സാഹിത്യ വിടവും പിയർ-റിവ്യൂ ഓഡിറ്ററും",
    newChat: "പുതിയ എഐ കൺസൾട്ടേഷൻ",
    dashboard: "പ്രധാന ഡാഷ്‌ബോർഡ്",
    researchGaps: "ഗവേഷണ വിടവ് മാട്രിക്സ്",
    paperSearch: "സാഹിത്യ തിരച്ചിൽ",
    projects: "ഗവേഷണ വർക്ക്‌സ്‌പെയ്‌സുകൾ",
    uploadedPapers: "മനുസ്ക്രിപ്റ്റ് വോൾട്ട്",
    reports: "റിപ്പോർട്ടുകൾ & സിന്തസിസ്",
    settings: "സ്കോളർ സെറ്റിംഗ്സ്",
    profile: "സ്കോളർ പ്രൊഫൈൽ",
    logout: "ലോഗ് ഔട്ട്",
    recentConversations: "സമീപകാല കൺസൾട്ടേഷനുകൾ",
    voiceInput: "വോയിസ് ഇൻപുട്ട്",
    listening: "ശ്രദ്ധിക്കുന്നു...",

    heroTitle: "അക്കാദമിക് റിസർച്ച് ഇന്റലിജൻസ് & ഗാപ്പ് മാട്രിക്സ്",
    heroSubtitle: "പ്രസിദ്ധീകരണങ്ങളിലെ രീതിശാസ്ത്രപരമായ പോരായ്മകൾ വിശകലനം ചെയ്യുക, 3D യിൽ ഡാറ്റാസെറ്റ് തടസ്സങ്ങൾ കണ്ടെത്തുക, പുതിയ V2 പ്രൊപ്പോസലുകൾ തയ്യാറാക്കുക.",
    searchPlaceholder: "ശാസ്ത്രീയ സാഹിത്യം തിരയുക ഉദാ. എഐ ഡീപ്ഫേക്ക് ഫോറൻസിക്സ്...",
    searchBtn: "സാഹിത്യം തിരയുക",
    indexedPubs: "ഇൻഡെക്സ് ചെയ്ത പ്രസിദ്ധീകരണങ്ങൾ",
    unresolvedGaps: "പരിഹരിക്കപ്പെടാത്ത പരിധികൾ",
    gapClusters: "ലിമിറ്റേഷൻ ക്ലസ്റ്ററുകൾ",
    v2Proposals: "V2 പുതിയ ആശയങ്ങൾ",
    peerReviewedBadge: "പിയർ-റിവ്യൂഡ് & arXiv",
    highImpactBadge: "ഉയർന്ന പ്രഭാവം",
    synergyBadge: "മൾട്ടി-ഡൊമെയ്ൻ സിനർജി",
    publicationHorizonBadge: "ഉയർന്ന പബ്ലിക്കേഷൻ ഹൊറൈസൺ",

    researchPageTitle: "സാഹിത്യ വിടവ് വിശകലന കേന്ദ്രം",
    researchPageSubtitle: "പ്രസിദ്ധീകരണങ്ങളിലെ ലിമിറ്റേഷനുകൾ ഓഡിറ്റ് ചെയ്യുക, 3D ക്ലസ്റ്ററുകൾ പരിശോധിക്കുക, പുതിയ V2 പരിഹാരങ്ങൾ രൂപീകരിക്കുക.",
    tabAllGaps: "എല്ലാ വിടവുകളും",
    tab3DGraph: "3D നക്ഷത്രസമൂഹം",
    tabClusters: "ക്ലസ്റ്ററുകൾ",
    tabV2Ideas: "V2 പരിഹാരങ്ങൾ",
    filterPlaceholder: "കീവേഡുകൾ, ഡാറ്റാസെറ്റുകൾ അല്ലെങ്കിൽ പേപ്പറുകൾ ഫിൽട്ടർ ചെയ്യുക...",
    taxonomyLabel: "വർഗ്ഗീകരണം:",
    generateProposalsBtn: "പ്രൊപ്പോസലുകൾ നിർമ്മിക്കുക",

    papersPageTitle: "സാഹിത്യവും പിയർ-റിവ്യൂഡ് ശേഖരവും",
    papersPageSubtitle: "ശാസ്ത്രീയ പേപ്പറുകൾ (PDF/DOCX) അപ്‌ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ ആഗോള ഡിജിറ്റൽ ലൈബ്രറികൾ തിരയുക.",
    uploadPdfBtn: "ശാസ്ത്രീയ PDF അപ്‌ലോഡ് ചെയ്യുക",
    dropzoneTitle: "ശാസ്ത്രീയ പ്രസിദ്ധീകരണങ്ങളോ PDF-കളോ നേരിട്ട് ഇവിടെ ഡ്രാഗ് ചെയ്യുക",
    dropzoneSubtitle: "PDF, DOCX, TXT ഫോർമാറ്റുകൾ പിന്തുണയ്ക്കുന്നു",
    tabAuditedManuscripts: "ഓഡിറ്റ് ചെയ്ത പേപ്പറുകൾ",
    tabGlobalSearch: "ആഗോള ശാസ്ത്രീയ സാഹിത്യ തിരച്ചിൽ",

    reportsPageTitle: "സാഹിത്യ സംഗ്രഹം & അക്കാദമിക് റിപ്പോർട്ടുകൾ",
    reportsPageSubtitle: "പിയർ-റിവ്യൂ സാഹിത്യ അവലോകനങ്ങളും ഗാപ്പ് അനാലിസിസ് റിപ്പോർട്ടുകളും PDF രൂപത്തിൽ എക്‌സ്‌പോർട്ട് ചെയ്യുക.",
    synthesizeReportHeader: "അക്കാദമിക് ലിറ്ററേച്ചർ റിവ്യൂ നിർമ്മിക്കുക",
    reportTitlePlaceholder: "റിപ്പോർട്ട് തലക്കെട്ട് ഉദാ. ഡീപ്ഫേക്ക് ഫോറൻസിക്സിലെ ലിറ്ററേച്ചർ റിവ്യൂ",
    synthesizePdfBtn: "PDF റിപ്പോർട്ട് നിർമ്മിക്കുക",
    downloadPdfBtn: "PDF ഡൗൺലോഡ് ചെയ്യുക",

    projectsPageTitle: "ഗവേഷണ പ്രോജക്റ്റ് വർക്ക്‌സ്‌പെയ്‌സ്",
    projectsPageSubtitle: "പേപ്പറുകൾ, ചാറ്റുകൾ, വിശകലനങ്ങൾ എന്നിവ പ്രോജക്റ്റുകളായി ക്രമീകരിക്കുക.",
    newProjectBtn: "പുതിയ പ്രോജക്റ്റ്",
    projectTitleLabel: "പ്രോജക്റ്റ് തലക്കെട്ട്",
    domainLabel: "ഡൊമെയ്ൻ / വിഭാഗം",
    descriptionLabel: "വിവരണം",
    createBtn: "പ്രോജക്റ്റ് ഉണ്ടാക്കുക",
    cancelBtn: "റദ്ദാക്കുക",

    copilotTitle: "അക്കാദമിക് റിസർച്ച് കോപൈലറ്റ്",
    copilotSubtitle: "പ്രസിദ്ധീകരിച്ച സാഹിത്യ ലിമിറ്റേഷനുകൾ ചോദ്യം ചെയ്യുക, രീതിശാസ്ത്ര വിടവുകൾ വേർതിരിച്ചെടുക്കുക.",
    consultCopilotBtn: "കോപൈലറ്റിനെ സമീപിക്കുക",
    askPlaceholder: "രീതിശാസ്ത്രത്തെക്കുറിച്ച് ചോദിക്കുക, ലിമിറ്റേഷൻ എക്സ്ട്രാക്ഷൻ അഭ്യർത്ഥിക്കുക...",
    methodologyAuditPrompt: "അപ്‌ലോഡ് ചെയ്ത എല്ലാ പേപ്പറുകളിലെയും പ്രധാന രീതിശാസ്ത്ര പരിധികൾ ഓഡിറ്റ് ചെയ്യുക.",
    v2SynthesisPrompt: "ഡീപ്ഫേക്ക് ജനറലൈസേഷൻ പരിഹരിക്കുന്ന ഒരു പുതിയ V2 പ്രൊപ്പോസൽ രൂപീകരിക്കുക.",

    settingsTitle: "സെറ്റിംഗ്സ് & എഐ പാരമീറ്ററുകൾ",
    settingsSubtitle: "സിന്തസിസ് ആഴം, റീസണിംഗ് പാരമീറ്ററുകൾ എന്നിവ ക്രമീകരിക്കുക",
    interfaceLanguage: "ഇന്റർഫേസ് ഭാഷ",
    reasoningDepth: "അക്കാദമിക് റീസണിംഗ് ആഴം",
    audioFeedback: "ഓഡിയോ സൂചനകൾ",
    savePrefsBtn: "സെറ്റിംഗ്സ് സേവ് ചെയ്യുക"
  }
};
