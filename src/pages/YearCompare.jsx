import { useState, useEffect } from 'react'
import {
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar,
    Legend,
} from 'recharts'

export default function YearCompare({ userData, language }) {
    const [thisYear, setThisYear] = useState(null)
    const [lastYear, setLastYear] = useState(null)
    const [allResults, setAllResults] = useState([])

    const t = {
        en: {
            title: "Year-over-Year Comparison",
            subtitle: "See how your work personality has evolved",
            noData: "No comparison data available",
            noDataDesc: "Complete at least two assessments in different time periods to see your evolution.",
            currentYear: "Current",
            previousYear: "Previous",
            changes: "Notable Changes",
            stable: "Stable Areas",
            increased: "↑ Increased",
            decreased: "↓ Decreased",
            unchanged: "= Stable",
            disclaimer: "Note: Personality doesn't necessarily change, but context, stress, and environment can influence how you show up at work.",
            selectPeriods: "Select Periods to Compare",
            dimension: "Dimension",
            change: "Change"
        },
        cn: {
            title: "年度对比",
            subtitle: "查看您的工作性格如何演变",
            noData: "暂无对比数据",
            noDataDesc: "在不同时期完成至少两次测评，即可查看您的演变。",
            currentYear: "当前",
            previousYear: "上次",
            changes: "显著变化",
            stable: "稳定领域",
            increased: "↑ 增加",
            decreased: "↓ 减少",
            unchanged: "= 稳定",
            disclaimer: "注意：性格不一定会改变，但背景、压力和环境会影响您在工作中的表现。",
            selectPeriods: "选择对比时期",
            dimension: "维度",
            change: "变化"
        }
    }

    const lang = t[language] || t.en

    // Load all results for this user
    useEffect(() => {
        const results = []
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i)
            if (key?.startsWith('dna_results_')) {
                try {
                    const data = JSON.parse(localStorage.getItem(key))
                    if (data) {
                        results.push({
                            id: key.replace('dna_results_', ''),
                            ...data
                        })
                    }
                } catch (e) {
                    console.error('Error parsing results', e)
                }
            }
        }

        // Sort by date
        results.sort((a, b) => new Date(b.testDate) - new Date(a.testDate))
        setAllResults(results)

        // Default: compare most recent two
        if (results.length >= 2) {
            setThisYear(results[0])
            setLastYear(results[1])
        } else if (results.length === 1) {
            setThisYear(results[0])
        }
    }, [])

    const animalData = {
        D: { name: { en: 'Tiger', cn: '老虎' }, emoji: '🐯', color: '#ff6b35' },
        I: { name: { en: 'Dolphin', cn: '海豚' }, emoji: '🐬', color: '#00bbf9' },
        S: { name: { en: 'Bee', cn: '蜜蜂' }, emoji: '🐝', color: '#f9c74f' },
        C: { name: { en: 'Owl', cn: '猫头鹰' }, emoji: '🦉', color: '#9b5de5' }
    }

    const getText = (obj) => {
        if (!obj) return ''
        if (typeof obj === 'string') return obj
        return obj[language] || obj.en || ''
    }

    // Prepare comparison radar data
    const getRadarData = () => {
        if (!thisYear) return []

        const dimensions = [
            { key: 'D', label: 'D' },
            { key: 'I', label: 'I' },
            { key: 'S', label: 'S' },
            { key: 'C', label: 'C' },
        ]

        return dimensions.map(dim => ({
            subject: dim.label,
            current: ((thisYear.scores?.disc?.[dim.key] || 0) / 12) * 100,
            previous: lastYear ? ((lastYear.scores?.disc?.[dim.key] || 0) / 12) * 100 : 0
        }))
    }

    // Calculate changes
    const getChanges = () => {
        if (!thisYear || !lastYear) return { increased: [], decreased: [], stable: [] }

        const changes = { increased: [], decreased: [], stable: [] }
        const dimensions = ['D', 'I', 'S', 'C']

        dimensions.forEach(dim => {
            const current = thisYear.scores?.disc?.[dim] || 0
            const previous = lastYear.scores?.disc?.[dim] || 0
            const diff = current - previous
            const animal = animalData[dim]

            if (diff > 2) {
                changes.increased.push({ dim, name: getText(animal.name), emoji: animal.emoji, diff })
            } else if (diff < -2) {
                changes.decreased.push({ dim, name: getText(animal.name), emoji: animal.emoji, diff })
            } else {
                changes.stable.push({ dim, name: getText(animal.name), emoji: animal.emoji })
            }
        })

        // Check other dimensions
        if (thisYear.energyType !== lastYear.energyType) {
            changes.increased.push({
                dim: 'E/I',
                name: `${lastYear.energyType} → ${thisYear.energyType}`,
                emoji: '⚡'
            })
        }

        if (thisYear.primaryMotivation !== lastYear.primaryMotivation) {
            changes.increased.push({
                dim: 'Motivation',
                name: `${lastYear.primaryMotivation} → ${thisYear.primaryMotivation}`,
                emoji: '🎯'
            })
        }

        return changes
    }

    const changes = getChanges()

    if (!thisYear) {
        return (
            <div className="page" style={styles.page}>
                <div className="container">
                    <div style={styles.header}>
                        <h1 style={styles.title}>{lang.title}</h1>
                        <p style={styles.subtitle}>{lang.subtitle}</p>
                    </div>

                    <div className="card" style={styles.emptyCard}>
                        <div style={styles.emptyIcon}>📊</div>
                        <h3 style={styles.emptyTitle}>{lang.noData}</h3>
                        <p style={styles.emptyDesc}>{lang.noDataDesc}</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="page" style={styles.page}>
            <div className="container">
                <div style={styles.header}>
                    <h1 style={styles.title}>{lang.title}</h1>
                    <p style={styles.subtitle}>{lang.subtitle}</p>
                </div>

                {/* Period Selector */}
                {allResults.length > 2 && (
                    <div className="card" style={styles.selectorCard}>
                        <h4 style={styles.selectorTitle}>{lang.selectPeriods}</h4>
                        <div style={styles.selectorGrid}>
                            <div>
                                <label style={styles.selectorLabel}>{lang.currentYear}</label>
                                <select
                                    className="input-field"
                                    value={thisYear?.id || ''}
                                    onChange={(e) => {
                                        const selected = allResults.find(r => r.id === e.target.value)
                                        setThisYear(selected)
                                    }}
                                >
                                    {allResults.map(r => (
                                        <option key={r.id} value={r.id}>
                                            {r.testDate} - {r.discCombo}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label style={styles.selectorLabel}>{lang.previousYear}</label>
                                <select
                                    className="input-field"
                                    value={lastYear?.id || ''}
                                    onChange={(e) => {
                                        const selected = allResults.find(r => r.id === e.target.value)
                                        setLastYear(selected)
                                    }}
                                >
                                    {allResults.map(r => (
                                        <option key={r.id} value={r.id}>
                                            {r.testDate} - {r.discCombo}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                {/* Comparison Cards */}
                <div style={styles.comparisonGrid}>
                    {/* Current Period */}
                    <div className="card" style={styles.periodCard}>
                        <div style={styles.periodHeader}>
                            <span style={styles.periodLabel}>{lang.currentYear}</span>
                            <span style={styles.periodDate}>{thisYear.testDate}</span>
                        </div>
                        <div style={styles.profilePreview}>
                            <span style={styles.animalBig}>{animalData[thisYear.primaryAnimal]?.emoji}</span>
                            <div>
                                <div style={styles.comboName}>{thisYear.discCombo}</div>
                                <div style={styles.mbtiName}>{thisYear.mbtiType}</div>
                            </div>
                        </div>
                    </div>

                    {/* VS Badge */}
                    <div style={styles.vsBadge}>VS</div>

                    {/* Previous Period */}
                    <div className="card" style={{ ...styles.periodCard, opacity: lastYear ? 1 : 0.4 }}>
                        <div style={styles.periodHeader}>
                            <span style={styles.periodLabel}>{lang.previousYear}</span>
                            <span style={styles.periodDate}>{lastYear?.testDate || '-'}</span>
                        </div>
                        {lastYear ? (
                            <div style={styles.profilePreview}>
                                <span style={styles.animalBig}>{animalData[lastYear.primaryAnimal]?.emoji}</span>
                                <div>
                                    <div style={styles.comboName}>{lastYear.discCombo}</div>
                                    <div style={styles.mbtiName}>{lastYear.mbtiType}</div>
                                </div>
                            </div>
                        ) : (
                            <div style={styles.noData}>{lang.noData}</div>
                        )}
                    </div>
                </div>

                {lastYear && (
                    <>
                        {/* Radar Comparison */}
                        <div className="card" style={styles.radarCard}>
                            <h3 style={styles.cardTitle}>DISC {language === 'cn' ? '对比' : 'Comparison'}</h3>
                            <ResponsiveContainer width="100%" height={350}>
                                <RadarChart data={getRadarData()}>
                                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-primary)', fontSize: 14, fontWeight: 600 }} />
                                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                                    <Radar name={lang.currentYear} dataKey="current" stroke="#00f5d4" fill="#00f5d4" fillOpacity={0.3} strokeWidth={2} />
                                    <Radar name={lang.previousYear} dataKey="previous" stroke="#ff6b35" fill="#ff6b35" fillOpacity={0.2} strokeWidth={2} strokeDasharray="5 5" />
                                    <Legend />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Changes Grid */}
                        <div style={styles.changesGrid}>
                            {/* Increased */}
                            <div className="card" style={styles.changeCard}>
                                <h4 style={{ ...styles.changeTitle, color: '#06d6a0' }}>{lang.increased}</h4>
                                {changes.increased.length > 0 ? (
                                    <div style={styles.changeList}>
                                        {changes.increased.map((c, i) => (
                                            <div key={i} style={styles.changeItem}>
                                                <span style={styles.changeEmoji}>{c.emoji}</span>
                                                <span>{c.name}</span>
                                                {c.diff && <span style={styles.changeDiff}>+{c.diff}</span>}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p style={styles.noChanges}>-</p>
                                )}
                            </div>

                            {/* Decreased */}
                            <div className="card" style={styles.changeCard}>
                                <h4 style={{ ...styles.changeTitle, color: '#ef476f' }}>{lang.decreased}</h4>
                                {changes.decreased.length > 0 ? (
                                    <div style={styles.changeList}>
                                        {changes.decreased.map((c, i) => (
                                            <div key={i} style={styles.changeItem}>
                                                <span style={styles.changeEmoji}>{c.emoji}</span>
                                                <span>{c.name}</span>
                                                {c.diff && <span style={styles.changeDiff}>{c.diff}</span>}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p style={styles.noChanges}>-</p>
                                )}
                            </div>

                            {/* Stable */}
                            <div className="card" style={styles.changeCard}>
                                <h4 style={{ ...styles.changeTitle, color: '#00f5d4' }}>{lang.stable}</h4>
                                {changes.stable.length > 0 ? (
                                    <div style={styles.changeList}>
                                        {changes.stable.map((c, i) => (
                                            <div key={i} style={styles.changeItem}>
                                                <span style={styles.changeEmoji}>{c.emoji}</span>
                                                <span>{c.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p style={styles.noChanges}>-</p>
                                )}
                            </div>
                        </div>

                        {/* Disclaimer */}
                        <div style={styles.disclaimer}>
                            <span style={styles.disclaimerIcon}>💡</span>
                            <p style={styles.disclaimerText}>{lang.disclaimer}</p>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

const styles = {
    page: { minHeight: '100vh', background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)', paddingTop: '160px', paddingBottom: 'var(--space-3xl)' },
    header: { textAlign: 'center', marginBottom: 'var(--space-2xl)' },
    title: { fontSize: '2.5rem', marginBottom: 'var(--space-sm)' },
    subtitle: { color: 'var(--text-secondary)', fontSize: '1.0625rem' },
    emptyCard: { textAlign: 'center', padding: 'var(--space-3xl)' },
    emptyIcon: { fontSize: '4rem', marginBottom: 'var(--space-lg)', opacity: 0.5 },
    emptyTitle: { fontSize: '1.5rem', marginBottom: 'var(--space-md)' },
    emptyDesc: { color: 'var(--text-secondary)', maxWidth: '400px', margin: '0 auto' },
    selectorCard: { padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' },
    selectorTitle: { marginBottom: 'var(--space-lg)' },
    selectorGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-xl)' },
    selectorLabel: { display: 'block', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: 'var(--space-sm)' },
    comparisonGrid: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-xl)', marginBottom: 'var(--space-2xl)' },
    periodCard: { padding: 'var(--space-xl)', flex: '0 0 300px' },
    periodHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' },
    periodLabel: { fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.1em' },
    periodDate: { fontFamily: "'JetBrains Mono', monospace", fontSize: '0.875rem', color: 'var(--accent-primary)' },
    profilePreview: { display: 'flex', alignItems: 'center', gap: 'var(--space-md)' },
    animalBig: { fontSize: '3rem' },
    comboName: { fontSize: '1.5rem', fontWeight: 700, marginBottom: '4px' },
    mbtiName: { color: 'var(--text-secondary)', fontFamily: "'JetBrains Mono', monospace" },
    noData: { color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--space-xl)' },
    vsBadge: { width: '48px', height: '48px', borderRadius: '50%', background: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-muted)' },
    radarCard: { padding: 'var(--space-xl)', marginBottom: 'var(--space-xl)' },
    cardTitle: { marginBottom: 'var(--space-lg)', fontSize: '1.25rem' },
    changesGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-lg)', marginBottom: 'var(--space-xl)' },
    changeCard: { padding: 'var(--space-lg)' },
    changeTitle: { fontSize: '1rem', marginBottom: 'var(--space-md)' },
    changeList: { display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' },
    changeItem: { display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', padding: 'var(--space-sm)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-sm)' },
    changeEmoji: { fontSize: '1.25rem' },
    changeDiff: { marginLeft: 'auto', fontFamily: "'JetBrains Mono', monospace", fontWeight: 600, fontSize: '0.875rem' },
    noChanges: { color: 'var(--text-muted)', textAlign: 'center' },
    disclaimer: { display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)', padding: 'var(--space-lg)', background: 'var(--bg-glass)', borderRadius: 'var(--radius-lg)', border: 'var(--border-glass)' },
    disclaimerIcon: { fontSize: '1.5rem', flexShrink: 0 },
    disclaimerText: { color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.6, margin: 0 },
}
