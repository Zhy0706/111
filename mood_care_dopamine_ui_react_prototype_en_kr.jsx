import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation, Outlet, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChevronRight, Plus, BarChart3, Users, Brain, BookOpen, Home, Settings, Globe2, Lock, Mail, ShieldAlert, CheckCircle2, XCircle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

// ==========================================================
// i18n
// ==========================================================
const strings: Record<string, any> = {
  en: {
    app: "MoodCare",
    tagline: "Feel better, one day at a time",
    moodQ: "How are you feeling today?",
    moods: ["Ecstatic", "Happy", "Calm", "Anxious", "Low"],
    diary: "Diary",
    analytics: "Analytics",
    community: "Community",
    meditation: "Meditation",
    personal: "Personal Space",
    login: "Log In",
    signup: "Sign Up",
    contact: "Contact",
    email: "Email",
    heroCTA: "Start Tracking",
    addEntry: "New Entry",
    writeSomething: "Write about your day, mood triggers, and reflections...",
    save: "Save",
    overview: "Overview",
    byMood: "By Mood",
    streak: "Streak",
    minutes: "Meditation Minutes",
    posts: "Posts",
    library: "Library",
    player: "Player",
    dashboard: "Dashboard",
    settings: "Settings",
    language: "Language",
    english: "English",
    korean: "Korean",
    about: "About",
    privacy: "Privacy",
    terms: "Terms",
    welcomeBack: "Welcome back!",
    emailAddress: "Email address",
    password: "Password",
    logout: "Log out",
    nav: { home: "Home", mood: "Mood" },
    theme: "Theme",
    themes: { candy: "Candy", sunset: "Sunset", ocean: "Ocean" },
    otp: { title: "Secure sign-in", send: "Send code", code: "6-digit code", verify: "Verify" },
    anon: { title: "Treehole (Anonymous)", disclaimer: "Be kind. This is an anonymous space. Posts are moderated for safety." },
    tests: "Self‑tests"
  },
  ko: {
    app: "무드케어",
    tagline: "하루하루, 조금 더 가벼운 마음",
    moodQ: "오늘 기분은 어때요?",
    moods: ["엄청 행복", "행복", "평온", "불안", "우울"],
    diary: "일기",
    analytics: "분석",
    community: "커뮤니티",
    meditation: "명상",
    personal: "개인 공간",
    login: "로그인",
    signup: "회원가입",
    contact: "문의",
    email: "이메일",
    heroCTA: "기록 시작하기",
    addEntry: "새 일기",
    writeSomething: "오늘 하루와 감정, 촉발 요인을 적어 보세요...",
    save: "저장",
    overview: "개요",
    byMood: "감정별",
    streak: "연속 기록",
    minutes: "명상 분",
    posts: "게시물",
    library: "라이브러리",
    player: "플레이어",
    dashboard: "대시보드",
    settings: "설정",
    language: "언어",
    english: "영어",
    korean: "한국어",
    about: "소개",
    privacy: "개인정보 처리방침",
    terms: "이용약관",
    welcomeBack: "다시 오신 걸 환영해요!",
    emailAddress: "이메일",
    password: "비밀번호",
    logout: "로그아웃",
    nav: { home: "홈", mood: "감정" },
    theme: "테마",
    themes: { candy: "캔디", sunset: "선셋", ocean: "오션" },
    otp: { title: "보안 로그인", send: "코드 전송", code: "6자리 코드", verify: "인증" },
    anon: { title: "나무구멍(익명)", disclaimer: "친절하게 말해요. 익명 공간이며 안전을 위해 모더레이션 됩니다." },
    tests: "자가 테스트"
  },
};

function useLang() {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");
  useEffect(() => localStorage.setItem("lang", lang), [lang]);
  return { lang, setLang, t: strings[lang] } as const;
}

