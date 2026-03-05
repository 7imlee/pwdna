export type Language = 'en' | 'zh';

export type SectionType =
    | 'DISC'
    | 'MBTI'
    | 'RiskAppetite'
    | 'LoveLanguages'
    | 'VAK'
    | 'PROGAS'
    | 'LifePath';

export interface QuestionDef {
    id: string; // e.g. "Q1"
    section: SectionType;
    textEn: string;
    textZh: string;
    type: 'scale' | 'date'; // 'scale' for 1-5, 'date' for Q50
    scoringTags?: string[];
}

export const questions: QuestionDef[] = [
    // DISC section
    { id: 'Q1', section: 'DISC', type: 'scale', scoringTags: ['D'], textEn: 'I like taking charge when decisions must be made quickly.', textZh: '当需要快速做决定时，我喜欢主导局面。' },
    { id: 'Q2', section: 'DISC', type: 'scale', scoringTags: ['I'], textEn: 'I naturally persuade and energize people.', textZh: '我很自然地会说服并带动别人。' },
    { id: 'Q3', section: 'DISC', type: 'scale', scoringTags: ['S'], textEn: 'I am patient and steady even when others are emotional.', textZh: '即使别人情绪化，我也能保持耐心和稳定。' },
    { id: 'Q4', section: 'DISC', type: 'scale', scoringTags: ['C'], textEn: 'I prefer accuracy and clear standards before acting.', textZh: '在行动前，我偏好准确性和清晰标准。' },
    { id: 'Q5', section: 'DISC', type: 'scale', scoringTags: ['D'], textEn: 'I enjoy competition and challenging targets.', textZh: '我享受竞争和挑战性目标。' },
    { id: 'Q6', section: 'DISC', type: 'scale', scoringTags: ['I'], textEn: 'I feel comfortable being the center of attention.', textZh: '我对成为众人焦点感到自在。' },
    { id: 'Q7', section: 'DISC', type: 'scale', scoringTags: ['S'], textEn: 'People see me as dependable and easy to work with.', textZh: '别人觉得我可靠且容易合作。' },
    { id: 'Q8', section: 'DISC', type: 'scale', scoringTags: ['C'], textEn: 'I notice errors, risks, and inconsistencies quickly.', textZh: '我能很快发现错误、风险和不一致。' },
    { id: 'Q9', section: 'DISC', type: 'scale', scoringTags: ['D'], textEn: 'I would rather make a fast decision than wait for perfect data.', textZh: '我宁可快速决定，也不愿等到资料完全齐全。' },
    { id: 'Q10', section: 'DISC', type: 'scale', scoringTags: ['I'], textEn: 'I build rapport easily with new people.', textZh: '我很容易与新认识的人建立关系。' },
    { id: 'Q11', section: 'DISC', type: 'scale', scoringTags: ['S'], textEn: 'I prefer a predictable rhythm over constant change.', textZh: '比起不断变化，我更喜欢可预期的节奏。' },
    { id: 'Q12', section: 'DISC', type: 'scale', scoringTags: ['C'], textEn: 'I like rules, structure, and doing things the right way.', textZh: '我喜欢规则、结构，以及按正确方式做事。' },
    { id: 'Q13', section: 'DISC', type: 'scale', scoringTags: ['D'], textEn: 'I push through obstacles directly.', textZh: '我会直接突破障碍。' },
    { id: 'Q14', section: 'DISC', type: 'scale', scoringTags: ['I'], textEn: 'I express ideas with enthusiasm and optimism.', textZh: '我会以热情和乐观表达想法。' },
    { id: 'Q15', section: 'DISC', type: 'scale', scoringTags: ['S'], textEn: 'I listen carefully and support group harmony.', textZh: '我会认真倾听并维护团队和谐。' },
    { id: 'Q16', section: 'DISC', type: 'scale', scoringTags: ['C'], textEn: 'I double-check details before finalizing important work.', textZh: '在完成重要工作前，我会再次核对细节。' },

    // MBTI section
    { id: 'Q17', section: 'MBTI', type: 'scale', scoringTags: ['E'], textEn: 'I gain energy from interacting with many people.', textZh: '与很多人互动会让我更有能量。' },
    { id: 'Q18', section: 'MBTI', type: 'scale', scoringTags: ['I'], textEn: 'I prefer to think quietly first before speaking.', textZh: '我更喜欢先安静思考，再开口表达。' },
    { id: 'Q19', section: 'MBTI', type: 'scale', scoringTags: ['S'], textEn: 'I trust concrete facts and real examples more than possibilities.', textZh: '比起各种可能性，我更相信具体事实和真实例子。' },
    { id: 'Q20', section: 'MBTI', type: 'scale', scoringTags: ['N'], textEn: 'I often look for patterns, meanings, and future possibilities.', textZh: '我经常会寻找模式、意义和未来可能性。' },
    { id: 'Q21', section: 'MBTI', type: 'scale', scoringTags: ['T'], textEn: 'I usually decide based on logic and consistency.', textZh: '我通常依据逻辑和一致性做决定。' },
    { id: 'Q22', section: 'MBTI', type: 'scale', scoringTags: ['F'], textEn: 'I usually decide based on values and people impact.', textZh: '我通常依据价值观和对人的影响做决定。' },
    { id: 'Q23', section: 'MBTI', type: 'scale', scoringTags: ['J'], textEn: 'I like plans, closure, and knowing what comes next.', textZh: '我喜欢计划、定案，并知道下一步是什么。' },
    { id: 'Q24', section: 'MBTI', type: 'scale', scoringTags: ['P'], textEn: 'I prefer flexibility, spontaneity, and keeping options open.', textZh: '我偏好弹性、随性，以及保留选择空间。' },

    // Risk Appetite section
    { id: 'Q25', section: 'RiskAppetite', type: 'scale', scoringTags: ['Risk'], textEn: 'I am comfortable choosing an option with uncertain outcome if the upside is higher.', textZh: '如果回报更高，即使结果不确定，我也愿意选择。' },
    { id: 'Q26', section: 'RiskAppetite', type: 'scale', scoringTags: ['Risk_Reverse'], textEn: 'I would rather accept a smaller certain gain than risk a bigger one.', textZh: '我宁愿接受较小但确定的收获，也不愿冒险争取更大回报。' },
    { id: 'Q27', section: 'RiskAppetite', type: 'scale', scoringTags: ['Risk'], textEn: 'Short-term losses do not easily shake my long-term decisions.', textZh: '短期损失不太会动摇我的长期决定。' },
    { id: 'Q28', section: 'RiskAppetite', type: 'scale', scoringTags: ['Risk_Reverse'], textEn: 'When consequences are unclear, I usually avoid acting.', textZh: '当后果不明确时，我通常会避免行动。' },

    // 5 Love Languages section
    { id: 'Q29', section: 'LoveLanguages', type: 'scale', scoringTags: ['Words of Affirmation'], textEn: 'I feel loved when people verbally appreciate me.', textZh: '当别人用言语肯定我时，我会感受到被爱。' },
    { id: 'Q30', section: 'LoveLanguages', type: 'scale', scoringTags: ['Words of Affirmation'], textEn: 'Encouraging messages or praise stay with me for a long time.', textZh: '鼓励的话或称赞会在我心里停留很久。' },
    { id: 'Q31', section: 'LoveLanguages', type: 'scale', scoringTags: ['Quality Time'], textEn: 'Uninterrupted one-on-one time matters a lot to me.', textZh: '不被打扰的一对一相处时间对我很重要。' },
    { id: 'Q32', section: 'LoveLanguages', type: 'scale', scoringTags: ['Quality Time'], textEn: 'I feel close to people when we spend meaningful time together.', textZh: '当我们一起度过有意义的时间时，我会感觉更亲近。' },
    { id: 'Q33', section: 'LoveLanguages', type: 'scale', scoringTags: ['Receiving Gifts'], textEn: 'Thoughtful gifts make me feel remembered and valued.', textZh: '贴心的礼物会让我觉得被记得和被重视。' },
    { id: 'Q34', section: 'LoveLanguages', type: 'scale', scoringTags: ['Receiving Gifts'], textEn: 'Even a small gift can mean a lot if it is chosen thoughtfully.', textZh: '只要用心挑选，即使是小礼物也对我很有意义。' },
    { id: 'Q35', section: 'LoveLanguages', type: 'scale', scoringTags: ['Acts of Service'], textEn: 'I feel cared for when someone helps lighten my load.', textZh: '当别人主动帮我分担事情时，我会感受到被照顾。' },
    { id: 'Q36', section: 'LoveLanguages', type: 'scale', scoringTags: ['Acts of Service'], textEn: 'Practical help speaks louder than words to me.', textZh: '对我来说，实际行动比言语更能表达心意。' },
    { id: 'Q37', section: 'LoveLanguages', type: 'scale', scoringTags: ['Physical Touch'], textEn: 'Warm physical touch makes me feel connected and safe.', textZh: '温暖的身体接触会让我感觉连结与安心。' },
    { id: 'Q38', section: 'LoveLanguages', type: 'scale', scoringTags: ['Physical Touch'], textEn: 'A hug, pat, or hand on the shoulder can mean a lot to me.', textZh: '一个拥抱、拍肩或轻触，对我来说都很有意义。' },

    // VAK section
    { id: 'Q39', section: 'VAK', type: 'scale', scoringTags: ['Visual'], textEn: 'I remember information best when I see charts, images, or written notes.', textZh: '当我看到图表、图片或文字笔记时，我最容易记住信息。' },
    { id: 'Q40', section: 'VAK', type: 'scale', scoringTags: ['Visual'], textEn: 'I organize my thinking by mentally picturing things.', textZh: '我会通过在脑中形成画面来整理思路。' },
    { id: 'Q41', section: 'VAK', type: 'scale', scoringTags: ['Auditory'], textEn: 'I remember information best when I hear it explained aloud.', textZh: '当我听别人讲解时，我最容易记住信息。' },
    { id: 'Q42', section: 'VAK', type: 'scale', scoringTags: ['Auditory'], textEn: 'Tone, wording, and spoken discussion strongly affect my understanding.', textZh: '语气、用词和口头讨论会强烈影响我的理解。' },
    { id: 'Q43', section: 'VAK', type: 'scale', scoringTags: ['Kinesthetic'], textEn: 'I learn fastest by doing, testing, or physically trying things.', textZh: '通过亲自动手、测试或实际尝试，我学得最快。' },
    { id: 'Q44', section: 'VAK', type: 'scale', scoringTags: ['Kinesthetic'], textEn: 'Movement, practice, and hands-on experience help me retain knowledge.', textZh: '动作、练习和亲身体验能帮助我记住内容。' },

    // PROGAS-style 5 Animals section
    { id: 'Q45', section: 'PROGAS', type: 'scale', scoringTags: ['Tiger'], textEn: 'I naturally take charge, decide fast, and push for results.', textZh: '我天生会主动主导、快速决策并推动结果。' },
    { id: 'Q46', section: 'PROGAS', type: 'scale', scoringTags: ['Bee'], textEn: 'I pay close attention to process, standards, and getting things right.', textZh: '我很重视流程、标准，以及把事情做对。' },
    { id: 'Q47', section: 'PROGAS', type: 'scale', scoringTags: ['Dolphin'], textEn: 'I am expressive, energetic, and good at motivating or engaging others.', textZh: '我富有表现力、有活力，也很会带动或激励别人。' },
    { id: 'Q48', section: 'PROGAS', type: 'scale', scoringTags: ['Penguin'], textEn: 'I value patience, support, and stable relationships.', textZh: '我重视和谐、耐心、支持，以及稳定的人际关系。' },
    { id: 'Q49', section: 'PROGAS', type: 'scale', scoringTags: ['Octopus'], textEn: 'I adapt quickly, think from many angles, and handle change well.', textZh: '我适应很快，能从多个角度思考，也很能应对变化。' },

    // Life Path Number
    { id: 'Q50', section: 'LifePath', type: 'date', scoringTags: ['DOB'], textEn: 'Please enter your date of birth (YYYY-MM-DD).', textZh: '请输入你的出生日期（YYYY-MM-DD）。' }
];

export const sectionTitles: Record<SectionType, { en: string; zh: string }> = {
    DISC: { en: 'DISC Personality', zh: 'DISC性向测试' },
    MBTI: { en: 'MBTI Estimation', zh: 'MBTI性格估算' },
    RiskAppetite: { en: 'Risk Appetite', zh: '风险偏好' },
    LoveLanguages: { en: '5 Love Languages', zh: '五种爱的语言' },
    VAK: { en: 'VAK Learning Modality', zh: 'VAK学习模式' },
    PROGAS: { en: '5 Animal Profile (Custom)', zh: '老虎/蜜蜂5动物模型（定制）' },
    LifePath: { en: 'Life Path Number', zh: '生命数字' },
};
