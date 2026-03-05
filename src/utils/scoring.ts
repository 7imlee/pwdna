// Scoring logic according to the specification
// Answer format: record from Question ID (e.g. "Q1") to number (1-5) or string (for Q50)

export interface AnswersPayload {
    [key: string]: string | number;
}

export interface DiscResult {
    scores: { D: number; I: number; S: number; C: number };
    primary: string;
    secondary: string;
    code: string;
}

export interface MbtiResult {
    type: string;
    scores: { E: number; I: number; S: number; N: number; T: number; F: number; J: number; P: number };
    gaps: { EI: number; SN: number; TF: number; JP: number };
    confidence: string;
}

export interface RiskResult {
    score: number;
    level: string;
    percent: number;
}

export interface LoveLanguagesResult {
    scores: { "Words of Affirmation": number; "Quality Time": number; "Receiving Gifts": number; "Acts of Service": number; "Physical Touch": number };
    primary: string;
    secondary: string;
}

export interface VakResult {
    scores: { Visual: number; Auditory: number; Kinesthetic: number };
    primary: string;
    secondary: string;
}

export interface ProgasResult {
    scores: { Tiger: number; Bee: number; Dolphin: number; Penguin: number; Octopus: number };
    primary: string;
    secondary: string;
    note: string;
}

export interface LifePathResult {
    dob: string;
    number: number;
}

export interface RadarAxis {
    axis: string;
    value: number; // 0–100
}

export interface FinalResult {
    disc: DiscResult;
    mbti: MbtiResult;
    riskAppetite: RiskResult;
    loveLanguages: LoveLanguagesResult;
    vak: VakResult;
    progas: ProgasResult;
    lifePath: LifePathResult;
    radarAxes: RadarAxis[];
}

export const scoreAll = (answers: AnswersPayload): FinalResult => {
    const disc = scoreDisc(answers);
    const mbti = scoreMbti(answers);
    const risk = scoreRisk(answers);
    const loveLanguages = scoreLoveLanguages(answers);
    const vak = scoreVak(answers);
    const progas = scoreProgas(answers);
    const lifePath = {
        dob: String(answers['Q50'] || ''),
        number: calculateLifePath(String(answers['Q50'] || ''))
    };

    // Normalise DISC 4–20 → 0–100
    const norm4_20 = (raw: number) => Math.round(((raw - 4) / 16) * 100);
    // Normalise single MBTI question 1–5 → 0–100
    const norm1_5 = (raw: number) => Math.round(((raw - 1) / 4) * 100);

    const radarAxes: RadarAxis[] = [
        { axis: 'Drive', value: norm4_20(disc.scores.D) },
        { axis: 'Influence', value: norm4_20(disc.scores.I) },
        { axis: 'Stability', value: norm4_20(disc.scores.S) },
        { axis: 'Precision', value: norm4_20(disc.scores.C) },
        { axis: 'Risk Appetite', value: Math.round(risk.percent) },
        { axis: 'Social Energy', value: norm1_5(getNu(answers, 'Q17')) },
        { axis: 'Vision', value: norm1_5(getNu(answers, 'Q20')) },
        { axis: 'Logic', value: norm1_5(getNu(answers, 'Q21')) },
        { axis: 'Structure', value: norm1_5(getNu(answers, 'Q23')) },
        { axis: 'Adaptability', value: norm1_5(getNu(answers, 'Q49')) },
    ];

    return {
        disc,
        mbti,
        riskAppetite: risk,
        loveLanguages,
        vak,
        progas,
        lifePath,
        radarAxes
    };
};


export const getNu = (answers: AnswersPayload, qid: string): number => {
    const val = answers[qid];
    return typeof val === 'number' ? val : (parseInt(val as string) || 0);
};

