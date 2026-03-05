import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
    RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import html2canvas from 'html2canvas';
import { FinalResult } from '../utils/scoring';
import { getInterpretation } from '../utils/interpretations';

interface ResultDashboardProps {
    userData?: any;
    testResults: FinalResult | null;
    language?: string;
}

const discDetails: Record<string, { title: string, desc: string, vibe: string, strengths: string, watchOuts: string, cnTitle: string, cnDesc: string, cnVibe: string, cnStrengths: string, cnWatchOuts: string }> = {
    "DI": {
        title: "The Deal Breaker", cnTitle: "交易破局者",
        desc: "Fast, bold, persuasive, aggressive in pursuing outcomes. This person likes to win, move quickly, influence others, and push things forward with confidence.",
        cnDesc: "快速、大胆、善于说服，积极追求结果。喜欢胜利、快速行动、影响他人，充满自信地推进事情。",
        vibe: "dominant + charismatic", cnVibe: "主导 + 魅力",
        strengths: "boldness, persuasion, momentum, leadership", cnStrengths: "大胆、说服力、驱动力、领导力",
        watchOuts: "impatience, overpowering, too forceful", cnWatchOuts: "急躁、过于强势、咄咄逼人"
    },
    "DS": {
        title: "The Protective Driver", cnTitle: "保护型驱动者",
        desc: "Strong, firm, and dependable. This person pushes for results but also values stability, loyalty, and protecting people or systems under their care.",
        cnDesc: "强势、坚定且可靠。推动结果，但也重视稳定性、忠诚度以及对其关心的人或系统的保护。",
        vibe: "firm + grounded", cnVibe: "坚定 + 踏实",
        strengths: "reliability, resilience, steady leadership", cnStrengths: "可靠性、韧性、稳健领导力",
        watchOuts: "stubbornness, resistance to change, hidden frustration", cnWatchOuts: "固执、抗拒变化、隐藏挫折感"
    },
    "DC": {
        title: "The Command Architect", cnTitle: "战略控制者",
        desc: "A strategic controller who wants results done properly. This person is decisive, demanding, analytical, and driven by standards, structure, and performance.",
        cnDesc: "战略型控制者，希望结果做到位。果断、高要求、重分析，由标准、结构和绩效驱动。",
        vibe: "commanding + precise", cnVibe: "主导 + 精准",
        strengths: "strategy, quality control, accountability, execution", cnStrengths: "战略性、质量控制、责任感、执行力",
        watchOuts: "critical, rigid, overly controlling", cnWatchOuts: "可能显得苛刻、僵化、控制欲强"
    },
    "ID": {
        title: "The Rainmaker", cnTitle: "影响型领导者",
        desc: "Energetic, people-driven, and highly persuasive. This person creates excitement, opens doors, attracts opportunities, and then pushes them toward action.",
        cnDesc: "充满活力、以人为驱动力、极具说服力。创造兴奋感、打开机会之门，然后推动事情付诸行动。",
        vibe: "influential + ambitious", cnVibe: "影响力 + 雄心",
        strengths: "networking, selling, motivating, initiating", cnStrengths: "人脉建立、说服销售、激励、开创",
        watchOuts: "impulsive, inconsistent follow-through, overpromising", cnWatchOuts: "冲动、跟进不一致、过度承诺"
    },
    "IS": {
        title: "The People Magnet", cnTitle: "人际磁石",
        desc: "Warm, expressive, supportive, and likable. This person builds relationships naturally and motivates others through encouragement, friendliness, and emotional connection.",
        cnDesc: "热情、表达力强、支持性强且讨人喜欢。天然建立关系，通过鼓励、友好和情感连接激励他人。",
        vibe: "social + caring", cnVibe: "热情 + 关怀",
        strengths: "rapport, morale-building, teamwork, support", cnStrengths: "建立关系、振奋士气、团队合作、支持力",
        watchOuts: "conflict avoidance, weak boundaries, approval-seeking", cnWatchOuts: "回避冲突、边界模糊、寻求认可"
    },
    "IC": {
        title: "The Polished Persuader", cnTitle: "精致说服者",
        desc: "Charming but thoughtful, engaging but careful. This person likes to communicate well, influence with credibility, and make sure what they present is refined and accurate.",
        cnDesc: "有魅力但深思熟虑，引人入胜但谨慎周到。喜欢高质量沟通，以可信度影响他人，确保所呈现的内容精炼准确。",
        vibe: "articulate + refined", cnVibe: "表达清晰 + 精炼",
        strengths: "presentation, teaching, thoughtful influence, structured communication", cnStrengths: "表达展示、教导能力、有条理的影响力、结构化沟通",
        watchOuts: "overthinking, image-consciousness, hesitation", cnWatchOuts: "过度思考、注重形象、犹豫不决"
    },
    "SD": {
        title: "The Silent Enforcer", cnTitle: "沉默执行者",
        desc: "Calm on the outside, strong on the inside. This person may appear patient and stable, but once committed, they can become very firm and persistent in getting things done.",
        cnDesc: "外表平静，内心强大。可能看起来耐心稳定，但一旦承诺，就会非常坚定和持续地推进事情完成。",
        vibe: "steady + forceful", cnVibe: "稳定 + 坚韧",
        strengths: "endurance, loyalty, practical leadership, quiet strength", cnStrengths: "耐力、忠诚、务实领导力、沉稳力量",
        watchOuts: "inflexibility, suppressed anger, slow adaptation", cnWatchOuts: "不灵活、压抑情绪、适应变化慢"
    },
    "SI": {
        title: "The Harmonizer", cnTitle: "和谐促进者",
        desc: "Gentle, friendly, steady, and people-centered. This person values peace, trust, cooperation, and long-term relationships, and often becomes the emotional glue in a team.",
        cnDesc: "温和、友好、稳定、以人为中心。重视和平、信任、合作和长期关系，常成为团队的情感纽带。",
        vibe: "calm + relational", cnVibe: "平和 + 关系导向",
        strengths: "support, collaboration, consistency, trust-building", cnStrengths: "支持力、协作、一致性、建立信任",
        watchOuts: "passiveness, slow decisions, avoiding hard truths", cnWatchOuts: "被动、决策缓慢、回避困难真相"
    },
    "SC": {
        title: "The Stabilizer", cnTitle: "稳定守护者",
        desc: "Careful, patient, consistent, and dependable. This person values order, calmness, low drama, and doing things in a reliable, measured way.",
        cnDesc: "谨慎、耐心、一致且可靠。重视秩序、平静、低戏剧性，以可靠、稳健的方式做事。",
        vibe: "stable + careful", cnVibe: "稳定 + 谨慎",
        strengths: "consistency, thoroughness, reliability, patience", cnStrengths: "一致性、严谨性、可靠性、耐心",
        watchOuts: "overly cautious, slow change response, risk avoidance", cnWatchOuts: "过于谨慎、应对变化缓慢、回避风险"
    },
    "CD": {
        title: "The Precision Commander", cnTitle: "精准指挥者",
        desc: "A hard-edged strategist who combines control with analysis. This person wants things correct, efficient, and under control, and often takes charge through logic and structure.",
        cnDesc: "将控制与分析相结合的强硬战略家。希望事情正确、高效且在掌控之中，常通过逻辑和结构掌握主动权。",
        vibe: "logical + commanding", cnVibe: "逻辑 + 主导",
        strengths: "discipline, high standards, problem-solving, structured leadership", cnStrengths: "纪律性、高标准、问题解决、结构化领导",
        watchOuts: "cold tone, perfectionism, low emotional flexibility", cnWatchOuts: "语气冷漠、完美主义、情感弹性低"
    },
    "CI": {
        title: "The Quality Influencer", cnTitle: "品质影响者",
        desc: "Thoughtful, credible, and persuasive through clarity. This person influences others not just with charm, but with logic, careful explanation, and well-prepared communication.",
        cnDesc: "深思熟虑、可信且通过清晰性产生说服力。不只用魅力，而是用逻辑、细致解释和精心准备的沟通来影响他人。",
        vibe: "intelligent + convincing", cnVibe: "智慧 + 说服力",
        strengths: "explanation, credibility, detail communication, trust-building", cnStrengths: "解释能力、可信度、细节沟通、建立信任",
        watchOuts: "over-analysis, cautious action, fear of mistakes", cnWatchOuts: "过度分析、行动谨慎、害怕犯错"
    },
    "CS": {
        title: "The System Keeper", cnTitle: "系统守护者",
        desc: "Quiet, methodical, cautious, and highly reliable. This person values stability, accuracy, and proven methods, and often becomes the person who keeps standards, systems, and consistency intact.",
        cnDesc: "安静、有条理、谨慎且高度可靠。重视稳定性、准确性和经过验证的方法，常成为维护标准、系统和一致性的人。",
        vibe: "structured + dependable", cnVibe: "结构化 + 可靠",
        strengths: "accuracy, discipline, consistency, control", cnStrengths: "准确性、纪律性、一致性、掌控力",
        watchOuts: "rigidity, low spontaneity, resistance to uncertainty", cnWatchOuts: "死板、自发性低、抗拒不确定性"
    }
};