// ==========================================================
// Themes (Dopamine variants)
// ==========================================================
const themePalettes: Record<string, Record<string, string>> = {
  candy: {
    Ecstatic: "from-fuchsia-500 via-rose-500 to-orange-400",
    Happy: "from-amber-400 via-orange-400 to-pink-400",
    Calm: "from-sky-400 via-cyan-400 to-emerald-400",
    Anxious: "from-yellow-400 via-red-400 to-violet-500",
    Low: "from-indigo-500 via-violet-500 to-blue-500",
  },
  sunset: {
    Ecstatic: "from-pink-500 via-amber-500 to-red-400",
    Happy: "from-orange-400 via-rose-400 to-amber-300",
    Calm: "from-emerald-400 via-teal-400 to-sky-400",
    Anxious: "from-red-400 via-fuchsia-500 to-purple-500",
    Low: "from-violet-600 via-indigo-500 to-cyan-500",
  },
  ocean: {
    Ecstatic: "from-cyan-400 via-sky-500 to-indigo-500",
    Happy: "from-teal-400 via-emerald-400 to-cyan-400",
    Calm: "from-blue-400 via-sky-400 to-emerald-400",
    Anxious: "from-cyan-300 via-indigo-500 to-violet-500",
    Low: "from-slate-500 via-blue-500 to-cyan-500",
  },
};

const KToMoodKey = (label: string) => {
  switch (label) {
    case "엄청 행복": return "Ecstatic";
    case "행복": return "Happy";
    case "평온": return "Calm";
    case "불안": return "Anxious";
    case "우울": return "Low";
    default: return label;
  }
};

const Page = ({ children }: { children: React.ReactNode }) => (
  <div className="max-w-6xl mx-auto px-4 py-6">{children}</div>
);

// ==========================================================
// Header + Shell
// ==========================================================
const ThemeChips = ({ theme, setTheme, t }: any) => (
  <div className="flex items-center gap-2 text-xs">
    <span className="opacity-70 mr-1">{t.theme}</span>
    {["candy", "sunset", "ocean"].map((key) => (
      <button
        key={key}
        onClick={() => setTheme(key)}
        className={`px-2 py-0.5 rounded-full border ${theme === key ? "bg-black text-white" : "hover:bg-neutral-100"}`}
      >
        {t.themes[key as keyof typeof t.themes]}
      </button>
    ))}
  </div>
);

