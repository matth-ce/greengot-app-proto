import { createContext, useContext, useState, useCallback } from 'react';

// ─────────────────────────────────────────────
// TOKENS
// ─────────────────────────────────────────────
const C = {
  bg: '#060607', bgSec: '#0C0C0E', bgTer: '#131316',
  surface: '#18181B', surfSec: '#232326', surfTer: '#27272A',
  accent: '#CDFB6E', accentFg: '#000000',
  fg: '#FCFCFC', muted: '#A1A1AA', dim: '#52525B',
  success: '#17C964', warning: '#F7B750', danger: '#DB3B3E',
  border: '#28282C', sep: '#1A1A1D',
};
const R = { sm: 8, md: 12, lg: 16, xl: 20, '2xl': 24, full: 9999 };

// ─────────────────────────────────────────────
// ROUTER
// ─────────────────────────────────────────────
const NavCtx = createContext(null);
const useNav = () => useContext(NavCtx);

function NavProvider({ children }) {
  const [stack, setStack] = useState([{ route: 'login', params: {} }]);
  const current = stack[stack.length - 1];

  const push = useCallback((route, params = {}) => {
    setStack(s => [...s, { route, params }]);
  }, []);
  const replace = useCallback((route, params = {}) => {
    setStack(s => [...s.slice(0, -1), { route, params }]);
  }, []);
  const pop = useCallback(() => {
    setStack(s => s.length > 1 ? s.slice(0, -1) : s);
  }, []);
  const reset = useCallback((route, params = {}) => {
    setStack([{ route, params }]);
  }, []);

  return (
    <NavCtx.Provider value={{ current, push, replace, pop, reset, canGoBack: stack.length > 1 }}>
      {children}
    </NavCtx.Provider>
  );
}

// ─────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────

function StatusBar({ light = true }) {
  const now = new Date();
  const time = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '12px 24px 8px', height: 48 }}>
      <span style={{ fontSize: 15, fontWeight: 600, color: light ? C.fg : C.fg }}>{time}</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        <svg width="16" height="12" viewBox="0 0 16 12" fill={C.fg}><rect x="0" y="3" width="3" height="9" rx="1"/><rect x="4.5" y="2" width="3" height="10" rx="1"/><rect x="9" y="0" width="3" height="12" rx="1"/><rect x="13.5" y="1" width="2.5" height="11" rx="1"/></svg>
        <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><rect x="0.5" y="0.5" width="15" height="11" rx="3.5" stroke={C.fg} strokeOpacity="0.35"/><rect x="2" y="2" width="10" height="8" rx="2" fill={C.fg}/><path d="M17 4v4a2 2 0 000-4z" fill={C.fg} fillOpacity="0.4"/></svg>
      </div>
    </div>
  );
}

function TopNav({ title, subtitle, onBack, right, transparent = false }) {
  const { pop, canGoBack } = useNav();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 20px 12px',
      background: transparent ? 'transparent' : C.bg }}>
      {(onBack !== null && (onBack || canGoBack)) && (
        <button onClick={onBack || pop} style={{
          width: 36, height: 36, borderRadius: '50%', background: C.surface,
          border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12 5l-5 5 5 5" stroke={C.fg} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
      <div style={{ flex: 1 }}>
        {title && <div style={{ fontSize: 17, fontWeight: 600, color: C.fg }}>{title}</div>}
        {subtitle && <div style={{ fontSize: 13, color: C.muted, marginTop: 1 }}>{subtitle}</div>}
      </div>
      {right && <div>{right}</div>}
    </div>
  );
}

const TAB_ICONS = {
  dashboard: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="8" height="8" rx="2" fill={active ? C.accentFg : 'none'} stroke={active ? C.accent : C.muted} strokeWidth="1.5"/>
      <rect x="13" y="3" width="8" height="8" rx="2" fill={active ? C.accentFg : 'none'} stroke={active ? C.accent : C.muted} strokeWidth="1.5"/>
      <rect x="3" y="13" width="8" height="8" rx="2" fill={active ? C.accentFg : 'none'} stroke={active ? C.accent : C.muted} strokeWidth="1.5"/>
      <rect x="13" y="13" width="8" height="8" rx="2" fill="none" stroke={active ? C.accent : C.muted} strokeWidth="1.5"/>
    </svg>
  ),
  invest: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 17l4-5 4 3 4-6 4-4" stroke={active ? C.accent : C.muted} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="19" cy="5" r="2" fill={active ? C.accent : C.muted}/>
    </svg>
  ),
  transfers: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M7 4l-4 4 4 4M17 20l4-4-4-4" stroke={active ? C.accent : C.muted} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M3 8h18M3 16h18" stroke={active ? C.accent : C.muted} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  impact: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8 2 4 6 4 10c0 5 8 12 8 12s8-7 8-12c0-4-4-8-8-8z" stroke={active ? C.accent : C.muted} strokeWidth="1.5" fill={active ? C.accent + '33' : 'none'}/>
      <circle cx="12" cy="10" r="2.5" fill={active ? C.accent : C.muted}/>
    </svg>
  ),
  more: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="5" cy="12" r="1.5" fill={active ? C.accent : C.muted}/>
      <circle cx="12" cy="12" r="1.5" fill={active ? C.accent : C.muted}/>
      <circle cx="19" cy="12" r="1.5" fill={active ? C.accent : C.muted}/>
    </svg>
  ),
};

const TABS = [
  { key: 'dashboard', label: 'Accueil', route: 'dashboard' },
  { key: 'invest', label: 'Invest', route: 'invest' },
  { key: 'transfers', label: 'Virements', route: 'transfers/new' },
  { key: 'impact', label: 'Impact', route: 'impact' },
  { key: 'more', label: 'Plus', route: 'account' },
];