const progasDetails: Record<string, any> = {
    "Tiger": {
        zh: "老虎",
        operates: "control, speed, decisive action, winning",
        cnOperates: "控制、速度、果断行动、胜利",
        motivated: "authority, achievement, challenge, clear outcomes",
        cnMotivated: "权威、成就、挑战、明确结果",
        communicates: "direct, short, commanding",
        cnCommunicates: "直接、简短、发号施令",
        underStress: "becomes aggressive, impatient, forceful",
        cnUnderStress: "变得具有攻击性、不耐烦、有压力",
        bestToWorkWith: "be concise, show results, give options + a recommendation",
        cnBestToWorkWith: "保持简练、展示结果、提供选项和建议"
    },
    "Bee": {
        zh: "蜜蜂",
        operates: "process, standards, correctness, responsibility",
        cnOperates: "过程、标准、正确性、责任",
        motivated: "clear SOP, quality, fairness, proof",
        cnMotivated: "清晰的 SOP、质量、公平、证据",
        communicates: "structured, detailed, careful",
        cnCommunicates: "有结构的、详细的、小心的",
        underStress: "becomes critical, nitpicky, slow to decide",
        cnUnderStress: "变得挑剔、吹毛求疵、决策缓慢",
        bestToWorkWith: "give data, steps, timelines, define “done”",
        cnBestToWorkWith: "提供数据、步骤、时间线，定义“完成”"
    },
    "Dolphin": {
        zh: "海豚",
        operates: "energy, connection, influence, excitement",
        cnOperates: "能量、连接、影响力、兴奋",
        motivated: "recognition, interaction, new ideas, fun",
        cnMotivated: "认可、互动、新想法、乐趣",
        communicates: "expressive, storytelling, big picture",
        cnCommunicates: "有表现力的、有故事性的、大局观",
        underStress: "becomes scattered, emotional, inconsistent",
        cnUnderStress: "变得散乱、情绪化、不一致",
        bestToWorkWith: "engage first, then confirm next steps + deadlines",
        cnBestToWorkWith: "先建立互动，然后确认下一步和截止时间"
    },
    "Penguin": {
        zh: "企鵝",
        operates: "harmony, loyalty, support, stability",
        cnOperates: "和谐、忠诚、支持、稳定",
        motivated: "trust, belonging, safety, appreciation",
        cnMotivated: "信任、归属感、安全、赞赏",
        communicates: "gentle, supportive, indirect when uncomfortable",
        cnCommunicates: "温和、支持、不舒服时委婉",
        underStress: "withdraws, avoids conflict, delays decisions",
        cnUnderStress: "退缩、回避冲突、推迟决策",
        bestToWorkWith: "be kind, give time, provide reassurance + clear expectations",
        cnBestToWorkWith: "保持友善、给予时间、提供保证和明确期望"
    },
    "Octopus": {
        zh: "八爪鱼",
        operates: "adaptation, multi-angle thinking, flexibility, creativity",
        cnOperates: "适应、多角度思考、灵活性、创造力",
        motivated: "freedom, experimentation, problem-solving, variety",
        cnMotivated: "自由、实验、解决问题、多样性",
        communicates: "exploratory, “what if…”, connects many dots",
        cnCommunicates: "探索性的、“如果……”、连接许多要点",
        underStress: "becomes chaotic, changes direction too often",
        cnUnderStress: "变得混乱、频繁改变方向",
        bestToWorkWith: "set boundaries, define priorities, allow controlled experimentation",
        cnBestToWorkWith: "设定界限、确定优先级、允许有控制的实验"
    }
};

const loveDetails: Record<string, { zh: string, values: string, cnValues: string, examples: string[], cnExamples: string[] }> = {
    "Words of Affirmation": {
        zh: "肯定的言语",
        values: "verbal appreciation, encouragement, being seen/recognized.",
        cnValues: "言语上的赏识、鼓励、被看到/被认可。",
        examples: [
            "“I’m proud of you for how you handled that.”",
            "Send a supportive morning text.",
            "Publicly acknowledge them in a meeting.",
            "Write a short thank-you note.",
            "Compliment effort (not just results).",
            "Say “I appreciate you” with specifics.",
            "Encourage them before a hard task.",
            "Voice respect: “I trust your judgment.”",
            "Celebrate small wins with words.",
            "Apologize sincerely with clear words.",
            "Leave a voice note of encouragement.",
            "Tell them what you admire about their character."
        ],
        cnExamples: [
            "“我为你处理那件事的方式感到骄傲。”",
            "发送支持性的早安短信。",
            "在会议上公开表扬。",
            "写一张简短的感谢卡。",
            "赞美努力（不仅是结果）。",
            "具体地说出“我很感激你”。",
            "在艰巨任务前给予鼓励。",
            "表达尊重：“我信任你的判断。”",
            "用言语庆祝小考。",
            "用清晰的语言真诚道歉。",
            "留一段鼓励的语音。",
            "告诉他们你钦佩他们性格中的什么。"
        ]
    },
    "Quality Time": {
        zh: "优质陪伴",
        values: "undivided attention, presence, meaningful connection.",
        cnValues: "全神贯注、在场、有意义的连接。",
        examples: [
            "No-phone dinner conversation.",
            "One-on-one coffee talk.",
            "Walk together and chat.",
            "Plan a weekly “us time” slot.",
            "Do a hobby together (cooking, gaming, sports).",
            "Ask deep questions and really listen.",
            "Sit with them during a tough moment.",
            "Watch a show together intentionally.",
            "Do a short weekend outing.",
            "Be fully present during their storytelling.",
            "Share goals and plans together.",
            "Create a “date/meet-up ritual.”"
        ],
        cnExamples: [
            "吃饭时不看手机。",
            "一对一咖啡聊天。",
            "一起散步谈心。",
            "计划每周的“专属时间”。",
            "共同培养爱好。",
            "提出深度问题并倾心聆听。",
            "在艰难时刻陪在他们身边。",
            "专心地一起看节目。",
            "周末短途旅行。",
            "听他们讲故事时保持专注。",
            "共同分享目标和计划。",
            "建立“约会仪式感”。"
        ]
    },
    "Receiving Gifts": {
        zh: "收礼物",
        values: "thoughtfulness, being remembered, symbolic care.",
        cnValues: "体贴、被记住、象征性的关怀。",
        examples: [
            "A small snack they like.",
            "A book matching their interest.",
            "A souvenir from a trip.",
            "A handwritten card with a small item.",
            "Replace something they lost/broke.",
            "Give a “useful” gift they mentioned.",
            "A photo print of a meaningful memory.",
            "Surprise them with their favorite drink.",
            "A small desk item for their workspace.",
            "Celebrate milestones with a token.",
            "A DIY gift (playlist, scrapbook).",
            "A meaningful charm/keychain."
        ],
        cnExamples: [
            "他们喜欢的小零食。",
            "符合他们兴趣的书。",
            "旅行纪念品。",
            "附带小礼物的亲笔卡片。",
            "更换他们丢失/损坏的东西。",
            "送他们提到的“有用”的礼物。",
            "一张有意义回忆的照片。",
            "给他们喜欢的饮品一个惊喜。",
            "给他们办公位的小摆件。",
            "用小礼品庆祝里程碑。",
            "DIY礼品（歌单、剪贴簿）。",
            "有意义的挂件/钥匙扣。"
        ]
    },
    "Acts of Service": {
        zh: "服务行动",
        values: "practical help, effort, reducing their burden.",
        cnValues: "具体的帮助、付出、减轻负担。",
        examples: [
            "Help them finish a task on deadline day.",
            "Handle a chore without being asked.",
            "Run an errand for them.",
            "Prepare food when they’re tired.",
            "Fix something small for them.",
            "Organize a document/spreadsheet for them.",
            "Take over a routine responsibility for a day.",
            "Help plan logistics (booking, scheduling).",
            "Support them during busy season.",
            "Do the “annoying admin” tasks.",
            "Offer: “What would help you most today?”",
            "Anticipate needs (umbrella, charger, etc.)."
        ],
        cnExamples: [
            "帮他们赶截止日期。",
            "主动分担家务。",
            "帮他们跑腿。",
            "在他们疲劳时准备食物。",
            "帮他们修理小东西。",
            "帮他们整理文件/表格。",
            "接管一天的常规职责。",
            "帮他们处理琐碎事务。",
            "在忙碌季节支持他们。",
            "做一些“讨厌的行政”任务。",
            "询问：“今天什么对你最有帮助？”",
            "预判需求（雨伞、充电器等）。"
        ]
    },
    "Physical Touch": {
        zh: "身体接触",
        values: "closeness, reassurance, warmth, safe connection.",
        cnValues: "亲近、安抚、温暖、安全感。",
        examples: [
            "A hug when greeting.",
            "Hold hands while walking.",
            "A gentle shoulder squeeze.",
            "Sit close while talking.",
            "High-five after success.",
            "A comforting pat when upset.",
            "Cuddle while watching a show (if appropriate).",
            "Massage shoulders after a long day (if appropriate).",
            "Lean on each other during quiet moments.",
            "A warm goodbye hug.",
            "Playful tap/hand touch to signal support.",
            "Physical presence in stressful moments."
        ],
        cnExamples: [
            "见面时的拥抱。",
            "走路时牵手。",
            "轻轻捏肩。",
            "聊天时坐近一点。",
            "成功后的击掌。",
            "难过时的安慰拍背。",
            "一起看节目时依偎。",
            "长久工作后的按摩。",
            "安静时刻互相依靠。",
            "温暖的告别拥抱。",
            "支持性的轻触。",
            "在压力时刻的物理陪伴。"
        ]
    }
};