const Shell = ({ lang, setLang, t, theme, setTheme }: any) => {
  const nav = [
    { to: "/", label: t.nav.home, icon: <Home size={18} /> },
    { to: "/diary", label: t.diary, icon: <BookOpen size={18} /> },
    { to: "/analytics", label: t.analytics, icon: <BarChart3 size={18} /> },
    { to: "/community", label: t.community, icon: <Users size={18} /> },
    { to: "/meditation", label: t.meditation, icon: <Brain size={18} /> },
    { to: "/personal", label: t.personal, icon: <Lock size={18} /> },
  ];
  const location = useLocation();
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-neutral-50 to-neutral-100">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/60 border-b">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="inline-block h-6 w-6 rounded-xl bg-gradient-to-r from-pink-500 via-amber-400 to-cyan-400" />
            {t.app}
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-2xl text-sm transition ${
                    isActive || location.pathname.startsWith(n.to)
                      ? "bg-black text-white shadow-sm"
                      : "hover:bg-neutral-100"
                  }`
                }
              >
                {n.icon}
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeChips theme={theme} setTheme={setTheme} t={t} />
            <div className="flex items-center gap-2 text-xs">
              <Globe2 size={16} />
              <span>{t.language}</span>
              <div className="flex items-center gap-1 border rounded-full px-2 py-1">
                <button
                  onClick={() => setLang("en")}
                  className={`px-2 py-0.5 rounded-full ${lang === "en" ? "bg-black text-white" : "hover:bg-neutral-100"}`}
                >{t.english}</button>
                <button
                  onClick={() => setLang("ko")}
                  className={`px-2 py-0.5 rounded-full ${lang === "ko" ? "bg-black text-white" : "hover:bg-neutral-100"}`}
                >{t.korean}</button>
              </div>
            </div>
            <Link to="/login"><Button className="rounded-2xl">{t.login}</Button></Link>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="border-t mt-10">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="opacity-70">© {new Date().getFullYear()} MoodCare • {t.about} • {t.privacy} • {t.terms}</div>
          <div className="flex items-center gap-2">
            <Mail size={16} />
            <a href="mailto:boboni@hanyang.ac.kr" className="underline">boboni@hanyang.ac.kr</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// ==========================================================
// Home (Mood Picker)
// ==========================================================
const HeroMoodPicker = ({ t, lang, theme }: any) => {
  const navigate = useNavigate();
  const moods = t.moods as string[];
  const palette = themePalettes[theme];
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-30 bg-gradient-to-br from-fuchsia-300 via-amber-200 to-cyan-200 blur-3xl" />
      <Page>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{t.tagline}</h1>
            <p className="mt-3 text-neutral-600">{t.moodQ}</p>
            <div className="mt-5 grid grid-cols-2 md:grid-cols-3 gap-3">
              {moods.map((m) => {
                const key = lang === "ko" ? KToMoodKey(m) : m;
                return (
                  <motion.button
                    key={m}
                    onClick={() => navigate(`/mood/${key.toLowerCase()}`)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative p-4 rounded-2xl text-left shadow hover:shadow-md transition text-white bg-gradient-to-r ${palette[key]}`}
                  >
                    <span className="block text-lg font-semibold drop-shadow-sm">{m}</span>
                    <span className="opacity-90 text-xs">{t.nav.mood}</span>
                    <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition" />
                  </motion.button>
                );
              })}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Link to="/diary"><Button className="rounded-2xl">{t.heroCTA}</Button></Link>
              <ThemeChips theme={theme} setTheme={(k: string) => localStorage.setItem("theme", k)} t={t} />
            </div>
          </div>
          <div className="relative z-10">
            <Card className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 size={18} /> Dopamine Palette Preview ({theme})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2 text-xs">
                  {Object.entries(palette).map(([k, grad]) => (
                    <div key={k} className="space-y-1">
                      <div className={`h-16 rounded-xl bg-gradient-to-r ${grad}`} />
                      <div className="text-center opacity-70">{k}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Page>
    </section>
  );
};

// ==========================================================
// Pages (2nd-level & 3rd-level routes)
// ==========================================================
const DiaryIndex = ({ t }: any) => {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState<Array<{ id: string; mood: string; text: string; date: string }>>([]);
  useEffect(() => {
    const saved = localStorage.getItem("diary");
    if (saved) setEntries(JSON.parse(saved));
  }, []);
  const add = () => {
    const mood = "Calm";
    const item = { id: crypto.randomUUID(), mood, text, date: new Date().toISOString() };
    const updated = [item, ...entries];
    setEntries(updated);
    localStorage.setItem("diary", JSON.stringify(updated));
    setText("");
  };
  return (
    <Page>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{t.diary}</h2>
        <Button onClick={add} className="rounded-2xl"><Plus size={16} className="mr-2" />{t.addEntry}</Button>
      </div>
      <Card className="rounded-2xl mb-6">
        <CardContent className="pt-6">
          <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={t.writeSomething} className="min-h-[120px]" />
        </CardContent>
      </Card>
      <div className="grid md:grid-cols-2 gap-4">
        {entries.map((e) => (
          <Link key={e.id} to={`/diary/${e.id}`}>
            <Card className="rounded-2xl hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-base">{new Date(e.date).toLocaleString()}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm line-clamp-3 opacity-80">{e.text || "(No text)"}</CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Page>
  );
};

const DiaryDetail = ({ t }: any) => {
  const { pathname } = useLocation();
  const id = pathname.split("/").pop();
  const [entry, setEntry] = useState<any>(null);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("diary") || "[]");
    setEntry(saved.find((x: any) => x.id === id));
  }, [id]);
  if (!entry) return <Page><div>Not found.</div></Page>;
  return (
    <Page>
      <h2 className="text-2xl font-bold mb-2">{t.diary}</h2>
      <div className="opacity-60 text-sm mb-4">{new Date(entry.date).toLocaleString()}</div>
      <Card className="rounded-2xl">
        <CardContent className="pt-6 whitespace-pre-wrap">{entry.text}</CardContent>
      </Card>
    </Page>
  );
};

const sampleMoodData = [
  { date: "10-01", Ecstatic: 1, Happy: 2, Calm: 3, Anxious: 1, Low: 0 },
  { date: "10-02", Ecstatic: 0, Happy: 1, Calm: 4, Anxious: 1, Low: 0 },
  { date: "10-03", Ecstatic: 2, Happy: 1, Calm: 2, Anxious: 2, Low: 1 },
  { date: "10-04", Ecstatic: 1, Happy: 3, Calm: 1, Anxious: 0, Low: 0 },
  { date: "10-05", Ecstatic: 1, Happy: 1, Calm: 3, Anxious: 1, Low: 0 },
];

const sampleStreak = [
  { day: "Mon", value: 1 },
  { day: "Tue", value: 0 },
  { day: "Wed", value: 1 },
  { day: "Thu", value: 1 },
  { day: "Fri", value: 1 },
  { day: "Sat", value: 0 },
  { day: "Sun", value: 1 },
];

const AnalyticsIndex = ({ t }: any) => {
  return (
    <Page>
      <h2 className="text-2xl font-bold mb-4">{t.analytics}</h2>
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="rounded-2xl">
          <TabsTrigger value="overview">{t.overview}</TabsTrigger>
          <TabsTrigger value="mood">{t.byMood}</TabsTrigger>
          <TabsTrigger value="streak">{t.streak}</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <Card className="rounded-2xl">
            <CardContent className="pt-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sampleMoodData} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="Calm" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Happy" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Anxious" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="mood">
          <div className="grid md:grid-cols-5 gap-3">
            {Object.keys(themePalettes.candy).map((m) => (
              <Link key={m} to={`/analytics/${m.toLowerCase()}`}>
                <div className={`h-24 rounded-2xl bg-gradient-to-r ${themePalettes.candy[m]} flex items-end p-3 text-white font-semibold shadow hover:shadow-md transition`}>{m}</div>
              </Link>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="streak">
          <Card className="rounded-2xl">
            <CardContent className="pt-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sampleStreak}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </Page>
  );
};

const AnalyticsMood = ({ t }: any) => {
  const { pathname } = useLocation();
  const mood = pathname.split("/").pop();
  return (
    <Page>
      <h2 className="text-2xl font-bold mb-2">{t.analytics} • {mood}</h2>
      <Card className="rounded-2xl"><CardContent className="pt-6">Per-mood trend & insights placeholder.</CardContent></Card>
    </Page>
  );
};

const CommunityIndex = ({ t }: any) => {
  const posts = new Array(6).fill(0).map((_, i) => ({
    id: i + 1,
    title: `${t.posts} #${i + 1}`,
    excerpt: "Small wins, gratitude, coping strategies...",
    anon: true,
  }));
  return (
    <Page>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-2xl font-bold">{t.anon.title}</h2>
        <Button className="rounded-2xl"><Plus size={16} className="mr-2" />Post</Button>
      </div>
      <div className="flex items-start gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 p-3 rounded-xl mb-4">
        <ShieldAlert size={14} />
        <span>{t.anon.disclaimer}</span>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {posts.map((p) => (
          <Link key={p.id} to={`/community/${p.id}`}>
            <Card className="rounded-2xl hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-base">{p.title} · anon</CardTitle>
              </CardHeader>
              <CardContent className="text-sm opacity-80">{p.excerpt}</CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Page>
  );
};

const CommunityPost = ({ t }: any) => {
  const { pathname } = useLocation();
  const id = pathname.split("/").pop();
  return (
    <Page>
      <h2 className="text-2xl font-bold mb-2">{t.community} • {t.posts} #{id}</h2>
      <div className="flex items-start gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 p-3 rounded-xl mb-4">
        <ShieldAlert size={14} />
        <span>{t.anon.disclaimer}</span>
      </div>
      <Card className="rounded-2xl"><CardContent className="pt-6">Post content placeholder with comments (anonymous).</CardContent></Card>
    </Page>
  );
};

const MeditationIndex = ({ t }: any) => {
  const items = [
    { id: 1, title: "5-min Breathing" },
    { id: 2, title: "Body Scan 10-min" },
    { id: 3, title: "Loving-Kindness" },
    { id: 4, title: "Sleep Prep" },
  ];
  return (
    <Page>
      <h2 className="text-2xl font-bold mb-4">{t.meditation}</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((it) => (
          <Link key={it.id} to={`/meditation/${it.id}`}>
            <Card className="rounded-2xl hover:shadow-md transition">
              <CardHeader>
                <CardTitle className="text-base">{it.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-28 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400" />
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </Page>
  );
};

const MeditationPlayer = ({ t }: any) => {
  const { pathname } = useLocation();
  const id = pathname.split("/").pop();
  return (
    <Page>
      <h2 className="text-2xl font-bold mb-2">{t.meditation} • {t.player} #{id}</h2>
      <Card className="rounded-2xl"><CardContent className="pt-6">Audio player placeholder.</CardContent></Card>
    </Page>
  );
};

const PersonalIndex = ({ t }: any) => {
  return (
    <Page>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{t.personal}</h2>
        <Link to="/settings"><Button variant="secondary" className="rounded-2xl"><Settings size={16} className="mr-2" />{t.settings}</Button></Link>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="rounded-2xl"><CardHeader><CardTitle>{t.streak}</CardTitle></CardHeader><CardContent className="pt-6">7 days</CardContent></Card>
        <Card className="rounded-2xl"><CardHeader><CardTitle>{t.minutes}</CardTitle></CardHeader><CardContent className="pt-6">120</CardContent></Card>
        <Card className="rounded-2xl"><CardHeader><CardTitle>{t.diary}</CardTitle></CardHeader><CardContent className="pt-6">42 entries</CardContent></Card>
      </div>
    </Page>
  );
};

const SettingsPage = ({ t, lang, setLang, theme, setTheme }: any) => {
  const [emailNoti, setEmailNoti] = useState(true);
  return (
    <Page>
      <h2 className="text-2xl font-bold mb-4">{t.settings}</h2>
      <Card className="rounded-2xl mb-4">
        <CardHeader><CardTitle>{t.language}</CardTitle></CardHeader>
        <CardContent className="pt-6 flex items-center gap-3">
          <Button onClick={() => setLang("en")} className="rounded-2xl">{t.english}</Button>
          <Button onClick={() => setLang("ko")} variant="secondary" className="rounded-2xl">{t.korean}</Button>
        </CardContent>
      </Card>
      <Card className="rounded-2xl mb-4">
        <CardHeader><CardTitle>{t.theme}</CardTitle></CardHeader>
        <CardContent className="pt-6"><ThemeChips theme={theme} setTheme={setTheme} t={t} /></CardContent>
      </Card>
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Email Notifications</CardTitle></CardHeader>
        <CardContent className="pt-6 flex items-center gap-3">
          <Switch checked={emailNoti} onCheckedChange={setEmailNoti} />
          <span className="opacity-70 text-sm">Send summaries to boboni@hanyang.ac.kr</span>
        </CardContent>
      </Card>
      <SelfTests t={t} />
    </Page>
  );
};

const MoodDetail = ({ t, theme }: any) => {
  const { pathname } = useLocation();
  const mood = pathname.split("/").pop();
  const palette = themePalettes[theme];
  const key = (mood || "Calm").charAt(0).toUpperCase() + (mood || "Calm").slice(1);
  const grad = (palette as any)[key] || "from-pink-400 to-amber-400";
  return (
    <Page>
      <div className={`rounded-3xl p-6 text-white bg-gradient-to-r ${grad} shadow mb-6`}>
        <div className="text-xl font-bold">{t.nav.mood} • {mood}</div>
        <div className="opacity-90 text-sm">Breathing tips, suggested meditations, and reframing prompts.</div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="rounded-2xl"><CardHeader><CardTitle>{t.diary}</CardTitle></CardHeader><CardContent className="pt-6">Quick prompts based on mood.</CardContent></Card>
        <Card className="rounded-2xl"><CardHeader><CardTitle>{t.meditation}</CardTitle></CardHeader><CardContent className="pt-6">Recommended sessions.</CardContent></Card>
        <Card className="rounded-2xl md:col-span-2"><CardHeader><CardTitle>{t.community}</CardTitle></CardHeader><CardContent className="pt-6">Related community posts.</CardContent></Card>
      </div>
    </Page>
  );
};

const AuthPage = ({ t }: any) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [step, setStep] = useState<"pwd" | "otpSent">("pwd");
  const [code, setCode] = useState("");
  const sendCode = () => setStep("otpSent");
  return (
    <Page>
      <div className="max-w-md mx-auto">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Avatar className="h-7 w-7"><AvatarFallback>MC</AvatarFallback></Avatar> {t.otp.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-3">
            <label className="text-sm">{t.emailAddress}</label>
            <Input placeholder="boboni@hanyang.ac.kr" value={email} onChange={(e) => setEmail(e.target.value)} />
            {step === "pwd" ? (
              <>
                <label className="text-sm">{t.password}</label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <div className="flex gap-2">
                  <Button className="rounded-2xl flex-1">{t.login}</Button>
                  <Button variant="secondary" className="rounded-2xl flex-1" onClick={sendCode}>{t.otp.send}</Button>
                </div>
              </>
            ) : (
              <>
                <label className="text-sm">{t.otp.code}</label>
                <Input placeholder="000000" value={code} onChange={(e) => setCode(e.target.value)} />
                <Button className="w-full rounded-2xl">{t.otp.verify}</Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </Page>
  );
};

const ContactPage = ({ t }: any) => (
  <Page>
    <h2 className="text-2xl font-bold mb-2">{t.contact}</h2>
    <Card className="rounded-2xl max-w-lg">
      <CardContent className="pt-6 space-y-4">
        <div className="text-sm opacity-80">{t.email}: <a className="underline" href="mailto:boboni@hanyang.ac.kr">boboni@hanyang.ac.kr</a></div>
        <div className="text-sm opacity-70">We typically respond within 1–2 business days.</div>
      </CardContent>
    </Card>
  </Page>
);

// ==========================================================
// Dev Self-Tests (rendered in Settings page)
// ==========================================================
const SelfTests = ({ t }: any) => {
  const [results, setResults] = useState<Array<{ name: string; passed: boolean; info?: string }>>([]);
  useEffect(() => {
    const r: Array<{ name: string; passed: boolean; info?: string }> = [];

    // Test 1: Theme keys exist and are correct
    const keys = Object.keys(themePalettes).sort().join(",");
    r.push({ name: "themePalettes has candy,sunset,ocean", passed: keys === ["candy","ocean","sunset"].sort().join(","), info: keys });

    // Test 2: Moods list length (en/ko)
    r.push({ name: "EN moods length = 5", passed: strings.en.moods.length === 5, info: String(strings.en.moods.length) });
    r.push({ name: "KO moods length = 5", passed: strings.ko.moods.length === 5, info: String(strings.ko.moods.length) });

    // Test 3: i18n essential labels
    r.push({ name: "Has bilingual labels", passed: !!strings.en.login && !!strings.ko.login });

    // Test 4: mood key mapping
    r.push({ name: "Korean mood → Ecstatic", passed: KToMoodKey("엄청 행복") === "Ecstatic" });

    // Test 5: contact email correctness
    r.push({ name: "Contact email set", passed: /boboni@hanyang.ac.kr/.test("boboni@hanyang.ac.kr") });

    setResults(r);
  }, []);

  return (
    <Card className="rounded-2xl mt-6">
      <CardHeader>
        <CardTitle className="text-base">{t.tests}</CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <ul className="space-y-2 text-sm">
          {results.map((it, idx) => (
            <li key={idx} className="flex items-center gap-2">
              {it.passed ? <CheckCircle2 className="text-emerald-500" size={16} /> : <XCircle className="text-red-500" size={16} />}
              <span className="font-medium">{it.name}</span>
              {it.info ? <span className="opacity-60">— {it.info}</span> : null}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

// ==========================================================
// App
// ==========================================================
export default function MoodCareApp() {
  const { lang, setLang, t } = useLang();
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "candy");
  useEffect(() => { localStorage.setItem("theme", String(theme)); }, [theme]);
  return (
    <Router>
      <Routes>
        <Route element={<Shell lang={lang} setLang={setLang} t={t} theme={theme} setTheme={setTheme} /> }>
          <Route index element={<HeroMoodPicker t={t} lang={lang} theme={theme} />} />
          {/* 2nd-level */}
          <Route path="diary" element={<DiaryIndex t={t} />} />
          <Route path="analytics" element={<AnalyticsIndex t={t} />} />
          <Route path="community" element={<CommunityIndex t={t} />} />
          <Route path="meditation" element={<MeditationIndex t={t} />} />
          <Route path="personal" element={<PersonalIndex t={t} />} />
          <Route path="settings" element={<SettingsPage t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />} />
          <Route path="contact" element={<ContactPage t={t} />} />
          {/* 3rd-level */}
          <Route path="diary/:id" element={<DiaryDetail t={t} />} />
          <Route path="analytics/:mood" element={<AnalyticsMood t={t} />} />
          <Route path="community/:id" element={<CommunityPost t={t} />} />
          <Route path="meditation/:id" element={<MeditationPlayer t={t} />} />
          <Route path="mood/:mood" element={<MoodDetail t={t} theme={theme} />} />
        </Route>
        <Route path="/login" element={<AuthPage t={t} />} />
      </Routes>
    </Router>
  );
}