function TabBar({ active }) {
  const { push } = useNav();
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, height: 82,
      background: C.surface, borderTop: `1px solid ${C.border}`,
      display: 'flex', alignItems: 'flex-start', paddingTop: 12, paddingBottom: 20,
      zIndex: 100,
    }}>
      {TABS.map(tab => {
        const isActive = active === tab.key;
        return (
          <button key={tab.key} onClick={() => push(tab.route)}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 4, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            {TAB_ICONS[tab.key](isActive)}
            <span style={{ fontSize: 11, fontWeight: 500, color: isActive ? C.accent : C.muted }}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

function Screen({ children, tab, title, onBack, right, scrollable = true, noStatusBar = false, noPad = false }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {!noStatusBar && <StatusBar />}
      {title !== undefined && <TopNav title={title} onBack={onBack === undefined ? null : onBack} right={right} />}
      <div style={{
        flex: 1, overflowY: scrollable ? 'auto' : 'hidden',
        padding: noPad ? 0 : '0 20px',
        paddingBottom: tab ? 100 : 20,
      }}>
        {children}
      </div>
      {tab && <TabBar active={tab} />}
    </div>
  );
}

function Btn({ label, onPress, variant = 'primary', size = 'md', fullWidth = true, disabled = false, icon }) {
  const styles = {
    primary:   { bg: C.accent, color: C.accentFg, border: 'none' },
    secondary: { bg: C.surface, color: C.fg, border: `1px solid ${C.border}` },
    ghost:     { bg: 'transparent', color: C.fg, border: 'none' },
    danger:    { bg: C.danger + '22', color: C.danger, border: `1px solid ${C.danger}44` },
  };
  const s = styles[variant] || styles.primary;
  const heights = { sm: 36, md: 52, lg: 58 };
  return (
    <button onClick={onPress} disabled={disabled} style={{
      width: fullWidth ? '100%' : 'auto',
      height: heights[size],
      background: disabled ? C.surfTer : s.bg,
      color: disabled ? C.muted : s.color,
      border: s.border || 'none',
      borderRadius: R.xl,
      fontSize: size === 'sm' ? 13 : 15,
      fontWeight: 600,
      fontFamily: 'inherit',
      cursor: disabled ? 'default' : 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      transition: 'opacity 0.15s',
    }}>
      {icon && icon}
      {label}
    </button>
  );
}

function Input({ label, value, onChange, type = 'text', placeholder, hint }) {
  return (
    <div style={{ marginBottom: 16 }}>
      {label && <div style={{ fontSize: 13, fontWeight: 500, color: C.muted, marginBottom: 8 }}>{label}</div>}
      <input
        type={type} value={value} onChange={e => onChange?.(e.target.value)} placeholder={placeholder}
        style={{
          width: '100%', height: 52, background: C.surface, border: `1px solid ${C.border}`,
          borderRadius: R.md, color: C.fg, fontSize: 15, fontFamily: 'inherit',
          padding: '0 16px', outline: 'none',
        }}
      />
      {hint && <div style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>{hint}</div>}
    </div>
  );
}

function OTPInput({ value, onChange, length = 6 }) {
  const digits = Array.from({ length }, (_, i) => value[i] || '');
  return (
    <div style={{ display: 'flex', gap: 10, justifyContent: 'center', margin: '24px 0' }}>
      {digits.map((d, i) => (
        <div key={i} style={{
          width: 48, height: 58, borderRadius: R.md,
          background: C.surface, border: `1.5px solid ${d ? C.accent : C.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, fontWeight: 700, color: C.fg,
        }}>{d || ''}</div>
      ))}
    </div>
  );
}

function Card({ children, onPress, style = {} }) {
  return (
    <div onClick={onPress} style={{
      background: C.surface, border: `1px solid ${C.border}`,
      borderRadius: R['2xl'], padding: 16, cursor: onPress ? 'pointer' : 'default', ...style
    }}>
      {children}
    </div>
  );
}

function ListItem({ icon, label, sub, value, onPress, arrow = true, right }) {
  return (
    <div onClick={onPress} style={{
      display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0',
      borderBottom: `1px solid ${C.sep}`, cursor: onPress ? 'pointer' : 'default',
    }}>
      {icon && (
        <div style={{ width: 40, height: 40, borderRadius: R.md, background: C.surfSec,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
          {icon}
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: C.fg }}>{label}</div>
        {sub && <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>{sub}</div>}
      </div>
      {value && <div style={{ fontSize: 15, fontWeight: 600, color: C.fg }}>{value}</div>}
      {right && right}
      {arrow && onPress && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3l5 5-5 5" stroke={C.dim} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );
}

function Chip({ label, color = C.muted }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: '4px 10px',
      background: color + '22', color, borderRadius: R.full,
      fontSize: 12, fontWeight: 600,
    }}>{label}</span>
  );
}

function ProgressDots({ total, current }) {
  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center', margin: '8px 0 24px' }}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} style={{
          width: i === current ? 20 : 8, height: 8,
          borderRadius: R.full, transition: 'width 0.3s',
          background: i === current ? C.accent : C.surfTer,
        }} />
      ))}
    </div>
  );
}

function Divider({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
      <div style={{ flex: 1, height: 1, background: C.sep }} />
      {label && <span style={{ fontSize: 13, color: C.muted }}>{label}</span>}
      <div style={{ flex: 1, height: 1, background: C.sep }} />
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 13, fontWeight: 600, color: C.muted, textTransform: 'uppercase',
      letterSpacing: '0.06em', marginBottom: 8, marginTop: 24 }}>
      {children}
    </div>
  );
}

function Amount({ value, currency = '€', size = 'xl', positive }) {
  const color = positive === true ? C.success : positive === false ? C.danger : C.fg;
  const prefix = positive === true ? '+' : positive === false ? '-' : '';
  const sizes = { sm: 18, md: 24, xl: 40, '2xl': 52 };
  return (
    <span style={{ fontSize: sizes[size], fontWeight: 700, color, letterSpacing: '-0.02em' }}>
      {prefix}{value}{currency}
    </span>
  );
}

function GreenGotLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 32, height: 32, borderRadius: R.md, background: C.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 2a7 7 0 100 14A7 7 0 009 2z" fill={C.accentFg}/>
          <path d="M6 9h6M9 6v6" stroke={C.accent} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <span style={{ fontSize: 18, fontWeight: 700, color: C.fg }}>Green-Got</span>
    </div>
  );
}

// ─────────────────────────────────────────────
// AUTH SCREENS
// ─────────────────────────────────────────────

function LoginScreen() {
  const { push } = useNav();
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column' }}>
      <StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 28px 40px' }}>
        <div style={{ marginBottom: 'auto', paddingTop: 20 }}>
          <GreenGotLogo />
        </div>

        <div style={{ textAlign: 'center', paddingBottom: 48 }}>
          <div style={{
            width: 96, height: 96, borderRadius: '50%', background: C.surfSec,
            margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${C.border}`,
          }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="16" r="8" fill={C.muted}/>
              <path d="M4 36c0-8.837 7.163-16 16-16s16 7.163 16 16" fill={C.muted}/>
            </svg>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.fg, marginBottom: 8 }}>Bon retour !</div>
          <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.5 }}>Connectez-vous avec{'\n'}votre empreinte ou Face ID</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <button onClick={() => push('biometric')} style={{
            width: '100%', height: 58, borderRadius: R.xl, background: C.accent,
            border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            fontSize: 16, fontWeight: 700, color: C.accentFg, fontFamily: 'inherit',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C8 2 5 5 5 9v2c0 1.1-.9 2-2 2v2c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-2c-1.1 0-2-.9-2-2V9c0-4-3-7-7-7z" stroke={C.accentFg} strokeWidth="1.5"/>
              <path d="M9 12c0 1.657 1.343 3 3 3s3-1.343 3-3" stroke={C.accentFg} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Face ID / Empreinte
          </button>
          <Btn label="Utiliser mon mot de passe" onPress={() => push('biometric')} variant="secondary" />
          <div style={{ textAlign: 'center', paddingTop: 8 }}>
            <span style={{ fontSize: 14, color: C.muted }}>Nouveau sur Green-Got ? </span>
            <span onClick={() => push('onboarding/welcome')} style={{ fontSize: 14, color: C.accent, fontWeight: 600, cursor: 'pointer' }}>
              Ouvrir un compte
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BiometricScreen() {
  const { push } = useNav();
  const [scanning, setScanning] = useState(false);
  const handleScan = () => {
    setScanning(true);
    setTimeout(() => push('dashboard'), 1500);
  };
  return (
    <Screen noStatusBar noPad>
      <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
        <StatusBar />
        <div style={{ fontSize: 22, fontWeight: 700, color: C.fg }}>Authentification</div>
        <div onClick={handleScan} style={{
          width: 140, height: 140, borderRadius: '50%', cursor: 'pointer',
          background: scanning ? C.accent + '22' : C.surfSec,
          border: `3px solid ${scanning ? C.accent : C.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.3s',
          boxShadow: scanning ? `0 0 40px ${C.accent}44` : 'none',
        }}>
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
            <path d="M30 10C18.954 10 10 18.954 10 30c0 8.284 4.777 15.468 11.764 19.013" stroke={scanning ? C.accent : C.muted} strokeWidth="2" strokeLinecap="round"/>
            <path d="M30 10c11.046 0 20 8.954 20 20 0 8.284-4.777 15.468-11.764 19.013" stroke={scanning ? C.accent : C.dim} strokeWidth="2" strokeLinecap="round"/>
            <circle cx="30" cy="30" r="8" fill={scanning ? C.accent : C.surfTer} stroke={scanning ? C.accent : C.border} strokeWidth="2"/>
            <circle cx="30" cy="30" r="3" fill={scanning ? C.accentFg : C.muted}/>
          </svg>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: C.fg, marginBottom: 8 }}>
            {scanning ? 'Vérification...' : 'Appuyez pour scanner'}
          </div>
          <div style={{ fontSize: 14, color: C.muted }}>
            {scanning ? 'Connexion en cours' : 'Ou utilisez votre code PIN'}
          </div>
        </div>
        {!scanning && (
          <Btn label="Utiliser le code PIN" onPress={() => push('dashboard')} variant="ghost" fullWidth={false} />
        )}
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// ONBOARDING SCREENS
// ─────────────────────────────────────────────

function WelcomeScreen() {
  const { push } = useNav();
  return (
    <Screen noStatusBar noPad>
      <div style={{ position: 'absolute', inset: 0, background: C.accent, display: 'flex', flexDirection: 'column' }}>
        <StatusBar light={false} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '20px 28px 48px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
            <div style={{ fontSize: 40, fontWeight: 800, color: C.accentFg, lineHeight: 1.1 }}>
              La banque qui agit pour la planète
            </div>
            <div style={{ fontSize: 16, color: C.accentFg + 'BB', lineHeight: 1.5 }}>
              Ouvrez votre compte en moins de 10 minutes et rejoignez 200 000 clients engagés.
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button onClick={() => push('onboarding/email')} style={{
              height: 58, borderRadius: R.xl, background: C.accentFg, border: 'none',
              cursor: 'pointer', fontSize: 16, fontWeight: 700, color: C.accent, fontFamily: 'inherit',
            }}>
              Ouvrir un compte
            </button>
            <button onClick={() => push('login')} style={{
              height: 52, borderRadius: R.xl, background: 'transparent',
              border: `1.5px solid ${C.accentFg}44`, cursor: 'pointer',
              fontSize: 15, fontWeight: 600, color: C.accentFg, fontFamily: 'inherit',
            }}>
              Déjà client ? Se connecter
            </button>
          </div>
        </div>
      </div>
    </Screen>
  );
}

function EmailScreen() {
  const { push, pop } = useNav();
  const [email, setEmail] = useState('');
  return (
    <Screen title="Votre email" onBack={pop}>
      <ProgressDots total={8} current={0} />
      <div style={{ fontSize: 26, fontWeight: 700, color: C.fg, marginBottom: 8 }}>
        Quel est votre email ?
      </div>
      <div style={{ fontSize: 15, color: C.muted, marginBottom: 32, lineHeight: 1.5 }}>
        Nous vous enverrons un code de confirmation.
      </div>
      <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="prenom.nom@email.com" />
      <div style={{ marginTop: 8 }}>
        <Btn label="Continuer" onPress={() => push('onboarding/otp')} disabled={email.length < 5} />
      </div>
    </Screen>
  );
}

function OTPScreen() {
  const { push, pop } = useNav();
  const [otp, setOtp] = useState('4');
  return (
    <Screen title="Vérification" onBack={pop}>
      <ProgressDots total={8} current={1} />
      <div style={{ fontSize: 26, fontWeight: 700, color: C.fg, marginBottom: 8 }}>
        Code de vérification
      </div>
      <div style={{ fontSize: 15, color: C.muted, marginBottom: 8, lineHeight: 1.5 }}>
        Entrez le code à 6 chiffres envoyé à<br />
        <strong style={{ color: C.fg }}>prenom.nom@email.com</strong>
      </div>
      <OTPInput value={otp} onChange={setOtp} />
      <Btn label="Vérifier" onPress={() => push('onboarding/password')} />
      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <span style={{ fontSize: 14, color: C.muted }}>Code non reçu ? </span>
        <span style={{ fontSize: 14, color: C.accent, fontWeight: 600, cursor: 'pointer' }}>Renvoyer</span>
      </div>
    </Screen>
  );
}

function PasswordScreen() {
  const { push, pop } = useNav();
  const [pwd, setPwd] = useState('');
  return (
    <Screen title="Mot de passe" onBack={pop}>
      <ProgressDots total={8} current={2} />
      <div style={{ fontSize: 26, fontWeight: 700, color: C.fg, marginBottom: 8 }}>
        Créez votre mot de passe
      </div>
      <div style={{ fontSize: 15, color: C.muted, marginBottom: 32, lineHeight: 1.5 }}>
        Minimum 8 caractères, avec majuscule et chiffre.
      </div>
      <Input label="Mot de passe" type="password" value={pwd} onChange={setPwd} placeholder="••••••••" />
      <Input label="Confirmer" type="password" value={pwd} onChange={setPwd} placeholder="••••••••" />
      <div style={{ marginTop: 8 }}>
        <Btn label="Continuer" onPress={() => push('onboarding/biometric-setup')} disabled={pwd.length < 8} />
      </div>
    </Screen>
  );
}

function BiometricSetupScreen() {
  const { push, pop } = useNav();
  return (
    <Screen title="Sécurité" onBack={pop}>
      <ProgressDots total={8} current={3} />
      <div style={{ textAlign: 'center', padding: '24px 0 40px' }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%', background: C.accent + '22',
          border: `2px solid ${C.accent}44`, margin: '0 auto 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 44 }}>🔐</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: C.fg, marginBottom: 12 }}>
          Activez Face ID
        </div>
        <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.6 }}>
          Connectez-vous en un instant avec votre biométrie pour une sécurité maximale.
        </div>
      </div>
      <Btn label="Activer Face ID" onPress={() => push('onboarding/kyc-intro')} />
      <div style={{ marginTop: 12 }}>
        <Btn label="Plus tard" onPress={() => push('onboarding/kyc-intro')} variant="ghost" />
      </div>
    </Screen>
  );
}

function KYCIntroScreen() {
  const { push, pop } = useNav();
  return (
    <Screen title="Vérification d'identité" onBack={pop}>
      <ProgressDots total={8} current={4} />
      <div style={{ fontSize: 26, fontWeight: 700, color: C.fg, marginBottom: 12 }}>
        Vérifions votre identité
      </div>
      <div style={{ fontSize: 15, color: C.muted, marginBottom: 32, lineHeight: 1.5 }}>
        Préparez votre pièce d'identité. La vérification prend environ 3 minutes.
      </div>
      {[
        { icon: "🪪", label: "Carte nationale d'identité", sub: "Recto et verso" },
        { icon: '📸', label: 'Selfie', sub: 'Photo de vous en direct' },
        { icon: '⚡️', label: 'Résultat immédiat', sub: 'Dans la plupart des cas' },
      ].map(item => (
        <Card key={item.label} style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 28 }}>{item.icon}</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.fg }}>{item.label}</div>
              <div style={{ fontSize: 13, color: C.muted }}>{item.sub}</div>
            </div>
          </div>
        </Card>
      ))}
      <div style={{ marginTop: 24 }}>
        <Btn label="Commencer la vérification" onPress={() => push('onboarding/kyc-document')} />
      </div>
    </Screen>
  );
}

function KYCDocumentScreen() {
  const { push, pop } = useNav();
  const [step, setStep] = useState(0);
  const steps = [
    { label: 'Recto de votre CNI', hint: 'Positionnez le recto dans le cadre', icon: '🪪' },
    { label: 'Verso de votre CNI', hint: 'Retournez votre carte', icon: '🔄' },
    { label: 'Votre selfie', hint: 'Regardez la caméra et restez immobile', icon: '🤳' },
  ];
  const current = steps[step];
  return (
    <Screen title={current.label} onBack={pop}>
      <ProgressDots total={8} current={5} />
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.5 }}>{current.hint}</div>
      </div>
      <div style={{
        aspectRatio: step < 2 ? '1.586' : '1',
        borderRadius: R['2xl'], background: C.surfSec,
        border: `2px dashed ${C.border}`, marginBottom: 24,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 12,
      }}>
        <span style={{ fontSize: 48 }}>{current.icon}</span>
        <div style={{ fontSize: 14, color: C.muted }}>Appuyez pour capturer</div>
      </div>
      <Btn
        label={step < steps.length - 1 ? 'Capturer et continuer' : 'Valider'}
        onPress={() => {
          if (step < steps.length - 1) setStep(s => s + 1);
          else push('onboarding/offers');
        }}
      />
    </Screen>
  );
}

function OffersScreen() {
  const { push, pop } = useNav();
  const [selected, setSelected] = useState('essentiel');
  const offers = [
    { key: 'free', label: 'Free', price: '0€/mois', color: C.muted, features: ['Carte virtuelle', '2 virements/mois', 'Impact basique'] },
    { key: 'essentiel', label: 'Essentiel', price: '4,99€/mois', color: C.accent, features: ['Carte physique', 'Virements illimités', 'Impact avancé', 'Cashback 1%'] },
    { key: 'premium', label: 'Premium', price: '9,99€/mois', color: C.warning, features: ['Tout Essentiel', 'Assurance voyage', 'Cashback 2%', 'Lounge aéroport'] },
  ];
  return (
    <Screen title="Choisissez votre offre" onBack={pop}>
      <ProgressDots total={8} current={6} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {offers.map(o => (
          <div key={o.key} onClick={() => setSelected(o.key)} style={{
            borderRadius: R['2xl'], padding: 16, cursor: 'pointer', transition: 'all 0.2s',
            background: selected === o.key ? o.color + '18' : C.surface,
            border: `2px solid ${selected === o.key ? o.color : C.border}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: selected === o.key ? o.color : C.fg }}>{o.label}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: selected === o.key ? o.color : C.muted }}>{o.price}</div>
            </div>
            {o.features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7l3 3 6-6" stroke={selected === o.key ? o.color : C.muted} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ fontSize: 13, color: selected === o.key ? C.fg : C.muted }}>{f}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Btn label="Choisir cette offre" onPress={() => push('onboarding/success')} />
    </Screen>
  );
}

function OnboardingSuccessScreen() {
  const { push } = useNav();
  return (
    <Screen noStatusBar noPad>
      <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 28px' }}>
        <StatusBar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          <div style={{
            width: 100, height: 100, borderRadius: '50%', background: C.accent + '22',
            border: `2px solid ${C.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path d="M10 24l10 10 18-20" stroke={C.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.fg, marginBottom: 12 }}>Bienvenue chez Green-Got !</div>
            <div style={{ fontSize: 16, color: C.muted, lineHeight: 1.6 }}>
              Votre compte est créé. Votre carte arrivera sous 3-5 jours ouvrés.
            </div>
          </div>
          <div style={{ padding: 16, background: C.accent + '18', borderRadius: R['2xl'], border: `1px solid ${C.accent}33`, width: '100%' }}>
            <div style={{ fontSize: 13, color: C.accent, fontWeight: 600, marginBottom: 4 }}>🌱 Impact de votre compte</div>
            <div style={{ fontSize: 14, color: C.fg }}>Chaque transaction est investie dans des projets de reforestation et d'énergie verte.</div>
          </div>
        </div>
        <Btn label="Découvrir mon compte" onPress={() => push('dashboard')} />
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// DASHBOARD
// ─────────────────────────────────────────────

const TRANSACTIONS = [
  { id: '1', merchant: 'Carrefour Bio', amount: '-42,30', date: "Aujourd'hui", cat: '🛒', type: 'out' },
  { id: '2', merchant: 'Virement Sophie M.', amount: '+150,00', date: 'Hier', cat: '💸', type: 'in' },
  { id: '3', merchant: 'SNCF', amount: '-89,00', date: 'Hier', cat: '🚂', type: 'out' },
  { id: '4', merchant: 'Netflix', amount: '-15,99', date: '12 juin', cat: '📺', type: 'out' },
  { id: '5', merchant: 'Salaire', amount: '+2 840,00', date: '10 juin', cat: '💼', type: 'in' },
  { id: '6', merchant: 'Énergie verte EDF', amount: '-68,50', date: '8 juin', cat: '⚡', type: 'out' },
];

function DashboardScreen() {
  const { push } = useNav();
  return (
    <Screen tab="dashboard" noPad scrollable>
      <div style={{ padding: '0 0 100px' }}>
        {/* Header */}
        <div style={{ padding: '0 20px', background: C.bg }}>
          <StatusBar />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0 16px' }}>
            <div>
              <div style={{ fontSize: 14, color: C.muted }}>Bonjour,</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.fg }}>Sophie 👋</div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => push('account')} style={{
                width: 40, height: 40, borderRadius: '50%', background: C.accent,
                border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 15, fontWeight: 700, color: C.accentFg,
              }}>SM</button>
            </div>
          </div>
        </div>

        {/* Balance Card */}
        <div style={{ padding: '0 20px', marginBottom: 20 }}>
          <div style={{
            borderRadius: R['2xl'], padding: '24px 20px',
            background: `linear-gradient(135deg, ${C.surface} 0%, ${C.surfSec} 100%)`,
            border: `1px solid ${C.border}`,
          }}>
            <div style={{ fontSize: 13, color: C.muted, marginBottom: 6 }}>Solde disponible</div>
            <Amount value="3 842,51" size="2xl" />
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              <button onClick={() => push('transfers/new')} style={{
                flex: 1, height: 42, borderRadius: R.lg, background: C.accent,
                border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600,
                color: C.accentFg, fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3v10M3 8h10" stroke={C.accentFg} strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Virer
              </button>
              <button onClick={() => push('cards')} style={{
                flex: 1, height: 42, borderRadius: R.lg, background: C.surfTer,
                border: `1px solid ${C.border}`, cursor: 'pointer', fontSize: 14, fontWeight: 600,
                color: C.fg, fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="3" width="14" height="10" rx="2" stroke={C.fg} strokeWidth="1.2"/>
                  <path d="M1 7h14" stroke={C.fg} strokeWidth="1.2"/>
                </svg>
                Ma carte
              </button>
            </div>
          </div>
        </div>

        {/* Quick actions */}
        <div style={{ padding: '0 20px', marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {[
              { icon: '💸', label: 'Virement', onPress: () => push('transfers/new') },
              { icon: '📊', label: 'Transactions', onPress: () => push('transactions') },
              { icon: '💳', label: 'Carte', onPress: () => push('cards') },
              { icon: '🌱', label: 'Impact', onPress: () => push('impact') },
            ].map(a => (
              <button key={a.label} onClick={a.onPress} style={{
                flex: 1, height: 72, borderRadius: R.lg, background: C.surface,
                border: `1px solid ${C.border}`, cursor: 'pointer', margin: '0 4px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4,
              }}>
                <span style={{ fontSize: 20 }}>{a.icon}</span>
                <span style={{ fontSize: 11, fontWeight: 500, color: C.muted }}>{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Transactions */}
        <div style={{ padding: '0 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.fg }}>Dernières transactions</div>
            <span onClick={() => push('transactions')} style={{ fontSize: 13, color: C.accent, cursor: 'pointer', fontWeight: 600 }}>Tout voir</span>
          </div>
          {TRANSACTIONS.slice(0, 4).map(tx => (
            <div key={tx.id} onClick={() => push('transactions/detail', { tx })} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
              borderBottom: `1px solid ${C.sep}`, cursor: 'pointer',
            }}>
              <div style={{ width: 42, height: 42, borderRadius: R.md, background: C.surfSec, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
                {tx.cat}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 500, color: C.fg }}>{tx.merchant}</div>
                <div style={{ fontSize: 12, color: C.muted }}>{tx.date}</div>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: tx.type === 'in' ? C.success : C.fg }}>
                {tx.amount}€
              </div>
            </div>
          ))}
        </div>

        {/* Impact Widget */}
        <div style={{ padding: '20px 20px 0' }}>
          <div onClick={() => push('impact')} style={{ cursor: 'pointer' }}>
            <Card style={{ background: C.accent + '12', border: `1px solid ${C.accent}33` }}>
              <div style={{ fontSize: 13, color: C.accent, fontWeight: 600, marginBottom: 8 }}>🌱 Votre impact ce mois</div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.fg }}>12</div>
                  <div style={{ fontSize: 11, color: C.muted }}>arbres</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.fg }}>48</div>
                  <div style={{ fontSize: 11, color: C.muted }}>kg CO₂</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: C.fg }}>3</div>
                  <div style={{ fontSize: 11, color: C.muted }}>projets</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// TRANSFERS
// ─────────────────────────────────────────────

const CONTACTS = [
  { id: '1', name: 'Thomas Dubois', iban: 'FR76 3000 6000 0112 3456 7890 189', initials: 'TD' },
  { id: '2', name: 'Marie Lecomte', iban: 'FR76 1027 8060 0001 2345 6789 012', initials: 'ML' },
  { id: '3', name: 'Papa', iban: 'FR76 2004 1010 0505 0013 00345', initials: 'P' },
  { id: '4', name: 'Pierre-Alain V.', iban: 'FR76 3000 3000 5000 0208 3579 071', initials: 'PA' },
  { id: '5', name: 'Sophie (moi)', iban: 'FR76 1791 5009 0083 7123 0000 073', initials: 'SM' },
];

function TransferNewScreen() {
  const { push, pop } = useNav();
  return (
    <Screen title="Nouveau virement" tab="transfers" onBack={pop}>
      <div style={{ marginBottom: 20 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
          background: C.surface, borderRadius: R.xl, border: `1px solid ${C.border}`,
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="8" cy="8" r="5.5" stroke={C.muted} strokeWidth="1.5"/>
            <path d="M13 13l3 3" stroke={C.muted} strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input placeholder="Nom ou IBAN du bénéficiaire" style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            fontSize: 15, color: C.fg, fontFamily: 'inherit',
          }}/>
        </div>
      </div>
      <SectionLabel>Bénéficiaires récents</SectionLabel>
      {CONTACTS.map(c => (
        <ListItem key={c.id}
          icon={<div style={{ fontSize: 15, fontWeight: 700, color: C.accent }}>{c.initials}</div>}
          label={c.name}
          sub={c.iban.slice(0, 22) + '…'}
          onPress={() => push('transfers/amount', { contact: c })}
        />
      ))}
      <Divider label="ou" />
      <Btn label="Saisir un IBAN manuellement" onPress={() => push('transfers/amount', { contact: null })} variant="secondary" />
    </Screen>
  );
}

function TransferAmountScreen() {
  const { push, pop, current } = useNav();
  const contact = current.params?.contact || CONTACTS[0];
  const [amount, setAmount] = useState('');
  const [ref, setRef] = useState('');
  return (
    <Screen title="Montant" onBack={pop}>
      <div style={{ textAlign: 'center', padding: '16px 0 32px' }}>
        <div style={{ fontSize: 14, color: C.muted, marginBottom: 4 }}>Vers</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 4 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: C.accent + '33', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: C.accent }}>
            {contact?.initials || 'N'}
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: C.fg }}>{contact?.name || 'Nouveau bénéficiaire'}</div>
        </div>
        <div style={{ fontSize: 12, color: C.muted }}>{contact?.iban || ''}</div>
      </div>

      {/* Big amount input */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4 }}>
          <input
            type="number" value={amount} onChange={e => setAmount(e.target.value)}
            placeholder="0"
            style={{
              background: 'transparent', border: 'none', outline: 'none',
              fontSize: 52, fontWeight: 800, color: amount ? C.fg : C.dim,
              textAlign: 'center', width: 200, fontFamily: 'inherit', letterSpacing: '-2px',
            }}
          />
          <span style={{ fontSize: 32, fontWeight: 700, color: C.muted }}>€</span>
        </div>
        <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>Solde dispo : 3 842,51 €</div>
      </div>

      <Input label="Libellé (facultatif)" value={ref} onChange={setRef} placeholder="ex : loyer juillet" />
      <div style={{ marginTop: 8 }}>
        <Btn label="Continuer" onPress={() => push('transfers/summary', { contact, amount, ref })} disabled={!amount || parseFloat(amount) <= 0} />
      </div>
    </Screen>
  );
}

function TransferSummaryScreen() {
  const { push, pop, current } = useNav();
  const { contact = CONTACTS[0], amount = '150', ref = 'Remboursement dîner' } = current.params || {};
  return (
    <Screen title="Récapitulatif" onBack={pop}>
      <div style={{ fontSize: 15, color: C.muted, marginBottom: 24 }}>Vérifiez les informations avant d'envoyer.</div>

      <Card style={{ marginBottom: 16 }}>
        {[
          { label: 'Bénéficiaire', value: contact?.name || 'Bénéficiaire' },
          { label: 'IBAN', value: contact?.iban?.slice(0, 18) + '…' || 'FR76 ****' },
          { label: 'Montant', value: `${amount} €`, bold: true },
          { label: 'Libellé', value: ref || '—' },
          { label: "Date d'exécution", value: "Aujourd'hui" },
          { label: 'Frais', value: 'Gratuit' },
        ].map(r => (
          <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.sep}` }}>
            <span style={{ fontSize: 14, color: C.muted }}>{r.label}</span>
            <span style={{ fontSize: 14, fontWeight: r.bold ? 700 : 500, color: r.bold ? C.fg : C.fg }}>{r.value}</span>
          </div>
        ))}
      </Card>

      <div style={{ padding: 14, borderRadius: R.lg, background: C.warning + '18', border: `1px solid ${C.warning}44`, marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: C.warning, lineHeight: 1.5 }}>
          ⚠️ Vérifiez que le RIB est correct. Les virements ne peuvent pas être annulés une fois envoyés.
        </div>
      </div>

      <Btn label={`Envoyer ${amount} €`} onPress={() => push('transfers/3ds', { amount, contact })} />
      <div style={{ marginTop: 12 }}>
        <Btn label="Annuler" onPress={pop} variant="ghost" />
      </div>
    </Screen>
  );
}

function TDSScreen() {
  const { push, pop, current } = useNav();
  const { amount = '150', contact } = current.params || {};
  const [otp, setOtp] = useState('');
  return (
    <Screen title="Vérification 3D Secure" onBack={pop}>
      <div style={{ textAlign: 'center', padding: '16px 0 32px' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: C.warning + '22', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M18 6l12 6v9c0 6-5.4 11.4-12 13.5C11.4 32.4 6 27 6 21V12l12-6z" stroke={C.warning} strokeWidth="1.5" fill={C.warning + '22'}/>
            <path d="M18 16v4M18 24h.01" stroke={C.warning} strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: C.fg, marginBottom: 8 }}>Confirmez votre virement</div>
        <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.5 }}>
          Un code de confirmation a été envoyé par SMS au <strong style={{ color: C.fg }}>+33 6 ** ** ** 42</strong>
        </div>
      </div>

      <div style={{ padding: 16, borderRadius: R.xl, background: C.surface, border: `1px solid ${C.border}`, marginBottom: 24, textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 4 }}>Montant à autoriser</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: C.fg }}>{amount} €</div>
        <div style={{ fontSize: 13, color: C.muted, marginTop: 4 }}>vers {contact?.name || 'Bénéficiaire'}</div>
      </div>

      <OTPInput value={otp} onChange={setOtp} />

      <Btn label="Confirmer" onPress={() => push('transfers/success', { amount, contact })} />
      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <span style={{ fontSize: 14, color: C.muted }}>Code expiré ? </span>
        <span style={{ fontSize: 14, color: C.accent, fontWeight: 600, cursor: 'pointer' }}>Renvoyer</span>
      </div>
    </Screen>
  );
}