const vakDetails: Record<string, { title: string, summary: string, cnSummary: string, writeUp: string, cnWriteUp: string, values: string[], cnValues: string[], strengths: string[], cnStrengths: string[], watchOuts: string[], cnWatchOuts: string[] }> = {
    "Visual": {
        title: "Visual Learner / 视觉型学习者",
        summary: "You understand and retain information best when you can see it clearly.",
        cnSummary: "当你能清晰地看到信息时，你理解和保留信息的效果最好。",
        writeUp: "Visual learners prefer information in the form of charts, diagrams, written notes, colors, layouts, mind maps, and visual structure. You often think in pictures, organize ideas spatially, and remember what something looked like more easily than what was said. When information is messy, unclear, or not visually structured, it may feel harder for you to process.",
        cnWriteUp: "视觉型学习者更喜欢以图表、图解、书面笔记、颜色、布局、思维导图和视觉结构形式呈现的信息。你通常以图像方式思考，在空间上组织想法，记忆看到的东西比听到的更容易。如果信息杂乱、不清晰或没有视觉结构，你可能会觉得难以处理。",
        values: ["clarity", "structure", "diagrams", "written references", "visual order", "seeing the full picture"],
        cnValues: ["清晰", "结构", "图解", "书面参考", "视觉秩序", "全局视角"],
        strengths: ["good at spotting patterns", "remembers layouts, designs, and visual cues", "benefits from lists, charts, and dashboards", "often strong in planning and organizing information visually", "can process complex information faster when displayed clearly"],
        cnStrengths: ["善于发现模式", "记忆布局、设计和视觉暗示", "受益于清单、图表和仪表板", "擅长视觉化规划和组织信息", "处理视觉化显示的复杂信息更快"],
        watchOuts: ["may struggle with long verbal explanations", "may disengage if information feels unstructured", "can over-focus on presentation or layout", "may need time to “see it” before fully understanding"],
        cnWatchOuts: ["可能在长篇口头解释中挣扎", "如果信息缺乏结构可能会失去兴趣", "可能过度关注呈现方式或布局", "在完全理解前可能需要时间“看到”它"]
    },
    "Auditory": {
        title: "Auditory Learner / 听觉型学习者",
        summary: "You understand and retain information best when you can hear it explained and discussed.",
        cnSummary: "当你能听到解释和讨论时，你理解和保留信息的效果最好。",
        writeUp: "Auditory learners process information most effectively through spoken explanation, conversation, discussion, tone, rhythm, and verbal repetition. You often learn by listening, asking questions, and talking ideas through. The way something is said may matter just as much as what is said. Discussion helps you clarify meaning and build understanding.",
        cnWriteUp: "听觉型学习者通过口头解释、对话、讨论、语气、节奏和口头重复最有效地处理信息。你通常通过倾听、提问和讨论想法来学习。说话的方式可能与说话的内容同样重要。讨论有助于你澄清含义并建立理解。",
        values: ["spoken clarity", "discussion", "verbal explanation", "tone and emphasis", "dialogue", "hearing ideas out loud"],
        cnValues: ["口头清晰", "讨论", "言语解释", "语气和重音", "对话", "大声听取想法"],
        strengths: ["strong listening-based understanding", "learns well through discussion and teaching", "good at picking up tone, intent, and verbal nuance", "often strong in explanation, presentation, and storytelling", "can remember phrases, wording, and spoken insights"],
        cnStrengths: ["基于听力的理解力强", "通过讨论和教学学习效果好", "善于捕捉语气、意图和言语细微差别", "擅长解释、演示和讲故事", "能记住特定的短语、用词和口头见解"],
        watchOuts: ["may struggle with overly text-heavy material", "may lose interest when learning alone without discussion", "may need verbal confirmation before feeling clear", "can be affected by distracting noise or poor communication tone"],
        cnWatchOuts: ["可能在纯文本材料中挣扎", "在没有讨论的情况下单独学习可能会失去兴趣", "在感到清晰之前可能需要口头确认", "可能受噪音干扰或沟通语气不佳的影响"]
    },
    "Kinesthetic": {
        title: "Kinesthetic Learner / 动觉型学习者",
        summary: "You understand and retain information best when you can do, test, move, and experience it directly.",
        cnSummary: "当你能直接操作、测试、移动和体验时，你理解和保留信息的效果最好。",
        writeUp: "Kinesthetic learners learn most effectively through hands-on action, physical involvement, testing, trial-and-error, simulation, and direct experience. You often understand concepts more deeply after you have tried them yourself. Passive learning may feel slow or difficult unless it becomes practical and real.",
        cnWriteUp: "动觉型学习者通过亲身操作、身体参与、测试、试错、模拟和直接经验最有效地学习。你通常在亲自动手后能更深入地理解概念。被动学习可能让你感到缓慢或困难，除非它变得实际且真实。",
        values: ["action", "practice", "experimentation", "experience", "direct involvement", "real-world application"],
        cnValues: ["行动", "实践", "实验", "体验", "直接参与", "现实应用"],
        strengths: ["learns fast by doing", "practical and action-oriented", "strong in real-life problem solving", "adapts well through testing and iteration", "often remembers what was experienced more than what was explained"],
        cnStrengths: ["做中学很快", "务实且行动导向", "擅长解决现实问题", "通过测试和迭代快速适应", "对体验过的事比听到的事记忆更深"],
        watchOuts: ["may get impatient with too much theory", "may dislike long lectures or excessive reading", "can jump into action before fully understanding the plan"],
        cnWatchOuts: ["可能对过多理论感到不耐烦", "可能不喜欢长篇讲座或过度阅读", "可能在完全理解计划前就急于行动"]
    }
};

