import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Building2, Mail, LockKeyhole, Eye, EyeOff, ArrowUpRight, ShieldCheck, Trash2, Route, Droplets, CarFront, Layers3, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import './style.css';

function App() {
  const [mode, setMode] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [role, setRole] = useState('citizen');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [notice, setNotice] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setNotice('UI preview only — connect a secure authentication provider before accepting real accounts.');
    if (mode === 'signup' && password !== confirm) setNotice('Your passwords do not match. Please check and try again.');
  };

  return <main className="shell">
    <section className="story">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className="brand"><div className="brand-mark"><Building2 size={27}/><span className="mark-leaf"/></div><div><div className="brand-name">NAGARA <span>AI</span><sup>™</sup></div><div className="brand-sub">URBAN INTELLIGENCE PLATFORM</div></div><div className="india-pill"><span>🇮🇳</span><div>BUILT FOR INDIA<br/><b>Smarter cities initiative</b></div></div></header>
      <div className="story-copy"><div className="eyebrow"><Sparkles size={14}/> A NEW WAY TO CARE FOR OUR CITIES</div><h1>Report. Resolve.<br/><em>Make change visible.</em></h1><p>One intelligent platform to report civic problems, track action and help build cleaner, safer streets.</p></div>
      <div className="feature-row">
        <div className="feature"><Trash2/><span>Cleaner<br/>streets</span></div><div className="feature"><Route/><span>Safer<br/>roads</span></div><div className="feature"><Droplets/><span>Clearer<br/>drainage</span></div><div className="feature"><CarFront/><span>Smarter<br/>traffic</span></div>
      </div>
      <div className="city-art" aria-hidden="true">
        <div className="sun"/><div className="skyline"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
        <div className="bridge"><span/><span/><span/><span/></div><div className="road"><div className="road-line"/><div className="road-line second"/></div>
        <div className="pin pin-a"><MapPin size={27}/><span>ISSUE REPORTED</span></div><div className="pin pin-b"><MapPin size={24}/><span>LOCATION PINNED</span></div>
        <div className="scan-card"><div className="scan-label">CITYVISION AI <b>LIVE CONCEPT</b></div><div className="scan-image"><div className="focus-corners"/><div className="pothole"/></div><div className="scan-footer"><span>Road condition analysis</span><strong>AI READY <i/></strong></div></div>
      </div>
      <footer className="story-footer"><span><span className="live-dot"/> TECHNOLOGY FOR PUBLIC GOOD</span><span>DETECT <b>·</b> REPORT <b>·</b> RESOLVE</span></footer>
    </section>

    <section className="auth-side"><div className="auth-glow"/><div className="auth-card">
      <div className="auth-topline"><span>WELCOME TO NAGARA</span><span className="secure"><ShieldCheck size={14}/> SECURE ACCESS</span></div>
      <div className="tabs"><button className={mode==='signin'?'active':''} onClick={()=>{setMode('signin');setNotice('')}}>Sign in</button><button className={mode==='signup'?'active':''} onClick={()=>{setMode('signup');setNotice('')}}>Create account</button></div>
      <div className="heading"><div className="mini-mark"><Building2 size={20}/></div><h2>{mode==='signin'?'Welcome back':'Join the movement'}</h2><p>{mode==='signin'?'Sign in to continue to your civic workspace.':'Create your account and help improve your city.'}</p></div>
      <div className="role-switch"><button className={role==='citizen'?'selected':''} onClick={()=>setRole('citizen')}>Citizen</button><button className={role==='official'?'selected':''} onClick={()=>setRole('official')}><ShieldCheck size={14}/> Government official</button></div>
      <form onSubmit={submit}>
        {mode==='signup' && <label className="field"><span>FULL NAME</span><div><Building2 size={17}/><input value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" required/></div></label>}
        <label className="field"><span>EMAIL ADDRESS</span><div><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></div></label>
        <label className="field"><span>PASSWORD</span><div><LockKeyhole size={17}/><input type={showPassword?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" minLength={8} required/><button type="button" className="eye" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
        {mode==='signup' && <label className="field"><span>CONFIRM PASSWORD</span><div><LockKeyhole size={17}/><input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Re-enter your password" minLength={8} required/></div></label>}
        {mode==='signin' ? <div className="form-options"><label className="remember"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/> <span>Remember me</span></label><button type="button" className="text-button" onClick={()=>setNotice('Password reset will be available after authentication is connected.')}>Forgot password?</button></div> : <p className="terms">By creating an account, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>}
        <button className="primary" type="submit">{mode==='signin'?'Sign in to NAGARA':'Create my account'} <ArrowUpRight size={19}/></button>
      </form>
      {notice && <div className="notice"><CheckCircle2 size={16}/>{notice}</div>}
      <div className="or"><span/>OR CONTINUE WITH<span/></div>
      <button className="google" type="button" onClick={()=>setNotice('Google sign-in will work after OAuth is configured.')}><span className="google-g">G</span> Continue with Google</button>
      <div className="official-note"><ShieldCheck size={18}/><div><b>Are you a government official?</b><small>Official accounts require verification.</small></div><button onClick={()=>{setRole('official');setMode('signin');setNotice('Official access is restricted to verified accounts.')}}>Official access <ArrowUpRight size={14}/></button></div>
      <div className="bottom-switch">{mode==='signin'?"New to NAGARA AI?":"Already have an account?"} <button onClick={()=>{setMode(mode==='signin'?'signup':'signin');setNotice('')}}>{mode==='signin'?'Create an account':'Sign in'} <ArrowUpRight size={15}/></button></div>
    </div><div className="auth-foot"><span>© 2026 NAGARA AI</span><span>MADE FOR BETTER CITIES <span className="green-dot"/></span></div></section>
  </main>
}

createRoot(document.getElementById('root')).render(<App/>);