function TransferSuccessScreen() {
  const { push, reset, current } = useNav();
  const { amount = '150', contact } = current.params || {};
  return (
    <Screen noStatusBar noPad>
      <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 28px' }}>
        <StatusBar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', background: C.success + '22', border: `2px solid ${C.success}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
              <path d="M9 22l9 9 17-18" stroke={C.success} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: C.fg, marginBottom: 8 }}>Virement envoyé !</div>
            <div style={{ fontSize: 48, fontWeight: 800, color: C.success, marginBottom: 8, letterSpacing: '-2px' }}>{amount} €</div>
            <div style={{ fontSize: 16, color: C.muted }}>à {contact?.name || 'votre bénéficiaire'}</div>
          </div>
        </div>
        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Btn label="Retour au tableau de bord" onPress={() => reset('dashboard')} />
          <Btn label="Faire un autre virement" onPress={() => reset('transfers/new')} variant="secondary" />
        </div>
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// CARDS
// ─────────────────────────────────────────────

function CardsScreen() {
  const { push, pop } = useNav();
  return (
    <Screen title="Ma carte" onBack={pop}>
      {/* Physical card visual */}
      <div style={{
        background: `linear-gradient(135deg, #1a2e1a 0%, #0d1f0d 100%)`,
        borderRadius: R['2xl'], padding: '28px 24px', marginBottom: 24, position: 'relative', overflow: 'hidden',
        border: `1px solid ${C.accent}33`,
      }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: '50%', background: C.accent + '18' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40 }}>
          <GreenGotLogo />
          <Chip label="Essentiel" color={C.accent} />
        </div>
        <div style={{ fontSize: 13, color: C.muted, letterSpacing: '0.1em', marginBottom: 4 }}>NUMÉRO DE CARTE</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: C.fg, letterSpacing: '0.15em', marginBottom: 24 }}>•••• •••• •••• 4821</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>TITULAIRE</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.fg }}>SOPHIE MARTIN</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>EXPIRE</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.fg }}>09/28</div>
          </div>
          <div style={{ width: 48, height: 32 }}>
            <svg viewBox="0 0 48 32" fill="none" style={{ width: '100%' }}>
              <circle cx="18" cy="16" r="14" fill={C.danger} fillOpacity="0.8"/>
              <circle cx="30" cy="16" r="14" fill={C.warning} fillOpacity="0.8"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Card actions */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
        {[
          { icon: '👁️', label: 'Voir le n°' },
          { icon: '❄️', label: 'Bloquer', onPress: () => push('cards/block') },
          { icon: '📱', label: 'Apple Pay' },
          { icon: '⚙️', label: 'Paramètres', onPress: () => push('cards/settings') },
        ].map(a => (
          <button key={a.label} onClick={a.onPress} style={{
            flex: 1, padding: '10px 4px', borderRadius: R.lg, background: C.surface,
            border: `1px solid ${C.border}`, cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
          }}>
            <span style={{ fontSize: 18 }}>{a.icon}</span>
            <span style={{ fontSize: 11, color: C.muted, fontWeight: 500 }}>{a.label}</span>
          </button>
        ))}
      </div>

      {/* Limits */}
      <SectionLabel>Plafonds</SectionLabel>
      {[
        { label: 'Paiement sans contact', used: 280, max: 500 },
        { label: 'Retrait mensuel', used: 120, max: 300 },
        { label: 'Paiement en ligne', used: 1200, max: 3000 },
      ].map(l => (
        <div key={l.label} style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 14, color: C.fg }}>{l.label}</span>
            <span style={{ fontSize: 13, color: C.muted }}>{l.used} / {l.max} €</span>
          </div>
          <div style={{ height: 6, borderRadius: R.full, background: C.surfTer, overflow: 'hidden' }}>
            <div style={{ width: `${(l.used / l.max) * 100}%`, height: '100%', background: C.accent, borderRadius: R.full }} />
          </div>
        </div>
      ))}

      <SectionLabel>Dernières transactions</SectionLabel>
      {TRANSACTIONS.slice(0, 3).map(tx => (
        <ListItem key={tx.id}
          icon={<span style={{ fontSize: 18 }}>{tx.cat}</span>}
          label={tx.merchant} sub={tx.date} value={`${tx.amount}€`}
          onPress={() => push('transactions/detail', { tx })}
        />
      ))}
    </Screen>
  );
}

