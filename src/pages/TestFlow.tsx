import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { questions, QuestionDef } from '../data/questions';
import { scoreAll, AnswersPayload } from '../utils/scoring';

interface TestFlowProps {
    userData: any;
    setTestResults: (results: any) => void;
    language?: string;
}

const shuffleArray = (array: string[]) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

const TestFlow: React.FC<TestFlowProps> = ({ userData, setTestResults, language = 'en' }) => {
    const [answers, setAnswers] = useState<AnswersPayload>({});
    const [order, setOrder] = useState<string[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isReady, setIsReady] = useState(false);

    const navigate = useNavigate();
    const isZh = language === 'zh' || language === 'cn';

    useEffect(() => {
        // Initialize test order and answers
        const userPhone = userData?.phone || '';
        const savedAnswers = localStorage.getItem(`dna_draft_${userPhone}`) || localStorage.getItem('dna_assessment_answers');
        const savedOrder = localStorage.getItem(`dna_order_${userPhone}`) || localStorage.getItem('dna_assessment_order');

        if (savedOrder) {
            try {
                setOrder(JSON.parse(savedOrder));
            } catch (e) {
                console.error("Parse error savedOrder", e);
            }
        } else {
            const regularIds = questions.filter(q => q.id !== 'Q50').map(q => q.id);
            const shuffled = shuffleArray(regularIds);
            shuffled.push('Q50'); // Force DOB to be the last question
            setOrder(shuffled);
            const userPhone = userData?.phone || '';
            localStorage.setItem(`dna_order_${userPhone}`, JSON.stringify(shuffled));
        }

        if (savedAnswers) {
            try {
                const parsed = JSON.parse(savedAnswers);
                setAnswers(parsed);
                // Attempt to resume at the first unanswered question
                const o = savedOrder ? JSON.parse(savedOrder) : [];
                if (o.length > 0) {
                    const firstUnanswered = o.findIndex((id: string) => parsed[id] === undefined || parsed[id] === '');
                    if (firstUnanswered !== -1) {
                        setCurrentIndex(firstUnanswered);
                    } else {
                        setCurrentIndex(o.length - 1); // all answered
                    }
                }
            } catch (e) {
                console.error("Could not parse saved answers", e);
            }
        }

        setIsReady(true);
    }, []);

    // Save progress
    useEffect(() => {
        if (Object.keys(answers).length > 0) {
            const userPhone = userData?.phone || '';
            localStorage.setItem(`dna_draft_${userPhone}`, JSON.stringify(answers));
        }
    }, [answers]);

    if (!isReady || order.length === 0) return null;

    const currentQuestionId = order[currentIndex];
    const currentQuestion = questions.find(q => q.id === currentQuestionId)!;

    const handleAnswerChange = (qid: string, value: string | number) => {
        setAnswers(prev => ({
            ...prev,
            [qid]: value
        }));

        // Auto advance for scale questions
        if (typeof value === 'number') {
            setTimeout(() => {
                if (currentIndex < order.length - 1) {
                    setCurrentIndex(prev => prev + 1);
                }
            }, 300);
        }
    };

    const isQuestionComplete = (qid: string) => {
        return answers[qid] !== undefined && answers[qid] !== '';
    };

    const handleNext = () => {
        if (!isQuestionComplete(currentQuestion.id)) return; // Prevent skip without an answer
        if (currentIndex < order.length - 1) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    const handleSubmit = () => {
        const results = scoreAll(answers);
        setTestResults(results);

        const userPhone = userData?.phone || '';

        // Save results to user's phone identity
        const dateStr = new Date().toISOString().split('T')[0];
        const fullData = {
            ...results,
            userName: userData?.name || 'Unknown',
            userPosition: userData?.position || 'Unknown',
            gender: userData?.gender || '',
            testDate: dateStr,
            testTime: new Date().toLocaleTimeString(),
            discCombo: results.disc.code,
            mbtiType: results.mbti.type,
            energyType: results.mbti.scores.E >= results.mbti.scores.I ? 'Extrovert' : 'Introvert',
            riskType: results.riskAppetite.level,
        };

        if (userPhone) {
            localStorage.setItem(`dna_results_${userPhone}`, JSON.stringify(fullData));
            localStorage.removeItem(`dna_draft_${userPhone}`);
            localStorage.removeItem(`dna_order_${userPhone}`);
        }

        // Clean up legacy keys
        localStorage.removeItem('dna_assessment_answers');
        localStorage.removeItem('dna_assessment_order');

        navigate('/results');
    };

    const getProgress = () => {
        const answeredCount = order.filter(id => isQuestionComplete(id)).length;
        return Math.round((answeredCount / order.length) * 100);
    };

    const isLastItem = currentIndex === order.length - 1;
    const isAllComplete = order.every(id => isQuestionComplete(id));

    return (
        <div className="page" style={{ padding: '2rem 1rem', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

            {/* Progress Bar */}
            <div style={{ width: '100%', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <span>{isZh ? '测评进度' : 'Progress'}</span>
                    <span>{getProgress()}%</span>
                </div>
                <div style={{ background: 'var(--bg-tertiary)', borderRadius: '8px', height: '8px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${getProgress()}%`, background: 'var(--accent-primary)', transition: 'width 0.3s ease' }}></div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {currentIndex + 1} / {order.length}
                </div>
            </div>

            {/* Question Card */}
            <div className="card" style={{ width: '100%', padding: '3rem 2rem', marginBottom: '2rem', textAlign: 'center', minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem', lineHeight: '1.4' }}>
                    {currentQuestion.textEn}
                </h3>
                {isZh && (
                    <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
                        {currentQuestion.textZh}
                    </p>
                )}

                <div style={{ marginTop: '2rem' }}>
                    {currentQuestion.type === 'scale' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', gap: '0.5rem', maxWidth: '500px' }}>
                                {[1, 2, 3, 4, 5].map(val => {
                                    const isSelected = answers[currentQuestion.id] === val;
                                    return (
                                        <button
                                            key={val}
                                            onClick={() => handleAnswerChange(currentQuestion.id, val)}
                                            style={{
                                                flex: 1,
                                                padding: '1.5rem 0.5rem',
                                                borderRadius: '12px',
                                                border: `2px solid ${isSelected ? 'var(--accent-primary)' : 'var(--bg-tertiary)'}`,
                                                background: isSelected ? 'rgba(0, 245, 212, 0.1)' : 'var(--bg-tertiary)',
                                                color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)',
                                                cursor: 'pointer',
                                                fontSize: '1.2rem',
                                                fontWeight: 'bold',
                                                transition: 'all 0.2s',
                                                boxShadow: isSelected ? '0 0 15px rgba(0, 245, 212, 0.3)' : 'none'
                                            }}
                                        >
                                            {val}
                                        </button>
                                    );
                                })}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: '500px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                <span>{isZh ? '非常不同意' : 'Strongly Disagree'}</span>
                                <span>{isZh ? '非常同意' : 'Strongly Agree'}</span>
                            </div>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <input
                                type="date"
                                className="input-field"
                                value={(answers[currentQuestion.id] as string) || ''}
                                onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                                style={{ padding: '1rem', width: '100%', maxWidth: '300px', fontSize: '1.1rem', background: 'var(--bg-tertiary)', color: 'white', colorScheme: 'dark' }}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <button
                    className="btn"
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    style={{ opacity: currentIndex === 0 ? 0.3 : 1, background: 'var(--bg-tertiary)', color: 'white' }}
                >
                    {isZh ? '上一题' : 'Prev'}
                </button>

                {isLastItem ? (
                    <button
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={!isAllComplete}
                        style={{ opacity: !isAllComplete ? 0.5 : 1 }}
                    >
                        {isZh ? '提交测试' : 'Submit'}
                    </button>
                ) : (
                    <button
                        className="btn"
                        onClick={handleNext}
                        disabled={!isQuestionComplete(currentQuestion.id)}
                        style={{ opacity: !isQuestionComplete(currentQuestion.id) ? 0.3 : 1, background: 'var(--bg-tertiary)', color: 'white' }}
                    >
                        {isZh ? '下一题' : 'Next'}
                    </button>
                )}
            </div>

        </div>
    );
};

export default TestFlow;