export const scoreDisc = (answers: AnswersPayload): DiscResult => {
    const D = getNu(answers, 'Q1') + getNu(answers, 'Q5') + getNu(answers, 'Q9') + getNu(answers, 'Q13');
    const I = getNu(answers, 'Q2') + getNu(answers, 'Q6') + getNu(answers, 'Q10') + getNu(answers, 'Q14');
    const S = getNu(answers, 'Q3') + getNu(answers, 'Q7') + getNu(answers, 'Q11') + getNu(answers, 'Q15');
    const C = getNu(answers, 'Q4') + getNu(answers, 'Q8') + getNu(answers, 'Q12') + getNu(answers, 'Q16');

    const scoresMap = { D, I, S, C };
    const sorted = Object.entries(scoresMap).sort((a, b) => b[1] - a[1]);
    // simplistic tie-breaker: first by raw score, if tie, simple alphabetical pick 
    // (Full tie break rules normally use count of 5s etc, but for simple sorting this serves primary/second)

    // Real tie break implementation based on 5s / 4s
    const D_5s = [1, 5, 9, 13].filter(q => getNu(answers, `Q${q}`) === 5).length;
    const I_5s = [2, 6, 10, 14].filter(q => getNu(answers, `Q${q}`) === 5).length;
    const S_5s = [3, 7, 11, 15].filter(q => getNu(answers, `Q${q}`) === 5).length;
    const C_5s = [4, 8, 12, 16].filter(q => getNu(answers, `Q${q}`) === 5).length;

    const D_4s = [1, 5, 9, 13].filter(q => getNu(answers, `Q${q}`) >= 4).length;
    const I_4s = [2, 6, 10, 14].filter(q => getNu(answers, `Q${q}`) >= 4).length;
    const S_4s = [3, 7, 11, 15].filter(q => getNu(answers, `Q${q}`) >= 4).length;
    const C_4s = [4, 8, 12, 16].filter(q => getNu(answers, `Q${q}`) >= 4).length;

    const stats = {
        D: { val: D, fives: D_5s, fours: D_4s, id: 'D' },
        I: { val: I, fives: I_5s, fours: I_4s, id: 'I' },
        S: { val: S, fives: S_5s, fours: S_4s, id: 'S' },
        C: { val: C, fives: C_5s, fours: C_4s, id: 'C' }
    };

    const ranked = [stats.D, stats.I, stats.S, stats.C].sort((a, b) => {
        if (b.val !== a.val) return b.val - a.val;
        if (b.fives !== a.fives) return b.fives - a.fives;
        if (b.fours !== a.fours) return b.fours - a.fours;
        return 0; // if still tired just blend 
    });

    const primary = ranked[0].id;
    const secondary = ranked[1].val === ranked[0].val && ranked[1].fives === ranked[0].fives ? `${ranked[0].id}/${ranked[1].id}` : ranked[1].id;
    const simplePrimary = ranked[0].id;
    const simpleSecondary = ranked[1].id;

    return {
        scores: { D, I, S, C },
        primary,
        secondary,
        code: `${simplePrimary}${simpleSecondary}`
    };
};

export const scoreMbti = (answers: AnswersPayload): MbtiResult => {
    const E = getNu(answers, 'Q17');
    const I = getNu(answers, 'Q18');
    const S = getNu(answers, 'Q19');
    const N = getNu(answers, 'Q20');
    const T = getNu(answers, 'Q21');
    const F = getNu(answers, 'Q22');
    const J = getNu(answers, 'Q23');
    const P = getNu(answers, 'Q24');

    const E_or_I = E > I ? 'E' : (I > E ? 'I' : 'E/I');
    const S_or_N = S > N ? 'S' : (N > S ? 'N' : 'S/N');
    const T_or_F = T > F ? 'T' : (F > T ? 'F' : 'T/F');
    const J_or_P = J > P ? 'J' : (P > J ? 'P' : 'J/P');

    let typeStr = '';
    typeStr += E >= I ? 'E' : 'I';
    typeStr += S >= N ? 'S' : 'N';
    typeStr += T >= F ? 'T' : 'F';
    typeStr += J >= P ? 'J' : 'P';

    const gaps = {
        EI: Math.abs(E - I),
        SN: Math.abs(S - N),
        TF: Math.abs(T - F),
        JP: Math.abs(J - P)
    };

    const isLowConfidence = Object.values(gaps).some(gap => gap === 0);
    const confText = isLowConfidence ? 'Contains ties (0 gap) so some dimensions may be borderline or low confidence.' : 'Clear preferences';

    return {
        type: typeStr,
        scores: { E, I, S, N, T, F, J, P },
        gaps,
        confidence: confText
    };
};