function CardSettingsScreen() {
  const { pop, push } = useNav();
  const [online, setOnline] = useState(true);
  const [contactless, setContactless] = useState(true);
  const [foreign, setForeign] = useState(false);
  const Toggle = ({ value, onChange }) => (
    <div onClick={() => onChange(!value)} style={{
      width: 48, height: 28, borderRadius: R.full, cursor: 'pointer', transition: 'background 0.2s',
      background: value ? C.accent : C.surfTer, padding: '3px',
      display: 'flex', alignItems: 'center',
    }}>
      <div style={{ width: 22, height: 22, borderRadius: '50%', background: value ? C.accentFg : C.muted, transition: 'transform 0.2s', transform: value ? 'translateX(20px)' : 'none' }} />
    </div>
  );
  return (
    <Screen title="Paramètres carte" onBack={pop}>
      <SectionLabel>Options de paiement</SectionLabel>
      {[
        { label: 'Paiements en ligne', sub: 'E-commerce et abonnements', val: online, set: setOnline },
        { label: 'Sans contact', sub: 'Apple Pay, Google Pay, tap', val: contactless, set: setContactless },
        { label: "Paiements à l'étranger", sub: 'Hors zone euro', val: foreign, set: setForeign },
      ].map(s => (
        <div key={s.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: `1px solid ${C.sep}` }}>
          <div>
            <div style={{ fontSize: 15, color: C.fg, fontWeight: 500 }}>{s.label}</div>
            <div style={{ fontSize: 13, color: C.muted }}>{s.sub}</div>
          </div>
          <Toggle value={s.val} onChange={s.set} />
        </div>
      ))}
      <div style={{ marginTop: 24 }}>
        <Btn label="Signaler la carte perdue/volée" onPress={() => push('cards/block')} variant="danger" />
      </div>
    </Screen>
  );
}

