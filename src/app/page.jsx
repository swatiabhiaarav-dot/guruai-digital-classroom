```react
import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Users,
  Video,
  Mic,
  MicOff,
  Play,
  Pause,
  RotateCcw,
  Send,
  Sparkles,
  Calendar,
  CheckCircle2,
  Clock,
  Award,
  BarChart3,
  Settings,
  Cpu,
  Server,
  DollarSign,
  PenTool,
  Highlighter,
  Eraser,
  MousePointer,
  Volume2,
  VolumeX,
  MessageSquare,
  Hand,
  GraduationCap,
  ShieldCheck,
  Layers,
  Zap,
  ChevronRight,
  Sliders,
  Activity,
  FileText,
  HelpCircle,
  UserCheck,
  Globe,
  Radio
} from 'lucide-react';

// ============================================================================
// CURRICULUM & INTERACTIVE WHITEBOARD LESSON DATA
// ============================================================================
const LESSONS = {
  jee_physics: {
    id: 'jee_physics',
    track: 'IIT JEE (Class 11-12)',
    subject: 'Physics • Rotational Motion',
    teacher: {
      name: 'Prof. Aarav Sharma (AI)',
      role: 'IIT Delhi Alumnus Persona • Physics HOD',
      avatarColor: 'from-indigo-600 to-blue-700',
      badge: 'HeyGen Streaming v2 • Hinglish'
    },
    duration: '45:00',
    liveStudents: 94,
    maxStudents: 100,
    steps: [
      {
        time: 0,
        title: '1. Rolling Without Slipping Condition',
        speech: {
          hinglish: 'Namaste students! Aaj hum Rotational Motion mein "Rolling without slipping" ka core concept samjhenge. Jab ek wheel pure roll karta hai, toh point of contact P ki velocity zero hoti hai.',
          hindi: 'नमस्ते छात्रों! आज हम घूर्णन गति में "बिना फिसले लुढ़कने" की अवधारणा समझेंगे। जब एक पहिया शुद्ध रूप से लुढ़कता है, तो संपर्क बिंदु P का वेग शून्य होता है।',
          english: 'Welcome students! Today we will master the core condition of Rolling Without Slipping. When a rigid wheel rolls purely, the instantaneous velocity of the contact point P is zero.'
        },
        boardElements: [
          { type: 'header', text: 'TOPIC: Pure Rolling Motion (IIT JEE Adv.)', x: 40, y: 45, color: '#1e1b4b' },
          { type: 'diagram_wheel', cx: 180, cy: 185, r: 65 },
          { type: 'equation', text: 'v_cm = ω · R', x: 320, y: 140, color: '#4338ca', highlight: true },
          { type: 'text', text: '• Point P (Bottom): v_P = v_cm - ωR = 0', x: 320, y: 185, color: '#334155' },
          { type: 'text', text: '• Topmost Point A: v_A = v_cm + ωR = 2v_cm', x: 320, y: 215, color: '#0f766e' }
        ]
      },
      {
        time: 12,
        title: '2. Total Kinetic Energy in Rolling',
        speech: {
          hinglish: 'Ab dekhiye, total kinetic energy do parts mein divide hoti hai: Translational KE aur Rotational KE. Moment of Inertia I = k·mR² substitute karne par humein ek shortcut formula milta hai.',
          hindi: 'अब देखिए, कुल गतिज ऊर्जा दो भागों में विभाजित होती है: स्थानांतरीय और घूर्णी गतिज ऊर्जा। जड़त्व आघूर्ण I = k·mR² रखने पर हमें एक त्वरित सूत्र मिलता है।',
          english: 'Now observe how total kinetic energy splits into translational and rotational components. Substituting Moment of Inertia I = k·mR² yields our master JEE shortcut.'
        },
        boardElements: [
          { type: 'header', text: 'TOPIC: Pure Rolling Motion (IIT JEE Adv.)', x: 40, y: 45, color: '#1e1b4b' },
          { type: 'diagram_wheel', cx: 180, cy: 185, r: 65 },
          { type: 'equation', text: 'K_total = ½ m·v_cm² + ½ I_cm·ω²', x: 310, y: 130, color: '#1e293b' },
          { type: 'equation', text: 'K_total = ½ m·v_cm² [ 1 + I_cm / mR² ]', x: 310, y: 175, color: '#b45309', highlight: true },
          { type: 'text', text: 'For Solid Sphere (I = 2/5 mR²): K = (7/10) mv²', x: 310, y: 225, color: '#047857' },
          { type: 'text', text: 'For Ring (I = mR²): K = mv²', x: 310, y: 255, color: '#334155' }
        ]
      },
      {
        time: 24,
        title: '3. Acceleration Down an Inclined Plane',
        speech: {
          hinglish: 'JEE mein har saal is formula par direct question aata hai! Inclined plane par acceleration a = g sinθ / (1 + I/mR²). Jiska I kam hoga, woh sabse pehle neeche pahunchega!',
          hindi: 'JEE में हर वर्ष इस सूत्र पर सीधा प्रश्न आता है! आनत तल पर त्वरण a = g sinθ / (1 + I/mR²)। जिसका जड़त्व आघूर्ण कम होगा, वह सबसे पहले नीचे पहुंचेगा!',
          english: 'JEE asks direct problems on this every single year! Acceleration down an incline is a = g sinθ / (1 + I/mR²). The body with smaller inertia reaches the bottom first!'
        },
        boardElements: [
          { type: 'header', text: 'JEE Master Formula: Rolling on Incline (θ)', x: 40, y: 45, color: '#1e1b4b' },
          { type: 'diagram_incline', x: 80, y: 260 },
          { type: 'equation', text: 'a = (g · sinθ) / (1 + I_cm / mR²)', x: 310, y: 135, color: '#4338ca', highlight: true },
          { type: 'equation', text: 'f_static = (mg · sinθ) / (1 + mR² / I_cm)', x: 310, y: 185, color: '#0f766e' },
          { type: 'text', text: 'Race Order: Sphere > Disc > Solid Cylinder > Ring', x: 310, y: 235, color: '#b45309' }
        ]
      }
    ],
    sampleDoubts: [
      {
        question: 'Sir, what if friction is zero on the inclined plane?',
        answer: {
          hinglish: 'Bahut badhiya sawal! Agar friction zero hai, toh torque zero hoga. Body roll nahi karegi, balki pure slide karegi with a = g sinθ!',
          hindi: 'बहुत बढ़िया प्रश्न! यदि घर्षण शून्य है, तो बल आघूर्ण शून्य होगा। पिंड लुढ़केगा नहीं, बल्कि a = g sinθ त्वरण से सीधे फिसलेगा!',
          english: 'Excellent question! If friction is zero, external torque about the center of mass is zero. The body will purely slide without rolling with acceleration a = g sinθ!'
        },
        whiteboardOverlay: [
          { type: 'doubt_box', title: 'LIVE DOUBT RESOLVED: Zero Friction Case (μ = 0)', line1: 'Torque τ = f × R = 0  ⇒  Angular Accel α = 0', line2: 'Result: Pure Sliding (No Rolling) with a = g·sinθ' }
        ]
      },
      {
        question: 'Why is work done by static friction zero in pure rolling?',
        answer: {
          hinglish: 'Kyunki point of contact har instant par rest par hota hai (v_P = 0). Displacement zero hone ke karan Work = F · ds = 0 hota hai!',
          hindi: 'क्योंकि संपर्क बिंदु प्रत्येक क्षण विराम अवस्था में होता है (v_P = 0)। विस्थापन शून्य होने के कारण कार्य = F · ds = 0 होता है!',
          english: 'Because the instantaneous point of contact is at rest (v_P = 0). Since instantaneous displacement is zero, work done by static friction is strictly zero!'
        },
        whiteboardOverlay: [
          { type: 'doubt_box', title: 'LIVE DOUBT RESOLVED: Work by Static Friction', line1: 'Instantaneous velocity of contact point v_P = 0', line2: 'dW = f_s · v_P dt = 0  ⇒  Mechanical Energy Conserved!' }
        ]
      }
    ]
  },

  neet_bio: {
    id: 'neet_bio',
    track: 'NEET UG (Biology)',
    subject: 'Biology • Molecular Basis of Inheritance',
    teacher: {
      name: 'Dr. Ananya Nair (AI)',
      role: 'AIIMS Gold Medalist Persona • Botany & Genetics',
      avatarColor: 'from-emerald-600 to-teal-700',
      badge: 'HeyGen Streaming v2 • Hinglish'
    },
    duration: '45:00',
    liveStudents: 98,
    maxStudents: 100,
    steps: [
      {
        time: 0,
        title: '1. Semi-Conservative DNA Replication Fork',
        speech: {
          hinglish: 'Hello future doctors! NEET ke liye NCERT line-by-line zaroori hai. DNA replication semi-conservative hota hai. Helicase enzyme hydrogen bonds tod kar replication fork banata hai.',
          hindi: 'नमस्ते भावी डॉक्टरों! NEET के लिए NCERT की प्रत्येक पंक्ति महत्वपूर्ण है। DNA प्रतिकृति अर्ध-संरक्षी होती है। हेलिकेज एंजाइम हाइड्रोजन बंध तोड़ता है।',
          english: 'Hello future doctors! Line-by-line NCERT mastery is crucial for NEET. DNA replication is semi-conservative. Helicase unwinds the double helix to form the replication fork.'
        },
        boardElements: [
          { type: 'header', text: 'NEET NCERT Focus: DNA Replication Fork (5′ → 3′)', x: 40, y: 45, color: '#064e3b' },
          { type: 'diagram_dna', x: 165, y: 185 },
          { type: 'equation', text: 'DNA Polymerase: Strictly 5′ → 3′ Direction', x: 310, y: 130, color: '#047857', highlight: true },
          { type: 'text', text: '• Leading Strand (3′→5′ template): Continuous synthesis', x: 310, y: 180, color: '#1e293b' },
          { type: 'text', text: '• Lagging Strand (5′→3′ template): Okazaki fragments', x: 310, y: 215, color: '#b45309' },
          { type: 'text', text: '• DNA Ligase: Joins Okazaki fragments together', x: 310, y: 250, color: '#334155' }
        ]
      },
      {
        time: 15,
        title: '2. Key Enzymes & Energetics (dNTPs)',
        speech: {
          hinglish: 'Yaad rakhiye NEET ka favorite MCQ: Deoxyribonucleoside triphosphates (dNTPs) dual role play karte hain—substrate bhi bante hain aur polymerization ke liye energy bhi dete hain!',
          hindi: 'याद रखिए NEET का पसंदीदा प्रश्न: dNTPs दोहरी भूमिका निभाते हैं—वे सब्सट्रेट के रूप में कार्य करते हैं और बहुलकीकरण के लिए ऊर्जा भी प्रदान करते हैं!',
          english: 'Remember NEET’s favorite MCQ: Deoxyribonucleoside triphosphates (dNTPs) serve a dual purpose—acting both as substrates and providing energy for polymerization!'
        },
        boardElements: [
          { type: 'header', text: 'NEET High-Yield Enzymes Checklist', x: 40, y: 45, color: '#064e3b' },
          { type: 'diagram_dna', x: 165, y: 185 },
          { type: 'equation', text: 'dNTPs = Substrate + Energy Source (2 High-E Bonds)', x: 300, y: 135, color: '#b45309', highlight: true },
          { type: 'text', text: '1. Helicase: Unwinds DNA helix (breaks H-bonds)', x: 300, y: 185, color: '#1e293b' },
          { type: 'text', text: '2. Topoisomerase / DNA Gyrase: Relieves supercoiling', x: 300, y: 215, color: '#1e293b' },
          { type: 'text', text: '3. Ori (Origin of Replication): Required in vectors', x: 300, y: 245, color: '#047857' }
        ]
      }
    ],
    sampleDoubts: [
      {
        question: 'Why does DNA polymerase not synthesize in 3′ to 5′ direction?',
        answer: {
          hinglish: 'Kyunki 3′-OH group par hi naya nucleotide jud sakta hai! Agar 3′ se 5′ banta, toh proofreading ke dauran energy source khatam ho jaata.',
          hindi: 'क्योंकि केवल 3′-OH समूह पर ही नया न्यूक्लियोटाइड जुड़ सकता है! यदि 3′ से 5′ संश्लेषण होता, तो प्रूफरीडिंग के दौरान ऊर्जा स्रोत समाप्त हो जाता।',
          english: 'Because phosphodiester bond formation strictly requires a free 3′-OH group, and 5′-triphosphate provides the energy needed for proofreading.'
        },
        whiteboardOverlay: [
          { type: 'doubt_box', title: 'NEET CONCEPT CLARIFIED: Polarity of Synthesis', line1: 'Free 3′-OH attacks incoming 5′-triphosphate of dNTP', line2: 'Direction is ALWAYS 5′ → 3′ in all living organisms!' }
        ]
      }
    ]
  },

  class10_maths: {
    id: 'class10_maths',
    track: 'Class 10 CBSE / State Board',
    subject: 'Mathematics • Quadratic Equations',
    teacher: {
      name: 'Prof. Aarav Sharma (AI)',
      role: 'Senior CBSE Board Mentor • Mathematics',
      avatarColor: 'from-blue-600 to-indigo-700',
      badge: 'HeyGen Streaming v2 • Hinglish'
    },
    duration: '45:00',
    liveStudents: 89,
    maxStudents: 100,
    steps: [
      {
        time: 0,
        title: '1. Quadratic Formula & Nature of Roots',
        speech: {
          hinglish: 'Class 10 Board exam mein 4 marks ka question Discriminant D = b² - 4ac se pakka aata hai. Agar D > 0 hai toh two distinct real roots milenge.',
          hindi: 'कक्षा 10 बोर्ड परीक्षा में विविक्तकर D = b² - 4ac से 4 अंकों का प्रश्न निश्चित आता है। यदि D > 0 है तो दो भिन्न वास्तविक मूल प्राप्त होते हैं।',
          english: 'In your Class 10 Board exams, a 4-mark question from Discriminant D = b² - 4ac is guaranteed. When D > 0, we obtain two distinct real roots.'
        },
        boardElements: [
          { type: 'header', text: 'Class 10 NCERT Ch-4: Quadratic Equations', x: 40, y: 45, color: '#1e1b4b' },
          { type: 'diagram_parabola', cx: 170, cy: 190 },
          { type: 'equation', text: 'ax² + bx + c = 0   (a ≠ 0)', x: 310, y: 120, color: '#1e293b' },
          { type: 'equation', text: 'x = [ -b ± √(b² - 4ac) ] / 2a', x: 310, y: 165, color: '#4338ca', highlight: true },
          { type: 'text', text: '• D > 0 : Two distinct real roots', x: 310, y: 215, color: '#047857' },
          { type: 'text', text: '• D = 0 : Two equal real roots (x = -b/2a)', x: 310, y: 245, color: '#b45309' },
          { type: 'text', text: '• D < 0 : No real roots (Imaginary)', x: 310, y: 275, color: '#dc2626' }
        ]
      }
    ],
    sampleDoubts: [
      {
        question: 'Find k if 2x² + kx + 3 = 0 has two equal roots.',
        answer: {
          hinglish: 'Equal roots ke liye D = 0 rakhenge! So k² - 4(2)(3) = 0, yani k² = 24, toh k = ±2√6 aayega. Board exam mein ± sign lagana mat bhoolna!',
          hindi: 'समान मूलों के लिए D = 0 रखेंगे! अतः k² - 4(2)(3) = 0, अर्थात k² = 24, तो k = ±2√6 आएगा। बोर्ड परीक्षा में ± चिह्न लगाना न भूलें!',
          english: 'For equal roots, set D = 0! Thus k² - 4(2)(3) = 0, giving k² = 24, so k = ±2√6. Never forget the ± sign in board exams!'
        },
        whiteboardOverlay: [
          { type: 'doubt_box', title: 'BOARD STEP-BY-STEP: 2x² + kx + 3 = 0', line1: 'Given Equal Roots ⇒ D = b² - 4ac = 0 ⇒ k² - 24 = 0', line2: 'k = ±√24 = ±2√6  (Full 2 Marks Step!)' }
        ]
      }
    ]
  },

  upsc_nda: {
    id: 'upsc_nda',
    track: 'UPSC CSE / NDA / SSB / SSC',
    subject: 'Indian Polity & Defence Strategy',
    teacher: {
      name: 'Col. Vikramaditya Rao (AI)',
      role: 'Ex-SSB Assessor & GS Polity Mentor',
      avatarColor: 'from-amber-600 to-orange-700',
      badge: 'HeyGen Streaming v2 • Bilingual'
    },
    duration: '45:00',
    liveStudents: 96,
    maxStudents: 100,
    steps: [
      {
        time: 0,
        title: '1. Parliament, Emergency Provisions & Defence Command',
        speech: {
          hinglish: 'Jai Hind cadets and aspirants! UPSC Prelims aur NDA GAT dono mein Articles 352, 356 aur 360 se tricky statements pooche jaate hain. Saath hi Supreme Commander powers ko Article 53(2) se link kijiye.',
          hindi: 'जय हिंद कैडेट्स! UPSC प्रीलिम्स और NDA GAT दोनों में अनुच्छेद 352, 356 और 360 से प्रश्न पूछे जाते हैं। साथ ही सर्वोच्च सेनापति की शक्तियों को अनुच्छेद 53(2) से जोड़ें।',
          english: 'Jai Hind cadets and aspirants! Both UPSC Prelims and NDA GAT frequently test Articles 352, 356, and 360 alongside the Supreme Command of Armed Forces under Article 53(2).'
        },
        boardElements: [
          { type: 'header', text: 'UPSC / NDA / CDS: Constitutional & Defence Matrix', x: 40, y: 45, color: '#78350f' },
          { type: 'diagram_polity', x: 55, y: 95 },
          { type: 'equation', text: 'Art. 53(2): President = Supreme Commander', x: 320, y: 125, color: '#b45309', highlight: true },
          { type: 'text', text: '• Art. 352 (National Emergency): War / External Aggression', x: 320, y: 175, color: '#1e293b' },
          { type: 'text', text: '• 44th Amendment (1978): Replaced "Internal Disturbance"', x: 320, y: 205, color: '#047857' },
          { type: 'text', text: '• SSB / OLQ Link: Strategic Decision & Constitutional Ethos', x: 320, y: 240, color: '#4338ca' }
        ]
      }
    ],
    sampleDoubts: [
      {
        question: 'Difference between National Emergency (352) and President Rule (356) approval majority?',
        answer: {
          hinglish: 'Bahut sharp question! Article 352 ke liye 1 month ke andar Special Majority chahiye, jabki Article 356 ke liye 2 months ke andar Simple Majority kaafi hai.',
          hindi: 'बहुत सटीक प्रश्न! अनुच्छेद 352 के लिए 1 महीने के भीतर विशेष बहुमत चाहिए, जबकि अनुच्छेद 356 के लिए 2 महीने के भीतर साधारण बहुमत पर्याप्त है।',
          english: 'Sharp question! Article 352 requires Special Majority within 1 month, whereas Article 356 requires Simple Majority within 2 months of proclamation.'
        },
        whiteboardOverlay: [
          { type: 'doubt_box', title: 'UPSC PRELIMS COMPARISON: Art 352 vs Art 356', line1: 'Art 352: Approval in 1 Month by SPECIAL Majority', line2: 'Art 356: Approval in 2 Months by SIMPLE Majority' }
        ]
      }
    ]
  }
};

// ============================================================================
// TIMETABLE & STUDENT/ADMIN MOCK DATA
// ============================================================================
const DAILY_TIMETABLE = [
  { slot: '08:00 AM - 09:00 AM', subject: 'Physics / General Science', teacher: 'Prof. Aarav Sharma (AI)', batch: 'Batch A (100/100)', mode: 'Hybrid Live + Broadcast', status: 'COMPLETED' },
  { slot: '09:15 AM - 10:15 AM', subject: 'Mathematics / Quantitative Aptitude', teacher: 'Prof. Aarav Sharma (AI)', batch: 'Batch A (94/100)', mode: 'LIVE NOW • Interactive', status: 'LIVE' },
  { slot: '10:30 AM - 11:30 AM', subject: 'Biology / Chemistry Concepts', teacher: 'Dr. Ananya Nair (AI)', batch: 'Batch A (100/100)', mode: 'Scheduled Hybrid', status: 'UPCOMING' },
  { slot: '04:00 PM - 05:00 PM', subject: 'UPSC / NDA / SSC GS & Polity', teacher: 'Col. Vikramaditya Rao (AI)', batch: 'Competitive Track (96/100)', mode: 'Scheduled Hybrid', status: 'UPCOMING' },
  { slot: '05:15 PM - 06:15 PM', subject: 'AI Live Doubt Clinic & Mock Test Review', teacher: 'Multi-Subject AI Panel', batch: 'Open Doubt Room', mode: 'Real-Time Interactive', status: 'UPCOMING' }
];

const INITIAL_CHAT = [
  { id: 1, user: 'Rohan Verma (Kota)', role: 'student', text: 'Sir, v_cm = ωR sirf pure rolling mein valid hai na?' },
  { id: 2, user: 'Priya Singh (Lucknow)', role: 'student', text: 'Yes! Agar slipping hogi toh v_cm ≠ ωR.' },
  { id: 3, user: 'GuruAI Moderator', role: 'system', text: 'Attendance synced: 94/100 students active. Voice doubts unlocked.' }
];

const QUIZ_QUESTIONS = [
  {
    q: 'A solid sphere and a ring of same mass and radius roll down an inclined plane without slipping. Which reaches the bottom first?',
    options: ['Ring', 'Solid Sphere', 'Both reach together', 'Depends on mass'],
    ans: 1,
    explanation: 'Solid sphere has smaller Moment of Inertia (2/5 mR² < mR²), giving higher acceleration a = g sinθ / (1 + I/mR²).'
  },
  {
    q: 'During DNA replication, which enzyme joins Okazaki fragments on the lagging strand?',
    options: ['Helicase', 'RNA Primase', 'DNA Ligase', 'Topoisomerase'],
    ans: 2,
    explanation: 'DNA Ligase catalyzes the formation of phosphodiester bonds to join discontinuous Okazaki fragments.'
  },
  {
    q: 'Under which Article is the President of India the Supreme Commander of the Defence Forces?',
    options: ['Article 53(2)', 'Article 352', 'Article 72', 'Article 356'],
    ans: 0,
    explanation: 'Article 53(2) vests the Supreme Command of the Defence Forces of the Union in the President.'
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Primary Navigation Tabs
  const [activeTab, setActiveTab] = useState('classroom'); // 'classroom' | 'portal' | 'admin' | 'architecture'

  // Live Classroom State
  const [selectedLessonKey, setSelectedLessonKey] = useState('jee_physics');
  const [language, setLanguage] = useState('hinglish'); // 'hinglish' | 'hindi' | 'english'
  const [isPlaying, setIsPlaying] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isDoubtMode, setIsDoubtMode] = useState(false);
  const [activeDoubtResponse, setActiveDoubtResponse] = useState(null);
  const [doubtInput, setDoubtInput] = useState('');
  const [isMicListening, setIsMicListening] = useState(false);
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT);

  // Interactive Whiteboard Annotation State
  const [tool, setTool] = useState('pen'); // 'pen' | 'highlighter'
