import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login({ setUserData, language, setLanguage }) {
    const navigate = useNavigate()
    const [phone, setPhone] = useState('')
    const [name, setName] = useState('')
    const [position, setPosition] = useState('')
    const [customPosition, setCustomPosition] = useState('')
    const [gender, setGender] = useState('')
    const [isNewUser, setIsNewUser] = useState(null)
    const [isChecking, setIsChecking] = useState(false)
    const [existingUser, setExistingUser] = useState(null)
    const [hasDraft, setHasDraft] = useState(false)

    const t = {
        en: {
            title: "Start Your Assessment",
            subtitle: "Enter your phone number to continue. If you've taken the test before, we'll load your previous results for comparison.",
            phoneLabel: "Phone Number",
            phonePlaceholder: "012-3456-7890",
            continue: "Continue",
            checking: "Checking...",
            newUser: "New User Registration",
            welcomeBack: "Welcome Back!",
            nameLabel: "Full Name",
            namePlaceholder: "Enter your full name",
            genderLabel: "Gender",
            genderPlaceholder: "Select gender...",
            genderMale: "Male",
            genderFemale: "Female",
            positionLabel: "Position Applied For",
            positionPlaceholder: "Select a position...",
            lastAssessment: "Last Assessment",
            compareNote: "Your new results will be compared with your previous assessment.",
            startAssessment: "Start Assessment",
            resumeDraft: "Resume Draft",
            disclaimer: "⚠️ This is a behavioral assessment, not a diagnostic tool. There are no right or wrong answers.",
            beforeYouBegin: "Before You Begin",
            instructions: [
                "📋 50 questions, takes 15-20 minutes",
                "✨ Rate each statement from 1 (Strongly Disagree) to 5 (Strongly Agree)",
                "⚡ Don't overthink - go with your first instinct",
                "🔒 Your results are confidential"
            ],
            positions: {
                "": "Select a position...",
                "Sales": "Sales",
                "Operations": "Operations",
                "Finance": "Finance",
                "IT": "IT / Technology",
                "Leadership": "Leadership / Management",
                "Other": "Other"
            },
            hasDraftMsg: "You have an incomplete test. Resume or start over?",
            startOver: "Start Over"
        },
        cn: {
            title: "开始测评",
            subtitle: "输入您的手机号码继续。如果您之前做过测评，我们将加载您的历史结果进行对比。",
            phoneLabel: "手机号码",
            phonePlaceholder: "012-3456-7890",
            continue: "继续",
            checking: "检查中...",
            newUser: "新用户注册",
            welcomeBack: "欢迎回来！",
            nameLabel: "姓名",
            namePlaceholder: "请输入您的姓名",
            genderLabel: "性别",
            genderPlaceholder: "请选择性别...",
            genderMale: "男",
            genderFemale: "女",
            positionLabel: "申请职位",
            positionPlaceholder: "请选择职位...",
            lastAssessment: "上次测评",
            compareNote: "您的新结果将与之前的测评进行比较。",
            startAssessment: "开始测评",
            resumeDraft: "继续未完成的测评",
            disclaimer: "⚠️ 这是行为评估，不是诊断工具。答案没有对错之分。",
            beforeYouBegin: "开始之前",
            instructions: [
                "📋 50 道题目，约需 15-20 分钟",
                "✨ 请按照 1（非常不同意）至 5（非常同意）给每句话打分",
                "⚡ 不要过度思考 - 顺从您的第一直觉",
                "🔒 您的结果保密"
            ],
            positions: {
                "": "请选择职位...",
                "Sales": "销售",
                "Operations": "运营",
                "Finance": "财务",
                "IT": "IT / 技术",
                "Leadership": "领导 / 管理",
                "Other": "其他"
            },
            hasDraftMsg: "您有未完成的测评。继续还是重新开始？",
            startOver: "重新开始"
        }
    }

    const lang = t[language] || t.en

    // Format phone number as user types
    const formatPhone = (value) => {
        const numbers = value.replace(/\D/g, '')
        if (numbers.length <= 3) return numbers
        if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`
        return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`
    }

    const handlePhoneChange = (e) => {
        const formatted = formatPhone(e.target.value)
        setPhone(formatted)
    }

    // Check for existing draft when phone changes
    useEffect(() => {
        if (phone.replace(/\D/g, '').length >= 10) {
            const draft = localStorage.getItem(`dna_draft_${phone.replace(/\D/g, '')}`)
            setHasDraft(!!draft)
        } else {
            setHasDraft(false)
        }
    }, [phone])

    const checkPhoneNumber = () => {
        setIsChecking(true)
        const phoneDigits = phone.replace(/\D/g, '')

        // Check localStorage for existing results
        const existingResults = localStorage.getItem(`dna_results_${phoneDigits}`)

        setTimeout(() => {
            if (existingResults) {
                const parsed = JSON.parse(existingResults)
                setIsNewUser(false)
                setExistingUser({
                    name: parsed.userName || 'Previous User',
                    position: parsed.userPosition || 'Unknown',
                    gender: parsed.gender || '',
                    lastTestDate: parsed.testDate,
                    hasHistory: true,
                    previousResults: parsed
                })
                // Pre-fill gender/birthdate if available in history for re-confirmation if we wanted to edit
            } else {
                setIsNewUser(true)
                setExistingUser(null)
            }
            setIsChecking(false)
        }, 800)
    }

    const handleStartTest = (resumeDraft = false) => {
        const phoneDigits = phone.replace(/\D/g, '')

        const finalPosition = position === 'Other' ? customPosition : position

        const userData = isNewUser
            ? { phone: phoneDigits, name, gender, position: finalPosition, isNew: true }
            : { phone: phoneDigits, ...existingUser, isNew: false }

        // If existing user has no gender saved (from old version), we might want to ask? 
        // For simplicity, we assume existing profiles might lack gender until updated.

        setUserData(userData)

        if (resumeDraft) {
            navigate('/test?resume=true')
        } else {
            // Clear any existing draft
            localStorage.removeItem(`dna_draft_${phoneDigits}`)
            navigate('/test')
        }
    }

    const handleClearDraft = () => {
        const phoneDigits = phone.replace(/\D/g, '')
        localStorage.removeItem(`dna_draft_${phoneDigits}`)
        setHasDraft(false)
    }

    const isPhoneValid = phone.replace(/\D/g, '').length >= 10

    return (
        <div className="page" style={styles.page}>
            <div className="container" style={styles.container}>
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
                        中文
                    </button>
                </div>

                {/* Header */}
                <div style={styles.header} className="animate-fadeInUp">
                    <h1 style={styles.title}>{lang.title}</h1>
                    <p style={styles.subtitle}>{lang.subtitle}</p>
                </div>

                {/* Form Card */}
                <div className="card" style={styles.formCard}>
                    {/* Step 1: Phone Input */}
                    <div style={styles.step}>
                        <div style={styles.stepHeader}>
                            <div style={styles.stepNumber}>1</div>
                            <span style={styles.stepTitle}>{lang.phoneLabel}</span>
                        </div>

                        <div className="input-group">
                            <label className="input-label">{lang.phoneLabel}</label>
                            <input
                                type="tel"
                                className="input-field"
                                placeholder={lang.phonePlaceholder}
                                value={phone}
                                onChange={handlePhoneChange}
                                maxLength={13}
                            />
                        </div>

                        {/* Draft notification */}
                        {hasDraft && isNewUser === null && (
                            <div style={styles.draftNotice}>
                                <span>📝</span>
                                <span>{lang.hasDraftMsg}</span>
                            </div>
                        )}

                        {isNewUser === null && (
                            <button
                                className="btn btn-primary"
                                onClick={checkPhoneNumber}
                                disabled={!isPhoneValid || isChecking}
                                style={{
                                    width: '100%',
                                    opacity: isPhoneValid ? 1 : 0.5,
                                    cursor: isPhoneValid ? 'pointer' : 'not-allowed'
                                }}
                            >
                                {isChecking ? (
                                    <span className="animate-pulse">{lang.checking}</span>
                                ) : (
                                    lang.continue
                                )}
                            </button>
                        )}
                    </div>

                    {/* Step 2: User Detection Result */}
                    {isNewUser !== null && (
                        <div style={styles.step} className="animate-fadeInUp">
                            <div style={styles.stepHeader}>
                                <div style={styles.stepNumber}>2</div>
                                <span style={styles.stepTitle}>
                                    {isNewUser ? lang.newUser : lang.welcomeBack}
                                </span>
                            </div>

                            {isNewUser ? (
                                // New User Form
                                <>
                                    <div className="input-group">
                                        <label className="input-label">{lang.nameLabel}</label>
                                        <input
                                            type="text"
                                            className="input-field"
                                            placeholder={lang.namePlaceholder}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">{lang.genderLabel}</label>
                                        <select
                                            className="input-field"
                                            value={gender}
                                            onChange={(e) => setGender(e.target.value)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <option value="">{lang.genderPlaceholder}</option>
                                            <option value="male">{lang.genderMale}</option>
                                            <option value="female">{lang.genderFemale}</option>
                                        </select>
                                    </div>

                                    <div className="input-group">
                                        <label className="input-label">{lang.positionLabel}</label>
                                        <select
                                            className="input-field"
                                            value={position}
                                            onChange={(e) => setPosition(e.target.value)}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            {Object.entries(lang.positions).map(([key, value]) => (
                                                <option key={key} value={key}>{value}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {position === 'Other' && (
                                        <div className="input-group animate-fadeInUp">
                                            <input
                                                type="text"
                                                className="input-field"
                                                placeholder={language === 'cn' ? "请输入职位名称" : "Enter position name"}
                                                value={customPosition}
                                                onChange={(e) => setCustomPosition(e.target.value)}
                                                autoFocus
                                            />
                                        </div>
                                    )}
                                </>
                            ) : (
                                // Existing User Info
                                <div style={styles.existingUserCard}>
                                    <div style={styles.userInfo}>
                                        <div style={styles.userAvatar}>
                                            {existingUser?.name?.charAt(0) || 'U'}
                                        </div>
                                        <div>
                                            <div style={styles.userName}>{existingUser?.name}</div>
                                            <div style={styles.userPosition}>
                                                {existingUser?.position}
                                                {existingUser?.gender ? ` • ${existingUser.gender === 'male' ? lang.genderMale : lang.genderFemale}` : ''}
                                            </div>
                                        </div>
                                    </div>

                                    <div style={styles.historyInfo}>
                                        <div style={styles.historyLabel}>{lang.lastAssessment}</div>
                                        <div style={styles.historyDate}>{existingUser?.lastTestDate}</div>
                                        <div style={styles.historyNote}>{lang.compareNote}</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Start Test Buttons */}
                    {isNewUser !== null && (
                        <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                            {hasDraft ? (
                                <div style={styles.draftButtons}>
                                    <button
                                        className="btn btn-primary btn-large"
                                        onClick={() => handleStartTest(true)}
                                        style={{ flex: 1 }}
                                    >
                                        {lang.resumeDraft}
                                    </button>
                                    <button
                                        className="btn btn-secondary"
                                        onClick={handleClearDraft}
                                        style={{ flex: 0 }}
                                    >
                                        {lang.startOver}
                                    </button>
                                </div>
                            ) : (
                                <button
                                    className="btn btn-primary btn-large"
                                    onClick={() => handleStartTest(false)}
                                    // Modified: Added gender check
                                    disabled={isNewUser && (!name || !position || !gender || (position === 'Other' && !customPosition))}
                                    style={{
                                        width: '100%',
                                        marginTop: 'var(--space-lg)',
                                        opacity: (isNewUser && (!name || !position || !gender || (position === 'Other' && !customPosition))) ? 0.5 : 1,
                                    }}
                                >
                                    {lang.startAssessment}
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </button>
                            )}

                            <p style={styles.disclaimer}>{lang.disclaimer}</p>
                        </div>
                    )}
                </div>

                {/* Instructions */}
                <div style={styles.instructions} className="animate-fadeInUp">
                    <h3 style={styles.instructionsTitle}>{lang.beforeYouBegin}</h3>
                    <ul style={styles.instructionsList}>
                        {lang.instructions.map((item, idx) => (
                            <li key={idx}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

const styles = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)',
        paddingTop: '160px',
        paddingBottom: 'var(--space-2xl)',
    },
    container: {
        maxWidth: '600px',
        margin: '0 auto',
    },
    langToggle: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 'var(--space-xs)',
        marginBottom: 'var(--space-lg)',
    },
    langBtn: {
        padding: '8px 16px',
        border: 'var(--border-glass)',
        borderRadius: 'var(--radius-sm)',
        background: 'transparent',
        color: 'var(--text-secondary)',
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: '0.875rem',
        transition: 'all var(--transition-fast)',
    },
    langBtnActive: {
        background: 'var(--accent-primary)',
        color: 'var(--bg-primary)',
        borderColor: 'var(--accent-primary)',
    },
    header: {
        textAlign: 'center',
        marginBottom: 'var(--space-2xl)',
    },
    title: {
        fontSize: '2.5rem',
        marginBottom: 'var(--space-md)',
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.0625rem',
        lineHeight: 1.6,
    },
    formCard: {
        padding: 'var(--space-2xl)',
    },
    step: {
        marginBottom: 'var(--space-xl)',
        paddingBottom: 'var(--space-xl)',
        borderBottom: 'var(--border-glass)',
    },
    stepHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)',
        marginBottom: 'var(--space-lg)',
    },
    stepNumber: {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        background: 'var(--gradient-primary)',
        color: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'JetBrains Mono', monospace",
        fontWeight: 700,
        fontSize: '0.875rem',
    },
    stepTitle: {
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 600,
        fontSize: '1.125rem',
    },
    inputHint: {
        display: 'block',
        color: 'var(--text-muted)',
        fontSize: '0.75rem',
        marginTop: 'var(--space-xs)',
    },
    draftNotice: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-sm)',
        padding: 'var(--space-md)',
        background: 'rgba(249, 199, 79, 0.1)',
        border: '1px solid rgba(249, 199, 79, 0.3)',
        borderRadius: 'var(--radius-md)',
        marginBottom: 'var(--space-md)',
        fontSize: '0.875rem',
        color: 'var(--accent-warning)',
    },
    draftButtons: {
        display: 'flex',
        gap: 'var(--space-md)',
        marginTop: 'var(--space-lg)',
    },
    existingUserCard: {
        background: 'var(--bg-tertiary)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-lg)',
    },
    userInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)',
        marginBottom: 'var(--space-lg)',
        paddingBottom: 'var(--space-lg)',
        borderBottom: 'var(--border-glass)',
    },
    userAvatar: {
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: 'var(--gradient-primary)',
        color: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        fontWeight: 700,
    },
    userName: {
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 700,
        fontSize: '1.25rem',
        marginBottom: '4px',
    },
    userPosition: {
        color: 'var(--text-secondary)',
        fontSize: '0.9375rem',
    },
    historyInfo: {
        textAlign: 'center',
    },
    historyLabel: {
        color: 'var(--text-muted)',
        fontSize: '0.75rem',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '4px',
    },
    historyDate: {
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '1.25rem',
        color: 'var(--accent-primary)',
        marginBottom: 'var(--space-sm)',
    },
    historyNote: {
        color: 'var(--text-secondary)',
        fontSize: '0.875rem',
    },
    disclaimer: {
        textAlign: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.8125rem',
        marginTop: 'var(--space-lg)',
        lineHeight: 1.5,
    },
    instructions: {
        marginTop: 'var(--space-2xl)',
        padding: 'var(--space-xl)',
        background: 'var(--bg-glass)',
        borderRadius: 'var(--radius-lg)',
        border: 'var(--border-glass)',
    },
    instructionsTitle: {
        fontSize: '1.125rem',
        marginBottom: 'var(--space-md)',
        fontFamily: "'Outfit', sans-serif",
    },
    instructionsList: {
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-sm)',
        color: 'var(--text-secondary)',
        fontSize: '0.9375rem',
    },
}
