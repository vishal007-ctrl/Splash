import React, { useState, useEffect } from 'react';
import {
  BookOpen, BrainCircuit, Library, HelpCircle, Settings as SettingsIcon,
  WifiOff, Search, Sparkles, CheckCircle2, ShieldCheck, Flame, Database,
  Calendar, Lock, LogIn, UserPlus, Eye, EyeOff, Fingerprint, Moon, Sun,
  Download, Share2, Users, ArrowRight, ArrowLeft, RefreshCw, Send, Check, AlertCircle,
  FileText, Award, Layers, Volume2, Globe, ChevronRight, Play, X, Folder, FolderOpen, Filter
} from 'lucide-react';

export default function App() {
  const [screen, setScreen] = useState('splash'); // splash, login, signup, home, tutor, library, tests, settings
  const [screenHistory, setScreenHistory] = useState(['home']);
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState({ name: 'Student', email: 'student@eduvault.ai', goal: 'School' });

  // Sync dark mode class with root html element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle splash screen auto-navigation
  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => {
        setScreen('login');
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  const navigateTo = (newScreen) => {
    if (newScreen !== screen) {
      setScreenHistory((prev) => [...prev, newScreen]);
      setScreen(newScreen);
    }
  };

  const goBack = () => {
    if (screenHistory.length > 1) {
      const nextHistory = [...screenHistory];
      nextHistory.pop();
      const prevScreen = nextHistory[nextHistory.length - 1];
      setScreenHistory(nextHistory);
      setScreen(prevScreen);
    } else {
      setScreen('home');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      {screen === 'splash' && <SplashScreen onDone={() => setScreen('login')} />}
      {screen === 'login' && (
        <LoginScreen
          onLogin={() => {
            setScreen('home');
            setScreenHistory(['home']);
          }}
          onOffline={() => {
            setScreen('home');
            setScreenHistory(['home']);
          }}
          onCreateAccount={() => navigateTo('signup')}
        />
      )}
      {screen === 'signup' && (
        <SignUpScreen
          onCreate={(userData) => {
            setUser(userData);
            setScreen('home');
            setScreenHistory(['home']);
          }}
          onBack={goBack}
        />
      )}
      {['home', 'tutor', 'library', 'tests', 'settings'].includes(screen) && (
        <MainShell
          screen={screen}
          setScreen={navigateTo}
          goBack={goBack}
          canGoBack={screenHistory.length > 1 || screen !== 'home'}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          user={user}
        />
      )}
    </div>
  );
}

// ----------------------------------------------------
// 1. SPLASH SCREEN
// ----------------------------------------------------
function SplashScreen({ onDone }) {
  return (
    <div className="fixed inset-0 bg-blue-600 dark:bg-blue-700 flex flex-col items-center justify-center z-50 text-white p-6 animate-fade-in">
      <div className="relative mb-6 transform transition-transform duration-700 hover:scale-105">
        <div className="w-28 h-28 bg-white rounded-3xl p-4 shadow-2xl flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-emerald-500 rounded-3xl opacity-25"></div>
          <BookOpen className="w-16 h-16 text-blue-600 relative z-10" />
          <div className="absolute bottom-2 right-2 w-6 h-6 bg-amber-500 rounded-full border-2 border-white"></div>
        </div>
      </div>
      <h1 className="text-4xl font-extrabold tracking-tight mb-2">EduVault AI</h1>
      <p className="text-blue-100 text-lg font-medium mb-8">Education Without Limits.</p>
      
      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-sm">
        <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
        <span>Loading Offline Models & Storage...</span>
      </div>
      
      <button 
        onClick={onDone}
        className="mt-8 text-xs text-blue-200 underline hover:text-white transition-colors"
      >
        Skip intro
      </button>
    </div>
  );
}

// ----------------------------------------------------
// 2. LOGIN SCREEN
// ----------------------------------------------------
function LoginScreen({ onLogin, onOffline, onCreateAccount }) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [biometricModal, setBiometricModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userId.trim() || password.length < 6) {
      setError('Please enter a valid identifier and password (min 6 chars).');
      return;
    }
    setError('');
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-100 dark:bg-slate-900">
      <div className="w-full max-w-md glass-card rounded-2xl p-8 shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-2xl mb-2 shadow-lg shadow-blue-500/30">
            <BookOpen className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Welcome Back</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs p-3 rounded-lg flex items-center gap-2 border border-red-200 dark:border-red-800">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
              Email or Mobile Number
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              <span>Remember Me</span>
            </label>
            <button type="button" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition"
          >
            <LogIn className="w-4 h-4" />
            <span>Login</span>
          </button>
        </form>

        <div className="relative my-4 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-slate-800"></div></div>
          <span className="relative bg-white dark:bg-slate-900 px-3 text-xs text-slate-400">OR</span>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onOffline}
            className="w-full py-2.5 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60 font-medium rounded-xl text-sm flex items-center justify-center gap-2 transition"
          >
            <WifiOff className="w-4 h-4 text-emerald-600" />
            <span>Continue Offline Mode</span>
          </button>

          <button
            type="button"
            onClick={() => setBiometricModal(true)}
            className="w-full py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 text-slate-700 dark:text-slate-300 font-medium rounded-xl text-sm flex items-center justify-center gap-2 transition"
          >
            <Fingerprint className="w-4 h-4 text-blue-500" />
            <span>Use Biometric / Face Unlock</span>
          </button>
        </div>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2">
          Don't have an account?{' '}
          <button onClick={onCreateAccount} className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
            Create Account
          </button>
        </p>
      </div>

      {/* Biometric Simulation Modal */}
      {biometricModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950/60 text-blue-600 rounded-full flex items-center justify-center mx-auto animate-pulse">
              <Fingerprint className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-bold">Biometric Authentication</h3>
            <p className="text-xs text-slate-500">Touch sensor or look at screen for Face ID check</p>
            <div className="pt-2 flex gap-3">
              <button
                onClick={() => setBiometricModal(false)}
                className="flex-1 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setBiometricModal(false);
                  onLogin();
                }}
                className="flex-1 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold"
              >
                Simulate Success
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------
// 3. SIGN UP SCREEN
// ----------------------------------------------------
function SignUpScreen({ onCreate, onBack }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    board: 'CBSE',
    classYear: '10th Standard',
    language: 'English',
    goal: 'School Exams',
    termsAccepted: false
  });

  const languages = ['English', 'Tamil', 'Hindi', 'Telugu', 'Kannada', 'Malayalam', 'Bengali', 'Marathi'];
  const goals = ['School Exams', 'College Prep', 'Competitive Exams (JEE/NEET)', 'Skill Development'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.termsAccepted) return;
    onCreate({
      name: formData.fullName || 'Student Learner',
      email: formData.email || 'student@eduvault.ai',
      goal: formData.goal
    });
  };

  return (
    <div className="min-h-screen py-10 px-4 bg-slate-100 dark:bg-slate-900 flex justify-center">
      <div className="w-full max-w-2xl glass-card rounded-2xl p-8 shadow-xl border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Create EduVault Account</h2>
            <p className="text-xs text-slate-500">
              Your encrypted local profile enables full offline access after initial setup.
            </p>
          </div>
          <button onClick={onBack} className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline">
            Back to Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Personal Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              1. Personal & Contact
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="password"
                placeholder="Create Password"
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {/* Section 2: Academic Setup */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              2. Academic Profile
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <select
                value={formData.board}
                onChange={(e) => setFormData({ ...formData, board: e.target.value })}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="CBSE">CBSE Board</option>
                <option value="ICSE">ICSE Board</option>
                <option value="StateBoard">State Board</option>
                <option value="University">University / Diploma</option>
              </select>
              <select
                value={formData.classYear}
                onChange={(e) => setFormData({ ...formData, classYear: e.target.value })}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="9th Standard">9th Standard</option>
                <option value="10th Standard">10th Standard</option>
                <option value="11th Standard">11th Standard</option>
                <option value="12th Standard">12th Standard</option>
                <option value="Undergraduate">Undergraduate Degree</option>
              </select>
            </div>
          </div>

          {/* Section 3: Preferred Language */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              3. Preferred Language
            </h3>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setFormData({ ...formData, language: lang })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                    formData.language === lang
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Primary Goal */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              4. Primary Learning Goal
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {goals.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setFormData({ ...formData, goal: g })}
                  className={`p-3 rounded-xl text-left border text-xs font-medium transition ${
                    formData.goal === g
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 font-bold'
                      : 'border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Terms checkbox */}
          <label className="flex items-center gap-3 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={formData.termsAccepted}
              onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
              className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
              required
            />
            <span className="text-xs text-slate-600 dark:text-slate-400">
              I agree to the offline data encryption policy and privacy terms.
            </span>
          </label>

          <button
            type="submit"
            disabled={!formData.termsAccepted}
            className="w-full py-3 bg-blue-600 disabled:opacity-50 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 transition"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Account & Setup Vault</span>
          </button>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// MAIN APP SHELL & NAVIGATION
// ----------------------------------------------------
function MainShell({ screen, setScreen, goBack, canGoBack, darkMode, setDarkMode, user }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: BookOpen },
    { id: 'tutor', label: 'AI Tutor', icon: BrainCircuit },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'tests', label: 'Tests', icon: HelpCircle },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="flex-1 flex flex-col max-w-6xl w-full mx-auto pb-20 md:pb-6">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {canGoBack && (
            <button
              onClick={goBack}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/90 dark:bg-slate-800/90 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-700 dark:text-slate-200 text-xs font-semibold shadow-sm transition-all"
              title="Go back to previous page"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}

          <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-extrabold text-xl shadow-md">
            EV
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight leading-tight">EduVault AI</h1>
            <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              Offline Mode Active
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          <div className="hidden sm:flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="font-bold">12 Day Streak</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 overflow-y-auto">
        {screen === 'home' && <HomeDashboard setScreen={setScreen} user={user} />}
        {screen === 'tutor' && <TutorScreen />}
        {screen === 'library' && <LibraryScreen />}
        {screen === 'tests' && <TestsScreen />}
        {screen === 'settings' && <SettingsScreen darkMode={darkMode} setDarkMode={setDarkMode} setScreen={setScreen} />}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-4 py-2 flex justify-around max-w-6xl mx-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id)}
              className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
                active
                  ? 'text-blue-600 dark:text-blue-400 font-bold'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <IconComponent className={`w-5 h-5 ${active ? 'scale-110' : ''}`} />
              <span className="text-[10px] mt-1">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

// ----------------------------------------------------
// 4. HOME DASHBOARD
// ----------------------------------------------------
function HomeDashboard({ setScreen, user }) {
  const [searchQuery, setSearchQuery] = useState('');

  const features = [
    { title: 'Offline AI Tutor', desc: 'Ask, summarize, translate, quiz', icon: BrainCircuit, target: 'tutor', color: 'text-blue-600 bg-blue-100 dark:bg-blue-950/60' },
    { title: 'Digital Library', desc: 'NCERT, boards, lab manuals', icon: Library, target: 'library', color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-950/60' },
    { title: 'Practice Tests', desc: 'Timed exams & weak topic detection', icon: HelpCircle, target: 'tests', color: 'text-amber-600 bg-amber-100 dark:bg-amber-950/60' },
    { title: 'Teacher Packs', desc: 'Wi-Fi & Bluetooth content bundles', icon: Download, target: 'library', color: 'text-purple-600 bg-purple-100 dark:bg-purple-950/60' },
    { title: 'Peer Sharing', desc: 'QR, Wi-Fi Direct, Bluetooth', icon: Share2, target: 'settings', color: 'text-rose-600 bg-rose-100 dark:bg-rose-950/60' },
    { title: 'Community Box', desc: 'Local school Wi-Fi synced content', icon: Users, target: 'library', color: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-950/60' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
            <span>Vault Encrypted & Synced</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Good day, {user.name}!</h2>
          <p className="text-blue-100 text-xs md:text-sm max-w-lg">
            Access your offline textbooks, practice test sets, and on-device AI tutor without any active internet connection.
          </p>
        </div>
      </div>

      {/* Quick Search */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Ask AI or search local library: e.g., Newton's Third Law..."
          className="w-full pl-12 pr-28 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          onClick={() => setScreen('tutor')}
          className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-amber-500">
            <Flame className="w-5 h-5" />
            <span className="text-xs font-bold text-slate-400">Streak</span>
          </div>
          <p className="text-2xl font-extrabold">12 Days</p>
          <p className="text-[11px] text-slate-500">Daily goal achieved</p>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-blue-500">
            <Award className="w-5 h-5" />
            <span className="text-xs font-bold text-slate-400">Progress</span>
          </div>
          <p className="text-2xl font-extrabold">68%</p>
          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 mt-2">
            <div className="bg-blue-600 h-1.5 rounded-full w-[68%]"></div>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-emerald-500">
            <Database className="w-5 h-5" />
            <span className="text-xs font-bold text-slate-400">Storage</span>
          </div>
          <p className="text-2xl font-extrabold">1.8 GB</p>
          <p className="text-[11px] text-slate-500">Offline vault used</p>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-purple-500">
            <Calendar className="w-5 h-5" />
            <span className="text-xs font-bold text-slate-400">Exams</span>
          </div>
          <p className="text-2xl font-extrabold">3 Upcoming</p>
          <p className="text-[11px] text-slate-500">Revision scheduled</p>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold tracking-tight">Main Capabilities</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {features.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div
                key={idx}
                onClick={() => setScreen(item.target)}
                className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 transition cursor-pointer group shadow-sm hover:shadow-md space-y-3"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.desc}</p>
                </div>
                <div className="flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 gap-1 pt-1">
                  <span>Explore</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 5. OFFLINE AI TUTOR SCREEN
// ----------------------------------------------------
function TutorScreen() {
  const [activeCategory, setActiveCategory] = useState('general'); // general, physics, math, biology, chemistry, summarize, translate
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your Offline EduVault AI Tutor. Select any subject category from the left menu or ask your question below!' }
  ]);
  const [inputText, setInputText] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('Tamil');

  const tutorCategories = [
    { id: 'general', label: 'General AI Chat', icon: Sparkles, badge: 'On-Device' },
    { id: 'physics', label: 'Physics & Motion', icon: BookOpen, badge: '4 Topics' },
    { id: 'math', label: 'Math & Algebra', icon: HelpCircle, badge: '5 Topics' },
    { id: 'biology', label: 'Biology & Life', icon: CheckCircle2, badge: '3 Topics' },
    { id: 'chemistry', label: 'Chemistry & Formulas', icon: Database, badge: '4 Topics' },
    { id: 'summarize', label: 'Chapter Summarizer', icon: FileText, badge: 'Tool' },
    { id: 'translate', label: 'Language Translator', icon: Globe, badge: 'Tool' },
  ];

  const categoryQuestions = {
    general: ["Explain Newton's 3rd Law", "What is Photosynthesis?", "Formula for quadratic roots", "Summarize Physics Chapter 4"],
    physics: ["Explain Newton's 3rd Law of Motion", "What is Snell's Law of Refraction?", "State Ohm's Law and V=IR", "Work Done formula W=F*d"],
    math: ["Solve Quadratic Equation ax² + bx + c = 0", "Pythagoras Theorem a² + b² = c²", "Trigonometric Ratios sin, cos, tan", "Arithmetic Progression nth term"],
    biology: ["How does Photosynthesis work?", "Structure of Human Heart", "Differences between DNA and RNA", "Process of Cell Division (Mitosis)"],
    chemistry: ["Balance H2 + O2 -> H2O", "Periodic Table Groups & Periods", "Acids, Bases and pH scale", "Chemical bonding: Ionic vs Covalent"]
  };

  const handleSend = () => {
    if (!inputText.trim()) return;
    const userMsg = inputText;
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setInputText('');

    setTimeout(() => {
      let aiResponse = "Here is an explanation based on your downloaded textbook index:\n\nFor every action, there is an equal and opposite reaction. When object A exerts a force on object B, object B simultaneously exerts a force equal in magnitude and opposite in direction on object A.";
      if (userMsg.toLowerCase().includes('photosynthesis')) {
        aiResponse = "Photosynthesis is the process used by plants to convert light energy into chemical energy (glucose), releasing oxygen as a byproduct using CO2 and H2O.";
      } else if (userMsg.toLowerCase().includes('quadratic')) {
        aiResponse = "Quadratic formula: x = [-b ± √(b² - 4ac)] / (2a). Discriminant D = b² - 4ac determines real or complex roots.";
      } else if (userMsg.toLowerCase().includes('snell')) {
        aiResponse = "Snell's Law: n1 * sin(θ1) = n2 * sin(θ2). It describes the relationship between the angles of incidence and refraction when passing through different media.";
      } else if (userMsg.toLowerCase().includes('heart')) {
        aiResponse = "The human heart has 4 chambers: Right Atrium, Right Ventricle, Left Atrium, Left Ventricle. Deoxygenated blood enters the right side and is pumped to the lungs.";
      }
      setMessages((prev) => [...prev, { sender: 'ai', text: aiResponse }]);
    }, 600);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto">
      {/* LEFT SIDEBAR CATEGORIES */}
      <aside className="w-full md:w-72 shrink-0 glass-card rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-4 self-start">
        <div className="flex items-center gap-2.5 px-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <BrainCircuit className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <h3 className="font-bold text-sm tracking-tight">AI Tutor Categories</h3>
        </div>

        <div className="space-y-1">
          {tutorCategories.map((cat) => {
            const IconComp = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`} />
                  <span>{cat.label}</span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}>
                  {cat.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Offline Vault Status Pill */}
        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-[11px] font-medium">On-Device LLM active (No Internet)</span>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <div className="flex-1 space-y-4 min-w-0">
        <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <BrainCircuit className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold capitalize">
                {tutorCategories.find((c) => c.id === activeCategory)?.label || 'Offline AI Tutor'}
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Powered by quantized on-device neural network models. Instant responses offline.
            </p>
          </div>
          <div className="hidden sm:block bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 text-xs px-3 py-1.5 rounded-full font-bold border border-emerald-300 dark:border-emerald-800">
            Local AI Ready
          </div>
        </div>

        {/* VIEW 1: CHAT / SUBJECT VIEWS */}
        {['general', 'physics', 'math', 'biology', 'chemistry'].includes(activeCategory) && (
          <div className="glass-card rounded-2xl border border-slate-200 dark:border-slate-800 p-4 h-[460px] flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-3 p-2 custom-scrollbar">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}
                  <div
                    className={`p-3.5 rounded-2xl text-xs max-w-[80%] leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-bl-none border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Category Quick Prompts */}
            <div className="space-y-1 py-2 border-t border-slate-200 dark:border-slate-800">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block px-1">
                Suggested {tutorCategories.find(c => c.id === activeCategory)?.label} Questions:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(categoryQuestions[activeCategory] || categoryQuestions.general).map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => setInputText(q)}
                    className="text-[11px] bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-1 rounded-full text-slate-600 dark:text-slate-300 transition"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Box */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={`Ask anything about ${activeCategory === 'general' ? 'your subjects' : activeCategory}...`}
                className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                onClick={handleSend}
                className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition flex items-center gap-1"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: SUMMARIZE */}
        {activeCategory === 'summarize' && (
          <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-sm">Chapter Summary Generator</h3>
            <p className="text-xs text-slate-500">
              Select a downloaded book to extract key takeaways, equations, and revision notes.
            </p>
            <select className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs">
              <option>Class 10 Physics - Chapter 10: Light Reflection & Refraction</option>
              <option>Class 10 Mathematics - Chapter 4: Quadratic Equations</option>
              <option>Class 10 Chemistry - Chapter 1: Chemical Reactions</option>
            </select>
            <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-2">
              <h4 className="font-bold text-blue-600 dark:text-blue-400">Generated Offline Summary:</h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
                <li>Laws of reflection: Angle of incidence equals angle of reflection.</li>
                <li>Snell's Law: n1 * sin(θ1) = n2 * sin(θ2).</li>
                <li>Mirror formula: 1/f = 1/v + 1/u.</li>
              </ul>
            </div>
          </div>
        )}

        {/* VIEW 3: TRANSLATE */}
        {activeCategory === 'translate' && (
          <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-sm">Indian Language Translator</h3>
            <div className="flex flex-wrap gap-2">
              {['Tamil', 'Hindi', 'Telugu', 'Kannada', 'Bengali', 'Marathi'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    selectedLanguage === lang ? 'bg-blue-600 text-white shadow-md' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs space-y-2 border border-slate-200 dark:border-slate-700">
              <p className="font-semibold text-slate-500">English Concept:</p>
              <p className="font-medium">"Force is a push or pull upon an object resulting from the object's interaction with another object."</p>
              <hr className="border-slate-300 dark:border-slate-700" />
              <p className="font-semibold text-emerald-600 dark:text-emerald-400">{selectedLanguage} Translation (Offline):</p>
              <p className="font-medium">
                {selectedLanguage === 'Tamil' && 'விசை என்பது ஒரு பொருளின் மீது மற்றொரு பொருள் செலுத்தும் தள்ளுதல் அல்லது இழுத்தல் ஆகும்.'}
                {selectedLanguage === 'Hindi' && 'बल किसी वस्तु पर किसी अन्य वस्तु के साथ परस्पर क्रिया के कारण लगने वाला खिंचाव या धक्का है।'}
                {selectedLanguage !== 'Tamil' && selectedLanguage !== 'Hindi' && `Offline translation ready for ${selectedLanguage}.`}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 6. DIGITAL LIBRARY SCREEN
// ----------------------------------------------------
function LibraryScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Resources', icon: Folder, count: 6 },
    { id: 'ncert', label: 'NCERT Textbooks', icon: FileText, count: 2 },
    { id: 'stateboard', label: 'State Board Books', icon: BookOpen, count: 1 },
    { id: 'manuals', label: 'Lab & Practical Manuals', icon: Layers, count: 1 },
    { id: 'packs', label: 'Teacher Content Packs', icon: Download, count: 1 },
    { id: 'community', label: 'Community Box', icon: Users, count: 1 },
  ];

  const books = [
    { id: 1, title: 'NCERT Class 10 Physics', size: '42 MB', status: 'Downloaded', board: 'CBSE', category: 'ncert' },
    { id: 2, title: 'Class 10 Mathematics Volume 1', size: '58 MB', status: 'Downloaded', board: 'CBSE', category: 'ncert' },
    { id: 3, title: 'State Board Chemistry Handbook', size: '34 MB', status: 'Downloaded', board: 'State Board', category: 'stateboard' },
    { id: 4, title: 'Diploma Mechanical Lab Manual', size: '18 MB', status: 'Available', board: 'Polytechnic', category: 'manuals' },
    { id: 5, title: 'Teacher Pack: Algebra Basics', size: '86 MB', status: 'Synced from Hotspot', board: 'School Pack', category: 'packs' },
    { id: 6, title: 'Community Box: Local Exam Papers', size: '24 MB', status: 'Synced via Wi-Fi', board: 'Community', category: 'community' }
  ];

  const filteredBooks = selectedCategory === 'all'
    ? books
    : books.filter((b) => b.category === selectedCategory);

  return (
    <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto">
      {/* LEFT SIDEBAR CATEGORIES */}
      <aside className="w-full md:w-72 shrink-0 glass-card rounded-2xl p-4 border border-slate-200 dark:border-slate-800 space-y-4 self-start">
        <div className="flex items-center gap-2.5 px-2 pb-3 border-b border-slate-200 dark:border-slate-800">
          <Library className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <h3 className="font-bold text-sm tracking-tight">Library Categories</h3>
        </div>

        <div className="space-y-1">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'}`} />
                  <span>{cat.label}</span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Local Storage Pill */}
        <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs space-y-1 border border-slate-200 dark:border-slate-700">
          <div className="flex justify-between font-bold text-slate-600 dark:text-slate-300 text-[11px]">
            <span>Vault Capacity</span>
            <span>1.8 / 10 GB</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
            <div className="bg-emerald-500 h-1.5 rounded-full w-[18%]"></div>
          </div>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT AREA */}
      <div className="flex-1 space-y-4 min-w-0">
        <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Library className="w-6 h-6 text-emerald-600" />
              <h2 className="text-xl font-bold">Offline Digital Library</h2>
            </div>
            <p className="text-xs text-slate-500">
              Showing {filteredBooks.length} items in {categories.find(c => c.id === selectedCategory)?.label}
            </p>
          </div>
          <button className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md transition">
            <Download className="w-4 h-4" />
            <span>Download All</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredBooks.map((b) => (
            <div key={b.id} className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 hover:shadow-md transition">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 rounded-xl flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-md text-slate-500">
                  {b.board}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-sm">{b.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Size: {b.size}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {b.status}
                </span>
                <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-medium transition">
                  Read Offline
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// 7. PRACTICE TESTS SCREEN
// ----------------------------------------------------
function TestsScreen() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions = [
    {
      q: "What is the SI unit of Force?",
      options: ["Joule", "Newton", "Pascal", "Watt"],
      answer: 1
    },
    {
      q: "Which gas is primarily produced during photosynthesis?",
      options: ["Carbon Dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
      answer: 2
    },
    {
      q: "The discriminant of equation ax² + bx + c = 0 is:",
      options: ["b² - 4ac", "b + 4ac", "2a / b", "√b²"],
      answer: 0
    }
  ];

  const handleSelectOption = (idx) => {
    if (idx === questions[currentQuestion].answer) {
      setScore((prev) => prev + 1);
    }
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-bold">Offline Practice Tests</h2>
          </div>
          <p className="text-xs text-slate-500">
            Self-assessment quizzes with local scoring and instant weak topic identification.
          </p>
        </div>
      </div>

      {!quizStarted && (
        <div className="glass-card p-8 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-950/60 text-amber-600 rounded-full flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold">Class 10 Science & Math Offline Quiz</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            3 Questions • 5 Minutes • Instant offline answer explanation and performance report.
          </p>
          <button
            onClick={() => {
              setQuizStarted(true);
              setCurrentQuestion(0);
              setScore(0);
              setQuizFinished(false);
            }}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl shadow-lg shadow-amber-500/30 transition"
          >
            Start Offline Test
          </button>
        </div>
      )}

      {quizStarted && !quizFinished && (
        <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800 pb-3">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-amber-500">Timer: 04:32</span>
          </div>

          <h3 className="text-base font-bold">{questions[currentQuestion].q}</h3>

          <div className="space-y-2.5">
            {questions[currentQuestion].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-amber-950/30 hover:border-amber-500 text-left text-sm font-medium transition"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {quizFinished && (
        <div className="glass-card p-8 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold">Quiz Completed!</h3>
          <p className="text-sm">You scored <span className="font-bold text-emerald-600">{score} / {questions.length}</span></p>
          
          <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-xl text-xs text-left space-y-1">
            <p className="font-bold text-slate-600 dark:text-slate-400">Weak Topics Identified:</p>
            <p>• Physics Numericals: Revise Snell's Law and Mirror equations.</p>
          </div>

          <button
            onClick={() => setQuizStarted(false)}
            className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs"
          >
            Back to Tests Dashboard
          </button>
        </div>
      )}
    </div>
  );
}

// ----------------------------------------------------
// 8. SETTINGS SCREEN
// ----------------------------------------------------
function SettingsScreen({ darkMode, setDarkMode, setScreen }) {
  const [syncing, setSyncing] = useState(false);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1">
        <h2 className="text-xl font-bold">Settings & Storage Vault</h2>
        <p className="text-xs text-slate-500">
          Manage offline sync, dark theme, local storage, peer sharing, and security parameters.
        </p>
      </div>

      <div className="glass-card rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
        {/* Dark Mode */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            <div>
              <p className="font-bold text-sm">Dark Theme</p>
              <p className="text-xs text-slate-500">Optimize display for low light learning</p>
            </div>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-12 h-6 rounded-full p-1 transition-colors ${darkMode ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${darkMode ? 'translate-x-6' : ''}`}></div>
          </button>
        </div>

        {/* Sync Now */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RefreshCw className={`w-5 h-5 text-emerald-500 ${syncing ? 'animate-spin' : ''}`} />
            <div>
              <p className="font-bold text-sm">Sync Offline Storage</p>
              <p className="text-xs text-slate-500">Last synced 2 hours ago from School Hotspot</p>
            </div>
          </div>
          <button
            onClick={handleSync}
            disabled={syncing}
            className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition"
          >
            {syncing ? 'Syncing...' : 'Sync Now'}
          </button>
        </div>

        {/* Peer Sharing */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Share2 className="w-5 h-5 text-purple-500" />
            <div>
              <p className="font-bold text-sm">Peer Sharing (Wi-Fi Direct / Bluetooth)</p>
              <p className="text-xs text-slate-500">Share textbooks directly device-to-device</p>
            </div>
          </div>
          <span className="text-xs text-purple-600 font-bold bg-purple-100 dark:bg-purple-950 px-2.5 py-1 rounded-md">
            Active
          </span>
        </div>

        {/* Logout */}
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LogIn className="w-5 h-5 text-red-500" />
            <div>
              <p className="font-bold text-sm text-red-600 dark:text-red-400">Lock Account & Vault</p>
              <p className="text-xs text-slate-500">Clear cache and return to login screen</p>
            </div>
          </div>
          <button
            onClick={() => setScreen('login')}
            className="px-4 py-2 border border-red-200 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl text-xs font-bold transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