const mbtiDetails: Record<string, { title: string, summary: string, writeUp: string, strengths: string[], watchOuts: string[], bestWorkStyle: string, communicationStyle: string, growthTip: string, cnTitle: string, cnSummary: string, cnWriteUp: string, cnStrengths: string[], cnWatchOuts: string[], cnBestWorkStyle: string, cnCommunicationStyle: string, cnGrowthTip: string }> = {
    "INTJ": {
        title: "The Strategist",
        summary: "Independent, analytical, future-focused, and driven by systems and long-term vision.",
        writeUp: "INTJs tend to think strategically and prefer competence, logic, and efficiency. They are often focused on improvement, long-term outcomes, and building better systems. They usually value independence and dislike unnecessary inefficiency.",
        strengths: ["strategic thinking", "long-term planning", "independence", "problem-solving", "high standards"],
        watchOuts: ["may appear cold or overly critical", "impatient with inefficiency", "may overlook emotional factors", "can become too internally self-directed"],
        bestWorkStyle: "Autonomy, deep thinking time, clear goals, and meaningful challenges.",
        communicationStyle: "Direct, logical, and concise. Prefer substance over small talk.",
        growthTip: "Make space for emotional context, not just logical correctness.",
        cnTitle: "战略家",
        cnSummary: "独立、分析型、关注未来，由系统和长期愿景驱动。",
        cnWriteUp: "INTJ 倾向于战略性思考，更喜欢能力、逻辑和效率。他们通常专注于改进、长期结果和构建更好的系统。",
        cnStrengths: ["战略思维", "长期规划", "独立性", "解决问题", "高标准"],
        cnWatchOuts: ["可能显得冷漠或过度批评", "对低效不耐烦", "可能忽视情感因素", "可能变得过于自我导向"],
        cnBestWorkStyle: "自主权、深度思考时间、明确目标和有意义的挑战。",
        cnCommunicationStyle: "直接、逻辑、简练。比起闲聊更喜欢实质内容。",
        cnGrowthTip: "为情感背景留出空间，而不仅仅是逻辑上的正确。"
    },
    "INTP": {
        title: "The Thinker",
        summary: "Curious, analytical, conceptual, and driven to understand how things work.",
        writeUp: "INTPs enjoy exploring ideas, systems, and possibilities. They often question assumptions and like intellectual freedom. They may prefer understanding over routine execution and often think deeply before acting.",
        strengths: ["analysis", "creativity in ideas", "conceptual thinking", "curiosity", "intellectual independence"],
        watchOuts: ["overthinking", "inconsistency in follow-through", "may avoid structure", "can become detached or overly theoretical"],
        bestWorkStyle: "Flexible environment, room to explore, and intellectually stimulating problems.",
        communicationStyle: "Thoughtful, exploratory, and idea-driven.",
        growthTip: "Turn more ideas into action before moving to the next one.",
        cnTitle: "思想家",
        cnSummary: "好奇、分析型、概念化，驱动去理解事物运作。",
        cnWriteUp: "INTP 喜欢探索想法、系统和可能性。他们经常质疑假设，喜欢智力自由。",
        cnStrengths: ["分析力", "想法创意", "概念思维", "好奇心", "思想独立"],
        cnWatchOuts: ["过度思考", "跟进不一致", "可能避开结构", "可能变得疏离或过于理论化"],
        cnBestWorkStyle: "灵活的环境、探索空间和具有智力刺激的问题。",
        cnCommunicationStyle: "深思熟虑、探索性、想法驱动。",
        cnGrowthTip: "在转向下一个想法之前，将更多想法付诸行动。"
    },
    "ENTJ": {
        title: "The Commander",
        summary: "Decisive, ambitious, organized, and naturally oriented toward leadership and results.",
        writeUp: "ENTJs tend to see the big picture quickly and move toward execution. They are often strong in organizing people, systems, and goals. They usually value competence, progress, and strategic efficiency.",
        strengths: ["leadership", "planning", "decision-making", "confidence", "execution power"],
        watchOuts: ["can be too intense or controlling", "may move faster than others can follow", "may dismiss emotions too quickly", "low tolerance for inefficiency"],
        bestWorkStyle: "High responsibility, authority, challenge, and strategic control.",
        communicationStyle: "Clear, direct, structured, goal-focused.",
        growthTip: "Slow down enough to bring people with you, not just move ahead of them.",
        cnTitle: "指挥官",
        cnSummary: "果断、有野心、有条理，天然导向领导和结果。",
        cnWriteUp: "ENTJ 倾向于快速看到大局并迈向执行。他们擅长组织人员、系统和目标。",
        cnStrengths: ["领导力", "规划", "决策", "自信", "执行力"],
        cnWatchOuts: ["可能太强烈或有控制欲", "行动速度可能快于他人跟上的速度", "可能过快地忽视情绪", "对低效的容忍度低"],
        cnBestWorkStyle: "高责任感、权威、挑战和战略控制。",
        cnCommunicationStyle: "清晰、直接、有结构、目标导向。",
        cnGrowthTip: "慢下来，足以带上别人，而不只是自己一个人向前冲。"
    },
    "ENTP": {
        title: "The Innovator",
        summary: "Energetic, inventive, curious, and motivated by new ideas and possibilities.",
        writeUp: "ENTPs love exploring alternatives, challenging assumptions, and generating new concepts. They are often quick-minded, engaging, and adaptable. They enjoy freedom, novelty, and intellectual stimulation.",
        strengths: ["innovation", "idea generation", "adaptability", "persuasion", "big-picture thinking"],
        watchOuts: ["may get bored with routine", "may leave too many loose ends", "can argue for stimulation", "may resist structure"],
        bestWorkStyle: "Dynamic environment, experimentation, brainstorming, and variety.",
        communicationStyle: "Fast, playful, energetic, idea-rich.",
        growthTip: "Build stronger discipline around completion and follow-through.",
        cnTitle: "创新者",
        cnSummary: "精力充沛、有创造力、好奇，受新想法和可能性驱动。",
        cnWriteUp: "ENTP 喜欢探索替代方案、挑战假设并产生新概念。他们通常头脑反应快且适应力强。",
        cnStrengths: ["创新", "想法产生", "适应性", "说服力", "大局观思考"],
        cnWatchOuts: ["可能对常规感到厌倦", "可能留下太多未解决的问题", "可能为了刺激而争论", "可能抵制结构"],
        cnBestWorkStyle: "动态环境、实验、头脑风暴和多样性。",
        cnCommunicationStyle: "快速、顽皮、精力充沛、想法丰富。",
        cnGrowthTip: "在完成和跟进方面建立更强的自律性。"
    },
    "INFJ": {
        title: "The Insight Guide",
        summary: "Thoughtful, idealistic, intuitive, and driven by meaning and human depth.",
        writeUp: "INFJs often seek deeper purpose, emotional truth, and long-term meaning. They are usually sensitive to people, patterns, and underlying motives. They may seem quiet, but they often hold very strong values and vision internally.",
        strengths: ["insight", "empathy", "vision", "depth", "values-driven thinking"],
        watchOuts: ["can internalize stress deeply", "may expect too much from self or others", "can withdraw when overwhelmed", "may struggle to express needs directly"],
        bestWorkStyle: "Meaningful work, calm environment, trust, and autonomy.",
        communicationStyle: "Thoughtful, considerate, reflective, often layered with meaning.",
        growthTip: "Express needs earlier instead of carrying everything internally.",
        cnTitle: "洞察官",
        cnSummary: "周全、理想主义、直觉强，受意义和人性深度驱动。",
        cnWriteUp: "INFJ 经常寻求更深层的目的、情感真相和长期意义。他们通常对人员、模式和潜在动机敏感。",
        cnStrengths: ["洞察力", "共情", "愿景", "深度", "价值观驱动"],
        cnWatchOuts: ["可能深层内化压力", "可能对自己或他人期望过高", "应对不堪重负时可能退缩", "可能难以直接表达需求"],
        cnBestWorkStyle: "有意义的工作、平静的环境、信任和自主权。",
        cnCommunicationStyle: "深思熟虑、周到、反思，往往富有深意。",
        cnGrowthTip: "更早地表达需求，而不是把一切都扛在心里。"
    },
    "INFP": {
        title: "The Idealist",
        summary: "Gentle, imaginative, values-driven, and deeply connected to authenticity.",
        writeUp: "INFPs care deeply about inner values, meaning, and individuality. They often prefer sincerity over status and may be highly creative, reflective, and emotionally aware. They want alignment between who they are and what they do.",
        strengths: ["empathy", "creativity", "authenticity", "imagination", "strong inner values"],
        watchOuts: ["may avoid conflict", "may struggle with structure", "can become emotionally overwhelmed", "may delay difficult action"],
        bestWorkStyle: "Purposeful work, creative freedom, supportive environment.",
        communicationStyle: "Warm, sincere, thoughtful, emotionally aware.",
        growthTip: "Use structure as support, not as a threat to freedom.",
        cnTitle: "理想主义者",
        cnSummary: "温和、富有想象力、受价值观驱动，深切关注真实性。",
        cnWriteUp: "INFP 深切关注内在价值、意义和个性。他们往往更喜欢真诚而不是地位，可能具有很高的创造力。",
        cnStrengths: ["共情", "创造力", "真实性", "想象力", "强大的内在价值观"],
        cnWatchOuts: ["可能逃避冲突", "可能在结构中挣扎", "可能情感上不堪重负", "可能推迟困难的行动"],
        cnBestWorkStyle: "有目的的工作、创作自由、支持性的环境。",
        cnCommunicationStyle: "温暖、真诚、周到、有情感意识。",
        cnGrowthTip: "将结构视为支持对象，而不是对自由的威胁。"
    },
    "ENFJ": {
        title: "The Mentor",
        summary: "Warm, expressive, motivating, and naturally focused on people growth.",
        writeUp: "ENFJs are often socially aware, emotionally intelligent, and driven to help others develop. They can be inspiring communicators who create connection and movement in a group.",
        strengths: ["people leadership", "encouragement", "communication", "emotional insight", "motivation"],
        watchOuts: ["may overextend for others", "can become too approval-sensitive", "may control through “helping”", "may neglect own needs"],
        bestWorkStyle: "Collaborative, people-centered, values-driven roles.",
        communicationStyle: "Encouraging, expressive, relational, clear.",
        growthTip: "Support others without carrying responsibility for everyone.",
        cnTitle: "导师",
        cnSummary: "热情、有表现力、有动力，天然关注人员成长。",
        cnWriteUp: "ENFJ 通常具有社会意识、情商高，并驱动着去帮助他人发展。",
        cnStrengths: ["人员领导力", "鼓励", "沟通", "情感洞察力", "激励"],
        cnWatchOuts: ["可能为他人过度牺牲", "可能对认可过于敏感", "可能通过“帮助”来控制", "可能忽视自己的需求"],
        cnBestWorkStyle: "协作、以人为本、价值观驱动的角色。",
        cnCommunicationStyle: "鼓舞人心、有表现力、关系导向、清晰。",
        cnGrowthTip: "支持他人，但不要为每个人承担责任。"
    },
    "ENFP": {
        title: "The Catalyst",
        summary: "Creative, enthusiastic, people-oriented, and energized by meaning and possibilities.",
        writeUp: "ENFPs often bring energy, imagination, and emotional engagement into what they do. They enjoy new ideas, new people, and new possibilities. They are often inspiring, expressive, and future-oriented.",
        strengths: ["creativity", "enthusiasm", "connection", "inspiration", "adaptability"],
        watchOuts: ["scattered energy", "inconsistent follow-through", "emotional overwhelm", "may struggle with routine"],
        bestWorkStyle: "Freedom, variety, creative expression, and purpose.",
        communicationStyle: "Warm, energetic, imaginative, engaging.",
        growthTip: "Protect your energy and finish what matters most.",
        cnTitle: "催化剂",
        cnSummary: "有创意、热情、以人为本，深受意义和可能性的激发。",
        cnWriteUp: "ENFP 经常为他们所做的事情带来能量、想象力和情感参与。",
        cnStrengths: ["创造力", "热情", "连接力", "灵感", "适应性"],
        cnWatchOuts: ["能量分散", "跟进不一致", "情绪不堪重负", "可能在常规中挣扎"],
        cnBestWorkStyle: "自由、多样性、创作表达和目的。",
        cnCommunicationStyle: "温暖、精力充沛、富有想象力、迷人。",
        cnGrowthTip: "保护你的能量并完成最重要的事情。"
    },
    "ISTJ": {
        title: "The Inspector",
        summary: "Practical, disciplined, dependable, and strong in responsibility and structure.",
        writeUp: "ISTJs value order, reliability, and doing things properly. They are often grounded, detail-aware, and dependable under pressure. They usually prefer proven methods and clear expectations.",
        strengths: ["responsibility", "consistency", "accuracy", "reliability", "discipline"],
        watchOuts: ["may resist change", "can become too rigid", "may struggle with ambiguity", "may undervalue experimentation"],
        bestWorkStyle: "Clear procedures, stable systems, measurable expectations.",
        communicationStyle: "Direct, factual, reserved, precise.",
        growthTip: "Stay open to improvement even when current methods work.",
        cnTitle: "检查员",
        cnSummary: "务实、守纪律、可靠，擅长责任和结构。",
        cnWriteUp: "ISTJ 重视秩序、可靠性和妥善做事。他们通常很接地气、有细节意识且在压力下可靠。",
        cnStrengths: ["责任感", "一致性", "准确性", "可靠性", "自律"],
        cnWatchOuts: ["可能抵制变革", "可能变得太死板", "可能在含糊不清的情况中挣扎", "可能低估实验的作用"],
        cnBestWorkStyle: "清晰的程序、稳定的系统、可衡量的预期。",
        cnCommunicationStyle: "直接、事实性、矜持、精准。",
        cnGrowthTip: "保持开放，即使当前方法奏效也要寻求改进。"
    },
    "ISFJ": {
        title: "The Supporter",
        summary: "Loyal, caring, practical, and quietly committed to helping others well.",
        writeUp: "ISFJs are often dependable, thoughtful, and service-oriented. They notice practical needs and often support others in stable and meaningful ways. They prefer harmony, responsibility, and trust.",
        strengths: ["loyalty", "support", "dependability", "attention to practical needs", "consistency"],
        watchOuts: ["may suppress own needs", "conflict avoidance", "may overcommit", "can resist sudden change"],
        bestWorkStyle: "Supportive teams, stable environment, clear expectations.",
        communicationStyle: "Gentle, respectful, sincere, careful.",
        growthTip: "Set boundaries earlier and do not wait until you are overloaded.",
        cnTitle: "支持者",
        cnSummary: "忠诚、关怀、务实，默默致力于帮助他人。",
        cnWriteUp: "ISFJ 通常可靠、周到且以服务为导向。他们注意到实际需求，并经常以稳定且有意义的方式支持他人。",
        cnStrengths: ["忠诚", "支持", "可靠性", "关注实际需求", "一致性"],
        cnWatchOuts: ["可能压抑自己的需求", "逃避冲突", "可能过度承诺", "可能抵制突然的变革"],
        cnBestWorkStyle: "支持性团队、稳定的环境、清晰的预期。",
        cnCommunicationStyle: "温和、尊重、真诚、小心。",
        cnGrowthTip: "更早地建立界限，不要等到不堪重负。"
    },
    "ESTJ": {
        title: "The Executive",
        summary: "Structured, decisive, practical, and focused on efficiency and order.",
        writeUp: "ESTJs are often natural organizers who want things clear, productive, and accountable. They value reliability, action, and practical structure. They usually step forward when leadership and coordination are needed.",
        strengths: ["organization", "leadership", "efficiency", "decisiveness", "accountability"],
        watchOuts: ["may become too controlling", "may dismiss softer concerns", "impatient with inefficiency", "may push too hard"],
        bestWorkStyle: "Authority, structure, targets, and responsibility.",
        communicationStyle: "Direct, confident, practical, no-nonsense.",
        growthTip: "Remember that buy-in matters as much as direction.",
        cnTitle: "执行者",
        cnSummary: "结构化、果断、务实，专注于效率和秩序。",
        cnWriteUp: "ESTJ 通常是天生的组织者，他们希望事情清晰、高效且负责。他们重视可靠性、行动和实际结构。",
        cnStrengths: ["组织能力", "领导力", "效率", "果断", "问责制"],
        cnWatchOuts: ["可能变得过于控制", "可能忽视软性问题", "对低效不耐烦", "可能推得太紧"],
        cnBestWorkStyle: "权威、结构、目标和责任感。",
        cnCommunicationStyle: "直接、自信、务实、不废话。",
        cnGrowthTip: "记住，众人的认同与方向同样重要。"
    },
    "ESFJ": {
        title: "The Connector",
        summary: "Friendly, responsible, people-aware, and focused on care, harmony, and group well-being.",
        writeUp: "ESFJs often enjoy supporting others, maintaining relationships, and helping groups function well. They are usually expressive, responsible, and socially aware.",
        strengths: ["care", "social awareness", "responsibility", "teamwork", "dependability"],
        watchOuts: ["overly affected by approval or criticism", "conflict discomfort", "may prioritize harmony over truth", "can overhelp"],
        bestWorkStyle: "People-centered teams, clear roles, appreciation, collaboration.",
        communicationStyle: "Warm, engaged, considerate, responsive.",
        growthTip: "Do not confuse keeping peace with avoiding necessary truth.",
        cnTitle: "连接者",
        cnSummary: "友好、负责、察觉他人，专注于关怀、和谐和群体福祉。",
        cnWriteUp: "ESFJ 通常喜欢支持他人、维护关系并帮助群体良好运作。",
        cnStrengths: ["关怀", "社会意识", "责任感", "团队合作", "可靠性"],
        cnWatchOuts: ["受赞成或批评的影响过大", "对冲突感到不适", "可能优先考虑和谐而不是真相", "可能过度帮助"],
        cnBestWorkStyle: "以人为本的团队、清晰的角色、赏识、协作。",
        cnCommunicationStyle: "温暖、投入、周全、响应迅速。",
        cnGrowthTip: "不要把维持和平与回避必要的真相混为一谈。"
    },
    "ISTP": {
        title: "The Problem Solver",
        summary: "Calm, practical, independent, and highly capable in hands-on problem solving.",
        writeUp: "ISTPs tend to observe first, act efficiently, and solve problems in a practical way. They often prefer action over talk and may be highly skilled in troubleshooting, fixing, and adapting in real time.",
        strengths: ["practical problem-solving", "calm under pressure", "independence", "adaptability", "hands-on competence"],
        watchOuts: ["may appear detached", "may avoid emotional conversations", "can resist routine structure", "may act without much explanation"],
        bestWorkStyle: "Freedom, hands-on tasks, challenge, low unnecessary interference.",
        communicationStyle: "Brief, practical, action-oriented.",
        growthTip: "Explain your thinking more so others can follow your intent.",
        cnTitle: "实战家",
        cnSummary: "冷静、务实、独立，具有极强的手动解决问题能力。",
        cnWriteUp: "ISTP 喜欢了解事物运作方式，并将逻辑应用于现实世界任务。",
        cnStrengths: ["解决问题", "适应性", "技术技能", "压力下的冷静", "实用性"],
        cnWatchOuts: ["可能看起来疏离", "不喜欢规则和例行公事", "可能未经咨询他人就冒险", "容易感到无聊"],
        cnBestWorkStyle: "自主权、多样性、实际任务和以问题为导向的工作。",
        cnCommunicationStyle: "简练、事实性、导向行动。",
        cnGrowthTip: "让别人知道你的动态，以免他们不知所措。"
    },
    "ISFP": {
        title: "The Gentle Creator",
        summary: "Sensitive, artistic, grounded, and guided by personal values and lived experience.",
        writeUp: "ISFPs often value authenticity, beauty, personal meaning, and emotional honesty. They may be quiet but deeply feeling, and often prefer expressing themselves through action, taste, or creative form.",
        strengths: ["authenticity", "empathy", "creativity", "sensitivity", "adaptability"],
        watchOuts: ["may avoid pressure or conflict", "can become withdrawn", "may struggle with harsh systems", "may keep too much inside"],
        bestWorkStyle: "Respectful environment, creative freedom, practical autonomy.",
        communicationStyle: "Gentle, sincere, understated, emotionally real.",
        growthTip: "Let others know what matters to you before frustration builds silently.",
        cnTitle: "艺术家",
        cnSummary: "敏感、温和、专注于当下，重视和谐与美学体验。",
        cnWriteUp: "ISFP 经常在周围的环境和关系中寻求美、真实和和谐。",
        cnStrengths: ["敏感度", "观察力", "创造力", "忠诚度", "美学意识"],
        cnWatchOuts: ["可能逃避规划", "逃避冲突", "可能对批评过于敏感", "可能在硬性截止日期前挣扎"],
        cnBestWorkStyle: "支持性的氛围、创意空间、灵活性和与价值的一致性。",
        cnCommunicationStyle: "温和、以倾听为主、真诚。",
        cnGrowthTip: "在你的梦想中加入更多前瞻性规划，使它们成真。"
    },
    "ESTP": {
        title: "The Challenger",
        summary: "Bold, energetic, action-driven, and highly responsive to opportunities in the moment.",
        writeUp: "ESTPs like action, challenge, and immediate engagement with the real world. They are often persuasive, adaptable, and fast-moving. They usually prefer doing over theorizing and can be highly effective under pressure.",
        strengths: ["action", "confidence", "adaptability", "persuasion", "fast response"],
        watchOuts: ["impulsive decisions", "boredom with routine", "low patience for over-analysis", "may chase excitement"],
        bestWorkStyle: "Fast pace, autonomy, challenge, practical impact.",
        communicationStyle: "Direct, energetic, bold, present-focused.",
        growthTip: "Pause long enough to consider consequences before acting.",
        cnTitle: "实践者",
        cnSummary: "精力充沛、行动型、现实，喜欢即时结果和直接体验。",
        cnWriteUp: "ESTP 喜欢身处行动之中并解决即时问题。他们通常具有说服力。",
        cnStrengths: ["头脑反应快", "观察力", "大胆", "适应性", "行动导向"],
        cnWatchOuts: ["可能冲动", "可能忽视长期后果", "对缓慢的过程不耐烦", "可能太直率"],
        cnBestWorkStyle: "快节奏、务实、社交化且具有挑战性。",
        cnCommunicationStyle: "直接、精力充沛、事实性、迷人。",
        cnGrowthTip: "在跳入之前停下来考虑长期影响。"
    },
    "ESFP": {
        title: "The Performer",
        summary: "Warm, lively, engaging, and naturally able to create energy and connection.",
        writeUp: "ESFPs often bring enthusiasm, friendliness, and emotional presence into a room. They enjoy people, experience, expression, and being fully engaged in the present moment.",
        strengths: ["charm", "enthusiasm", "social connection", "spontaneity", "emotional warmth"],
        watchOuts: ["distracted by immediate stimulation", "may avoid heavy structure", "can struggle with long-term discipline", "may take things personally"],
        bestWorkStyle: "Interactive environment, freedom, visible engagement, human connection.",
        communicationStyle: "Expressive, friendly, energetic, emotionally present.",
        growthTip: "Build simple routines that support your natural energy instead of restricting it.",
        cnTitle: "表演者",
        cnSummary: "热情、自发、活泼，喜欢人群和生活的乐趣。",
        cnWriteUp: "ESFP 经常为任何群体带来乐趣和参与感。他们通常观察力强。",
        cnStrengths: ["社交技能", "观察力", "热情", "实用性", "适应力"],
        cnWatchOuts: ["可能逃避严肃的规划", "可能容易分心", "可能避开冲突", "感情上可能太冲动"],
        cnBestWorkStyle: "协作、社交、积极且富有变化的环境。",
        cnCommunicationStyle: "温暖、精力充沛、故事驱动、互动。",
        cnGrowthTip: "将当下的快乐与对明天目标的一些关注平衡起来。"
    }
};