function CardBlockScreen() {
  const { pop, reset } = useNav();
  return (
    <Screen title="Bloquer la carte" onBack={pop}>
      <div style={{ textAlign: 'center', padding: '32px 0' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: C.danger + '22', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 36 }}>❄️</span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.fg, marginBottom: 12 }}>Bloquer la carte</div>
        <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.6 }}>
          Votre carte sera immédiatement bloquée. Aucun paiement ne sera accepté. Vous pouvez la débloquer à tout moment.
        </div>
      </div>
      <Btn label="Bloquer maintenant" onPress={() => reset('dashboard')} variant="danger" />
      <div style={{ marginTop: 12 }}>
        <Btn label="Annuler" onPress={pop} variant="ghost" />
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// TRANSACTIONS
// ─────────────────────────────────────────────

function TransactionsScreen() {
  const { push, pop } = useNav();
  const [filter, setFilter] = useState('all');
  const filters = [
    { key: 'all', label: 'Tous' },
    { key: 'in', label: 'Entrants' },
    { key: 'out', label: 'Sortants' },
    { key: 'card', label: 'Carte' },
  ];
  const filtered = filter === 'all' ? TRANSACTIONS : TRANSACTIONS.filter(t => t.type === filter);
  return (
    <Screen title="Transactions" onBack={pop}>
      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
        {filters.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding: '7px 14px', borderRadius: R.full, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500, fontSize: 13, whiteSpace: 'nowrap',
            background: filter === f.key ? C.accent : C.surface,
            color: filter === f.key ? C.accentFg : C.muted,
          }}>{f.label}</button>
        ))}
      </div>

      {/* Summary */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>Entrants</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.success }}>+2 990€</div>
          </div>
          <div style={{ width: 1, background: C.sep }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>Sortants</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: C.fg }}>-215,79€</div>
          </div>
        </div>
      </Card>

      {filtered.map(tx => (
        <div key={tx.id} onClick={() => push('transactions/detail', { tx })} style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px solid ${C.sep}`, cursor: 'pointer',
        }}>
          <div style={{ width: 44, height: 44, borderRadius: R.md, background: C.surfSec, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
            {tx.cat}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 500, color: C.fg }}>{tx.merchant}</div>
            <div style={{ fontSize: 12, color: C.muted }}>{tx.date}</div>
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, color: tx.type === 'in' ? C.success : C.fg }}>{tx.amount}€</div>
        </div>
      ))}
    </Screen>
  );
}

function TransactionDetailScreen() {
  const { pop, current } = useNav();
  const tx = current.params?.tx || TRANSACTIONS[0];
  return (
    <Screen title="Détail" onBack={pop}>
      <div style={{ textAlign: 'center', padding: '24px 0 32px' }}>
        <div style={{ width: 64, height: 64, borderRadius: R.xl, background: C.surfSec, margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
          {tx.cat}
        </div>
        <div style={{ fontSize: 15, color: C.muted, marginBottom: 8 }}>{tx.merchant}</div>
        <Amount value={tx.amount.replace('-', '').replace('+', '')} size="2xl" positive={tx.type === 'in' ? true : false} />
        <div style={{ fontSize: 14, color: C.muted, marginTop: 8 }}>{tx.date}</div>
      </div>

      <Card style={{ marginBottom: 20 }}>
        {[
          { label: 'Statut', value: 'Débité', color: C.success },
          { label: 'Compte', value: 'Compte courant' },
          { label: 'Catégorie', value: 'Alimentation' },
          { label: 'Référence', value: 'TXN-20240612-0482' },
          { label: 'Cashback', value: tx.type === 'out' ? '+0,42 €' : '—', color: C.accent },
        ].map(r => (
          <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.sep}` }}>
            <span style={{ fontSize: 14, color: C.muted }}>{r.label}</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: r.color || C.fg }}>{r.value}</span>
          </div>
        ))}
      </Card>

      <div style={{ display: 'flex', gap: 10 }}>
        <Btn label="Signaler un problème" onPress={() => {}} variant="secondary" />
        <Btn label="Exporter" onPress={() => {}} variant="secondary" />
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// INVEST
// ─────────────────────────────────────────────

