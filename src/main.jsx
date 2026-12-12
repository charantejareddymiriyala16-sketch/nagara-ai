import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Building2, Mail, LockKeyhole, Eye, EyeOff, ArrowRight, ShieldCheck,
  Trash2, Route, Droplets, CarFront, LayoutGrid, UserRound, UserRoundPlus,
  MapPin, Camera, CheckCircle2, ChevronRight
} from 'lucide-react';
import './style.css';

function App() {
  const [mode, setMode] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [confirm, setConfirm] = useState('');
  const [notice, setNotice] = useState('');

  const switchMode = (next) => {
    setMode(next); setNotice(''); setPassword(''); setConfirm('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (mode === 'signup' && password !== confirm) {
      setNotice('Your passwords do not match. Please try again.'); return;
    }
    setNotice(mode === 'signin'
      ? 'Login interface is ready. Connect Firebase or Supabase to enable secure sign in.'
      : 'Registration interface is ready. Connect an authentication provider to create accounts securely.');
  };

  return <main className="page-shell">
    <section className="visual-panel">
      <div className="visual-glow glow-a"/><div className="visual-glow glow-b"/>
      <header className="brand-row">
        <div className="brand-lockup">
          <div className="brand-symbol"><Building2 size={35} strokeWidth={2.1}/><span/></div>
          <div className="brand-copy"><div className="brand-name">NAGARA <b>AI</b><sup>™</sup></div><div className="brand-tag">Urban Intelligence Platform</div></div>
        </div>
        <div className="india-note"><span className="india-rule"/><div>A Smart City Initiative<br/><b>for a Cleaner, Safer India</b></div><span className="flag">🇮🇳</span></div>
      </header>

      <div className="hero-copy">
        <div className="hero-kicker"><span/> A SMARTER WAY TO CARE FOR OUR CITIES</div>
        <h1>Report. Resolve. <em>Verify.</em></h1>
        <p>An AI-powered civic platform to report urban issues,<br className="desktop-break"/> track action, and build cleaner, safer, and smarter cities.</p>
      </div>

      <div className="issue-types">
        <div className="issue-tile"><Trash2/><span>Garbage<br/>&amp; Waste</span></div>
        <div className="issue-tile"><Route/><span>Road<br/>Issues</span></div>
        <div className="issue-tile"><Droplets/><span>Drainage<br/>&amp; Waterlogging</span></div>
        <div className="issue-tile"><CarFront/><span>Traffic<br/>&amp; Movement</span></div>
        <div className="issue-tile"><LayoutGrid/><span>More<br/>Civic Issues</span></div>
      </div>

      <div className="city-scene" aria-hidden="true">
        <div className="sunset"/><div className="distant-haze"/>
        <div className="city-buildings">
          {Array.from({length:18},(_,i)=><i key={i} className={`building b${i+1}`}/>) }
        </div>
        <div className="bridge-structure"><span/><span/><span/><span/><span/></div>
        <div className="city-road"><div className="road-center"/><div className="road-edge edge-left"/><div className="road-edge edge-right"/></div>
        <div className="location-marker"><MapPin size={35} fill="currentColor"/></div>
        <div className="compare-flow">
          <div className="compare-card before"><span className="compare-label">BEFORE</span><div className="pothole-scene"><i/><b/><span/></div><small>Road damage detected</small></div>
          <div className="compare-arrow"><ChevronRight/><ChevronRight/></div>
          <div className="compare-card after"><span className="compare-label">AFTER</span><div className="clean-road-scene"><i/><b/></div><small>Repair verified</small></div>
        </div>
        <div className="scene-caption"><span><Camera size={12}/> BEFORE &amp; AFTER VERIFICATION</span><b><span/> AI POWERED</b></div>
      </div>
      <footer className="visual-footer"><span><i/> TECHNOLOGY FOR PUBLIC GOOD</span><span>DETECT <b>·</b> REPORT <b>·</b> RESOLVE <b>·</b> VERIFY</span></footer>
    </section>

    <section className="auth-panel">
      <div className="auth-orbit orbit-one"/><div className="auth-orbit orbit-two"/>
      <div className="auth-card">
        <div className="auth-tabs" role="tablist" aria-label="Account access">
          <button role="tab" aria-selected={mode==='signin'} className={mode==='signin'?'active':''} onClick={()=>switchMode('signin')}><UserRound size={19}/> Sign In</button>
          <button role="tab" aria-selected={mode==='signup'} className={mode==='signup'?'active':''} onClick={()=>switchMode('signup')}><UserRoundPlus size={19}/> Sign Up</button>
        </div>
        <div className="welcome-block">
          <div className="welcome-overline">{mode==='signin'?'WELCOME BACK TO':'GET STARTED WITH'}</div>
          <h2>NAGARA <span>AI</span></h2>
          <p>{mode==='signin'?'Access your civic dashboard':'Join your city’s movement for change'}</p>
        </div>

        <form onSubmit={submit} className="auth-form">
          {mode==='signup' && <label className="input-wrap"><Building2 size={19}/><input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name" required/></label>}
          <label className="input-wrap"><Mail size={20}/><input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email" required/></label>
          <label className="input-wrap"><LockKeyhole size={20}/><input type={showPassword?'text':'password'} autoComplete={mode==='signin'?'current-password':'new-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" minLength={8} required/><button type="button" className="visibility" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword?<EyeOff size={19}/>:<Eye size={19}/>}</button></label>
          {mode==='signup' && <label className="input-wrap"><LockKeyhole size={20}/><input type="password" autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Confirm your password" minLength={8} required/></label>}
          {mode==='signin' ? <div className="form-meta"><label className="remember"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)}/><span/>Remember me</label><button type="button" className="forgot" onClick={()=>setNotice('Password reset will be available after secure authentication is connected.')}>Forgot password?</button></div> : <p className="terms">By creating an account, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>}
          <button className="submit-button" type="submit">{mode==='signin'?'Sign In':'Create Account'} <ArrowRight size={22}/></button>
        </form>

        {notice && <div className="notice"><CheckCircle2 size={16}/><span>{notice}</span></div>}
        {mode==='signin' && <>
          <div className="divider"><span/>OR<span/></div>
          <button className="google-button" type="button" onClick={()=>setNotice('Google sign-in will be enabled after Google OAuth is configured.')}><span className="google-g">G</span>Continue with Google</button>
          <div className="official-access"><div className="official-icon"><ShieldCheck size={22}/></div><div className="official-copy"><b>Are you a Government Official?</b><small>Access your authorized department workspace.</small></div><button onClick={()=>setNotice('Official access is restricted. Your department administrator must provision and verify your account.')}>Official Login <ArrowRight size={15}/></button></div>
          <div className="bottom-prompt">New to NAGARA AI? <button onClick={()=>switchMode('signup')}>Create an account <ArrowRight size={16}/></button></div>
        </>}
        {mode==='signup' && <div className="bottom-prompt">Already have an account? <button onClick={()=>switchMode('signin')}>Sign in <ArrowRight size={16}/></button></div>}
      </div>
      <div className="auth-footer"><span>© 2026 NAGARA AI</span><span>BUILT FOR BETTER CITIES <i/></span></div>
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App/>);
