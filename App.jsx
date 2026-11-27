import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Video,
  CheckCircle2,
  ShieldCheck,
  Share2,
  Users,
  Wrench,
  Zap,
  Hammer,
  Volume2,
  Upload,
  Award,
  Search,
  ExternalLink,
  Camera,
  StopCircle
} from 'lucide-react';

const API_BASE = 'http://localhost:5000';

// Multilingual UI Strings (English, Kannada, Hindi)
const TRANSLATIONS = {
  en: {
    tagline: '60-Second Video Proof. Trusted Everywhere.',
    workerTab: 'Worker: Get Verified',
    employerTab: 'Employer: Verify & Hire',
    step1: '1. Worker Details',
    step2: '2. Record or Upload 30-90s Skill Demo',
    step3: '3. AI + Peer SkillPass Credential',
    nameLabel: 'Full Name',
    phoneLabel: 'Mobile Number (OTP Verified)',
    expLabel: 'Years of Experience',
    selectTrade: 'Select Your Trade',
    recordBtn: 'Start Camera Demo',
    stopBtn: 'Stop Recording',
    uploadLabel: 'Or Upload Existing Demo Video',
    submitBtn: 'Verify Skill with AI',
    analyzing: 'Gemini AI analyzing technique & safety rubric...',
    voiceGuide: 'Listen to Task Instructions',
    attestTitle: 'Peer & Contractor Attestation',
    attestBtn: 'Vouch for This Worker',
    shareWhatsApp: 'Share Credential on WhatsApp'
  },
  kn: {
    tagline: '60 ಸೆಕೆಂಡುಗಳ ವೀಡಿಯೊ ಪುರಾವೆ. ಎಲ್ಲೆಡೆ ವಿಶ್ವಾಸಾರ್ಹ.',
    workerTab: 'ಕಾರ್ಮಿಕ: ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ',
    employerTab: 'ಗುತ್ತಿಗೆದಾರ: ಪರಿಶೀಲಿಸಿ',
    step1: '1. ಕಾರ್ಮಿಕರ ವಿವರಗಳು',
    step2: '2. 30-90 ಸೆಕೆಂಡುಗಳ ಕೆಲಸದ ವೀಡಿಯೊ ಮಾಡಿ',
    step3: '3. AI + ಸಹೋದ್ಯೋಗಿ ಪ್ರಮಾಣಪತ್ರ',
    nameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    phoneLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    expLabel: 'ಅನುಭವ (ವರ್ಷಗಳು)',
    selectTrade: 'ನಿಮ್ಮ ವೃತ್ತಿಯನ್ನು ಆರಿಸಿ',
    recordBtn: 'ಕ್ಯಾಮೆರಾ ರೆಕಾರ್ಡಿಂಗ್ ಪ್ರಾರಂಭಿಸಿ',
    stopBtn: 'ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ',
    uploadLabel: 'ಅಥವಾ ವೀಡಿಯೊ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    submitBtn: 'AI ಮೂಲಕ ಪರಿಶೀಲಿಸಿ',
    analyzing: 'AI ನಿಮ್ಮ ಕೆಲಸದ ಕೌಶಲ್ಯವನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ...',
    voiceGuide: 'ಸೂಚನೆಗಳನ್ನು ಕೇಳಿ',
    attestTitle: 'ಸಹೋದ್ಯೋಗಿ / ಗುತ್ತಿಗೆದಾರರ ದೃಢೀಕರಣ',
    attestBtn: 'ಕೌಶಲ್ಯವನ್ನು ದೃಢೀಕರಿಸಿ',
    shareWhatsApp: 'WhatsApp ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ'
  },
  hi: {
    tagline: '60-सेकंड का वीडियो प्रमाण। हर जगह भरोसेमंद।',
    workerTab: 'कारीगर: प्रमाणपत्र पाएं',
    employerTab: 'ठेकेदार: जांचें और काम दें',
    step1: '1. कारीगर का विवरण',
    step2: '2. 30-90 सेकंड का काम का वीडियो बनाएं',
    step3: '3. AI + साथी सत्यापित SkillPass',
    nameLabel: 'पूरा नाम',
    phoneLabel: 'मोबाइल नंबर',
    expLabel: 'अनुभव (वर्ष)',
    selectTrade: 'अपना काम चुनें',
    recordBtn: 'कैमरा रिकॉर्डिंग शुरू करें',
    stopBtn: 'रिकॉर्डिंग रोकें',
    uploadLabel: 'या वीडियो अपलोड करें',
    submitBtn: 'AI से कौशल सत्यापित करें',
    analyzing: 'AI आपके काम और सुरक्षा की जांच कर रहा है...',
    voiceGuide: 'निर्देश सुनें',
    attestTitle: 'सहकर्मी और ठेकेदार सत्यापन',
    attestBtn: 'कौशल की पुष्टि करें',
    shareWhatsApp: 'WhatsApp पर भेजें'
  }
};

