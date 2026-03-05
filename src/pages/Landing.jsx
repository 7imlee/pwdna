import { Link } from 'react-router-dom'

export default function Landing({ language }) {
    const t = {
        en: {
            brand: "P Group DNA",
            tagline: "Work Personality Assessment",
            hero: "Discover Your Work DNA",
            heroDesc: "Unlock your unique work personality profile with our comprehensive 50-question assessment combining DISC, MBTI, and numerology insights.",
            startBtn: "Start Assessment",
            features: [
                { icon: "🧬", title: "DISC × Animal Profile", desc: "Discover your dominant work style through our animal-based DISC model" },
                { icon: "🧠", title: "MBTI Integration", desc: "Complete personality insights with full MBTI type analysis" },
                { icon: "🔢", title: "Numerology Insights", desc: "Birthday-based life path analysis for deeper understanding" },
                { icon: "📊", title: "Year Comparison", desc: "Track how your work personality evolves over time" },
                { icon: "👥", title: "Team Analysis", desc: "Compare profiles to build optimal team combinations" },
                { icon: "🎴", title: "NFT Profile Card", desc: "Download your unique DNA card as phone wallpaper" }
            ],
            stats: [
                { value: "50", label: "Questions" },
                { value: "6", label: "Dimensions" },
                { value: "12", label: "DISC Combos" },
                { value: "16", label: "MBTI Types" }
            ],
            howItWorks: "How It Works",
            steps: [
                { num: "01", title: "Enter Info", desc: "Phone number and basic details" },
                { num: "02", title: "Take Assessment", desc: "50 forced-choice questions" },
                { num: "03", title: "Get Results", desc: "Comprehensive DNA profile" },
                { num: "04", title: "Apply Insights", desc: "Job fit and team recommendations" }
            ],
            disclaimer: "This is a behavioral assessment tool, not a diagnostic instrument. There are no right or wrong answers.",
            ready: "Ready to Discover Your DNA?",
            time: "~15-20 minutes"
        },
        cn: {
            brand: "P Group DNA",
            tagline: "工作性格测评",
            hero: "发现你的工作 DNA",
            heroDesc: "通过我们综合 DISC、MBTI 和数字命理洞察的 50 题测评，解锁您独特的工作性格档案。",
            startBtn: "开始测评",
            features: [
                { icon: "🧬", title: "DISC × 动物档案", desc: "通过我们的动物型 DISC 模型发现您的主导工作风格" },
                { icon: "🧠", title: "MBTI 整合", desc: "通过完整的 MBTI 类型分析获得全面的性格洞察" },
                { icon: "🔢", title: "数字命理洞察", desc: "基于生日的生命路径分析，提供更深入的理解" },
                { icon: "📊", title: "年度对比", desc: "跟踪您的工作性格如何随时间演变" },
                { icon: "👥", title: "团队分析", desc: "比较档案以构建最佳团队组合" },
                { icon: "🎴", title: "NFT 档案卡", desc: "下载您独特的 DNA 卡片作为手机壁纸" }
            ],
            stats: [
                { value: "50", label: "道题目" },
                { value: "6", label: "个维度" },
                { value: "12", label: "种 DISC 组合" },
                { value: "16", label: "种 MBTI 类型" }
            ],
            howItWorks: "如何运作",
            steps: [
                { num: "01", title: "输入信息", desc: "手机号码和基本详情" },
                { num: "02", title: "完成测评", desc: "50 道强制选择题" },
                { num: "03", title: "获取结果", desc: "全面的 DNA 档案" },
                { num: "04", title: "应用洞察", desc: "岗位匹配和团队建议" }
            ],
            disclaimer: "这是行为评估工具，不是诊断工具。答案没有对错之分。",
            ready: "准备好发现你的 DNA 了吗？",
            time: "约 15-20 分钟"
        }
    }

    const lang = t[language] || t.en

    return (
        <div className="page" style={styles.page}>
            {/* Hero Section */}
            <section style={styles.hero}>
                <div className="container animate-fadeInUp">
                    <div style={styles.badge}>
                        <span style={styles.badgeDot}></span>
                        {lang.tagline}
                    </div>

                    <h1 style={styles.heroTitle}>
                        {lang.hero}
                    </h1>

                    <p style={styles.heroDesc}>
                        {lang.heroDesc}
                    </p>

                    <div style={styles.heroCta}>
                        <Link to="/test-start" className="btn btn-primary btn-large" style={styles.ctaBtn}>
                            {lang.startBtn}
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                        <span style={styles.timeNote}>⏱ {lang.time}</span>
                    </div>

                    {/* Animal Icons */}
                    <div style={styles.animalRow}>
                        <span className="animate-float" style={{ animationDelay: '0s' }}>🐯</span>
                        <span className="animate-float" style={{ animationDelay: '0.3s' }}>🐬</span>
                        <span className="animate-float" style={{ animationDelay: '0.6s' }}>🐝</span>
                        <span className="animate-float" style={{ animationDelay: '0.9s' }}>🦉</span>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={styles.statsSection}>
                <div className="container">
                    <div style={styles.statsGrid}>
                        {lang.stats.map((stat, i) => (
                            <div key={i} className="card" style={styles.statCard}>
                                <div style={styles.statValue}>{stat.value}</div>
                                <div style={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={styles.featuresSection}>
                <div className="container">
                    <div style={styles.featuresGrid}>
                        {lang.features.map((feature, i) => (
                            <div key={i} className="card" style={styles.featureCard}>
                                <div style={styles.featureIcon}>{feature.icon}</div>
                                <h3 style={styles.featureTitle}>{feature.title}</h3>
                                <p style={styles.featureDesc}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section style={styles.stepsSection}>
                <div className="container">
                    <h2 style={styles.sectionTitle}>{lang.howItWorks}</h2>
                    <div style={styles.stepsGrid}>
                        {lang.steps.map((step, i) => (
                            <div key={i} style={styles.step}>
                                <div style={styles.stepNum}>{step.num}</div>
                                <h4 style={styles.stepTitle}>{step.title}</h4>
                                <p style={styles.stepDesc}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={styles.ctaSection}>
                <div className="container">
                    <div className="card" style={styles.ctaCard}>
                        <h2 style={styles.ctaTitle}>{lang.ready}</h2>
                        <Link to="/test-start" className="btn btn-primary btn-large">
                            {lang.startBtn}
                        </Link>
                        <p style={styles.disclaimer}>{lang.disclaimer}</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

const styles = {
    page: { background: 'var(--bg-primary)' },
    hero: { minHeight: '90vh', display: 'flex', alignItems: 'center', textAlign: 'center', paddingTop: 'var(--space-3xl)', paddingBottom: 'var(--space-3xl)', background: 'radial-gradient(ellipse at center top, rgba(0, 245, 212, 0.08) 0%, transparent 50%)' },
    badge: { display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', background: 'var(--bg-glass)', borderRadius: 'var(--radius-full)', border: 'var(--border-glass)', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 'var(--space-xl)' },
    badgeDot: { width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-primary)' },
    heroTitle: { fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 800, marginBottom: 'var(--space-lg)', lineHeight: 1.1, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' },
    heroDesc: { fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto var(--space-2xl)', lineHeight: 1.7 },
    heroCta: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-lg)' },
    ctaBtn: { display: 'inline-flex', alignItems: 'center', gap: 'var(--space-sm)' },
    timeNote: { color: 'var(--text-muted)', fontSize: '0.9375rem' },
    animalRow: { display: 'flex', justifyContent: 'center', gap: 'var(--space-xl)', fontSize: '3rem', marginTop: 'var(--space-3xl)' },
    statsSection: { paddingBottom: 'var(--space-3xl)' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-lg)' },
    statCard: { textAlign: 'center', padding: 'var(--space-xl)' },
    statValue: { fontSize: '2.5rem', fontWeight: 700, color: 'var(--accent-primary)', fontFamily: "'JetBrains Mono', monospace", marginBottom: 'var(--space-sm)' },
    statLabel: { color: 'var(--text-secondary)', fontSize: '0.9375rem' },
    featuresSection: { paddingBottom: 'var(--space-3xl)' },
    featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-lg)' },
    featureCard: { padding: 'var(--space-xl)', textAlign: 'center', transition: 'transform var(--transition-normal)' },
    featureIcon: { fontSize: '2.5rem', marginBottom: 'var(--space-md)' },
    featureTitle: { fontSize: '1.125rem', marginBottom: 'var(--space-sm)' },
    featureDesc: { color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.6 },
    stepsSection: { paddingBottom: 'var(--space-3xl)' },
    sectionTitle: { fontSize: '2rem', textAlign: 'center', marginBottom: 'var(--space-2xl)', fontFamily: "'Outfit', sans-serif" },
    stepsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-xl)' },
    step: { textAlign: 'center' },
    stepNum: { fontSize: '3rem', fontWeight: 800, color: 'var(--accent-primary)', opacity: 0.3, fontFamily: "'JetBrains Mono', monospace", marginBottom: 'var(--space-sm)' },
    stepTitle: { fontSize: '1.125rem', marginBottom: 'var(--space-xs)' },
    stepDesc: { color: 'var(--text-secondary)', fontSize: '0.9375rem' },
    ctaSection: { paddingBottom: 'var(--space-3xl)' },
    ctaCard: { textAlign: 'center', padding: 'var(--space-3xl)', background: 'radial-gradient(ellipse at center, rgba(0, 245, 212, 0.08) 0%, transparent 70%)' },
    ctaTitle: { fontSize: '2rem', marginBottom: 'var(--space-xl)' },
    disclaimer: { color: 'var(--text-muted)', fontSize: '0.8125rem', marginTop: 'var(--space-xl)', maxWidth: '500px', margin: 'var(--space-xl) auto 0' },
}
