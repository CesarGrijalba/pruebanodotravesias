// Main App — landing portal for the community mesh node "Travesías"

const { useState, useEffect, useRef } = React;

// =============================================================================
// TWEAK DEFAULTS — persisted via EDITMODE block
// =============================================================================
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "density": "spacious",
  "nodeName": "TRAVESÍAS"
}/*EDITMODE-END*/;

const THEMES = {
  travesias: {
    name: 'Travesías',
    '--bg':           '#F3F8F3',
    '--paper':        '#FFFFFF',
    '--ink':          '#18251F',
    '--ink-soft':     'color-mix(in srgb, #18251F 72%, transparent)',
    '--ink-faint':    'color-mix(in srgb, #18251F 48%, transparent)',
    '--line':         'color-mix(in srgb, #284F3D 22%, transparent)',
    '--forest':       '#168A4B',
    '--forest-deep':  '#0B6F37',
    '--terracotta':   '#4B3C96',
    '--olive':        '#2BA66B',
    '--alert':        '#4B3C96',
    '--card':         '#FFFFFF',
    '--clay-border':  '#4B3C96',
  },
  claro: {
    name: 'Claro',
    '--bg':           '#F5F5F5',
    '--paper':        '#FFFFFF',
    '--ink':          '#333333',
    '--ink-soft':     'color-mix(in srgb, #333333 70%, transparent)',
    '--ink-faint':    'color-mix(in srgb, #333333 45%, transparent)',
    '--line':         'color-mix(in srgb, #333333 20%, transparent)',
    '--forest':       '#34AF72',
    '--forest-deep':  '#208251',
    '--terracotta':   '#208251',
    '--olive':        '#34AF72',
    '--alert':        'oklch(53% 0.180 38)',
    '--card':         '#FFFFFF',
    '--clay-border':  '#333333',
  },
  kraft: {
    name: 'Kraft',
    '--bg':           'oklch(91% 0.042 72)',
    '--paper':        'oklch(96% 0.028 72)',
    '--ink':          'oklch(22% 0.040 55)',
    '--ink-soft':     'oklch(42% 0.038 58)',
    '--ink-faint':    'oklch(60% 0.030 62)',
    '--line':         'oklch(80% 0.038 72)',
    '--forest':       'oklch(42% 0.100 142)',
    '--forest-deep':  'oklch(30% 0.075 142)',
    '--terracotta':   'oklch(56% 0.180 44)',
    '--olive':        'oklch(63% 0.090 112)',
    '--alert':        'oklch(52% 0.195 34)',
    '--card':         'oklch(97% 0.022 72)',
    '--clay-border':  'oklch(73% 0.065 66)',
  },
  tinta: {
    name: 'Tinta (oscuro)',
    '--bg':           'oklch(18% 0.018 140)',
    '--paper':        'oklch(22% 0.020 140)',
    '--ink':          'oklch(94% 0.012 85)',
    '--ink-soft':     'oklch(78% 0.015 85)',
    '--ink-faint':    'oklch(55% 0.015 85)',
    '--line':         'oklch(30% 0.022 140)',
    '--forest':       'oklch(72% 0.120 140)',
    '--forest-deep':  'oklch(82% 0.100 140)',
    '--terracotta':   'oklch(72% 0.145 50)',
    '--olive':        'oklch(74% 0.075 118)',
    '--alert':        'oklch(72% 0.185 36)',
    '--card':         'oklch(24% 0.020 140)',
    '--clay-border':  'oklch(11% 0.010 140)',
  },
};

function applyTheme(themeKey) {
  const theme = THEMES[themeKey] || THEMES.travesias;
  const root = document.documentElement;
  Object.entries(theme).forEach(([k, v]) => {
    if (k.startsWith('--')) root.style.setProperty(k, v);
  });
}

function getColombiaHour(date = new Date()) {
  try {
    const hourPart = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Bogota',
      hour: 'numeric',
      hour12: false,
    }).formatToParts(date).find((part) => part.type === 'hour');
    const hour = Number(hourPart?.value ?? date.getHours());
    return hour === 24 ? 0 : hour;
  } catch (error) {
    return date.getHours();
  }
}

function getColombiaTimeLabel(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('es-CO', {
      timeZone: 'America/Bogota',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date).replace(/^24:/, '00:');
  } catch (error) {
    return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: false });
  }
}