const TRADES = [
  {
    id: 'plumbing',
    name: 'Plumbing & Pipefitting',
    icon: Wrench,
    prompt: 'Show pipe measurement, clean 90° cut, deburring, solvent cement application, and quarter-turn joint lock.'
  },
  {
    id: 'electrical',
    name: 'Electrical & Wiring',
    icon: Zap,
    prompt: 'Show voltage tester safety check, clean wire stripping without copper nicking, and 3-pin socket E-L-N wiring.'
  },
  {
    id: 'masonry',
    name: 'Masonry & Bricklaying',
    icon: Hammer,
    prompt: 'Show mortar mix check, even trowel bed spread, laying brick to spirit level, and clean joint finishing.'
  }
];

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeTab, setActiveTab] = useState('worker'); // 'worker' | 'employer'
  const t = TRANSLATIONS[lang];

  // Worker Form State
  const [workerName, setWorkerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [experience, setExperience] = useState(5);
  const [selectedTrade, setSelectedTrade] = useState('plumbing');

  // Video Capture & Upload State
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  // Verification & Credential State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [issuedProfile, setIssuedProfile] = useState(null);
  const [attestations, setAttestations] = useState([]);
  const [peerName, setPeerName] = useState('');
  const [peerRole, setPeerRole] = useState('Site Contractor');
  const [peerComment, setPeerComment] = useState('');

  // Employer Directory State
  const [workersList, setWorkersList] = useState([]);
  const [selectedWorkerDetail, setSelectedWorkerDetail] = useState(null);
  const [tradeFilter, setTradeFilter] = useState('all');

  useEffect(() => {
    fetchWorkers();
  }, []);

  const fetchWorkers = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/workers`);
      const data = await res.json();
      setWorkersList(data);
    } catch (err) {
      console.error('Failed to fetch workers:', err);
    }
  };

  // Text-to-Speech Voice Guidance for low-literacy accessibility
  const speakPrompt = () => {
    const tradeObj = TRADES.find((tr) => tr.id === selectedTrade);
    if ('speechSynthesis' in window && tradeObj) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(tradeObj.prompt);
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Start Live Camera Recording
  const startCameraRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const file = new File([blob], 'skill-demo.webm', { type: 'video/webm' });
        setVideoFile(file);
        setVideoPreviewUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      alert('Camera access unavailable or denied. Please use the file upload option below.');
    }
  };

  const stopCameraRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      setVideoPreviewUrl(URL.createObjectURL(file));
    }
  };

  // Submit Video to Backend for Gemini Rubric Scoring
  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    if (!videoFile) {
      alert('Please record or upload a 30-90 second skill demo video first.');
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('video', videoFile);
      formData.append('worker_name', workerName || 'Kiran Kumar');
      formData.append('phone', phone || '+91 98451 55432');
      formData.append('city', city);
      formData.append('experience_years', experience);
      formData.append('trade', selectedTrade);

      const res = await fetch(`${API_BASE}/api/credentials/verify`, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.credential) {
        setIssuedProfile(data);
        setAttestations([]);
        fetchWorkers();
      }
    } catch (err) {
      alert('Error connecting to SkillPass backend. Ensure backend is running on port 5000.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Submit Peer Attestation
  const handlePeerAttest = async (credentialId) => {
    if (!peerName.trim()) return;
    try {
      const res = await fetch(`${API_BASE}/api/credentials/${credentialId}/attest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          peer_name: peerName,
          peer_role: peerRole,
          comment: peerComment || 'Verified practical skill quality on site.'
        })
      });
      const data = await res.json();
      if (data.credential) {
        if (issuedProfile && issuedProfile.credential.id === credentialId) {
          setIssuedProfile({ ...issuedProfile, credential: data.credential });
          setAttestations(data.attestations);
        }
        setPeerName('');
        setPeerComment('');
        fetchWorkers();
      }
    } catch (err) {
      console.error('Attestation failed:', err);
    }
  };

  const shareOnWhatsApp = (worker, credential) => {
    const shareText = `✅ *SkillPass Verified Credential*\n👷 Worker: ${worker.name} (${worker.experience_years} yrs exp)\n🛠️ Trade: ${credential.trade_title}\n⭐ Trust Score: ${credential.trust_score}/100 (AI Rubric: ${credential.ai_score}/100 + ${credential.peer_attestations} Peer Vouches)\n🔗 Verify ID: ${credential.id}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
  };

  const currentTradeObj = TRADES.find((tr) => tr.id === selectedTrade);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Navbar */}
      <header className="bg-indigo-950 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-400 text-indigo-950 p-2 rounded-lg font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight">SkillPass</h1>
                <span className="text-[11px] bg-indigo-800 text-amber-300 px-2 py-0.5 rounded-full font-semibold">
                  Team NovaForge
                </span>
              </div>
              <p className="text-xs text-indigo-200">{t.tagline}</p>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-1.5 bg-indigo-900/80 p-1 rounded-lg text-xs font-medium">
            {[
              { code: 'en', label: 'English' },
              { code: 'kn', label: 'ಕನ್ನಡ' },
              { code: 'hi', label: 'हिंदी' }
            ].map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-2.5 py-1 rounded-md transition ${
                  lang === l.code ? 'bg-amber-400 text-indigo-950 font-bold' : 'text-indigo-200 hover:text-white'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Role Switcher Tabs */}
        <div className="bg-indigo-900 border-t border-indigo-800">
          <div className="max-w-5xl mx-auto px-4 flex gap-2">
            <button
              onClick={() => setActiveTab('worker')}
              className={`py-2.5 px-4 text-sm font-semibold border-b-2 transition flex items-center gap-2 ${
                activeTab === 'worker'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-indigo-200 hover:text-white'
              }`}
            >
              <Video className="w-4 h-4" />
              {t.workerTab}
            </button>
            <button
              onClick={() => {
                setActiveTab('employer');
                fetchWorkers();
              }}
              className={`py-2.5 px-4 text-sm font-semibold border-b-2 transition flex items-center gap-2 ${
                activeTab === 'employer'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-indigo-200 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              {t.employerTab}
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6">
        {activeTab === 'worker' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Capture & Submit Workflow */}
            <div className="lg:col-span-7 space-y-6">
              <form onSubmit={handleVerifySubmit} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 space-y-5">
                <div>
                  <h2 className="text-base font-bold text-slate-800 border-b pb-2">{t.step1}</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">{t.nameLabel}</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Manjunath S"
                        value={workerName}
                        onChange={(e) => setWorkerName(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">{t.phoneLabel}</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98450 XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">{t.expLabel}</label>
                      <input
                        type="number"
                        min="0"
                        max="45"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">City / Location</label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Trade Selection + Voice Prompt */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">{t.selectTrade}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {TRADES.map((trade) => {
                      const Icon = trade.icon;
                      const active = selectedTrade === trade.id;
                      return (
                        <button
                          type="button"
                          key={trade.id}
                          onClick={() => setSelectedTrade(trade.id)}
                          className={`p-3 rounded-xl border text-left transition flex flex-col gap-1.5 ${
                            active
                              ? 'border-indigo-600 bg-indigo-50 text-indigo-950 shadow-sm'
                              : 'border-slate-200 hover:border-slate-300 text-slate-600'
                          }`}
                        >
                          <Icon className={`w-5 h-5 ${active ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <span className="text-xs font-bold leading-tight">{trade.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Guided Task Prompt Box */}
                  <div className="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                        Required 60s Practical Task
                      </span>
                      <p className="text-xs text-slate-800 mt-0.5 leading-relaxed">{currentTradeObj?.prompt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={speakPrompt}
                      title={t.voiceGuide}
                      className="shrink-0 bg-amber-400 hover:bg-amber-500 text-indigo-950 p-2 rounded-lg transition"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Video Recording / Upload */}
                <div>
                  <h2 className="text-base font-bold text-slate-800 border-b pb-2 mb-3">{t.step2}</h2>

                  {isRecording ? (
                    <div className="space-y-3">
                      <div className="relative rounded-xl overflow-hidden bg-black aspect-video">
                        <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" />
                        <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
                          REC 00:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={stopCameraRecording}
                        className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm"
                      >
                        <StopCircle className="w-4 h-4" /> {t.stopBtn}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {videoPreviewUrl && (
                        <video src={videoPreviewUrl} controls className="w-full rounded-xl bg-black max-h-56" />
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={startCameraRecording}
                          className="py-3 px-4 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/60 hover:bg-indigo-50 text-indigo-900 font-semibold text-xs flex items-center justify-center gap-2"
                        >
                          <Camera className="w-4 h-4 text-indigo-600" />
                          {t.recordBtn}
                        </button>

                        <label className="py-3 px-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-400 bg-slate-50 cursor-pointer text-slate-700 font-semibold text-xs flex items-center justify-center gap-2">
                          <Upload className="w-4 h-4 text-slate-500" />
                          <span>{videoFile ? videoFile.name.slice(0, 22) : t.uploadLabel}</span>
                          <input type="file" accept="video/*" onChange={handleFileChange} className="hidden" />
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold rounded-xl shadow-sm transition text-sm flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-5 h-5" />
                  {isSubmitting ? t.analyzing : t.submitBtn}
                </button>
              </form>
            </div>

            {/* Right Column: Live Issued Credential + Peer Attestation */}
            <div className="lg:col-span-5">
              {issuedProfile ? (
                <div className="bg-white rounded-2xl shadow-md border border-indigo-100 overflow-hidden">
                  {/* Verified Header */}
                  <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 p-5 text-white">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified SkillPass
                        </span>
                        <h3 className="text-xl font-extrabold mt-2">{issuedProfile.worker.name}</h3>
                        <p className="text-xs text-indigo-200">
                          {issuedProfile.credential.trade_title} • {issuedProfile.worker.experience_years} yrs exp
                        </p>
                      </div>
                      <div className="bg-white p-2 rounded-xl">
                        <QRCodeSVG
                          value={`${window.location.origin}/?verify=${issuedProfile.worker.id}`}
                          size={64}
                        />
                      </div>
                    </div>

                    {/* Composite Trust Score */}
                    <div className="mt-4 pt-4 border-t border-indigo-700/60 grid grid-cols-3 gap-2 text-center">
                      <div className="bg-indigo-950/50 rounded-xl p-2">
                        <div className="text-2xl font-black text-amber-400">
                          {issuedProfile.credential.trust_score}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-indigo-200">Trust Score</div>
                      </div>
                      <div className="bg-indigo-950/50 rounded-xl p-2">
                        <div className="text-2xl font-black text-emerald-400">
                          {issuedProfile.credential.ai_score}%
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-indigo-200">AI Rubric</div>
                      </div>
                      <div className="bg-indigo-950/50 rounded-xl p-2">
                        <div className="text-2xl font-black text-sky-300">
                          {issuedProfile.credential.peer_attestations}
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-indigo-200">Peer Vouches</div>
                      </div>
                    </div>
                  </div>

                  {/* Rubric Breakdown */}
                  <div className="p-5 space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                        <span>AI Multimodal Assessment</span>
                        <span className="text-emerald-700">
                          {issuedProfile.credential.rubric_feedback?.continuityCheck}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        {issuedProfile.credential.rubric_feedback?.summary}
                      </p>

                      <div className="mt-3 space-y-2">
                        {issuedProfile.credential.rubric_feedback?.breakdown?.map((item, i) => (
                          <div key={i} className="text-xs">
                            <div className="flex justify-between font-semibold text-slate-700">
                              <span>{item.criterion}</span>
                              <span>{item.score}/100</span>
                            </div>
                            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-1">
                              <div
                                className="bg-indigo-600 h-1.5 rounded-full"
                                style={{ width: `${item.score}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* WhatsApp Share Action */}
                    <button
                      onClick={() => shareOnWhatsApp(issuedProfile.worker, issuedProfile.credential)}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition"
                    >
                      <Share2 className="w-4 h-4" />
                      {t.shareWhatsApp}
                    </button>

                    {/* Peer Attestation Section */}
                    <div className="pt-4 border-t border-slate-200">
                      <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5 mb-2">
                        <Users className="w-4 h-4 text-indigo-600" />
                        {t.attestTitle}
                      </h4>
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Peer / Contractor Name"
                            value={peerName}
                            onChange={(e) => setPeerName(e.target.value)}
                            className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <select
                            value={peerRole}
                            onChange={(e) => setPeerRole(e.target.value)}
                            className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs bg-white"
                          >
                            <option>Site Contractor</option>
                            <option>Senior Co-Worker</option>
                            <option>ITI Instructor</option>
                          </select>
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Short vouch note (optional)"
                            value={peerComment}
                            onChange={(e) => setPeerComment(e.target.value)}
                            className="flex-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handlePeerAttest(issuedProfile.credential.id)}
                            className="bg-indigo-900 hover:bg-indigo-950 text-white px-3 py-1.5 rounded-lg text-xs font-bold shrink-0"
                          >
                            {t.attestBtn}
                          </button>
                        </div>
                      </div>

                      {attestations.length > 0 && (
                        <div className="mt-3 space-y-1.5">
                          {attestations.map((att) => (
                            <div key={att.id} className="text-xs bg-indigo-50/70 p-2 rounded-lg border border-indigo-100">
                              <span className="font-bold text-indigo-950">{att.peer_name}</span>{' '}
                              <span className="text-slate-500">({att.peer_role})</span>: "{att.comment}"
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-800 text-sm">{t.step3}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Record or upload a 30–90 second practical task video on the left to generate an AI-scored,
                    peer-attested SkillPass badge with a scannable QR code.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* EMPLOYER VERIFICATION & DISCOVERY VIEW */
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900">Verified Blue-Collar Talent Pool</h2>
                <p className="text-xs text-slate-500">
                  Every worker below has passed video practical verification and peer attestation.
                </p>
              </div>
              <div className="flex gap-1.5">
                {['all', 'plumbing', 'electrical', 'masonry'].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTradeFilter(tf)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition ${
                      tradeFilter === tf
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workersList
                .filter((w) =>
                  tradeFilter === 'all' ? true : w.credentials?.some((c) => c.trade === tradeFilter)
                )
                .map((worker) => {
                  const topCred = worker.credentials?.[0];
                  return (
                    <div
                      key={worker.id}
                      className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-indigo-300 transition flex flex-col justify-between gap-4"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-extrabold text-slate-900">{worker.name}</h3>
                            <span className="text-[11px] font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                              {worker.id}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {worker.city} • {worker.experience_years} Years Experience • {worker.phone}
                          </p>
                          {topCred && (
                            <span className="inline-block mt-2 text-xs font-bold bg-indigo-50 text-indigo-800 px-2.5 py-1 rounded-lg">
                              {topCred.trade_title}
                            </span>
                          )}
                        </div>

                        {topCred && (
                          <div className="text-right">
                            <div className="text-2xl font-black text-indigo-700">{topCred.trust_score}</div>
                            <div className="text-[10px] font-bold uppercase text-slate-400">Trust Score</div>
                          </div>
                        )}
                      </div>

                      {topCred && (
                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 text-xs text-slate-700 space-y-2">
                          <div className="flex justify-between font-semibold">
                            <span>AI Practical Score: {topCred.ai_score}/100</span>
                            <span>Peer Vouches: {topCred.peer_attestations}</span>
                          </div>
                          <p className="text-slate-600">{topCred.rubric_feedback?.summary}</p>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        {topCred?.video_url ? (
                          <a
                            href={`${API_BASE}${topCred.video_url}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Watch Demo Video
                          </a>
                        ) : (
                          <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> ITI Benchmark Seed Profile
                          </span>
                        )}

                        {topCred && (
                          <button
                            onClick={() => shareOnWhatsApp(worker, topCred)}
                            className="text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-3 py-1.5 rounded-lg flex items-center gap-1.5"
                          >
                            <Share2 className="w-3.5 h-3.5" /> Share Profile
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}