export const scoreRisk = (answers: AnswersPayload): RiskResult => {
    const r25 = getNu(answers, 'Q25');
    const r26 = 6 - getNu(answers, 'Q26'); // reverse
    const r27 = getNu(answers, 'Q27');
    const r28 = 6 - getNu(answers, 'Q28'); // reverse

    const total = r25 + r26 + r27 + r28;
    const percent = ((total - 4) / 16) * 100;

    let level = "";
    if (total <= 7) level = "Very Low";
    else if (total <= 10) level = "Low";
    else if (total <= 13) level = "Moderate";
    else if (total <= 16) level = "High";
    else level = "Very High";

    return {
        score: total,
        level,
        percent
    };
};

export const scoreLoveLanguages = (answers: AnswersPayload): LoveLanguagesResult => {
    const scoresObj = {
        "Words of Affirmation": getNu(answers, 'Q29') + getNu(answers, 'Q30'),
        "Quality Time": getNu(answers, 'Q31') + getNu(answers, 'Q32'),
        "Receiving Gifts": getNu(answers, 'Q33') + getNu(answers, 'Q34'),
        "Acts of Service": getNu(answers, 'Q35') + getNu(answers, 'Q36'),
        "Physical Touch": getNu(answers, 'Q37') + getNu(answers, 'Q38')
    };

    const ranked = Object.entries(scoresObj).sort((a, b) => b[1] - a[1]);
    return {
        scores: scoresObj as any,
        primary: ranked[0][0],
        secondary: ranked[1][0]
    };
};

export const scoreVak = (answers: AnswersPayload): VakResult => {
    const scoresObj = {
        Visual: getNu(answers, 'Q39') + getNu(answers, 'Q40'),
        Auditory: getNu(answers, 'Q41') + getNu(answers, 'Q42'),
        Kinesthetic: getNu(answers, 'Q43') + getNu(answers, 'Q44')
    };

    const ranked = Object.entries(scoresObj).sort((a, b) => b[1] - a[1]);
    return {
        scores: scoresObj as any,
        primary: ranked[0][0],
        secondary: ranked[1][0]
    };
};

export const scoreProgas = (answers: AnswersPayload): ProgasResult => {
    const scoresObj = {
        Tiger: getNu(answers, 'Q45'),
        Bee: getNu(answers, 'Q46'),
        Dolphin: getNu(answers, 'Q47'),
        Penguin: getNu(answers, 'Q48'),
        Octopus: getNu(answers, 'Q49')
    };

    const ranked = Object.entries(scoresObj).sort((a, b) => b[1] - a[1]);
    const primary = ranked[0][0];
    const secondary = ranked[1][0];

    return {
        scores: scoresObj as any,
        primary,
        secondary,
        note: "Custom PROGAS-style five-animal scoring, not official proprietary scoring."
    };
};

export const calculateLifePath = (dobStr: string): number => {
    if (!dobStr) return 0;
    let digits = dobStr.replace(/\D/g, ''); // strip out hyphens
    let total = 0;
    for (const c of digits) {
        total += parseInt(c, 10);
    }

    while (total > 9 && total !== 11 && total !== 22 && total !== 33) {
        let nextStr = String(total);
        let nTot = 0;
        for (const c of nextStr) {
            nTot += parseInt(c, 10);
        }
        total = nTot;
    }
    return total;
};

