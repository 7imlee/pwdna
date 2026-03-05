import { useState, useEffect, useRef } from 'react'
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import profilesData from '../data/profiles.json'

export default function Admin({ language }) {
    const [activeTab, setActiveTab] = useState('candidates')
    const [employees, setEmployees] = useState([])
    const [positions, setPositions] = useState([])
    const [searchQuery, setSearchQuery] = useState('')
    const [sortField, setSortField] = useState('testDate')
    const [sortOrder, setSortOrder] = useState('desc')
    const [selectedCandidate, setSelectedCandidate] = useState(null)
    const [selectedPosition, setSelectedPosition] = useState(null)
    const [showMatchModal, setShowMatchModal] = useState(false)
    const [editingPosition, setEditingPosition] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [contentOverrides, setContentOverrides] = useState({})
    const [nftImages, setNftImages] = useState({})
    const [editingProfile, setEditingProfile] = useState(null)
    const [viewingEmployee, setViewingEmployee] = useState(null)

    const t = {
        en: {
            title: "Admin Dashboard",
            subtitle: "Talent Management & Analytics",
            candidates: "Candidates",
            positions: "Positions",
            jobAnalysis: "Job Match Analysis",
            search: "Search candidates...",
            totalCandidates: "Total Candidates",
            openPositions: "Open Positions",
            avgMatch: "Avg Match Score",
            exportAll: "Export All",
            name: "Name",
            phone: "Phone",
            position: "Position",
            disc: "DISC",
            date: "Date",
            actions: "Actions",
            view: "View",
            delete: "Delete",
            analyze: "Analyze Match",
            addPosition: "Add Position",
            edit: "Edit",
            save: "Save",
            cancel: "Cancel",
            positionTitle: "Position Title",
            department: "Department",
            idealDisc: "Ideal DISC Profile",
            idealTraits: "Ideal Traits / Keywords",
            candidatesMatches: "Candidate Matches",
            matchScore: "Match Score",
            strengths: "Strengths",
            gaps: "Potential Gaps",
            noPositions: "No positions defined. Add one to start matching.",
            confirmDelete: "Delete this record?",
            matchReport: "Match Report"
        },
        cn: {
            title: "管理员控制台",
            subtitle: "人才管理与分析",
            candidates: "候选人",
            positions: "职位管理",
            jobAnalysis: "岗位匹配分析",
            search: "搜索候选人...",
            totalCandidates: "候选人总数",
            openPositions: "开放职位",
            avgMatch: "平均匹配度",
            exportAll: "导出全部",
            name: "姓名",
            phone: "电话",
            position: "职位",
            disc: "DISC",
            date: "日期",
            actions: "操作",
            view: "查看",
            delete: "删除",
            analyze: "匹配分析",
            addPosition: "添加职位",
            edit: "编辑",
            save: "保存",
            cancel: "取消",
            positionTitle: "职位名称",
            department: "部门",
            idealDisc: "理想 DISC 档案",
            idealTraits: "理想特质 / 关键词",
            candidatesMatches: "候选人匹配",
            matchScore: "匹配得分",
            strengths: "优势",
            gaps: "潜在差距",
            noPositions: "未定义职位。请添加职位以开始匹配。",
            confirmDelete: "删除此记录？",
            matchReport: "匹配报告"
        }
    }

    const lang = t[language] || t.en

    // Initial Data Loading
    useEffect(() => {
        loadEmployees()
        loadPositions()
        loadOverrides()
        loadNftImages()
    }, [])

    const loadOverrides = () => {
        const stored = localStorage.getItem('dna_content_overrides')
        if (stored) setContentOverrides(JSON.parse(stored))
    }

    const loadNftImages = () => {
        const stored = localStorage.getItem('dna_nft_images')
        if (stored) setNftImages(JSON.parse(stored))
    }

    const loadEmployees = () => {
        const all = []
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i)
            if (key?.startsWith('dna_results_')) {
                try {
                    all.push({ id: key.replace('dna_results_', ''), ...JSON.parse(localStorage.getItem(key)) })
                } catch (e) { console.error(e) }
            }
        }
        setEmployees(all)
    }

    const loadPositions = () => {
        const stored = localStorage.getItem('dna_positions')
        if (stored) {
            setPositions(JSON.parse(stored))
        } else {
            // Default initial positions
            const defaults = [
                { id: 1, title: 'Sales Manager', department: 'Sales', idealDisc: 'DI', traits: ['Bold', 'Persuasive'] },
                { id: 2, title: 'Operations Lead', department: 'Operations', idealDisc: 'SC', traits: ['Detailed', 'Reliable'] },
                { id: 3, title: 'Developer', department: 'IT', idealDisc: 'CD', traits: ['Logical', 'Focused'] }
            ]
            setPositions(defaults)
            localStorage.setItem('dna_positions', JSON.stringify(defaults))
        }
    }

    // --- Candidate Management ---
    const filteredEmployees = employees
        .filter(e => e.userName?.toLowerCase().includes(searchQuery.toLowerCase()) || e.id?.includes(searchQuery))
        .sort((a, b) => new Date(b.testDate) - new Date(a.testDate))

    const handleDelete = (id) => {
        if (window.confirm(lang.confirmDelete)) {
            localStorage.removeItem(`dna_results_${id}`)
            loadEmployees()
        }
    }

    // --- Position Management ---
    const handleSavePosition = (pos) => {
        let newPositions
        if (pos.id) {
            newPositions = positions.map(p => p.id === pos.id ? pos : p)
        } else {
            newPositions = [...positions, { ...pos, id: Date.now() }]
        }
        setPositions(newPositions)
        localStorage.setItem('dna_positions', JSON.stringify(newPositions))
        setEditingPosition(null)
    }

    const handleDeletePosition = (id) => {
        if (window.confirm(lang.confirmDelete)) {
            const newPositions = positions.filter(p => p.id !== id)
            setPositions(newPositions)
            localStorage.setItem('dna_positions', JSON.stringify(newPositions))
        }
    }

    // --- Content & NFT Management ---
    const handleSaveOverride = (id, field, value, langCode) => {
        const newOverrides = { ...contentOverrides }
        if (!newOverrides[id]) newOverrides[id] = {}
        if (!newOverrides[id][field]) newOverrides[id][field] = {}
        newOverrides[id][field][langCode] = value
        setContentOverrides(newOverrides)
        localStorage.setItem('dna_content_overrides', JSON.stringify(newOverrides))
    }

    const handleNftUpload = (id, file) => {
        if (!file) return
        const reader = new FileReader()
        reader.onload = (e) => {
            const newNftImages = { ...nftImages, [id]: e.target.result }
            setNftImages(newNftImages)
            localStorage.setItem('dna_nft_images', JSON.stringify(newNftImages))
            alert('NFT Image uploaded successfully!')
        }
        reader.readAsDataURL(file)
    }

    // --- Matching Logic ---
    const calculateMatch = (candidate, position) => {
        if (!candidate || !position) return { score: 0, details: [] }

        let score = 70 // Base score
        const details = []

        // 1. DISC Combo Match
        // Simple heuristic: First letter match = good, Exact match = excellent
        const cDisc = candidate.discCombo || ''
        const pDisc = position.idealDisc || ''

        if (cDisc === pDisc) {
            score += 20
            details.push({ type: 'good', text: 'Perfect DISC Profile Match' })
        } else if (cDisc[0] === pDisc[0]) {
            score += 10
            details.push({ type: 'good', text: 'Primary Trait Match' })
        } else if (cDisc.includes(pDisc[0])) {
            score += 5
            details.push({ type: 'neutral', text: 'Partial Trait Overlap' })
        } else {
            score -= 10
            details.push({ type: 'warn', text: 'Different Behavioral Style' })
        }

        // 2. Risk Style (Inferred from role defaults if not in position object, but we assume simple logic)
        // E.g. Sales needs 'attack', Finance needs 'defense'
        // This would require more detailed position data. We'll simulate:
        if (position.department === 'Sales' && candidate.riskType === 'attack') {
            score += 5
            details.push({ type: 'good', text: 'Aligned Risk Tolerance' })
        }

        // 3. Experience/Keyword (Mock)
        if (candidate.userPosition === position.title) {
            score += 10
            details.push({ type: 'good', text: 'Direct Position Experience' })
        }

        return { score: Math.min(100, Math.max(0, score)), details }
    }

    const openMatchModal = (candidate) => {
        setSelectedCandidate(candidate)
        setSelectedPosition(positions[0] || null)
        setShowMatchModal(true)
    }

    const exportMatchPDF = async () => {
        setIsLoading(true)
        try {
            await document.fonts.ready
            const element = document.getElementById('match-report-content')
            if (!element) return

            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#1a1a2e',
                logging: false,
                windowWidth: 800
            })
            const imgData = canvas.toDataURL('image/png')
            const pdf = new jsPDF('p', 'mm', 'a4')
            const pdfWidth = pdf.internal.pageSize.getWidth()
            const imgProps = pdf.getImageProperties(imgData)
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
            pdf.save(`match-report-${selectedCandidate?.userName || 'candidate'}.pdf`)
        } catch (error) {
            console.error('PDF export failed', error)
            alert('Failed to generate PDF report.')
        } finally {
            setIsLoading(false)
        }
    }

    const matchResult = calculateMatch(selectedCandidate, selectedPosition)

    return (
        <div className="page" style={styles.page}>
            <div className="container">
                {/* Header */}
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>{lang.title}</h1>
                        <p style={styles.subtitle}>{lang.subtitle}</p>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div style={styles.navTabs}>
                    <button
                        style={{ ...styles.navTab, ...(activeTab === 'candidates' ? styles.navTabActive : {}) }}
                        onClick={() => setActiveTab('candidates')}
                    >
                        {lang.candidates}
                    </button>
                    <button
                        style={{ ...styles.navTab, ...(activeTab === 'positions' ? styles.navTabActive : {}) }}
                        onClick={() => setActiveTab('positions')}
                    >
                        {lang.positions}
                    </button>
                    <button
                        style={{ ...styles.navTab, ...(activeTab === 'content' ? styles.navTabActive : {}) }}
                        onClick={() => setActiveTab('content')}
                    >
                        Content Manager
                    </button>
                </div>

                {/* Content Area */}
                <div style={styles.content}>
                    {activeTab === 'candidates' && (
                        <>
                            {/* Candidates List */}
                            <div style={styles.toolbar}>
                                <input
                                    type="text"
                                    placeholder={lang.search}
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    style={styles.searchInput}
                                />
                                <div style={styles.stats}>
                                    <span>{lang.totalCandidates}: {employees.length}</span>
                                </div>
                            </div>

                            <div className="card" style={styles.gridCard}>
                                <table style={styles.table}>
                                    <thead>
                                        <tr>
                                            <th style={styles.th}>{lang.name}</th>
                                            <th style={styles.th}>{lang.position}</th>
                                            <th style={styles.th}>{lang.disc}</th>
                                            <th style={styles.th}>{lang.date}</th>
                                            <th style={styles.th}>NFT Pic</th>
                                            <th style={styles.th}>{lang.actions}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredEmployees.map(emp => (
                                            <tr key={emp.id} style={styles.tr}>
                                                <td style={styles.td}>
                                                    <div style={styles.userCell}>
                                                        <div style={styles.avatar}>{emp.userName?.[0]}</div>
                                                        <div>
                                                            <div style={styles.userName}>{emp.userName}</div>
                                                            <div style={styles.userPhone}>{emp.id}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td style={styles.td}>{emp.userPosition}</td>
                                                <td style={styles.td}><span style={styles.badge}>{emp.discCombo}</span></td>
                                                <td style={styles.td}>{emp.testDate}</td>
                                                <td style={styles.td}>
                                                    <div style={styles.nftActions}>
                                                        {nftImages[emp.id] ?
                                                            <img src={nftImages[emp.id]} style={styles.nftPreview} alt="NFT" onClick={() => window.open(nftImages[emp.id])} /> :
                                                            <label style={styles.uploadLabel}>
                                                                Upload
                                                                <input type="file" hidden accept="image/*" onChange={e => handleNftUpload(emp.id, e.target.files[0])} />
                                                            </label>
                                                        }
                                                        {nftImages[emp.id] && (
                                                            <button style={styles.btnSmall} onClick={() => {
                                                                const newNfts = { ...nftImages }; delete newNfts[emp.id];
                                                                setNftImages(newNfts);
                                                                localStorage.setItem('dna_nft_images', JSON.stringify(newNfts));
                                                            }}>X</button>
                                                        )}
                                                    </div>
                                                </td>
                                                <td style={styles.td}>
                                                    <div style={styles.actions}>
                                                        <button style={styles.btnSmall} onClick={() => setViewingEmployee(emp)}>
                                                            View
                                                        </button>
                                                        <button style={styles.btnSmall} onClick={() => openMatchModal(emp)}>
                                                            {lang.analyze}
                                                        </button>
                                                        <button style={{ ...styles.btnSmall, color: 'var(--accent-danger)' }} onClick={() => handleDelete(emp.id)}>
                                                            {lang.delete}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}

                    {activeTab === 'content' && (
                        <div style={styles.contentGrid}>
                            <div className="card" style={{ padding: 'var(--space-lg)' }}>
                                <h3 style={{ marginBottom: 'var(--space-md)' }}>Profile Overrides</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                                    Customize the descriptions, titles, and traits for each temperament combo.
                                </p>
                                <div style={styles.profileList}>
                                    {Object.entries(profilesData.discCombos).map(([id, data]) => (
                                        <div key={id} style={styles.profileItem}>
                                            <div style={styles.profileHeader}>
                                                <span style={styles.profileEmoji}>{data.emoji}</span>
                                                <div>
                                                    <div style={styles.profileName}>{id}: {contentOverrides[id]?.title?.[language] || data.title[language]}</div>
                                                    <div style={styles.profileMeta}>{data.animals.primary} + {data.animals.secondary}</div>
                                                </div>
                                                <button className="btn btn-secondary" style={{ marginLeft: 'auto' }} onClick={() => setEditingProfile(id)}>Edit</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'positions' && (
                        <>
                            <div style={styles.toolbar}>
                                <button className="btn btn-primary" onClick={() => setEditingPosition({})}>
                                    + {lang.addPosition}
                                </button>
                            </div>

                            <div style={styles.positionsGrid}>
                                {positions.map(pos => (
                                    <div key={pos.id} className="card" style={styles.positionCard}>
                                        <div style={styles.posHeader}>
                                            <h3 style={styles.posTitle}>{pos.title}</h3>
                                            <span style={styles.deptBadge}>{pos.department}</span>
                                        </div>
                                        <div style={styles.posMeta}>
                                            <strong>{lang.idealDisc}:</strong> {pos.idealDisc}
                                        </div>
                                        <div style={styles.posMeta}>
                                            <strong>{lang.idealTraits}:</strong> {pos.traits?.join(', ')}
                                        </div>
                                        <div style={styles.posActions}>
                                            <button style={styles.btnIcon} onClick={() => setEditingPosition(pos)}>✏️</button>
                                            <button style={styles.btnIcon} onClick={() => handleDeletePosition(pos.id)}>🗑️</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Match Modal */}
            {showMatchModal && selectedCandidate && (
                <div style={styles.modalOverlay} onClick={() => setShowMatchModal(false)}>
                    <div style={styles.modal} onClick={e => e.stopPropagation()}>
                        <div id="match-report-content" style={{ padding: '20px', background: '#1a1a2e', borderRadius: 'var(--radius-lg)' }}>
                            <h2 style={styles.modalTitle}>{lang.matchReport}: {selectedCandidate.userName}</h2>

                            <div style={styles.matchControls}>
                                <label>{lang.position}:</label>
                                <select
                                    style={styles.select}
                                    value={selectedPosition?.id}
                                    onChange={e => setSelectedPosition(positions.find(p => p.id === parseInt(e.target.value)))}
                                >
                                    {positions.map(p => (
                                        <option key={p.id} value={p.id}>{p.title} - {p.department}</option>
                                    ))}
                                </select>
                            </div>

                            {selectedPosition && (
                                <div style={styles.matchResult}>
                                    <div style={styles.scoreCircle}>
                                        <span style={styles.scoreNum}>{matchResult.score}%</span>
                                        <span style={styles.scoreLabel}>{lang.matchScore}</span>
                                    </div>
                                    <div style={styles.matchDetails}>
                                        <h4 style={styles.detailTitle}>{lang.strengths} & {lang.gaps}</h4>
                                        <ul style={styles.detailList}>
                                            {matchResult.details.map((d, i) => (
                                                <li key={i} style={{ color: d.type === 'good' ? '#06d6a0' : d.type === 'warn' ? '#ef476f' : 'var(--text-secondary)' }}>
                                                    {d.type === 'good' ? '✓' : d.type === 'warn' ? '⚠' : '•'} {d.text}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowMatchModal(false)}>
                                {lang.cancel}
                            </button>
                            <button className="btn btn-primary" style={{ flex: 1 }} onClick={exportMatchPDF} disabled={isLoading}>
                                {isLoading ? 'Generating...' : 'Export PDF'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Profile Modal */}
            {editingProfile && (
                <div style={styles.modalOverlay} onClick={() => setEditingProfile(null)}>
                    <div style={{ ...styles.modal, maxWidth: '800px' }} onClick={e => e.stopPropagation()}>
                        <h2 style={styles.modalTitle}>Edit Profile: {editingProfile}</h2>

                        <div style={styles.formGrid}>
                            <div style={styles.formGroup}>
                                <label>Title (EN)</label>
                                <input
                                    className="input-field"
                                    value={contentOverrides[editingProfile]?.title?.en || profilesData.discCombos[editingProfile].title.en}
                                    onChange={e => handleSaveOverride(editingProfile, 'title', e.target.value, 'en')}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label>Title (CN)</label>
                                <input
                                    className="input-field"
                                    value={contentOverrides[editingProfile]?.title?.cn || profilesData.discCombos[editingProfile].title.cn}
                                    onChange={e => handleSaveOverride(editingProfile, 'title', e.target.value, 'cn')}
                                />
                            </div>
                        </div>

                        <div style={styles.formGroup}>
                            <label>Description (EN)</label>
                            <textarea
                                className="input-field"
                                style={{ height: '100px' }}
                                value={contentOverrides[editingProfile]?.description?.en || profilesData.discCombos[editingProfile].description.en}
                                onChange={e => handleSaveOverride(editingProfile, 'description', e.target.value, 'en')}
                            />
                        </div>
                        <div style={styles.formGroup}>
                            <label>Description (CN)</label>
                            <textarea
                                className="input-field"
                                style={{ height: '100px' }}
                                value={contentOverrides[editingProfile]?.description?.cn || profilesData.discCombos[editingProfile].description.cn}
                                onChange={e => handleSaveOverride(editingProfile, 'description', e.target.value, 'cn')}
                            />
                        </div>

                        <div style={styles.modalActions}>
                            <button className="btn btn-primary" onClick={() => setEditingProfile(null)}>Done</button>
                        </div>
                    </div>
                </div>
            )}

            {/* View Candidate Data Modal */}
            {viewingEmployee && (
                <div style={styles.modalOverlay} onClick={() => setViewingEmployee(null)}>
                    <div style={{ ...styles.modal, maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
                        <h2 style={styles.modalTitle}>Candidate Profile: {viewingEmployee.userName}</h2>
                        <div style={styles.viewGrid}>
                            <div style={styles.viewItem}><label style={{ fontWeight: 'bold' }}>DISC:</label> <span>{viewingEmployee.discCombo}</span></div>
                            <div style={styles.viewItem}><label style={{ fontWeight: 'bold' }}>MBTI:</label> <span>{viewingEmployee.mbtiType}</span></div>
                            <div style={styles.viewItem}><label style={{ fontWeight: 'bold' }}>Energy:</label> <span>{viewingEmployee.energyType}</span></div>
                            <div style={styles.viewItem}><label style={{ fontWeight: 'bold' }}>Risk:</label> <span>{viewingEmployee.riskType}</span></div>
                            <div style={styles.viewItem}><label style={{ fontWeight: 'bold' }}>Date:</label> <span>{viewingEmployee.testDate}</span></div>
                            <div style={styles.viewItem}><label style={{ fontWeight: 'bold' }}>Phone/ID:</label> <span>{viewingEmployee.id}</span></div>
                        </div>
                        <div style={styles.modalActions}>
                            <button className="btn btn-primary" onClick={() => setViewingEmployee(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Position Modal */}
            {editingPosition && (
                <div style={styles.modalOverlay} onClick={() => setEditingPosition(null)}>
                    <div style={styles.modal} onClick={e => e.stopPropagation()}>
                        <h2 style={styles.modalTitle}>{editingPosition.id ? lang.edit : lang.addPosition}</h2>
                        <div style={styles.formGroup}><label>{lang.positionTitle}</label><input className="input-field" value={editingPosition.title || ''} onChange={e => setEditingPosition({ ...editingPosition, title: e.target.value })} /></div>
                        <div style={styles.formGroup}><label>{lang.department}</label><input className="input-field" value={editingPosition.department || ''} onChange={e => setEditingPosition({ ...editingPosition, department: e.target.value })} /></div>
                        <div style={styles.formGroup}><label>{lang.idealDisc} (e.g. DI, SC)</label><input className="input-field" value={editingPosition.idealDisc || ''} onChange={e => setEditingPosition({ ...editingPosition, idealDisc: e.target.value })} /></div>
                        <div style={styles.modalActions}>
                            <button className="btn btn-secondary" onClick={() => setEditingPosition(null)}>{lang.cancel}</button>
                            <button className="btn btn-primary" onClick={() => handleSavePosition(editingPosition)}>{lang.save}</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

const styles = {
    page: { minHeight: '100vh', background: 'var(--bg-secondary)', paddingTop: '160px', paddingBottom: 'var(--space-3xl)' },
    container: { maxWidth: '1200px', margin: '0 auto', padding: '0 var(--space-lg)' },
    header: { marginBottom: 'var(--space-xl)' },
    title: { fontSize: '2rem', marginBottom: 'var(--space-xs)' },
    subtitle: { color: 'var(--text-secondary)' },
    navTabs: { display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)', borderBottom: '1px solid var(--border-glass)' },
    navTab: { padding: 'var(--space-md) var(--space-xl)', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1rem', fontWeight: 600, borderBottom: '2px solid transparent' },
    navTabActive: { color: 'var(--accent-primary)', borderBottomColor: 'var(--accent-primary)' },
    toolbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' },
    searchInput: { width: '300px', padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', background: 'var(--bg-tertiary)', color: 'var(--text-primary)' },
    stats: { color: 'var(--text-secondary)' },
    gridCard: { padding: 0, overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse' },
    th: { textAlign: 'left', padding: 'var(--space-md)', background: 'var(--bg-tertiary)', color: 'var(--text-secondary)', fontSize: '0.75rem', textTransform: 'uppercase' },
    tr: { borderBottom: '1px solid var(--border-glass)' },
    td: { padding: 'var(--space-md)' },
    userCell: { display: 'flex', alignItems: 'center', gap: 'var(--space-md)' },
    avatar: { width: '40px', height: '40px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
    userName: { fontWeight: 600 },
    userPhone: { fontSize: '0.75rem', color: 'var(--text-muted)' },
    badge: { background: 'rgba(0,245,212,0.1)', color: 'var(--accent-primary)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' },
    nftActions: { display: 'flex', alignItems: 'center', gap: '8px' },
    nftPreview: { width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px', cursor: 'pointer', border: '1px solid var(--border-glass)' },
    uploadLabel: { fontSize: '0.8rem', color: 'var(--accent-primary)', cursor: 'pointer', textDecoration: 'underline' },
    actions: { display: 'flex', gap: '10px' },
    btnSmall: { background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 600 },
    positionsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-lg)' },
    positionCard: { padding: 'var(--space-lg)', position: 'relative' },
    posHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)' },
    posTitle: { margin: 0, fontSize: '1.25rem' },
    deptBadge: { background: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem' },
    posMeta: { marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' },
    posActions: { display: 'flex', gap: '10px', marginTop: 'var(--space-md)' },
    btnIcon: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' },
    contentGrid: { display: 'grid', gap: 'var(--space-lg)' },
    profileList: { display: 'grid', gap: 'var(--space-sm)' },
    profileItem: { padding: 'var(--space-md)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' },
    profileHeader: { display: 'flex', alignItems: 'center', gap: 'var(--space-md)' },
    profileEmoji: { fontSize: '1.5rem' },
    profileName: { fontWeight: 600 },
    profileMeta: { fontSize: '0.8rem', color: 'var(--text-secondary)' },
    formGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' },
    viewGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
    viewItem: { display: 'flex', flexDirection: 'column', gap: '4px' },
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '20px' },
    modal: { background: 'var(--bg-secondary)', padding: '30px', borderRadius: 'var(--radius-lg)', width: '500px', maxWidth: '90%', maxHeight: '90vh', overflowY: 'auto', border: '1px solid var(--border-glass)' },
    modalTitle: { margin: '0 0 20px 0' },
    matchControls: { marginBottom: '20px' },
    select: { width: '100%', padding: '10px', background: 'var(--bg-tertiary)', border: '1px solid var(--border-glass)', color: '#fff', borderRadius: 'var(--radius-sm)' },
    matchResult: { display: 'flex', gap: '20px', alignItems: 'center', background: 'var(--bg-tertiary)', padding: '20px', borderRadius: 'var(--radius-md)' },
    scoreCircle: { width: '80px', height: '80px', borderRadius: '50%', border: '4px solid var(--accent-primary)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' },
    scoreNum: { fontSize: '1.5rem', fontWeight: 'bold' },
    scoreLabel: { fontSize: '0.6rem', textTransform: 'uppercase' },
    matchDetails: { flex: 1 },
    detailTitle: { margin: '0 0 10px 0', fontSize: '1rem' },
    detailList: { listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem' },
    formGroup: { marginBottom: '15px', display: 'flex', flexDirection: 'column', gap: '5px' },
    modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' },
}