const ResultDashboard: React.FC<ResultDashboardProps> = ({ testResults, language = 'en', userData }) => {
    const navigate = useNavigate();
    const isCn = language === 'cn';
    const [activeTab, setActiveTab] = useState<'overview' | 'core' | 'mental' | 'personal' | 'nft'>('overview');
    const nftRef = useRef<HTMLDivElement>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // ══════════════ UI TRANSLATIONS ══════════════
    const t = {
        // Page header
        title: isCn ? '测评结果' : 'Assessment Results',
        copySummary: isCn ? '复制摘要' : 'Copy Summary',
        exportJSON: isCn ? '导出 JSON' : 'Export JSON',
        noResults: isCn ? '未找到结果' : 'No Results Found',
        takeAssessment: isCn ? '开始测评' : 'Take Assessment',
        generating: isCn ? '生成中…' : 'Generating…',
        downloadCard: isCn ? '下载 NFT 名片' : 'Download NFT Card',
        // Tabs
        tabOverview: isCn ? '概览' : 'Overview',
        tabCore: isCn ? '核心性格' : 'Core Personality',
        tabMental: isCn ? '思维模式' : 'Mental Models',
        tabPersonal: isCn ? '个人因素' : 'Personal Factors',
        tabNft: isCn ? 'DNA 名片' : 'NFT Card',
        // Overview tab
        overviewTitle: isCn ? '人格雷达图 — 10 维度' : 'Personality Radar — 10 Axes',
        overviewDesc: isCn ? '综合呈现您的行为风格（DISC）、决策胆量（风险）、认知偏好（MBTI）和适应能力（PROGAS）。' : 'A unified view of your behavioral style (DISC), decision boldness (Risk), cognitive preferences (MBTI), and adaptability (PROGAS).',
        axisMeasures: isCn ? '各维度含义' : 'What Each Axis Measures',
        scoreLabel: isCn ? '得分' : 'Score',
        // Axis meta
        radarAxisMeta: isCn ? {
            'Drive': 'DISC — D（主导）',
            'Influence': 'DISC — I（影响）',
            'Stability': 'DISC — S（稳定）',
            'Precision': 'DISC — C（严谨）',
            'Risk Appetite': '风险得分',
            'Social Energy': 'MBTI — E/I',
            'Vision': 'MBTI — N/S',
            'Logic': 'MBTI — T/F',
            'Structure': 'MBTI — J/P',
            'Adaptability': 'PROGAS — Q49',
        } : {
            'Drive': 'DISC — D',
            'Influence': 'DISC — I',
            'Stability': 'DISC — S',
            'Precision': 'DISC — C',
            'Risk Appetite': 'Risk Score',
            'Social Energy': 'MBTI — E/I',
            'Vision': 'MBTI — N/S',
            'Logic': 'MBTI — T/F',
            'Structure': 'MBTI — J/P',
            'Adaptability': 'PROGAS — Q49',
        },
        // Radar axis display labels (the ones shown on the radar chart itself)
        radarAxisLabels: isCn ? {
            'Drive': '驱动力', 'Influence': '影响力', 'Stability': '稳定性',
            'Precision': '严谨度', 'Risk Appetite': '风险意愿', 'Social Energy': '社交能量',
            'Vision': '直觉力', 'Logic': '逻辑性', 'Structure': '秩序感', 'Adaptability': '适应力'
        } : null,
        // Source breakdown
        sourceSections: isCn ? [
            ['DISC', '4 个维度', '行为风格', '#00f5d4'],
            ['Risk', '1 个维度', '决策胆量', '#ef476f'],
            ['MBTI', '4 个维度', '认知偏好', '#9b5de5'],
            ['PROGAS', '1 个维度', '适应能力', '#ff9800']
        ] : [
            ['DISC', '4 axes', 'Behavioral style', '#00f5d4'],
            ['Risk', '1 axis', 'Decision boldness', '#ef476f'],
            ['MBTI', '4 axes', 'Cognitive preferences', '#9b5de5'],
            ['PROGAS', '1 axis', 'Adaptability', '#ff9800']
        ],
        // Core personality
        discTitle: isCn ? '1. DISC 人格' : '1. DISC Personality',
        primary: isCn ? '主要' : 'Primary',
        secondary: isCn ? '次要' : 'Secondary',
        coreVibe: isCn ? '核心气质' : 'Core vibe',
        strengths: isCn ? '优势' : 'Strengths',
        watchOuts: isCn ? '注意点' : 'Watch-outs',
        progasTitle: isCn ? '2. PROGAS 五大动物' : '2. PROGAS 5 Animal Profile',
        operatesBy: isCn ? '运作方式' : 'Operates by',
        motivatedBy: isCn ? '动力来源' : 'Motivated by',
        communicates: isCn ? '沟通方式' : 'Communicates',
        underStress: isCn ? '压力下' : 'Under stress',
        bestToWorkWith: isCn ? '最佳协作方式' : 'Best to work with',
        // Mental models
        mbtiTitle: isCn ? '1. MBTI 类型估算' : '1. MBTI Estimate',
        mbtiNote: isCn ? '备注' : 'Note',
        vakTitle: isCn ? '2. VAK 学习风格' : '2. VAK Learning Modality',
        whatYouValue: isCn ? '您所重视的' : 'What You Value',
        bestWorkStyle: isCn ? '最佳工作方式' : 'Best Work Style',
        communicationStyle: isCn ? '沟通风格' : 'Communication Style',
        growthTip: isCn ? '成长建议' : 'Growth Tip',
        // Personal factors
        riskTitle: isCn ? '1. 风险意愿' : '1. Risk Appetite',
        level: isCn ? '等级' : 'Level',
        considerations: isCn ? '决策考量' : 'Considerations when deciding',
        loveTitle: isCn ? '1. 爱的语言' : '1. 5 Love Languages',
        examples: isCn ? '建议行动 (您可以为他们做的事)' : 'Examples (What you could do for them)',
        values: isCn ? '核心需求' : 'Values',
        lifePathTitle: isCn ? '3. 生命灵数' : '3. Life Path Number',
        // NFT
        nftTitle: isCn ? 'P Group DNA' : 'P Group DNA',
        nftSubtitle: isCn ? '个人工作蓝图' : 'Personal Work Blueprint',
        nftDesc: isCn ? '保存此 DNA 卡片，作为你的个人总结凭证。' : 'Save this DNA card to your device as your personal summary ticket.',
        nftDownload: isCn ? '下载卡片' : 'Download Card',
        // Risk Labels
        riskVeryLow: isCn ? '极低' : 'Very Low',
        riskModerate: isCn ? '中等' : 'Moderate',
        riskVeryHigh: isCn ? '极高' : 'Very High',
        // Card Labels
        cardDisc: isCn ? 'DISC 人格' : 'DISC Profile',
        cardMbti: isCn ? 'MBTI 类型' : 'MBTI Type',
        cardAnimal: isCn ? '核心动物' : 'Core Animal',
        cardLifePath: isCn ? '生命灵数' : 'Life Path',
        cardLove: isCn ? '主导爱语' : 'Primary Love Language',
    };

    if (!testResults) {
        return (
            <div className="page" style={{ padding: '2rem', textAlign: 'center' }}>
                <h2>{t.noResults}</h2>
                <button className="btn" onClick={() => navigate('/test')}>{t.takeAssessment}</button>
            </div>
        );
    }

    const { disc, mbti, riskAppetite, loveLanguages, vak, progas, lifePath } = testResults;

    const exportJSON = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(testResults, null, 2));
        const dt = document.createElement('a');
        dt.setAttribute("href", dataStr);
        dt.setAttribute("download", "assessment_results.json");
        dt.click();
    };

    const copySummary = () => {
        const summary = isCn ? `
=== 个人测评摘要 ===
[DISC 总结]
代码: ${disc.code}
主要: ${disc.primary} | 次要: ${disc.secondary}

[MBTI 估算]
类型: ${mbti.type}
置信度: ${mbti.confidence}

[风险偏好]
等级: ${riskAppetite.level} (得分: ${riskAppetite.score})

[5 种爱语]
主导: ${loveLanguages.primary}
辅助: ${loveLanguages.secondary}

[VAK 学习风格]
主导: ${vak.primary}
辅助: ${vak.secondary}

[PROGAS 五大动物]
主导: ${progas.primary}
辅助: ${progas.secondary}

[生命灵数]
数字: ${lifePath.number}
===================================
    `.trim() : `
=== Personal Assessment Summary ===
[DISC Summary]
Code: ${disc.code}
Primary: ${disc.primary} | Secondary: ${disc.secondary}

[MBTI Estimate]
Type: ${mbti.type}
Confidence: ${mbti.confidence}

[Risk Appetite]
Level: ${riskAppetite.level} (Score: ${riskAppetite.score})

[5 Love Languages]
Primary: ${loveLanguages.primary}
Secondary: ${loveLanguages.secondary}

[VAK Learning Modality]
Primary: ${vak.primary}
Secondary: ${vak.secondary}

[PROGAS 5 Animal Profile]
Primary: ${progas.primary}
Secondary: ${progas.secondary}

[Life Path]
Number: ${lifePath.number}
===================================
    `.trim();

        navigator.clipboard.writeText(summary);
        alert('Summary copied to clipboard!');
    };

    const downloadNFT = async () => {
        if (!nftRef.current) return;
        setIsGenerating(true);
        try {
            const canvas = await html2canvas(nftRef.current, {
                scale: 2,
                backgroundColor: '#0a0a12', // match dark theme
                useCORS: true
            });
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = 'P_Group_DNA_Card.png';
            link.click();
        } catch (err) {
            console.error("Failed to generate NFT Card", err);
            alert("Failed to generate image.");
        }
        setIsGenerating(false);
    };

    // Chart data prep
    const discData = [
        { name: 'D', value: disc.scores.D },
        { name: 'I', value: disc.scores.I },
        { name: 'S', value: disc.scores.S },
        { name: 'C', value: disc.scores.C },
    ];
    const loveData = Object.entries(loveLanguages.scores).map(([k, v]) => ({ name: k, value: v }));
    const vakData = Object.entries(vak.scores).map(([k, v]) => ({ name: k, value: v }));
    const animalData = Object.entries(progas.scores).map(([k, v]) => ({ name: k, value: v }));

    const TabButton = ({ id, label }: { id: typeof activeTab, label: string }) => (
        <button
            onClick={() => setActiveTab(id)}
            style={{
                flex: 1,
                padding: '0.8rem 0.4rem',
                background: activeTab === id ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                color: activeTab === id ? 'var(--bg-primary)' : 'var(--text-primary)',
                border: 'none',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '0.85rem',
                borderBottom: activeTab === id ? '3px solid white' : 'none',
                transition: 'all 0.3s ease'
            }}
        >
            {label}
        </button>
    );

    // Axis source labels for the legend — now served from t.radarAxisMeta (i18n)
    const radarColors = [
        '#00f5d4', '#00bbf9', '#9b5de5', '#f9c74f', '#ef476f',
        '#06d6a0', '#ff9800', '#e91e63', '#2196f3', '#ff6b35'
    ];

    return (
        <div className="page" style={{ paddingLeft: '1rem', paddingRight: '1rem', paddingBottom: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h2>{t.title}</h2>
            </div>

            <div style={{ display: 'flex', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem', flexWrap: 'wrap' }}>
                <TabButton id="overview" label={t.tabOverview} />
                <TabButton id="core" label={t.tabCore} />
                <TabButton id="mental" label={t.tabMental} />
                <TabButton id="personal" label={t.tabPersonal} />
                <TabButton id="nft" label={t.tabNft} />
            </div>

            {/* TAB: Overview (10-axis Radar) */}
            {activeTab === 'overview' && (
                <div className="animate-fadeInUp">
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3 style={{ marginBottom: '0.5rem' }}>{t.overviewTitle}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                            {t.overviewDesc}
                        </p>

                        <div style={{ width: '100%', height: 420 }}>
                            <ResponsiveContainer>
                                <RadarChart
                                    data={t.radarAxisLabels
                                        ? testResults.radarAxes.map(a => ({ ...a, axis: (t.radarAxisLabels as Record<string, string>)[a.axis] || a.axis }))
                                        : testResults.radarAxes
                                    }
                                    margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                    <PolarAngleAxis
                                        dataKey="axis"
                                        tick={{ fill: '#a0a0b8', fontSize: 12, fontFamily: 'Outfit' }}
                                    />
                                    <PolarRadiusAxis
                                        angle={90}
                                        domain={[0, 100]}
                                        tick={{ fill: '#606078', fontSize: 10 }}
                                        tickCount={5}
                                    />
                                    <Radar
                                        name={isCn ? '您的画像' : 'Your Profile'}
                                        dataKey="value"
                                        stroke="var(--accent-primary)"
                                        fill="var(--accent-primary)"
                                        fillOpacity={0.18}
                                        strokeWidth={2}
                                        dot={{ r: 4, fill: 'var(--accent-primary)', strokeWidth: 0 }}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#12121c', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white' }}
                                        formatter={(value: number | undefined) => [`${value ?? ''}`, t.scoreLabel]}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Axis Legend */}
                        <div style={{ marginTop: '2rem' }}>
                            <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t.axisMeasures}</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.75rem' }}>
                                {testResults.radarAxes.map((axisItem, idx) => (
                                    <div key={axisItem.axis} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        background: 'var(--bg-tertiary)',
                                        padding: '0.8rem 1rem',
                                        borderRadius: '8px',
                                        border: '1px solid rgba(255,255,255,0.05)'
                                    }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: `${radarColors[idx]}22`, border: `2px solid ${radarColors[idx]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: radarColors[idx] }}>{axisItem.value}</span>
                                        </div>
                                        <div>
                                            <div style={{ color: 'white', fontWeight: '600', fontSize: '0.9rem' }}>{t.radarAxisLabels ? (t.radarAxisLabels as Record<string, string>)[axisItem.axis] || axisItem.axis : axisItem.axis}</div>
                                            <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{(t.radarAxisMeta as Record<string, string>)[axisItem.axis]}</div>
                                        </div>
                                        <div style={{ marginLeft: 'auto', flexShrink: 0 }}>
                                            <div style={{ height: '6px', width: '80px', background: 'var(--bg-primary)', borderRadius: '3px', overflow: 'hidden' }}>
                                                <div style={{ height: '100%', width: `${axisItem.value}%`, background: radarColors[idx], borderRadius: '3px', transition: 'width 1s ease' }} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Source breakdown note */}
                        <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
                            {(t.sourceSections as string[][]).map(([src, axes, desc, color]) => (
                                <div key={src} style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', borderLeft: `3px solid ${color}` }}>
                                    <div style={{ color, fontWeight: '700', fontSize: '0.9rem' }}>{src}</div>
                                    <div style={{ color: 'white', fontWeight: '600', fontSize: '0.85rem' }}>{axes}</div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: Core Personality (DISC & PROGAS) */}
            {activeTab === 'core' && (
                <div className="animate-fadeInUp">
                    {/* DISC Section */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3>{t.discTitle} ({disc.code})</h3>
                        <p><strong>{t.primary}:</strong> {disc.primary} | <strong>{t.secondary}:</strong> {disc.secondary}</p>
                        <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>{getInterpretation('disc', disc.primary, language)}</p>

                        {/* DISC Archetype details */}
                        {discDetails[disc.code] && (
                            <div style={{ background: 'var(--bg-tertiary)', padding: '1.2rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', marginTop: '1.5rem', marginBottom: '1rem', textAlign: 'left' }}>
                                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
                                    {disc.code} — {isCn ? discDetails[disc.code].cnTitle : discDetails[disc.code].title}
                                </h4>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.95rem' }}>
                                    {isCn ? discDetails[disc.code].cnDesc : discDetails[disc.code].desc}
                                </p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                    <div><strong style={{ color: 'var(--text-primary)' }}>{t.coreVibe}:</strong> {isCn ? discDetails[disc.code].cnVibe : discDetails[disc.code].vibe}</div>
                                    <div><strong style={{ color: '#4caf50' }}>{t.strengths}:</strong> {isCn ? discDetails[disc.code].cnStrengths : discDetails[disc.code].strengths}</div>
                                    <div><strong style={{ color: '#f44336' }}>{t.watchOuts}:</strong> {isCn ? discDetails[disc.code].cnWatchOuts : discDetails[disc.code].watchOuts}</div>
                                </div>
                            </div>
                        )}

                        <div style={{ width: '100%', height: 250, marginTop: '2rem' }}>
                            <ResponsiveContainer>
                                <BarChart data={discData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="name" stroke="#ccc" />
                                    <YAxis domain={[0, 20]} stroke="#ccc" />
                                    <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                                    <Bar dataKey="value" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* PROGAS Section */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3>{t.progasTitle}</h3>
                        <p style={{ marginTop: '0.5rem', marginBottom: '1rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>{getInterpretation('progas', progas.primary, language)}</p>

                        {[
                            { animal: progas.primary, label: t.primary },
                            { animal: progas.secondary, label: t.secondary }
                        ].map((item, idx) => {
                            if (!item.animal) return null;
                            const details = progasDetails[item.animal];
                            if (!details) return null;
                            return (
                                <div key={idx} style={{ background: 'var(--bg-tertiary)', padding: '1.2rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '1rem', textAlign: 'left' }}>
                                    <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.8rem', fontSize: '1.1rem' }}>
                                        {item.label}: {item.animal} / {details.zh}
                                    </h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        <div><strong style={{ color: 'var(--text-primary)' }}>{t.operatesBy}:</strong> {isCn ? details.cnOperates : details.operates}</div>
                                        <div><strong style={{ color: 'var(--text-primary)' }}>{t.motivatedBy}:</strong> {isCn ? details.cnMotivated : details.motivated}</div>
                                        <div><strong style={{ color: 'var(--text-primary)' }}>{t.communicates}:</strong> {isCn ? details.cnCommunicates : details.communicates}</div>
                                        <div><strong style={{ color: '#f44336' }}>{t.underStress}:</strong> {isCn ? details.cnUnderStress : details.underStress}</div>
                                        <div><strong style={{ color: '#4caf50' }}>{t.bestToWorkWith}:</strong> {isCn ? details.cnBestToWorkWith : details.bestToWorkWith}</div>
                                    </div>
                                </div>
                            );
                        })}

                        <div style={{ width: '100%', height: 250, marginTop: '2rem' }}>
                            <ResponsiveContainer>
                                <BarChart data={animalData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="name" stroke="#ccc" />
                                    <YAxis domain={[0, 5]} stroke="#ccc" />
                                    <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                                    <Bar dataKey="value" fill="#ff9800" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: Mental Models (MBTI & VAK) */}
            {activeTab === 'mental' && (
                <div className="animate-fadeInUp">
                    {/* MBTI Section */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3>{t.mbtiTitle} ({mbti.type})</h3>
                        <p><strong>{t.mbtiNote}:</strong> {mbti.confidence}</p>
                        <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>{getInterpretation('mbti', mbti.type, language)}</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
                            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h4>E / I</h4>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{mbti.scores.E} / {mbti.scores.I}</div>
                                <p style={{ fontSize: '0.85rem' }}>Gap: {mbti.gaps.EI}</p>
                            </div>
                            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h4>S / N</h4>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{mbti.scores.S} / {mbti.scores.N}</div>
                                <p style={{ fontSize: '0.85rem' }}>Gap: {mbti.gaps.SN}</p>
                            </div>
                            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h4>T / F</h4>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{mbti.scores.T} / {mbti.scores.F}</div>
                                <p style={{ fontSize: '0.85rem' }}>Gap: {mbti.gaps.TF}</p>
                            </div>
                            <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <h4>J / P</h4>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{mbti.scores.J} / {mbti.scores.P}</div>
                                <p style={{ fontSize: '0.85rem' }}>Gap: {mbti.gaps.JP}</p>
                            </div>
                        </div>
                        {/* MBTI Details Rendering */}
                        {mbtiDetails[mbti.type] && (() => {
                            const details = mbtiDetails[mbti.type];
                            return (
                                <div style={{ background: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', marginTop: '2rem', textAlign: 'left' }}>
                                    <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.3rem', fontSize: '1.2rem' }}>
                                        {mbti.type} — {isCn ? details.cnTitle : details.title}
                                    </h4>
                                    <p style={{ color: 'white', fontStyle: 'italic', marginBottom: '1rem', fontSize: '0.95rem' }}>
                                        {isCn ? details.cnSummary : details.summary}
                                    </p>
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                        {isCn ? details.cnWriteUp : details.writeUp}
                                    </p>

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                                        <div>
                                            <h5 style={{ color: '#4caf50', marginBottom: '0.4rem', fontSize: '0.95rem' }}>{t.strengths}</h5>
                                            <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                                {(isCn ? details.cnStrengths : details.strengths).map((s, i) => <li key={i}>{s}</li>)}
                                            </ul>
                                        </div>
                                        <div>
                                            <h5 style={{ color: '#f44336', marginBottom: '0.4rem', fontSize: '0.95rem' }}>{t.watchOuts}</h5>
                                            <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                                {(isCn ? details.cnWatchOuts : details.watchOuts).map((w, i) => <li key={i}>{w}</li>)}
                                            </ul>
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '0.8rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                        <div><strong style={{ color: 'var(--text-primary)' }}>{t.bestWorkStyle}:</strong> {isCn ? details.cnBestWorkStyle : details.bestWorkStyle}</div>
                                        <div><strong style={{ color: 'var(--text-primary)' }}>{t.communicationStyle}:</strong> {isCn ? details.cnCommunicationStyle : details.communicationStyle}</div>
                                        <div><strong style={{ color: 'var(--accent-primary)' }}>{t.growthTip}:</strong> {isCn ? details.cnGrowthTip : details.growthTip}</div>
                                    </div>
                                </div>
                            );
                        })()}
                    </div>

                    {/* VAK Section */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3>{t.vakTitle}</h3>
                        <p><strong>{t.primary}:</strong> {vak.primary} | <strong>{t.secondary}:</strong> {vak.secondary}</p>
                        <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>{getInterpretation('vak', vak.primary, language)}</p>

                        <div style={{ width: '100%', height: 250, marginTop: '2rem' }}>
                            <ResponsiveContainer>
                                <BarChart data={vakData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                                    <XAxis dataKey="name" stroke="#ccc" />
                                    <YAxis domain={[0, 10]} stroke="#ccc" />
                                    <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                                    <Bar dataKey="value" fill="#2196f3" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* VAK Details */}
                        <div style={{ marginTop: '2rem' }}>
                            {[
                                { style: vak.primary, label: t.primary },
                                { style: vak.secondary, label: t.secondary }
                            ].map((item, idx) => {
                                if (!item.style) return null;
                                const details = vakDetails[item.style];
                                if (!details) return null;
                                return (
                                    <div key={idx} style={{ background: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '1.5rem', textAlign: 'left' }}>
                                        <h4 style={{ color: '#2196f3', marginBottom: '0.3rem', fontSize: '1.2rem' }}>
                                            {item.label}: {details.title}
                                        </h4>
                                        <p style={{ color: 'var(--text-primary)', fontStyle: 'italic', marginBottom: '1rem', fontSize: '0.95rem' }}>
                                            {isCn ? details.cnSummary : details.summary}
                                        </p>
                                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.2rem', fontSize: '0.95rem', lineHeight: '1.5' }}>
                                            {isCn ? details.cnWriteUp : details.writeUp}
                                        </p>

                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
                                            <div>
                                                <h5 style={{ color: 'var(--accent-primary)', marginBottom: '0.4rem', fontSize: '0.95rem' }}>{isCn ? '核心需求' : 'What You Value'}</h5>
                                                <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                                    {(isCn ? details.cnValues : details.values).map((v: string, i: number) => <li key={i}>{v}</li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <h5 style={{ color: '#4caf50', marginBottom: '0.4rem', fontSize: '0.95rem' }}>{t.strengths}</h5>
                                                <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                                    {(isCn ? details.cnStrengths : details.strengths).map((s: string, i: number) => <li key={i}>{s}</li>)}
                                                </ul>
                                            </div>
                                            <div>
                                                <h5 style={{ color: '#f44336', marginBottom: '0.4rem', fontSize: '0.95rem' }}>{t.watchOuts}</h5>
                                                <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                                    {(isCn ? details.cnWatchOuts : details.watchOuts).map((w: string, i: number) => <li key={i}>{w}</li>)}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* TAB: Personal Factors (Love Languages, Risk, Life Path) */}
            {activeTab === 'personal' && (
                <div className="animate-fadeInUp">
                    {/* Love Languages Section */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3>{t.loveTitle}</h3>
                        <p><strong>{t.primary}:</strong> {loveLanguages.primary} | <strong>{t.secondary}:</strong> {loveLanguages.secondary}</p>
                        <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>{getInterpretation('love', loveLanguages.primary, language)}</p>

                        <div style={{ width: '100%', height: 300, marginTop: '2rem' }}>
                            <ResponsiveContainer>
                                <BarChart data={loveData} layout="vertical" margin={{ left: 100 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#333" />
                                    <XAxis type="number" domain={[0, 10]} stroke="#ccc" />
                                    <YAxis dataKey="name" type="category" width={100} stroke="#ccc" />
                                    <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid #333' }} />
                                    <Bar dataKey="value" fill="#e91e63" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Love Languages Details */}
                        <div style={{ marginTop: '2rem' }}>
                            {[
                                { lang: loveLanguages.primary, label: 'Primary' },
                                { lang: loveLanguages.secondary, label: 'Secondary' }
                            ].map((item, idx) => {
                                if (!item.lang) return null;
                                const details = loveDetails[item.lang];
                                if (!details) return null;
                                return (
                                    <div key={idx} style={{ background: 'var(--bg-tertiary)', padding: '1.2rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '1rem', textAlign: 'left' }}>
                                        <h4 style={{ color: '#e91e63', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                                            {isCn ? (item.label === 'Primary' ? t.primary : t.secondary) : item.label}: {item.lang} / {details.zh}
                                        </h4>
                                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                                            <strong style={{ color: 'var(--text-primary)' }}>{isCn ? '核心需求' : 'Values'}:</strong> {isCn ? details.cnValues : details.values}
                                        </p>
                                        <h5 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', fontSize: '0.95rem' }}>{isCn ? '建议行动' : 'Examples (What you could do for them)'}:</h5>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                                            {(isCn ? details.cnExamples : details.examples).map((ex: string, i: number) => (
                                                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.3rem' }}>
                                                    <span style={{ color: '#e91e63' }}>•</span>
                                                    <span>{ex}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Risk Section */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3>{t.riskTitle} ({riskAppetite.level})</h3>
                        <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>{getInterpretation('risk', riskAppetite.level, language)}</p>

                        <div style={{ marginTop: '1.5rem', background: 'var(--bg-tertiary)', height: '24px', borderRadius: '12px', overflow: 'hidden' }}>
                            <div style={{
                                height: '100%',
                                width: `${Math.max(0, Math.min(100, riskAppetite.percent))}%`,
                                background: 'linear-gradient(90deg, #4caf50, #ff9800, #f44336)',
                                transition: 'width 1s ease-in-out'
                            }}></div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#888', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                            <span>{t.riskVeryLow} (4)</span>
                            <span>{t.riskModerate} (12)</span>
                            <span>{t.riskVeryHigh} (20)</span>
                        </div>

                        <div style={{ background: 'var(--bg-tertiary)', padding: '1.2rem', borderRadius: '8px', fontSize: '0.95rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                            {['Very Low', 'Low'].includes(riskAppetite.level) && (
                                <>
                                    <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>{t.considerations}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                        <li>{isCn ? '优先考虑下行保护：“最坏的情况是什么？”' : 'Prioritize downside protection: "What\'s the worst-case?"'}</li>
                                        <li>{isCn ? '决策需要明确的证据、成熟的记录和保障措施。' : 'Require clear evidence, proven track record, safeguards.'}</li>
                                        <li>{isCn ? '使用小试、严格的 SOP 和应急计划。' : 'Use small trials, strong SOP, contingency plans.'}</li>
                                    </ul>
                                    <h4 style={{ color: '#4caf50', marginBottom: '0.5rem' }}>{t.strengths}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                        <li>{isCn ? '决策稳定、一致、遗憾少' : 'Stable, consistent, low regret decisions'}</li>
                                        <li>{isCn ? '极强的风险控制和合规性' : 'Strong risk control and compliance'}</li>
                                        <li>{isCn ? '擅长长期保存' : 'Good at long-term preservation'}</li>
                                    </ul>
                                    <h4 style={{ color: '#f44336', marginBottom: '0.5rem' }}>{isCn ? '局限' : 'Weaknesses'}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                        <li>{isCn ? '错失机会，决策速度慢' : 'Miss opportunities, slow decision speed'}</li>
                                        <li>{isCn ? '害怕变革，过于保守' : 'Fear of change, overly conservative'}</li>
                                        <li>{isCn ? '可能陷入等待确定性的困境' : 'Can be stuck waiting for certainty'}</li>
                                    </ul>
                                </>
                            )}
                            {riskAppetite.level === 'Moderate' && (
                                <>
                                    <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>{t.considerations}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                        <li>{isCn ? '平衡：收益与损失，但要有护栏' : 'Balance: upside vs downside, but with guardrails'}</li>
                                        <li>{isCn ? '使用分阶段承诺：试点 → 衡量 → 规模化' : 'Use phased commitment: pilot → measure → scale'}</li>
                                        <li>{isCn ? '选择多元化，而不是“全押”' : 'Diversify choices rather than "all in"'}</li>
                                    </ul>
                                    <h4 style={{ color: '#4caf50', marginBottom: '0.5rem' }}>{t.strengths}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                        <li>{isCn ? '务实、适应力强、结果通常平稳' : 'Practical, adaptable, generally steady outcomes'}</li>
                                        <li>{isCn ? '能抓住机会而不会采取鲁莽行动' : 'Can take opportunity without reckless moves'}</li>
                                    </ul>
                                    <h4 style={{ color: '#f44336', marginBottom: '0.5rem' }}>{isCn ? '局限' : 'Weaknesses'}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                        <li>{isCn ? '当需要快速采取行动时可能会犹豫' : 'Can hesitate when action is needed fast'}</li>
                                        <li>{isCn ? '可能妥协太多（不够大胆，不够安全）' : 'Might compromise too much (not bold enough, not safe enough)'}</li>
                                    </ul>
                                </>
                            )}
                            {['High', 'Very High'].includes(riskAppetite.level) && (
                                <>
                                    <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>{t.considerations}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                        <li>{isCn ? '确认风险边界：最大损益、停止规则、退出计划' : 'Confirm risk boundaries: max loss, stop rules, exit plan'}</li>
                                        <li>{isCn ? '识别可能被打破的假设' : 'Identify assumptions that could break'}</li>
                                        <li>{isCn ? '确保决策不是由情感或自我驱动的' : 'Ensure decisions aren\'t driven by emotion or ego'}</li>
                                        <li>{isCn ? '使用指标和检查点以避免偏差' : 'Use metrics and checkpoints to avoid drifting'}</li>
                                    </ul>
                                    <h4 style={{ color: '#4caf50', marginBottom: '0.5rem' }}>{t.strengths}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
                                        <li>{isCn ? '在不确定状态下能够采取大胆行动' : 'Can take bold action in uncertainty'}</li>
                                        <li>{isCn ? '快速行动，成长的思维方式' : 'Fast action, growth mindset'}</li>
                                        <li>{isCn ? '善于发现巨大的上行机会' : 'Finds big upside opportunities'}</li>
                                    </ul>
                                    <h4 style={{ color: '#f44336', marginBottom: '0.5rem' }}>{isCn ? '局限' : 'Weaknesses'}</h4>
                                    <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-secondary)', margin: 0 }}>
                                        <li>{isCn ? '过度自信、波动、执行不一致' : 'Overconfidence, volatility, inconsistent execution'}</li>
                                        <li>{isCn ? '低估时间、成本和隐藏风险' : 'Underestimates timing, cost, and hidden risks'}</li>
                                        <li>{isCn ? '会给谨慎的队友带来压力' : 'Can create stress for cautious teammates'}</li>
                                    </ul>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Life Path Section */}
                    <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3>{t.lifePathTitle}: {lifePath.number || 'N/A'}</h3>
                        <p style={{ marginTop: '0.5rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                            {lifePath.number ? getInterpretation('lifePath', lifePath.number, language) : (isCn ? '未填写出生日期。' : 'DOB not provided.')}
                        </p>
                    </div>
                </div>
            )}

            {/* TAB: NFT Card */}
            {activeTab === 'nft' && (
                <div className="animate-fadeInUp" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Save this DNA card to your device as your personal summary ticket.</p>

                    <div
                        ref={nftRef}
                        style={{
                            width: '380px',
                            background: 'linear-gradient(135deg, #12121c 0%, #1a1a28 100%)',
                            borderRadius: '20px',
                            padding: '2rem',
                            border: '1px solid rgba(0, 245, 212, 0.3)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 20px rgba(0, 245, 212, 0.1)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        {/* Decorative elements - Using radial gradients instead of filter:blur for html2canvas compatibility */}
                        <div style={{ position: 'absolute', top: '-75px', right: '-75px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0, 245, 212, 0.4) 0%, rgba(0, 245, 212, 0) 70%)', borderRadius: '50%' }}></div>
                        <div style={{ position: 'absolute', bottom: '-75px', left: '-75px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(155, 93, 229, 0.4) 0%, rgba(155, 93, 229, 0) 70%)', borderRadius: '50%' }}></div>

                        <div style={{ textAlign: 'center', marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🧬</div>
                            <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--accent-primary)' }}>
                                P Group DNA
                            </h2>
                            {userData?.name ? (
                                <h3 style={{ fontSize: '1.2rem', color: 'white', marginTop: '0.5rem', fontWeight: 600 }}>{userData.name}</h3>
                            ) : null}
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Personal Work Blueprint</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', position: 'relative', zIndex: 1, marginBottom: '2rem' }}>
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{t.cardDisc}</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{disc.code}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{t.cardMbti}</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-secondary)' }}>{mbti.type}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{t.cardAnimal}</div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ff9800' }}>{isCn ? progasDetails[progas.primary]?.cnTitle || progas.primary : progas.primary}</div>
                            </div>
                            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{t.cardLifePath}</div>
                                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{lifePath.number || '-'}</div>
                            </div>
                        </div>

                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--accent-primary)', position: 'relative', zIndex: 1 }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{t.cardLove}</div>
                            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#e91e63' }}>{isCn ? loveDetails[loveLanguages.primary]?.zh || loveLanguages.primary : loveLanguages.primary}</div>
                        </div>

                        <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.7rem', color: 'var(--text-muted)', position: 'relative', zIndex: 1 }}>
                            {isCn ? '在设备上安全生成。' : 'Generated securely on device.'}
                        </div>
                    </div>

                    <button
                        className="btn btn-primary btn-large"
                        onClick={downloadNFT}
                        disabled={isGenerating}
                        style={{ marginTop: '2rem' }}
                    >
                        {isGenerating ? (isCn ? '正在生成...' : 'Generating...') : t.nftDownload}
                    </button>
                </div>
            )}

        </div >
    );
};

export default ResultDashboard;
