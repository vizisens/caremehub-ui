// Version: 4.1.0 — Header (bigger logo, profile dropdown, action logs)
import { useState, useRef, useEffect } from 'react';
import './Header.css';

// ── Profile action handlers (empty — wire up app logic here) ──
function onProfil() { console.log('[Header] Profil clicked'); }
function onCikis()  { console.log('[Header] Çıkış clicked'); }
function onPanelToggle(isOpen) { console.log(`[Header] Panel ${isOpen ? 'opened' : 'closed'}`); }

export default function Header({ panelTabLabels = ['', ''] }) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeTab, setActiveTab]     = useState(0);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileRef = useRef(null);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const togglePanel = () => {
    const next = !isPanelOpen;
    setIsPanelOpen(next);
    onPanelToggle(next);
  };

  const handleProfil = () => {
    setShowProfileMenu(false);
    onProfil();
  };

  const handleCikis = () => {
    setShowProfileMenu(false);
    onCikis();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`left-panel-backdrop ${isPanelOpen ? 'open' : ''}`}
        onClick={() => setIsPanelOpen(false)}
      />

      {/* Left Panel */}
      <aside className={`left-panel ${isPanelOpen ? 'open' : ''}`} aria-label="Side panel">
        <div className="left-panel-topbar">
          <button
            className="close-panel-btn"
            onClick={() => setIsPanelOpen(false)}
            aria-label="Close panel"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* 2 Tabs */}
        <div className="left-panel-tabs" role="tablist">
          {[0, 1].map(i => (
            <button
              key={i}
              role="tab"
              className={`left-panel-tab ${activeTab === i ? 'active' : ''}`}
              aria-selected={activeTab === i}
              onClick={() => setActiveTab(i)}
            >
              {panelTabLabels[i] || ''}
            </button>
          ))}
        </div>

        <div className="left-panel-content" role="tabpanel" />
      </aside>

      {/* Header Bar */}
      <header className="app-header">
        <div className="header-left">
          <button
            id="btn-panel-toggle"
            className="logo-button"
            onClick={togglePanel}
            aria-label="Toggle panel"
            aria-expanded={isPanelOpen}
          >
            <div className="logo-square">CH</div>
            <span className="logo-text-careme">careme</span>
            <span className="logo-text-hub">HUB</span>
          </button>
        </div>

        <div className="header-right">
          <span className="alive-dot" aria-label="Online" />

          {/* Profile avatar + dropdown */}
          <div className="profile-wrapper" ref={profileRef}>
            <button
              id="btn-profile-avatar"
              className="profile-avatar"
              aria-label="User profile"
              aria-haspopup="true"
              aria-expanded={showProfileMenu}
              onClick={() => {
                const next = !showProfileMenu;
                setShowProfileMenu(next);
                console.log(`[Header] Profile avatar clicked — menu ${next ? 'opened' : 'closed'}`);
              }}
            >
              G
            </button>

            {/* Dropdown menu */}
            {showProfileMenu && (
              <div className="profile-dropdown" role="menu">
                <button
                  id="btn-profil"
                  className="profile-dropdown-item"
                  role="menuitem"
                  onClick={handleProfil}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  Profil
                </button>
                <div className="profile-dropdown-divider" />
                <button
                  id="btn-cikis"
                  className="profile-dropdown-item danger"
                  role="menuitem"
                  onClick={handleCikis}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                  Çıkış
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
