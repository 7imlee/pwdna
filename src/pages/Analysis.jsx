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

export default function Analysis({ userData, testResults, language }) {
    const [employees, setEmployees] = useState([])
    const [selectedEmployees, setSelectedEmployees] = useState([])
    const [searchQuery, setSearchQuery] = useState('')

    const t = {
        en: {
            title: "Employee Collaboration Analysis",
            subtitle: "Compare profiles to find the best team combinations",
            searchPlaceholder: "Search employees by name or phone...",
            noEmployees: "No employee records found. Complete assessments to see data here.",
            selectToCompare: "Select 2-3 employees to compare",
            selected: "Selected",
            clearAll: "Clear All",
            compareNow: "Compare",
            compatibilityScore: "Compatibility Score",
            complementaryStrengths: "Complementary Strengths",
            potentialFriction: "Potential Friction Points",
            teamDynamics: "Team Dynamics",
            collaboration: "Collaboration Insights",
            recommendations: "Team Recommendations",
            discProfile: "DISC Profile",
            energyType: "Energy Type",
            mbtiType: "MBTI Type",
            motivation: "Primary Motivation",
            vsRadar: "Profile Comparison",
            low: "Low",
            medium: "Medium",
            high: "High",
            excellent: "Excellent",
            workStyleMatch: "Work Style Match",
            communicationTip: "Communication Tips",
            conflictRisk: "Conflict Risk",
        },
        cn: {
            title: "员工协作分析",
            subtitle: "比较性格档案，找到最佳团队组合",
            searchPlaceholder: "按姓名或电话搜索员工...",
            noEmployees: "未找到员工记录。完成测评后这里将显示数据。",
            selectToCompare: "选择 2-3 名员工进行比较",
            selected: "已选择",
            clearAll: "清除全部",
            compareNow: "比较",
            compatibilityScore: "兼容性评分",
            complementaryStrengths: "互补优势",
            potentialFriction: "潜在摩擦点",
            teamDynamics: "团队动态",
            collaboration: "协作洞察",
            recommendations: "团队建议",
            discProfile: "DISC 档案",
            energyType: "能量类型",
            mbtiType: "MBTI 类型",
            motivation: "主要动机",
            vsRadar: "档案对比",
            low: "低",
            medium: "中等",
            high: "高",
            excellent: "优秀",
            workStyleMatch: "工作风格匹配",
            communicationTip: "沟通技巧",
            conflictRisk: "冲突风险",
        }
    }

    const lang = t[language] || t.en

    // Load employees from localStorage on mount
    useEffect(() => {
        const loadEmployees = () => {
            const allEmployees = []
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i)
                if (key?.startsWith('dna_results_')) {
                    try {
                        const data = JSON.parse(localStorage.getItem(key))
                        if (data && data.discCombo) {
                            allEmployees.push({
                                id: key.replace('dna_results_', ''),
                                ...data
                            })
                        }
                    } catch (e) {
                        console.error('Error parsing employee data', e)
                    }
                }
            }
            setEmployees(allEmployees)
        }
        loadEmployees()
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

    const filteredEmployees = employees.filter(emp => {
        const searchLower = searchQuery.toLowerCase()
        return (emp.userName?.toLowerCase().includes(searchLower) ||
            emp.id?.includes(searchQuery))
    })

    const toggleEmployee = (emp) => {
        if (selectedEmployees.find(e => e.id === emp.id)) {
            setSelectedEmployees(selectedEmployees.filter(e => e.id !== emp.id))
        } else if (selectedEmployees.length < 3) {
            setSelectedEmployees([...selectedEmployees, emp])
        }
    }

    // Calculate compatibility between employees
    const calculateCompatibility = () => {
        if (selectedEmployees.length < 2) return null

        const emp1 = selectedEmployees[0]
        const emp2 = selectedEmployees[1]
        const emp3 = selectedEmployees.length > 2 ? selectedEmployees[2] : null

        // DISC complementarity scoring
        const discComplement = (a, b) => {
            // Opposite types often work well together
            const opposites = { D: 'S', S: 'D', I: 'C', C: 'I' }
            let score = 50 // Base score

            if (a.primaryAnimal === opposites[b.primaryAnimal]) score += 25
            if (a.primaryAnimal !== b.primaryAnimal) score += 15
            if (a.secondaryAnimal === b.primaryAnimal) score += 10

            return Math.min(100, score)
        }

        let overallScore = discComplement(emp1, emp2)
        if (emp3) {
            overallScore = (overallScore + discComplement(emp1, emp3) + discComplement(emp2, emp3)) / 3
        }

        // Identify complementary strengths
        const getAllStrengths = (emps) => {
            const strengths = new Set()
            emps.forEach(e => {
                if (e.primaryAnimal === 'D') strengths.add(language === 'cn' ? '决策力' : 'Decision-making')
                if (e.primaryAnimal === 'I') strengths.add(language === 'cn' ? '沟通力' : 'Communication')
                if (e.primaryAnimal === 'S') strengths.add(language === 'cn' ? '稳定性' : 'Stability')
                if (e.primaryAnimal === 'C') strengths.add(language === 'cn' ? '分析力' : 'Analysis')
            })
            return Array.from(strengths)
        }

        // Identify friction points
        const getFrictionPoints = (emps) => {
            const points = []
            const types = emps.map(e => e.primaryAnimal)

            // D vs S friction
            if (types.includes('D') && types.includes('S')) {
                points.push(language === 'cn' ? '虎型可能会急于行动，而蜂型更偏向稳定' : 'Tiger may rush decisions while Bee prefers stability')
            }
            // I vs C friction
            if (types.includes('I') && types.includes('C')) {
                points.push(language === 'cn' ? '海豚型可能过于乐观，猫头鹰型更注重细节' : 'Dolphin may be overly optimistic while Owl focuses on details')
            }
            // All same type
            if (types.every(t => t === types[0])) {
                points.push(language === 'cn' ? '相似类型可能导致视角盲点' : 'Similar types may create blind spots')
            }

            return points.length > 0 ? points : [language === 'cn' ? '暂无明显摩擦点' : 'No obvious friction points detected']
        }

        // Team dynamics insights
        const getDynamics = (emps) => {
            const insights = []
            const hasD = emps.some(e => e.primaryAnimal === 'D')
            const hasI = emps.some(e => e.primaryAnimal === 'I')
            const hasS = emps.some(e => e.primaryAnimal === 'S')
            const hasC = emps.some(e => e.primaryAnimal === 'C')

            if (hasD && hasI && hasS && hasC) {
                insights.push({
                    type: 'excellent',
                    text: language === 'cn' ? '完美的团队组合！涵盖所有 DISC 类型' : 'Perfect team mix! All DISC types covered'
                })
            } else if (hasD && hasS) {
                insights.push({
                    type: 'good',
                    text: language === 'cn' ? '决策者和执行者的良好平衡' : 'Good balance of decision-makers and executors'
                })
            } else if (hasI && hasC) {
                insights.push({
                    type: 'good',
                    text: language === 'cn' ? '创意和分析的良好结合' : 'Good combination of creativity and analysis'
                })
            }

            // Energy type dynamics
            const energyTypes = emps.map(e => e.energyType)
            if (energyTypes.every(t => t === 'Extrovert')) {
                insights.push({
                    type: 'warning',
                    text: language === 'cn' ? '全部外向型，可能需要更多独立思考时间' : 'All Extroverts - may need more independent thinking time'
                })
            } else if (energyTypes.every(t => t === 'Introvert')) {
                insights.push({
                    type: 'warning',
                    text: language === 'cn' ? '全部内向型，可能需要更多主动沟通' : 'All Introverts - may need more proactive communication'
                })
            }

            return insights
        }

        // Communication tips
        const getCommTips = (emps) => {
            const tips = []
            emps.forEach(e => {
                const animal = animalData[e.primaryAnimal]
                const name = e.userName || e.id

                if (e.primaryAnimal === 'D') {
                    tips.push(`${name} (${getText(animal.name)}): ${language === 'cn' ? '直接、简洁地沟通' : 'Communicate directly and concisely'}`)
                } else if (e.primaryAnimal === 'I') {
                    tips.push(`${name} (${getText(animal.name)}): ${language === 'cn' ? '热情、积极地互动' : 'Engage with enthusiasm and positivity'}`)
                } else if (e.primaryAnimal === 'S') {
                    tips.push(`${name} (${getText(animal.name)}): ${language === 'cn' ? '给予时间，循序渐进' : 'Give time, approach gradually'}`)
                } else if (e.primaryAnimal === 'C') {
                    tips.push(`${name} (${getText(animal.name)}): ${language === 'cn' ? '提供数据和详细信息' : 'Provide data and detailed information'}`)
                }
            })
            return tips
        }

        return {
            score: Math.round(overallScore),
            level: overallScore >= 80 ? 'excellent' : overallScore >= 60 ? 'high' : overallScore >= 40 ? 'medium' : 'low',
            strengths: getAllStrengths(selectedEmployees),
            friction: getFrictionPoints(selectedEmployees),
            dynamics: getDynamics(selectedEmployees),
            commTips: getCommTips(selectedEmployees)
        }
    }

    const compatibility = calculateCompatibility()

    // Prepare radar data for comparison
    const getRadarData = () => {
        const dimensions = [
            { key: 'D', label: language === 'cn' ? '支配' : 'Dominance' },
            { key: 'I', label: language === 'cn' ? '影响' : 'Influence' },
            { key: 'S', label: language === 'cn' ? '稳定' : 'Steadiness' },
            { key: 'C', label: language === 'cn' ? '谨慎' : 'Compliance' },
        ]

        return dimensions.map(dim => {
            const data = { subject: dim.label }
            selectedEmployees.forEach((emp, i) => {
                data[`emp${i}`] = ((emp.scores?.disc?.[dim.key] || 0) / 12) * 100
            })
            return data
        })
    }

    const colors = ['#00f5d4', '#ff6b35', '#9b5de5']

    return (
        <div className="page" style={styles.page}>
            <div className="container">
                {/* Header */}
                <div style={styles.header}>
                    <h1 style={styles.title}>{lang.title}</h1>
                    <p style={styles.subtitle}>{lang.subtitle}</p>
                </div>

                {employees.length === 0 ? (
                    <div className="card" style={styles.emptyCard}>
                        <p style={styles.emptyText}>{lang.noEmployees}</p>
                    </div>
                ) : (
                    <div style={styles.mainGrid}>
                        {/* Left: Employee Selection */}
                        <div style={styles.selectionPanel}>
                            <input
                                type="text"
                                className="input-field"
                                placeholder={lang.searchPlaceholder}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{ marginBottom: 'var(--space-lg)' }}
                            />

                            <div style={styles.selectionHeader}>
                                <span style={styles.selectionCount}>
                                    {lang.selected}: {selectedEmployees.length}/3
                                </span>
                                {selectedEmployees.length > 0 && (
                                    <button
                                        style={styles.clearBtn}
                                        onClick={() => setSelectedEmployees([])}
                                    >
                                        {lang.clearAll}
                                    </button>
                                )}
                            </div>

                            <div style={styles.employeeList}>
                                {filteredEmployees.map(emp => {
                                    const isSelected = selectedEmployees.find(e => e.id === emp.id)
                                    const animal = animalData[emp.primaryAnimal]

                                    return (
                                        <div
                                            key={emp.id}
                                            style={{
                                                ...styles.employeeCard,
                                                ...(isSelected ? styles.employeeCardSelected : {})
                                            }}
                                            onClick={() => toggleEmployee(emp)}
                                        >
                                            <div style={{ ...styles.employeeAvatar, borderColor: animal?.color }}>
                                                <span>{animal?.emoji}</span>
                                            </div>
                                            <div style={styles.employeeInfo}>
                                                <div style={styles.employeeName}>{emp.userName || `User ${emp.id}`}</div>
                                                <div style={styles.employeeMeta}>
                                                    {emp.discCombo} • {emp.mbtiType || 'N/A'}
                                                </div>
                                            </div>
                                            {isSelected && <span style={styles.checkmark}>✓</span>}
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Right: Comparison Results */}
                        <div style={styles.resultsPanel}>
                            {selectedEmployees.length < 2 ? (
                                <div className="card" style={styles.placeholderCard}>
                                    <div style={styles.placeholderIcon}>👥</div>
                                    <p style={styles.placeholderText}>{lang.selectToCompare}</p>
                                </div>
                            ) : (
                                <>
                                    {/* Compatibility Score */}
                                    <div className="card" style={styles.scoreCard}>
                                        <h3 style={styles.cardTitle}>{lang.compatibilityScore}</h3>
                                        <div style={styles.scoreDisplay}>
                                            <div style={{
                                                ...styles.scoreCircle,
                                                borderColor: compatibility.level === 'excellent' ? '#06d6a0' :
                                                    compatibility.level === 'high' ? '#00f5d4' :
                                                        compatibility.level === 'medium' ? '#f9c74f' : '#ef476f'
                                            }}>
                                                <span style={styles.scoreValue}>{compatibility.score}</span>
                                                <span style={styles.scoreLabel}>/ 100</span>
                                            </div>
                                            <div style={{
                                                ...styles.levelBadge,
                                                background: compatibility.level === 'excellent' ? 'rgba(6, 214, 160, 0.2)' :
                                                    compatibility.level === 'high' ? 'rgba(0, 245, 212, 0.2)' :
                                                        compatibility.level === 'medium' ? 'rgba(249, 199, 79, 0.2)' : 'rgba(239, 71, 111, 0.2)',
                                                color: compatibility.level === 'excellent' ? '#06d6a0' :
                                                    compatibility.level === 'high' ? '#00f5d4' :
                                                        compatibility.level === 'medium' ? '#f9c74f' : '#ef476f'
                                            }}>
                                                {lang[compatibility.level]}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Radar Comparison */}
                                    <div className="card" style={styles.radarCard}>
                                        <h3 style={styles.cardTitle}>{lang.vsRadar}</h3>
                                        <ResponsiveContainer width="100%" height={280}>
                                            <RadarChart data={getRadarData()}>
                                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
                                                {selectedEmployees.map((emp, i) => (
                                                    <Radar
                                                        key={i}
                                                        name={emp.userName || `Employee ${i + 1}`}
                                                        dataKey={`emp${i}`}
                                                        stroke={colors[i]}
                                                        fill={colors[i]}
                                                        fillOpacity={0.2}
                                                        strokeWidth={2}
                                                    />
                                                ))}
                                                <Legend />
                                            </RadarChart>
                                        </ResponsiveContainer>
                                    </div>

                                    {/* Insights Grid */}
                                    <div style={styles.insightsGrid}>
                                        {/* Complementary Strengths */}
                                        <div className="card" style={styles.insightCard}>
                                            <h4 style={styles.insightTitle}>{lang.complementaryStrengths}</h4>
                                            <div style={styles.tagList}>
                                                {compatibility.strengths.map((s, i) => (
                                                    <span key={i} style={styles.tagGreen}>{s}</span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Potential Friction */}
                                        <div className="card" style={styles.insightCard}>
                                            <h4 style={styles.insightTitle}>{lang.potentialFriction}</h4>
                                            <ul style={styles.bulletList}>
                                                {compatibility.friction.map((f, i) => (
                                                    <li key={i}>{f}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Team Dynamics */}
                                        <div className="card" style={styles.insightCard}>
                                            <h4 style={styles.insightTitle}>{lang.teamDynamics}</h4>
                                            {compatibility.dynamics.map((d, i) => (
                                                <div key={i} style={{
                                                    ...styles.dynamicItem,
                                                    borderLeftColor: d.type === 'excellent' ? '#06d6a0' : d.type === 'good' ? '#00f5d4' : '#f9c74f'
                                                }}>
                                                    {d.text}
                                                </div>
                                            ))}
                                        </div>

                                        {/* Communication Tips */}
                                        <div className="card" style={styles.insightCard}>
                                            <h4 style={styles.insightTitle}>{lang.communicationTip}</h4>
                                            <ul style={styles.bulletList}>
                                                {compatibility.commTips.map((tip, i) => (
                                                    <li key={i}>{tip}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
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
    emptyText: { color: 'var(--text-muted)', fontSize: '1.125rem' },
    mainGrid: { display: 'grid', gridTemplateColumns: '360px 1fr', gap: 'var(--space-xl)' },
    selectionPanel: { background: 'var(--bg-glass)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-lg)', border: 'var(--border-glass)' },
    selectionHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' },
    selectionCount: { fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-secondary)' },
    clearBtn: { background: 'none', border: 'none', color: 'var(--accent-danger)', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600 },
    employeeList: { display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', maxHeight: '500px', overflowY: 'auto' },
    employeeCard: { display: 'flex', alignItems: 'center', gap: 'var(--space-md)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)', background: 'var(--bg-secondary)', cursor: 'pointer', transition: 'all var(--transition-fast)', border: '2px solid transparent' },
    employeeCardSelected: { borderColor: 'var(--accent-primary)', background: 'rgba(0, 245, 212, 0.05)' },
    employeeAvatar: { width: '48px', height: '48px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' },
    employeeInfo: { flex: 1 },
    employeeName: { fontWeight: 600, fontSize: '0.9375rem', marginBottom: '2px' },
    employeeMeta: { color: 'var(--text-muted)', fontSize: '0.8125rem', fontFamily: "'JetBrains Mono', monospace" },
    checkmark: { color: 'var(--accent-primary)', fontWeight: 700, fontSize: '1.25rem' },
    resultsPanel: { display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' },
    placeholderCard: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', padding: 'var(--space-3xl)' },
    placeholderIcon: { fontSize: '4rem', marginBottom: 'var(--space-lg)', opacity: 0.5 },
    placeholderText: { color: 'var(--text-muted)', fontSize: '1.125rem', textAlign: 'center' },
    scoreCard: { padding: 'var(--space-xl)', textAlign: 'center' },
    cardTitle: { fontSize: '1.125rem', marginBottom: 'var(--space-lg)', fontFamily: "'Outfit', sans-serif" },
    scoreDisplay: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-xl)' },
    scoreCircle: { width: '120px', height: '120px', borderRadius: '50%', border: '4px solid', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' },
    scoreValue: { fontSize: '2.5rem', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" },
    scoreLabel: { fontSize: '0.875rem', color: 'var(--text-muted)' },
    levelBadge: { padding: 'var(--space-sm) var(--space-lg)', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.9375rem', textTransform: 'uppercase' },
    radarCard: { padding: 'var(--space-xl)' },
    insightsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-lg)' },
    insightCard: { padding: 'var(--space-lg)' },
    insightTitle: { fontSize: '1rem', marginBottom: 'var(--space-md)', fontFamily: "'Outfit', sans-serif", color: 'var(--accent-primary)' },
    tagList: { display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' },
    tagGreen: { padding: '6px 12px', borderRadius: 'var(--radius-full)', background: 'rgba(6, 214, 160, 0.15)', color: '#06d6a0', fontSize: '0.8125rem', fontWeight: 600 },
    bulletList: { listStyle: 'disc inside', padding: 0, margin: 0, color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.8 },
    dynamicItem: { padding: 'var(--space-sm) var(--space-md)', borderLeft: '3px solid', background: 'var(--bg-tertiary)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0', marginBottom: 'var(--space-sm)', fontSize: '0.875rem', color: 'var(--text-secondary)' },
}