function InvestScreen() {
  const { push } = useNav();
  return (
    <Screen tab="invest" title="Investissements" onBack={null}>
      <Card style={{ marginBottom: 20, background: `linear-gradient(135deg, #1a2a4a 0%, #0d1a33 100%)`, border: `1px solid #2a3f6a` }}>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 4 }}>Portefeuille total</div>
        <Amount value="12 480,22" size="2xl" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <span style={{ fontSize: 13, color: C.success, fontWeight: 600 }}>↑ +342,50 € (+2,83%)</span>
          <span style={{ fontSize: 12, color: C.muted }}>ce mois</span>
        </div>
      </Card>

      {[
        { label: 'Assurance-vie (ASV)', sub: 'Profil équilibré · Portefeuille vert', value: '8 240,00 €', perf: '+1,8%', color: '#4a90e2' },
        { label: 'Plan Épargne Retraite', sub: 'PER individuel · 100% ESG', value: '4 240,22 €', perf: '+4,2%', color: C.accent },
      ].map(p => (
        <div key={p.label} onClick={() => push('invest/detail')} style={{ cursor: 'pointer' }}>
          <Card style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.fg, marginBottom: 4 }}>{p.label}</div>
                <div style={{ fontSize: 13, color: C.muted }}>{p.sub}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.fg }}>{p.value}</div>
                <div style={{ fontSize: 13, color: C.success }}>{p.perf}</div>
              </div>
            </div>
            <div style={{ height: 4, borderRadius: R.full, background: C.surfTer, marginTop: 16, overflow: 'hidden' }}>
              <div style={{ width: '60%', height: '100%', background: p.color, borderRadius: R.full }} />
            </div>
          </Card>
        </div>
      ))}

      <div style={{ marginTop: 8 }}>
        <Btn label="Ouvrir un nouveau placement" onPress={() => push('invest/onboarding')} variant="secondary" />
      </div>
    </Screen>
  );
}

