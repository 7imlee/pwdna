import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ isAuthenticated, setIsAuthenticated, language, setLanguage }) {
    const location = useLocation()

    const isActive = (path) => location.pathname === path

    const t = {
        en: {
            test: "Test",
            results: "Results",
            compare: "Compare",
            analysis: "Team Analysis",
            admin: "Admin",
            logout: "Logout"
        },
        cn: {
            test: "测评",
            results: "结果",
            compare: "对比",
            analysis: "团队分析",
            admin: "管理",
            logout: "登出"
        }
    }

    const lang = t[language] || t.en

    return (
        <nav className="navbar">
            <div className="container" style={styles.container}>
                {/* Logo */}
                <Link to="/" style={styles.logo}>
                    <span style={styles.logoIcon}>🧬</span>
                    <span style={styles.logoText}>P Group DNA</span>
                </Link>

                {/* Nav Links */}
                <div style={styles.navLinks}>
                    <Link
                        to="/test-start"
                        style={{ ...styles.navLink, ...(isActive('/test-start') || isActive('/test') ? styles.navLinkActive : {}) }}
                    >
                        {lang.test}
                    </Link>
                    <Link
                        to="/results"
                        style={{ ...styles.navLink, ...(isActive('/results') ? styles.navLinkActive : {}) }}
                    >
                        {lang.results}
                    </Link>
                    <Link
                        to="/compare"
                        style={{ ...styles.navLink, ...(isActive('/compare') ? styles.navLinkActive : {}) }}
                    >
                        {lang.compare}
                    </Link>
                    <Link
                        to="/analysis"
                        style={{ ...styles.navLink, ...(isActive('/analysis') ? styles.navLinkActive : {}) }}
                    >
                        {lang.analysis}
                    </Link>
                    <Link
                        to="/admin"
                        style={{ ...styles.navLink, ...(isActive('/admin') ? styles.navLinkActive : {}) }}
                    >
                        {lang.admin}
                    </Link>
                </div>

                {/* Right Side */}
                <div style={styles.rightSide}>
                    {/* Language Toggle */}
                    <div style={styles.langToggle}>
                        <button
                            style={{ ...styles.langBtn, ...(language === 'en' ? styles.langBtnActive : {}) }}
                            onClick={() => setLanguage('en')}
                        >
                            EN
                        </button>
                        <button
                            style={{ ...styles.langBtn, ...(language === 'cn' ? styles.langBtnActive : {}) }}
                            onClick={() => setLanguage('cn')}
                        >
                            中
                        </button>
                    </div>

                    {/* Logout (if admin) */}
                    {isAuthenticated && (
                        <button
                            style={styles.logoutBtn}
                            onClick={() => setIsAuthenticated(false)}
                        >
                            {lang.logout}
                        </button>
                    )}
                </div>
            </div>
        </nav>
    )
}

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'var(--space-md) var(--space-lg)',
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        textDecoration: 'none',
        color: 'var(--text-primary)',
    },
    logoIcon: {
        fontSize: '1.5rem',
    },
    logoText: {
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 700,
        fontSize: '1.25rem',
        background: 'var(--gradient-primary)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
    },
    navLinks: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-xs)',
    },
    navLink: {
        padding: '8px 16px',
        borderRadius: 'var(--radius-sm)',
        textDecoration: 'none',
        color: 'var(--text-secondary)',
        fontSize: '0.9375rem',
        fontWeight: 500,
        transition: 'all var(--transition-fast)',
    },
    navLinkActive: {
        color: 'var(--text-primary)',
        background: 'var(--bg-glass)',
    },
    rightSide: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)',
    },
    langToggle: {
        display: 'flex',
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-sm)',
        padding: '2px',
    },
    langBtn: {
        padding: '6px 12px',
        border: 'none',
        borderRadius: 'var(--radius-xs)',
        background: 'transparent',
        color: 'var(--text-muted)',
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: '0.75rem',
        transition: 'all var(--transition-fast)',
    },
    langBtnActive: {
        background: 'var(--accent-primary)',
        color: 'var(--bg-primary)',
    },
    logoutBtn: {
        padding: '8px 16px',
        border: 'var(--border-glass)',
        borderRadius: 'var(--radius-sm)',
        background: 'transparent',
        color: 'var(--text-secondary)',
        cursor: 'pointer',
        fontWeight: 500,
        fontSize: '0.875rem',
        transition: 'all var(--transition-fast)',
    },
}