function getAutoThemeByColombiaTime(date = new Date()) {
  const hour = getColombiaHour(date);
  return hour >= 6 && hour < 18 ? 'travesias' : 'tinta';
}

const THEME_ORDER = ['travesias', 'claro', 'kraft', 'tinta'];

const THEME_MODE_KEY = 'nodo-travesias-theme-mode';
const MANUAL_THEME_KEY = 'nodo-travesias-manual-theme';

function readStoredValue(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    // En navegadores con almacenamiento bloqueado, la app sigue funcionando en memoria.
  }
}

function getStoredThemeMode() {
  return readStoredValue(THEME_MODE_KEY, 'auto') === 'manual' ? 'manual' : 'auto';
}

function getStoredManualTheme() {
  const stored = readStoredValue(MANUAL_THEME_KEY, 'travesias');
  return THEME_ORDER.includes(stored) ? stored : 'travesias';
}

function resolveAssetPath(pathFromRoot) {
  const cleanPath = String(pathFromRoot || '').replace(/^\.\//, '');
  const prefix = window.location.pathname.includes('/public/') ? '../' : './';
  return `${prefix}${cleanPath}`;
}

// =============================================================================
// Sub-components
// =============================================================================

const ThemeSwitcher = ({ currentTheme, onSwitch }) => {
  const nextIdx = (THEME_ORDER.indexOf(currentTheme) + 1) % THEME_ORDER.length;
  const nextTheme = THEMES[THEME_ORDER[nextIdx]];
  const isDark = currentTheme === 'tinta';

  return (
    <button
      className="theme-switcher"
      data-dark={isDark ? '1' : '0'}
      onClick={onSwitch}
      title={`Cambiar a paleta: ${nextTheme.name}`}
      aria-label={`Paleta actual: ${THEMES[currentTheme].name}. Cambiar a ${nextTheme.name}`}
    >
      <span className="theme-switcher-swatches">
        {THEME_ORDER.map((key) => (
          <span
            key={key}
            className="theme-switcher-dot"
            data-active={key === currentTheme ? '1' : '0'}
            style={{ background: THEMES[key]['--terracotta'] }}
          />
        ))}
      </span>
      <span className="theme-switcher-label mono">
        {THEMES[currentTheme].name.toUpperCase()}
      </span>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
           style={{ flexShrink: 0, opacity: 0.7 }}>
        <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.4"
              strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
};

const Ticker = ({ items }) => {
  const doubled = [...items, ...items];
  return (
    <div className="ticker">
      <div className="ticker-label mono">EN VIVO</div>
      <div className="ticker-track">
        <div className="ticker-inner">
          {doubled.map((t, i) => (
            <span key={i} className="ticker-item mono">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatusStrip = ({ nodeName }) => {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  const hh = time.getHours().toString().padStart(2, '0');
  const mm = time.getMinutes().toString().padStart(2, '0');

  return (
    <div className="status-strip mono">
      <div className="status-item">
        <span className="dot dot-on" /> NODO <b>{nodeName}</b>
      </div>
      <div className="status-sep">·</div>
      <div className="status-item"><span className="dot dot-on" /> 43 VECINOS CONECTADOS</div>
      <div className="status-sep">·</div>
      <div className="status-item">SEÑAL FUERTE · 2.4 GHz</div>
      <div className="status-sep">·</div>
      <div className="status-item">{hh}:{mm} COL</div>
      <div className="status-sep">·</div>
      <div className="status-item">SINC. hace 12 min</div>
    </div>
  );
};

const Masthead = ({ nodeName }) => (
  <header className="masthead">
    <div className="masthead-top">
      <div className="mono kicker">RED COMUNITARIA · AMAZONÍA</div>
      <div className="mono kicker right">AÑO III · ED. 84</div>
    </div>
    <div className="masthead-title">
      <img
    src="./public/logos/nodo-travesias.png"
    alt="Logo Nodo Travesías"
    width="140"
    height="100"
    className="masthead-logo"
  />
      <div className="masthead-text">
        <h1 className="wordmark">Red comunitaria Unimazonia: <em>{nodeName}</em></h1>
        <div className="wordmark-sub">Una red que hicimos entre vecinos.</div>
      </div>
      <div className="masthead-meta mono">
        <div>Lat. 01° 36′ N</div>
        <div>Long. 75° 36′ O</div>
        <div>Alt. 240 m</div>
      </div>
    </div>
    <div className="masthead-rule" />
  </header>
);

const ServiceCard = ({ service, onOpen, density }) => {
  const big = density === 'spacious';
  return (
    <button className={`card ${big ? 'card-big' : 'card-compact'}`} onClick={() => onOpen(service)}>
      <div className="card-head">
        <div className="card-glyph card-thumbnail">
          <img
            className="service-thumbnail"
            src={resolveAssetPath('public/logos/nodo-travesias.png')}
            alt={`Miniatura Nodo Travesías para ${service.name}`}
            loading="lazy"
          />
        </div>
        <div className="mono card-cat">{service.category}</div>
      </div>
      <div className="card-body">
        <div className="card-name">{service.name}</div>
        <div className="card-tagline">{service.tagline}</div>
      </div>
      <div className="card-foot">
        <div className="mono card-size">{service.size}</div>
        <div className="card-signals">
          {service.offline && <span className="chip chip-offline mono">OFFLINE</span>}
          {service.live && <span className="chip chip-live mono"><span className="pulse"/>EN VIVO</span>}
        </div>
      </div>
      <div className="card-hover mono">
        ABRIR <span className="arrow">→</span>
      </div>
    </button>
  );
};

const AlertsBanner = ({ alerts }) => {
  const urgent = alerts.highlights[0];
  return (
    <div className="alerts-banner">
      <div className="alerts-mark">
        <Glyph name="bell" size={40} color="var(--alert)" accent="var(--alert)" />
      </div>
      <div className="alerts-body">
        <div className="mono alerts-kicker">
          <span className="pulse-big"/> ALERTA ACTIVA · {urgent.when}
        </div>
        <div className="alerts-title">{urgent.label}</div>
        <div className="alerts-meta">{urgent.by} — reportado por un vecino vía radio comunitaria</div>
      </div>
      <button className="btn btn-alert">Ver todas las alertas</button>
    </div>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="footer-col">
      <div className="mono footer-label">CÓMO CONECTARSE</div>
      <ol className="footer-list">
        <li>Busca la red Wi-Fi <b>nodo-travesias</b></li>
        <li>Sin clave — abre cualquier navegador</li>
        <li>Te redirige a esta página</li>
      </ol>
    </div>
    <div className="footer-col">
      <div className="mono footer-label">EL NODO FUNCIONA</div>
      <div className="footer-tech mono">
        <div>· 1 antena direccional 5 GHz</div>
        <div>· 2 puntos de acceso 2.4 GHz</div>
        <div>· 1 servidor reciclado · 64 GB</div>
        <div>· Panel solar 80 W · 1 batería</div>
      </div>
    </div>
    <div className="footer-col">
      <div className="mono footer-label">MANTENIMIENTO</div>
      <div className="footer-body">
        La red la cuida la <b>Junta del Nodo</b>, elegida cada año en asamblea. Escribe a la Caseta si algo falla.
      </div>
    </div>
    <div className="footer-col">
      <div className="mono footer-label">LICENCIA</div>
      <div className="footer-body">
        Abierta y libre. Cualquier comunidad puede copiar este nodo. Los contenidos son <b>CC BY-SA</b>.
      </div>
    </div>
    <div className="footer-rule" />
    <div className="footer-mini mono">
      NODO TRAVESÍAS · RED COMUNITARIA · PROYECTO SIN ÁNIMO DE LUCRO · HECHO ENTRE VECINOS · 2026
    </div>
  </footer>
);

const PartnersSection = () => (
  <section className="partners-section" aria-label="Aliados institucionales">
    <div className="mono partners-kicker">ALIADOS DEL NODO</div>
    <div className="partners-grid">
      <article className="partner-card">
        <div className="partner-logo-box">
          <img
            className="partner-logo partner-logo-university"
            src={resolveAssetPath('public/logos/universidad-amazonia.png')}
            alt="Universidad de la Amazonia"
            loading="lazy"
          />
        </div>
        <div className="mono partner-label">UNIVERSIDAD</div>
      </article>
      <article className="partner-card">
        <div className="partner-logo-box">
          <img
            className="partner-logo partner-logo-node"
            src={resolveAssetPath('public/logos/ing-sistemas.png')}
            alt="Programa ingeniería de sistemas"
            loading="lazy"
          />
        </div>
        <div className="mono partner-label">PROGRAMA</div>
      </article>
    </div>
  </section>
);

// =============================================================================
// Tweaks
// =============================================================================

const TweaksUI = ({ tweaks, setTweak }) => (
  <TweaksPanel title="Ajustes rápidos">
    <TweakSection label="Densidad">
      <TweakRadio
        label="Tarjetas"
        value={tweaks.density}
        onChange={(v) => setTweak('density', v)}
        options={[
          { value: 'spacious', label: 'Espaciosa' },
          { value: 'compact', label: 'Compacta' },
        ]}
      />
    </TweakSection>
    <TweakSection label="Identidad">
      <TweakText label="Nombre del nodo" value={tweaks.nodeName} onChange={(v) => setTweak('nodeName', v)} />
    </TweakSection>
  </TweaksPanel>
);

// =============================================================================
// Root App
// =============================================================================

const BottomNav = ({ currentTab, onTabChange }) => {
  const tabs = [
    { id: 'inicio', label: 'Inicio', icon: 'home' },
    { id: 'servicios', label: 'Servicios', icon: 'grid' },
    { id: 'red', label: 'Red', icon: 'signal' },
    { id: 'ajustes', label: 'Ajustes', icon: 'gear' }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          className={`bottom-nav-item ${currentTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
          aria-label={tab.label}
        >
          <div className="bottom-nav-icon">
            <Glyph name={tab.icon} size={28} color="currentColor" />
          </div>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

const InicioTab = ({ tweaks, alertsService }) => (
  <div className="tab-content">
    <Masthead nodeName={tweaks.nodeName} />

    <section className="welcome">
      <div className="welcome-body">
        <div className="mono welcome-kicker">◎ BIENVENIDO</div>
        <h2 className="welcome-title">
          Esta es la red que <em>tejemos</em> entre vecinos.
        </h2>
        <p className="welcome-sub">
          {SERVICES.length} servicios que funcionan en el territorio, aun cuando se cae el internet. Explora en la pestaña de Servicios.
        </p>
      </div>
    </section>

    <AlertsBanner alerts={alertsService} />

    <section className="quote-block">
      <div className="mono quote-kicker">§ 02 · DEL TERRITORIO</div>
      <blockquote>
        “Antes había que bajar al pueblo para mandar un recado. Ahora lo escribimos aquí y <em>todos</em> los vecinos se enteran.”
      </blockquote>
      <div className="quote-by">— Doña Evelia, Vereda Alto Bonito</div>
    </section>

    <PartnersSection />
  </div>
);

const ServiciosTab = ({ density, onOpen }) => (
  <div className="tab-content" style={{ paddingTop: '24px' }}>
    <section className="grid-section">
      <div className="section-head">
        <div className="mono section-kicker">§ 01</div>
        <h3 className="section-title-big">Servicios del nodo</h3>
        <div className="section-rule"/>
        <div className="mono section-count-big">{SERVICES.length} módulos</div>
      </div>

      <div className={`grid grid-${density}`}>
        {SERVICES.map((s) => (
          <ServiceCard key={s.id} service={s} onOpen={onOpen} density={density} />
        ))}
      </div>
    </section>
  </div>
);

const RedTab = () => (
  <div className="tab-content" style={{ paddingTop: '24px' }}>
    <div className="section-head">
      <div className="mono section-kicker">ESTADO</div>
      <h3 className="section-title-big">La Red Comunitaria</h3>
      <div className="section-rule"/>
    </div>

    <div className="welcome-stats" style={{ marginBottom: '32px' }}>
      <div className="wstat">
        <div className="wstat-num">43</div>
        <div className="mono wstat-label">EN LÍNEA</div>
      </div>
      <div className="wstat">
        <div className="wstat-num">7</div>
        <div className="mono wstat-label">VEREDAS</div>
      </div>
      <div className="wstat">
        <div className="wstat-num">{SERVICES.length}</div>
        <div className="mono wstat-label">MÓDULOS</div>
      </div>
    </div>
    
    <Footer />
  </div>
);

const ThemeModeControl = ({
  mode,
  manualTheme,
  currentTheme,
  colombiaTimeLabel,
  onModeChange,
  onManualThemeChange,
}) => {
  const isAuto = mode === 'auto';
  const themeLabel = THEMES[currentTheme]?.name || 'Travesías';

  return (
    <div className="settings-card settings-card-wide">
      <div className="settings-card-icon" aria-hidden="true">{isAuto ? '☀️' : '🎨'}</div>
      <div className="settings-card-body">
        <div className="settings-card-title">Tema de la aplicación</div>
        <p className="settings-card-text">
          El usuario puede dejar el tema automático según la hora de Colombia o elegir manualmente la apariencia.
        </p>

        <div className="segmented-control theme-mode-control" role="group" aria-label="Modo de tema">
          <button
            className={isAuto ? 'active' : ''}
            onClick={() => onModeChange('auto')}
            type="button"
          >
            Automático
          </button>
          <button
            className={!isAuto ? 'active' : ''}
            onClick={() => onModeChange('manual')}
            type="button"
          >
            Manual
          </button>
        </div>

        <div className="settings-meta-row mono theme-status-row">
          <span>Ahora: {colombiaTimeLabel} COL</span>
          <span className="settings-chip">{isAuto ? `AUTO · ${themeLabel.toUpperCase()}` : `MANUAL · ${themeLabel.toUpperCase()}`}</span>
        </div>

        {isAuto ? (
          <div className="settings-schedule">
            Automático: Travesías de 6:00 a.m. a 5:59 p.m. · Nocturno de 6:00 p.m. a 5:59 a.m.
          </div>
        ) : (
          <div className="theme-choice-grid" role="group" aria-label="Elegir tema manual">
            {THEME_ORDER.map((key) => (
              <button
                key={key}
                type="button"
                className={`theme-choice ${manualTheme === key ? 'active' : ''}`}
                onClick={() => onManualThemeChange(key)}
                aria-pressed={manualTheme === key}
              >
                <span className="theme-choice-swatch" style={{ background: THEMES[key]['--terracotta'] }} />
                <span>{THEMES[key].name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const DensityControl = ({ value, onChange }) => (
  <div className="settings-card">
    <div className="settings-card-icon" aria-hidden="true">▦</div>
    <div className="settings-card-body">
      <div className="settings-card-title">Vista de servicios</div>
      <p className="settings-card-text">Escoge cómo se ven las tarjetas de los módulos.</p>
      <div className="segmented-control" role="group" aria-label="Densidad de tarjetas">
        <button
          className={value === 'spacious' ? 'active' : ''}
          onClick={() => onChange('spacious')}
          type="button"
        >
          Grande
        </button>
        <button
          className={value === 'compact' ? 'active' : ''}
          onClick={() => onChange('compact')}
          type="button"
        >
          Compacta
        </button>
      </div>
    </div>
  </div>
);

const NodeNameControl = ({ value, onChange }) => (
  <div className="settings-card">
    <div className="settings-card-icon" aria-hidden="true">⌂</div>
    <div className="settings-card-body">
      <label className="settings-card-title" htmlFor="node-name-input">Nombre del nodo</label>
      <p className="settings-card-text">Este nombre aparece en la portada de la red comunitaria.</p>
      <input
        id="node-name-input"
        className="settings-input"
        value={value}
        onChange={(event) => onChange(event.target.value.toUpperCase())}
        maxLength={24}
      />
    </div>
  </div>
);

const InstallPwaCard = () => {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
  });

  useEffect(() => {
    const onBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const onInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div className="settings-card">
      <div className="settings-card-icon" aria-hidden="true">⬇️</div>
      <div className="settings-card-body">
        <div className="settings-card-title">Instalar aplicación</div>
        <p className="settings-card-text">
          {isInstalled
            ? 'Nodo Travesías ya está abierto como aplicación instalada.'
            : 'Agrega Nodo Travesías a la pantalla de inicio para entrar más fácil, como una app.'}
        </p>
        {installPrompt && !isInstalled ? (
          <button className="settings-action" type="button" onClick={handleInstall}>
            Instalar ahora
          </button>
        ) : (
          <div className="settings-schedule">
            Android: abre el menú del navegador y elige “Instalar app”. iPhone: Safari → Compartir → “Añadir a pantalla de inicio”.
          </div>
        )}
      </div>
    </div>
  );
};

const AuthModal = ({ view, onClose, onViewChange }) => {
  const emptyForm = { name: '', email: '', password: '', phone: '' };
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setForm(emptyForm);
    setMessage('');
  }, [view]);

  if (!view) return null;

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (view === 'forgot') {
      setMessage('Código enviado al correo registrado. Revisa tu bandeja de entrada.');
      return;
    }

    if (view === 'register') {
      setMessage('Registro recibido. Ya puedes iniciar sesión con tu correo y contraseña.');
      return;
    }

    setMessage('Datos recibidos. Inicio de sesión preparado para conectar con el backend.');
  };

  const isLogin = view === 'login';
  const isRegister = view === 'register';
  const isForgot = view === 'forgot';
  const title = isRegister ? 'Crear cuenta' : isForgot ? 'Recuperar contraseña' : 'Iniciar sesión';
  const subtitle = isRegister
    ? 'Regístrate para publicar, gestionar servicios y participar en el nodo.'
    : isForgot
      ? 'Escribe tu correo y recibe un código para recuperar el acceso.'
      : 'Ingresa con tu correo y contraseña para gestionar el nodo.';

  return (
    <div className="auth-scrim" onClick={onClose} role="presentation">
      <div className="auth-dialog" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button className="auth-close" onClick={onClose} aria-label="Cerrar ventana de cuenta" type="button">×</button>

        <div className="auth-header">
          <div className="auth-logo-box" aria-hidden="true">
            <img className="auth-logo" src={resolveAssetPath('public/logos/nodo-travesias.png')} alt="" />
          </div>
          <div>
            <div className="mono auth-kicker">MI CUENTA · NODO TRAVESÍAS</div>
            <h3 id="auth-title" className="auth-title">{title}</h3>
            <p className="auth-subtitle">{subtitle}</p>
          </div>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && (
            <label className="auth-field">
              <span>Nombre</span>
              <input type="text" value={form.name} onChange={updateField('name')} placeholder="Tu nombre completo" required />
            </label>
          )}

          <label className="auth-field">
            <span>Correo</span>
            <input type="email" value={form.email} onChange={updateField('email')} placeholder="correo@ejemplo.com" required />
          </label>

          {!isForgot && (
            <label className="auth-field">
              <span>Contraseña</span>
              <input type="password" value={form.password} onChange={updateField('password')} placeholder="••••••••" required minLength={6} />
            </label>
          )}

          {isRegister && (
            <label className="auth-field">
              <span>Número de celular</span>
              <input type="tel" value={form.phone} onChange={updateField('phone')} placeholder="300 000 0000" required />
            </label>
          )}

          {message && <div className="auth-message" role="status">{message}</div>}

          <button className="btn btn-primary auth-submit" type="submit">
            {isForgot ? 'Recibir código' : isRegister ? 'Registrarme' : 'Entrar'}
          </button>
        </form>

        <div className="auth-links">
          {isLogin && (
            <>
              <button type="button" onClick={() => onViewChange('forgot')}>¿Olvidaste tu contraseña?</button>
              <span>·</span>
              <button type="button" onClick={() => onViewChange('register')}>Registro</button>
            </>
          )}
          {isRegister && (
            <button type="button" onClick={() => onViewChange('login')}>Ya tengo cuenta, iniciar sesión</button>
          )}
          {isForgot && (
            <button type="button" onClick={() => onViewChange('login')}>Volver a iniciar sesión</button>
          )}
        </div>
      </div>
    </div>
  );
};

const AjustesTab = ({ tweaks, setTweak, currentTheme, colombiaTimeLabel, themeMode, manualTheme, onThemeModeChange, onManualThemeChange, onOpenAuth }) => (
  <div className="tab-content" style={{ paddingTop: '24px' }}>
    <div className="section-head">
      <div className="mono section-kicker">CONFIG</div>
      <h3 className="section-title-big">Ajustes</h3>
      <div className="section-rule"/>
    </div>
    
    <div className="card" style={{ marginBottom: '32px', minHeight: 'auto', padding: '16px 20px' }}>
      <div className="card-body" style={{ marginTop: 0 }}>
        <div className="card-name" style={{ fontSize: '18px', marginBottom: '8px' }}>Mi Cuenta</div>
        <div className="card-tagline" style={{ marginBottom: '16px' }}>Inicia sesión para gestionar el nodo o publicar en servicios.</div>
        <button className="btn btn-primary" style={{ width: '100%' }} type="button" onClick={() => onOpenAuth('login')}>Iniciar Sesión</button>
      </div>
    </div>

    <section className="settings-list" aria-label="Preferencias de la aplicación">
      <ThemeModeControl
        mode={themeMode}
        manualTheme={manualTheme}
        currentTheme={currentTheme}
        colombiaTimeLabel={colombiaTimeLabel}
        onModeChange={onThemeModeChange}
        onManualThemeChange={onManualThemeChange}
      />
      <DensityControl value={tweaks.density} onChange={(value) => setTweak('density', value)} />
      <NodeNameControl value={tweaks.nodeName} onChange={(value) => setTweak('nodeName', value)} />
      <InstallPwaCard />
      <div className="settings-note">
        La barra superior de estado y noticias fue retirada para dejar una pantalla más limpia y tranquila para la comunidad.
      </div>
      <div className="settings-note settings-note-pwa">
        Esta versión está preparada como PWA: se puede agregar a la pantalla de inicio en Android y iPhone cuando se abre desde un sitio HTTPS.
      </div>
    </section>

    <TweaksUI tweaks={tweaks} setTweak={setTweak} />
  </div>
);

const App = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [activeService, setActiveService] = useState(null);
  const [currentTab, setCurrentTab] = useState('inicio');
  const [authView, setAuthView] = useState(null);
  const [themeMode, setThemeMode] = useState(() => getStoredThemeMode());
  const [manualTheme, setManualTheme] = useState(() => getStoredManualTheme());
  const [currentTheme, setCurrentTheme] = useState(() => {
    const storedMode = getStoredThemeMode();
    return storedMode === 'manual' ? getStoredManualTheme() : getAutoThemeByColombiaTime();
  });
  const [colombiaTimeLabel, setColombiaTimeLabel] = useState(() => getColombiaTimeLabel());

  useEffect(() => {
    writeStoredValue(THEME_MODE_KEY, themeMode);
  }, [themeMode]);

  useEffect(() => {
    writeStoredValue(MANUAL_THEME_KEY, manualTheme);
  }, [manualTheme]);

  useEffect(() => {
    const syncTheme = () => {
      const now = new Date();
      setColombiaTimeLabel(getColombiaTimeLabel(now));
      setCurrentTheme(themeMode === 'auto' ? getAutoThemeByColombiaTime(now) : manualTheme);
    };

    syncTheme();
    const id = setInterval(syncTheme, 60000);
    return () => clearInterval(id);
  }, [themeMode, manualTheme]);

  useEffect(() => {
    applyTheme(currentTheme);
    document.documentElement.dataset.theme = currentTheme;
  }, [currentTheme]);

  useEffect(() => {
    if (activeService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [activeService]);

  const alertsService = SERVICES.find((s) => s.id === 'alertas');
  const density = tweaks.density;

  return (
    <div className="app" data-density={density}>
      {/* La interfaz principal queda limpia: sin barra superior ni selector flotante. */}

      {/* Main Content Area */}
      <main className="container">
        {currentTab === 'inicio' && <InicioTab tweaks={tweaks} alertsService={alertsService} />}
        {currentTab === 'servicios' && <ServiciosTab density={density} onOpen={setActiveService} />}
        {currentTab === 'red' && <RedTab />}
        {currentTab === 'ajustes' && (
          <AjustesTab
            tweaks={tweaks}
            setTweak={setTweak}
            currentTheme={currentTheme}
            colombiaTimeLabel={colombiaTimeLabel}
            themeMode={themeMode}
            manualTheme={manualTheme}
            onThemeModeChange={setThemeMode}
            onManualThemeChange={setManualTheme}
            onOpenAuth={setAuthView}
          />
        )}
      </main>

      {/* Overlays */}
      <ServiceDetail service={activeService} onClose={() => setActiveService(null)} />
      <AuthModal view={authView} onClose={() => setAuthView(null)} onViewChange={setAuthView} />
      
      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