function InvestDetailScreen() {
  const { pop } = useNav();
  return (
    <Screen title="Assurance-vie" onBack={pop}>
      <div style={{ padding: '8px 0 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 4 }}>Valeur de rachat</div>
        <Amount value="8 240,00" size="2xl" />
        <Chip label="+1,8% ce mois" color={C.success} />
      </div>
      {['Profil de risque', 'Performance 1 an', 'Frais de gestion', 'Horizon recommandé'].map((l, i) => (
        <ListItem key={l} label={l} value={['Équilibré', '+12,4%', '0,75%/an', '8 ans'][i]} />
      ))}
      <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
        <Btn label="Verser" onPress={() => {}} />
        <Btn label="Racheter" onPress={() => {}} variant="secondary" />
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// IMPACT
// ─────────────────────────────────────────────

function ImpactScreen() {
  const { push } = useNav();
  return (
    <Screen tab="impact" title="Impact" onBack={null}>
      <Card style={{ background: C.accent + '18', border: `1px solid ${C.accent}44`, marginBottom: 20 }}>
        <div style={{ fontSize: 13, color: C.accent, fontWeight: 600, marginBottom: 12 }}>🌍 Votre bilan Green-Got</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          {[{ val: '142', label: 'arbres', icon: '🌳' }, { val: '580', label: 'kg CO₂', icon: '💨' }, { val: '12', label: 'projets', icon: '🌱' }].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 12, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: C.fg }}>{s.val}</div>
              <div style={{ fontSize: 12, color: C.muted }}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>

      <SectionLabel>Projets financés</SectionLabel>
      {[
        { name: 'Reforestation Sénégal', type: 'Forêt', progress: 72, raised: '12 400 €', icon: '🌳' },
        { name: 'Panneaux solaires Mali', type: 'Énergie', progress: 45, raised: '8 200 €', icon: '☀️' },
        { name: 'Agriculture régénérative', type: 'Agriculture', progress: 88, raised: '22 000 €', icon: '🌾' },
      ].map(p => (
        <div key={p.name} onClick={() => push('impact/project', { project: p })} style={{ cursor: 'pointer' }}>
          <Card style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', gap: 14 }}>
              <div style={{ fontSize: 28 }}>{p.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: C.fg }}>{p.name}</div>
                  <Chip label={p.type} color={C.accent} />
                </div>
                <div style={{ fontSize: 13, color: C.muted, marginBottom: 8 }}>Collecté : {p.raised}</div>
                <div style={{ height: 6, borderRadius: R.full, background: C.surfTer, overflow: 'hidden' }}>
                  <div style={{ width: `${p.progress}%`, height: '100%', background: C.accent, borderRadius: R.full }} />
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>{p.progress}% financé</div>
              </div>
            </div>
          </Card>
        </div>
      ))}
    </Screen>
  );
}

function ImpactProjectScreen() {
  const { pop, current } = useNav();
  const project = current.params?.project || { name: 'Reforestation Sénégal', type: 'Forêt', progress: 72, raised: '12 400 €', icon: '🌳' };
  return (
    <Screen title={project.name} onBack={pop}>
      <div style={{ textAlign: 'center', padding: '24px 0' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>{project.icon}</div>
        <Chip label={project.type} color={C.accent} />
      </div>
      <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.7, marginBottom: 24 }}>
        Ce projet vise à replanter 50 000 arbres dans la région du Sahel au Sénégal, contribuant à la lutte contre la désertification et au développement local.
      </div>
      <Card style={{ marginBottom: 20 }}>
        {[
          { label: 'Collecté', value: project.raised },
          { label: 'Objectif', value: '20 000 €' },
          { label: 'Progression', value: `${project.progress}%` },
          { label: 'Arbres plantés', value: '36 000' },
          { label: 'Votre contribution', value: '24,80 €' },
        ].map(r => (
          <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${C.sep}` }}>
            <span style={{ fontSize: 14, color: C.muted }}>{r.label}</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.fg }}>{r.value}</span>
          </div>
        ))}
      </Card>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// ACCOUNT
// ─────────────────────────────────────────────

function AccountScreen() {
  const { push } = useNav();
  return (
    <Screen tab="more" title="Mon compte" onBack={null}>
      {/* Profile header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '8px 0 24px' }}>
        <div style={{ width: 60, height: 60, borderRadius: '50%', background: C.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: C.accentFg }}>SM</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, color: C.fg }}>Sophie Martin</div>
          <div style={{ fontSize: 14, color: C.muted }}>Compte Essentiel</div>
        </div>
        <Chip label="✓ Vérifié" color={C.success} />
      </div>

      <SectionLabel>Mon espace</SectionLabel>
      {[
        { icon: '🪪', label: 'Profil & identité', onPress: () => push('account/profile') },
        { icon: '💳', label: 'Mes cartes', onPress: () => push('cards') },
        { icon: '📊', label: 'Mes transactions', onPress: () => push('transactions') },
        { icon: '🤝', label: 'Parrainage', sub: 'Invitez vos amis, gagnez 10€', onPress: () => push('sponsorship') },
      ].map(i => <ListItem key={i.label} {...i} />)}

      <SectionLabel>Paramètres</SectionLabel>
      {[
        { icon: '🔐', label: 'Sécurité & appareils', onPress: () => push('account/security') },
        { icon: '🔔', label: 'Notifications', onPress: () => {} },
        { icon: '🌍', label: 'Langue & région', onPress: () => {} },
      ].map(i => <ListItem key={i.label} {...i} />)}

      <SectionLabel>Légal & aide</SectionLabel>
      {[
        { icon: '📄', label: 'Documents & contrats', onPress: () => {} },
        { icon: '❓', label: 'Aide & support', onPress: () => {} },
        { icon: '🚪', label: 'Fermer mon compte', onPress: () => push('churn') },
      ].map(i => <ListItem key={i.label} {...i} />)}

      <div style={{ marginTop: 24, marginBottom: 8 }}>
        <Btn label="Se déconnecter" onPress={() => push('login')} variant="secondary" />
      </div>
    </Screen>
  );
}

function AccountProfileScreen() {
  const { pop } = useNav();
  return (
    <Screen title="Profil & identité" onBack={pop}>
      <div style={{ textAlign: 'center', padding: '16px 0 32px' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: C.accent, margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 800, color: C.accentFg }}>SM</div>
        <div style={{ fontSize: 16, color: C.muted, cursor: 'pointer', color: C.accent }}>Modifier la photo</div>
      </div>
      {[
        { label: 'Prénom', value: 'Sophie' },
        { label: 'Nom', value: 'Martin' },
        { label: 'Email', value: 'sophie.martin@gmail.com' },
        { label: 'Téléphone', value: '+33 6 ** ** ** 42' },
        { label: 'Date de naissance', value: '12/03/1991' },
        { label: 'Adresse', value: '14 rue des Lilas, 75011 Paris' },
      ].map(f => (
        <div key={f.label} style={{ padding: '14px 0', borderBottom: `1px solid ${C.sep}` }}>
          <div style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>{f.label}</div>
          <div style={{ fontSize: 15, color: C.fg }}>{f.value}</div>
        </div>
      ))}
      <div style={{ marginTop: 24 }}>
        <Btn label="Modifier mes informations" onPress={() => {}} variant="secondary" />
      </div>
    </Screen>
  );
}

function SecurityScreen() {
  const { pop } = useNav();
  return (
    <Screen title="Sécurité" onBack={pop}>
      <SectionLabel>Authentification</SectionLabel>
      {[
        { icon: '🔐', label: 'Face ID', sub: 'Actif · iPhone 15', right: <Chip label="Actif" color={C.success} /> },
        { icon: '📱', label: 'Appareils de confiance', sub: '2 appareils enregistrés' },
        { icon: '🔑', label: 'Changer de mot de passe', onPress: () => {} },
      ].map(i => <ListItem key={i.label} {...i} />)}

      <SectionLabel>Alertes</SectionLabel>
      {[
        { icon: '🚨', label: 'Alertes fraude', sub: 'Notifications instantanées', right: <Chip label="Actif" color={C.success} /> },
        { icon: "📍", label: "Paiements à l'étranger", sub: "Validation requise" },
      ].map(i => <ListItem key={i.label} {...i} />)}
    </Screen>
  );
}

function SponsorshipScreen() {
  const { pop } = useNav();
  return (
    <Screen title="Parrainage" onBack={pop}>
      <div style={{ textAlign: 'center', padding: '24px 0 32px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🤝</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.fg, marginBottom: 8 }}>Invitez vos amis</div>
        <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.6 }}>
          Partagez votre code et gagnez <strong style={{ color: C.accent }}>10€</strong> pour chaque ami qui ouvre un compte Essentiel ou Premium.
        </div>
      </div>

      <Card style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: C.muted, marginBottom: 8 }}>Votre code parrainage</div>
        <div style={{ fontSize: 28, fontWeight: 800, color: C.accent, letterSpacing: '0.1em', marginBottom: 12 }}>SOPHIE10</div>
        <Btn label="Copier le code" onPress={() => {}} size="sm" />
      </Card>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <Btn label="Partager par message" onPress={() => {}} variant="secondary" />
        <Btn label="Partager le lien" onPress={() => {}} variant="secondary" />
      </div>

      <SectionLabel>Vos filleuls (3)</SectionLabel>
      {['Thomas D.', 'Camille R.', 'Alex M.'].map((n, i) => (
        <ListItem key={n} icon="👤" label={n} value="+10 €" sub={i === 0 ? 'En attente' : 'Validé'} />
      ))}
    </Screen>
  );
}

// ─────────────────────────────────────────────
// MIGRATION
// ─────────────────────────────────────────────

function MigrationEntryScreen() {
  const { push } = useNav();
  return (
    <Screen noStatusBar noPad>
      <div style={{ position: 'absolute', inset: 0, background: C.bg, display: 'flex', flexDirection: 'column', padding: '0 24px 40px' }}>
        <StatusBar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
          <div style={{ padding: 20, background: C.accent + '18', borderRadius: R['2xl'], border: `1px solid ${C.accent}44` }}>
            <div style={{ fontSize: 13, color: C.accent, fontWeight: 600, marginBottom: 4 }}>Mise à jour importante</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.fg, marginBottom: 8 }}>Green-Got se réinvente !</div>
            <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.5 }}>
              Nous avons migré votre compte vers notre nouvelle application. Connectez-vous pour découvrir votre nouveau tableau de bord.
            </div>
          </div>

          <div style={{ fontSize: 26, fontWeight: 800, color: C.fg, lineHeight: 1.2 }}>
            Bienvenue sur la nouvelle app Green-Got 🌱
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { icon: '✅', text: 'Vos prélèvements automatiques ont été transférés' },
              { icon: '✅', text: 'Vos bénéficiaires sont disponibles' },
              { icon: '✅', text: "13 mois d'historique rapatrié" },
            ].map(s => (
              <div key={s.text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span>{s.icon}</span>
                <span style={{ fontSize: 14, color: C.fg, lineHeight: 1.5 }}>{s.text}</span>
              </div>
            ))}
          </div>
        </div>
        <Btn label="Accéder à mon nouveau compte" onPress={() => push('biometric')} />
        <div style={{ marginTop: 12 }}>
          <Btn label="En savoir plus sur la migration" onPress={() => push('migration/steps')} variant="ghost" />
        </div>
      </div>
    </Screen>
  );
}

function MigrationStepsScreen() {
  const { push, pop } = useNav();
  const steps = [
    { phase: '1', label: 'Notification', status: 'done', desc: 'Vous avez été informé de la migration' },
    { phase: '2', label: 'Préparation', status: 'done', desc: 'Vos données ont été préparées pour le transfert' },
    { phase: '3', label: 'Migration des données', status: 'done', desc: 'Bénéficiaires, prélèvements, historique migrés' },
    { phase: '4', label: 'Activation nouvelle app', status: 'current', desc: 'Créez votre accès biométrique' },
    { phase: '5', label: 'Transfert des flux', status: 'pending', desc: 'Vos créanciers reçoivent vos nouvelles coordonnées' },
    { phase: '6', label: 'Migration complète', status: 'pending', desc: 'Votre ancienne app est désactivée' },
  ];
  return (
    <Screen title="Votre migration" onBack={pop}>
      <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.5, marginBottom: 24 }}>
        Conformément à l'Art. L312-1-7 CMF (mobilité bancaire), voici l'avancement de votre migration.
      </div>
      {steps.map((s, i) => (
        <div key={s.phase} style={{ display: 'flex', gap: 14, marginBottom: 20 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
              background: s.status === 'done' ? C.success : s.status === 'current' ? C.accent : C.surfTer,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, fontWeight: 700,
              color: s.status === 'done' ? '#fff' : s.status === 'current' ? C.accentFg : C.muted,
            }}>
              {s.status === 'done' ? '✓' : s.phase}
            </div>
            {i < steps.length - 1 && <div style={{ width: 2, flex: 1, background: s.status === 'done' ? C.success : C.sep, margin: '4px 0' }} />}
          </div>
          <div style={{ flex: 1, paddingTop: 6 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.fg }}>{s.label}</div>
              {s.status === 'current' && <Chip label="En cours" color={C.accent} />}
            </div>
            <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.5 }}>{s.desc}</div>
          </div>
        </div>
      ))}
      <div style={{ marginTop: 8 }}>
        <Btn label="Créer mon accès biométrique" onPress={() => push('biometric')} />
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// CHURN
// ─────────────────────────────────────────────

function ChurnScreen() {
  const { pop, push } = useNav();
  return (
    <Screen title="Fermer mon compte" onBack={pop}>
      <div style={{ textAlign: 'center', padding: '24px 0 32px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>😔</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.fg, marginBottom: 8 }}>Vous souhaitez partir ?</div>
        <div style={{ fontSize: 15, color: C.muted, lineHeight: 1.6 }}>
          Avant de fermer votre compte, voici ce que vous perdrez.
        </div>
      </div>

      {[
        { icon: '🌱', label: '142 arbres plantés grâce à vous' },
        { icon: '💸', label: 'Cashback de 24,80 € accumulé' },
        { icon: '📊', label: "3 ans d'historique financier" },
        { icon: '🤝', label: '3 filleuls et 30 € de parrainage' },
      ].map(b => (
        <Card key={b.label} style={{ marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontSize: 24 }}>{b.icon}</span>
            <span style={{ fontSize: 14, color: C.fg, fontWeight: 500 }}>{b.label}</span>
          </div>
        </Card>
      ))}

      <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Btn label="Garder mon compte" onPress={pop} />
        <Btn label="Passer à l'offre Free" onPress={() => push('dashboard')} variant="secondary" />
        <Btn label="Confirmer la clôture" onPress={() => push('login')} variant="danger" />
      </div>
    </Screen>
  );
}

// ─────────────────────────────────────────────
// ROUTE MAP
// ─────────────────────────────────────────────

const ROUTES = {
  'login':                    LoginScreen,
  'biometric':                BiometricScreen,
  'onboarding/welcome':       WelcomeScreen,
  'onboarding/email':         EmailScreen,
  'onboarding/otp':           OTPScreen,
  'onboarding/password':      PasswordScreen,
  'onboarding/biometric-setup': BiometricSetupScreen,
  'onboarding/kyc-intro':     KYCIntroScreen,
  'onboarding/kyc-document':  KYCDocumentScreen,
  'onboarding/offers':        OffersScreen,
  'onboarding/success':       OnboardingSuccessScreen,
  'dashboard':                DashboardScreen,
  'transfers/new':            TransferNewScreen,
  'transfers/amount':         TransferAmountScreen,
  'transfers/summary':        TransferSummaryScreen,
  'transfers/3ds':            TDSScreen,
  'transfers/success':        TransferSuccessScreen,
  'cards':                    CardsScreen,
  'cards/settings':           CardSettingsScreen,
  'cards/block':              CardBlockScreen,
  'transactions':             TransactionsScreen,
  'transactions/detail':      TransactionDetailScreen,
  'invest':                   InvestScreen,
  'invest/detail':            InvestDetailScreen,
  'invest/onboarding':        OffersScreen,
  'impact':                   ImpactScreen,
  'impact/project':           ImpactProjectScreen,
  'account':                  AccountScreen,
  'account/profile':          AccountProfileScreen,
  'account/security':         SecurityScreen,
  'sponsorship':              SponsorshipScreen,
  'churn':                    ChurnScreen,
  'migration/entry':          MigrationEntryScreen,
  'migration/steps':          MigrationStepsScreen,
};

// ─────────────────────────────────────────────
// PHONE SHELL + ROOT
// ─────────────────────────────────────────────

function AppContent() {
  const { current } = useNav();
  const ScreenComponent = ROUTES[current.route] || LoginScreen;
  return (
    <div style={{ position: 'relative', width: 390, height: 844, overflow: 'hidden', borderRadius: 40 }}>
      <ScreenComponent />
    </div>
  );
}

export default function App() {
  const isMobile = window.innerWidth <= 430;
  return (
    <NavProvider>
      <div style={{
        minHeight: '100vh', background: '#000',
        display: 'flex', alignItems: isMobile ? 'flex-start' : 'center', justifyContent: 'center',
        padding: isMobile ? 0 : '20px',
      }}>
        {!isMobile && (
          <div style={{ position: 'fixed', top: 20, left: '50%', transform: 'translateX(-50%)', zIndex: 9999, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 13, color: '#555', fontFamily: 'Inter, sans-serif' }}>Green-Got App V2 — Prototype</div>
          </div>
        )}
        <div style={{
          position: 'relative',
          boxShadow: isMobile ? 'none' : '0 0 0 10px #1a1a1a, 0 0 0 12px #333, 0 40px 80px rgba(0,0,0,0.8)',
          borderRadius: isMobile ? 0 : 44,
          width: isMobile ? '100%' : 390,
          height: isMobile ? '100svh' : 844,
          overflow: 'hidden',
        }}>
          {!isMobile && (
            <>
              <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', width: 120, height: 30, background: '#1a1a1a', borderRadius: 20, zIndex: 9999 }} />
              <div style={{ position: 'absolute', bottom: 6, left: '50%', transform: 'translateX(-50%)', width: 130, height: 5, background: '#333', borderRadius: 10, zIndex: 9999 }} />
            </>
          )}
          <AppContent />
        </div>
      </div>
    </NavProvider>
  );
}
