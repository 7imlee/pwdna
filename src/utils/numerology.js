/**
 * Numerology Calculation Utility
 */

export const calculateNumerology = (birthdateStr) => {
    if (!birthdateStr) return null;

    // Normalize date: YYYY-MM-DD or YYYY/MM/DD
    const date = new Date(birthdateStr);
    if (isNaN(date.getTime())) return null;

    const year = date.getFullYear();
    const month = date.getMonth() + 1; // 1-indexed
    const day = date.getDate();

    // 1. Innate Numbers (先天數)
    // All digits in the date (excluding zeros is common in some schools, but user example 1979/10/02 -> 1,9,7,9,1,2)
    const allDigits = `${year}${month}${day}`.split('').filter(d => d !== '0').map(Number);
    const innateNumbers = allDigits;

    // 2. Life Path Number (生命數)
    // Sum all digits until single digit
    const calculateSingleDigit = (num) => {
        let n = num;
        while (n > 9) {
            n = String(n).split('').reduce((acc, d) => acc + Number(d), 0);
        }
        return n;
    };

    const firstSum = `${year}${month.toString().padStart(2, '0')}${day.toString().padStart(2, '0')}`
        .split('')
        .reduce((acc, d) => acc + Number(d), 0);

    // The user example: 1979/10/02 -> 1+9+7+9+1+0+0+2=29, 2+9=11, 1+1=2
    const lifePathNumber = calculateSingleDigit(firstSum);

    // 3. Talent Numbers (天賦數)
    // Two digits of the first sum (e.g., 29 -> 2 and 9)
    // If first sum is single digit (rare for birthdates), talent numbers might be 0 and X or just X.
    // Usually it's the two digits before they reduce to single.
    let talentNumbers = [];
    if (firstSum >= 10) {
        talentNumbers = String(firstSum).split('').map(Number);
    } else {
        talentNumbers = [0, firstSum];
    }

    // 4. Zodiac Number (星座數)
    const getZodiacInfo = (m, d) => {
        if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return { name: 'Aries', cn: '牡羊座', num: 1 };
        if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return { name: 'Taurus', cn: '金牛座', num: 2 };
        if ((m === 5 && d >= 21) || (m === 6 && d <= 21)) return { name: 'Gemini', cn: '雙子座', num: 3 };
        if ((m === 6 && d >= 22) || (m === 7 && d <= 22)) return { name: 'Cancer', cn: '巨蟹座', num: 4 };
        if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return { name: 'Leo', cn: '獅子座', num: 5 };
        if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return { name: 'Virgo', cn: '處女座', num: 6 };
        if ((m === 9 && d >= 23) || (m === 10 && d <= 23)) return { name: 'Libra', cn: '天秤座', num: 7 };
        if ((m === 10 && d >= 24) || (m === 11 && d <= 22)) return { name: 'Scorpio', cn: '天蠍座', num: 8 };
        if ((m === 11 && d >= 23) || (m === 12 && d <= 21)) return { name: 'Sagittarius', cn: '射手座', num: 9 };
        if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return { name: 'Capricorn', cn: '摩羯座', num: 1 };
        if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return { name: 'Aquarius', cn: '水瓶座', num: 2 };
        if ((m === 2 && d >= 19) || (m === 3 && d <= 20)) return { name: 'Pisces', cn: '雙魚座', num: 3 };
        return { name: '', cn: '', num: 0 };
    };
    const zodiacInfo = getZodiacInfo(month, day);

    // 5. Collected Numbers for Line Matching
    const collected = new Set([
        ...innateNumbers,
        lifePathNumber,
        ...talentNumbers,
        zodiacInfo.num
    ]);

    // 6. Define Lines
    const lines = [
        {
            id: '147',
            numbers: [1, 4, 7],
            name: { en: 'Practical Execution Line', cn: '主導執行力/務實線' },
            title: { en: 'Practicality', cn: '務實線' },
            desc: {
                en: 'The number 1 represents clear logic, positive intent, and a persistent spirit of never giving up. The number 4 represents being practical, meeting social expectations, and setting plans and goals. The number 7 represents a love for exploring new things, strong judgment, and enjoying the process of thinking. Combining these traits, the 147 line is called the "Practicality Line" because those with this line are born with a strong sense of action. Your survival instinct makes your execution ability higher than others. You understand that imagination without action won\'t lead to your goals, so "daydreaming" is not in your dictionary. You believe life is a fair cycle where only solid, practical efforts lead to beautiful results, which for you can mean stable income or significant wealth accumulation.',
                cn: '1號數字代表具有清晰的邏輯、正向的意念且時時保持不放棄的精神；4號數字代表務實、善於符合社會價值期待和制定計劃與目標；7號數字代表喜愛探究新奇事物、判斷力強且享受於思考的過程。綜合以上三個數字的特點，147連線也叫做務實線，之所以被稱呼為務實線是因為有147連線的人，天生就充滿行動力，你們與生俱來生存的本能讓你們通常執行能力都相較於其他人高，你們了解只有想像沒有行動不會邁向目標，因此你們的字典裏面沒有所謂「做白日夢」四個字，你們相信人生是一個公平的循環，只有扎實、實際的付出才能有機會獲得美好的成果，而這美好的果實對你來說有多種定義，包含穩定金錢的來源，或是擁有豐沃的財富累積。'
            }
        },
        {
            id: '258',
            numbers: [2, 5, 8],
            name: { en: 'Mind Power Line', cn: '主導心智力' },
            title: { en: 'Mind Power', cn: '心智力線' },
            desc: {
                en: 'The number 2 represents subtle observation, a naturally calm attitude, and high sensitivity. The number 5 represents excellent stage charisma and strong core beliefs. The number 8 represents a love for learning new things, attention to detail, and a habit of setting goals. Combining these traits, the 258 line governs a person\'s mental strength. You are naturally good at and brave enough to express your inner thoughts, possessing a strong mind. Therefore, you actively pursue your dreams and are willing to try various opportunities to reach your goals. Additionally, you have excellent writing and expression skills, which also leads to strong artistic sensitivity. Those with the 258 line definitely possess romantic emotional qualities.',
                cn: '2號數字代表具有細微的觀察力、天生附有沉穩的態度和相對高感受力；5號數字代表具有極佳的舞台表演魅力和強大的中心思想；8號數字代表喜好學習新的事物、在乎細節和慣於設定目標。綜合以上三個數字的特點，258連線主導一個人的心智力，你們天生擅長並勇於表達內心的想法，且具備了堅強的心智，因此你們會主動追求夢想且願意嘗試各種能幫助你達到目標的機會。除此之外，你們天生擁有極佳的文字和表達能力，這也相對造就了你們良好的藝術感受能力，因此擁有258連線的人絕對是具備浪漫的情感特質。'
            }
        },
        {
            id: '369',
            numbers: [3, 6, 9],
            name: { en: 'Wisdom & Creativity Line', cn: '主導創意力' },
            title: { en: 'Wisdom', cn: '智慧線' },
            desc: {
                en: 'The number 3 represents creativity, spirituality, and high flexibility. The number 6 represents empathy, initiative in giving, and a high sense of responsibility. The number 9 represents a pursuit of peace, naturalism, and high wisdom. Combining these traits, the 369 line is also called the "Wisdom Line." It represents spiritual essence because, besides your own wisdom, you have deep thinking abilities and a kind nature. This is why those with the 369 line often have many followers; even new acquaintances are easily drawn to you. You are also good at observing and explaining things from different angles, so your sharing often feels like a sudden enlightenment for others. Your biggest advantage is that even when you want to implement your ideas, you share them in a relaxed way, making it easier for those around you to accept them.',
                cn: '3號數字代表富有創意力、極具靈氣和具有高彈性的特質；6號數字代表天生善解人意、願意主動付出和具備高責任感的特質；9號數字代表追求和平和自然主義者、並具備高智慧的特質。綜合以上三個數字的特點，369連線也稱之為「智慧線」，智慧線也是具有靈性本質的代表，因為你們除了本身具備智慧外，更擁有深層的思考能力和善良的本質，這也是為何擁有369連線的人常常會有許多想要跟隨你們的人，甚至新認識的對象也很容易向你們靠攏。你們也同時擅長用不同切角和面向來觀察和闡述事情，因此你們的分享經常讓人有種醍醐灌頂的強烈感受，不過溫蒂姐覺得你們最大的優勢是，即使你們很喜歡貫徹你們的想法，但你們會用輕鬆的方式去分享，這樣可以讓身旁的人們用相對舒服的態度去接受你們的想法。'
            }
        },
        {
            id: '123',
            numbers: [1, 2, 3],
            name: { en: 'Artistic Expression Line', cn: '主導藝術力' },
            title: { en: 'Art', cn: '藝術力線' },
            desc: {
                en: 'The number 1 represents strong resilience, boldness with attention to detail, high flexibility, and a high need for control. The number 2 represents care, high precision, strong intuition, and high standards for beauty. The number 3 represents creativity, high artistic sensitivity, and a bravery to try new things. Combining these traits, the 123 line governs a person\'s artistic perception. Therefore, those with the 123 line are usually open to new information and have a rich perception of beauty and art. These traits also show in your acceptance of new knowledge and activities. People with the 123 line are often "sensory beings" because you easily find satisfaction in trying new things, sometimes even feeling a sense of superiority. Novelties in life make you feel truly alive.',
                cn: '1號數字代表韌性強、膽大卻心細、彈性高、主控權高；2號數字代表細心和細緻度高、直覺力強、對美的要求高；3號數字代表擁有創意力、藝術感受度高、且勇於嘗試新鮮事物。綜合以上三個數字的特點，123連線主導一個人的藝術感受力，因此擁有123連線的人通常對於新資訊的接受度高，對於美和藝術相關事務的感知力也相當豐沛，這些特徵也展現於一個人在接受新知識、新活動等項目中，我常說擁有123連線的人通常是感官性的生物，因為你們容易在嘗鮮的過程中產生滿足感，有時候甚至會在心中出現OS覺得自己高人一等，生活中的新奇事物會讓擁有123 連線的人，更能感受到自己是真實地活著。'
            }
        },
        {
            id: '456',
            numbers: [4, 5, 6],
            name: { en: 'Organizational Planning Line', cn: '主導組織規劃力' },
            title: { en: 'Organization', cn: '組織規劃線' },
            desc: {
                en: 'The number 4 represents following plans and high execution. The number 5 represents high influence, clear goals, and persuasiveness. The number 6 represents high tolerance, initiative in giving, and caring for others. Combining these traits, the 456 line governs organization and execution. People with the 456 line are highly effective and orderly. You are good at coordinating and planning affairs, while also interacting well with people. Your empathetic nature makes you a good problem solver and often an opinion leader in groups. Your interactions make colleagues feel comfortable, so they are willing to follow your plans. This approach helps everyone focus on the same task and work toward the same goal.',
                cn: '4號數字代表照計畫進行、擁有高執行力；5號數字代表高感染力、擁有明確的目標、且善於說服他人；6號數字代表高包容力、主動付出、且善於照顧他人。綜合以上三個數字的特點，456連線意謂著主導一個人的組織執行線，因此擁有456連線的人通常執行力高，並且做起事來總是井然有序，同時相當善於統籌和計畫事務，而這個過程中他們也很能夠與人互動，加上善解人意的特質，讓有456連線的人不僅善於解決問題，同時也容易成為組織團體中的意見領袖。你們在與人互動的過程，會讓同仁感到相當舒服，因此同仁們願意聽從並遵循著計劃進行，這樣的操作方式較容易讓大家聚精會神在同一件事情上，並往同樣的目標努力邁進。'
            }
        },
        {
            id: '789',
            numbers: [7, 8, 9],
            name: { en: 'Benefactor & Financial Line', cn: '主導貴人與財務管理力' },
            title: { en: 'Power', cn: '權力線' },
            desc: {
                en: 'The number 7 represents strong curiosity, high sensitivity, and precise intuition. The number 8 represents a desire for success, attention to detail, and a need to control the situation. The number 9 represents a willingness to serve the public, give back to society, and aim for common prosperity. Combining these traits, the 789 line is also called the "Power Line." This doesn\'t mean everyone with this line wants to be a leader, but rather that you have a natural power to control your surroundings. This comes from your innate intelligence and meticulous planning, combined with your generous attitude. People with the 789 line easily become leaders in a group, setting the direction for everyone. Your charming personality earns the recognition and trust of those around you, attracting many helpful people to assist you, often leading to multiplied results for your efforts.',
                cn: '7號數字代表具有強大的好奇心、高感受力和精準的直覺力；8號數字代表追求成功的渴望、在意細緻度、並且需要時時刻刻掌控局面；9號數字代表樂意服務群眾、回饋社會、並期待資源能達到共好的狀態。綜合以上三個數字的特點，789連線也稱之為「權力線」，但這不意謂著每個擁有789連線的人就期待自己成為領導者，而是你們相對擁有掌控週遭人們的力量，這來自於你們與生俱來的聰穎天賦、並事事都細膩地規劃，搭配你天生大方的態度，讓789連線的人很容易成為一個群體中的領頭羊，並替大家規劃風向。同時你充滿魅力的人格特質更能讓身旁的人，對你產生認同和信任，因此你身旁聚集著許多貴人相助，讓你經常能感受到事情的成果是以倍增的形式回饋給你。'
            }
        },
        {
            id: '357',
            numbers: [3, 5, 7],
            name: { en: 'Popularity & Communication Line', cn: '主導好人緣運' },
            title: { en: 'Popularity', cn: '溝通/人緣線' },
            desc: {
                en: 'The number 3 represents strong learning ability, flexibility, and a willingness to try new things. The number 5 represents agility and enjoying being in the spotlight. The number 7 represents strong thinking and logic, quick-wittedness, and high artistic perception. Combining these traits, the 357 line is also called the Communication and Popularity Line. Those with this line are usually well-rounded and socially adept. Your unique traits emit a charm that others don\'t have. This charm isn\'t just physical; your honesty, enthusiasm, and kindness are also deeply attractive. Combined with the luck and intuition of number 7, your bold and fearless expression makes it easy for you to be seen in a crowd. This is why people say those with the 357 line excel in art, sales, or politics, as your performance is always outstanding and eye-catching.',
                cn: '3號數字代表具有旺盛的學習力、彈性高的接受度、願意嘗試新事物的心態；5號數字代表靈巧、享受人群注目；7號數字代表思維和邏輯強、思慮敏捷且藝術感受力強。綜合以上三個數字的特點，357連線也稱之為溝通線和人緣線，因為擁有357連線的人通常具有面面俱到、八面玲瓏的特質，你們所富有的特質會讓你們默默散發出旁人沒有的魅力，這是來自於3號數字所展現的冒險和勇氣、5號數字所代表的靈性魅力，不過這邊講的魅力不單單是外表而已喔，有時候是你們憨厚、熱誠和善良的本性也是會讓人被深深吸引的，並搭配7號數字的絕佳運氣和天生擁有的高直覺度。你們大膽且不畏懼地表達自己的想法，這樣的特質讓你們很容易在人群中被看見，這也是為什麼有些人說有357連線的人，如果是在藝術、銷售或政治領域發展，必定都會是領域中的佼佼者，因為你們的表現一定都相當突兀，鐵定備受矚目。'
            }
        },
        {
            id: '159',
            numbers: [1, 5, 9],
            name: { en: 'Persistence & Career Line', cn: '主導堅持力/事業線' },
            title: { en: 'Persistence', cn: '執著成效線' },
            desc: {
                en: 'The number 1 represents self-confidence, pioneering ability, and independence. The number 5 represents great courage, strong opinions, and a strong desire to explore. The number 9 represents having faith and a positive outlook on life. Combining these traits, the 159 line is called the "Execution Persistence Line." When these three odd numbers combine, they create great energy. People with the 159 line have strong execution in both work and life, provided they are passionate about what they are doing. In youth, your likes and dislikes are very distinct. Once you decide to try something, you won\'t stop unless you choose to, ignoring time costs, exhaustion, or financial constraints. Over time, with experience and listening to others, this persistence transforms into a successful "Career Line." You will likely become a top performer in your field.',
                cn: '1號數字代表具備足夠的自信、具有開拓的能力、並且獨立自主；5號數字代表具有絕佳的勇氣、擁有主見和一顆強烈探索的心；9號數字代表擁有信仰、具有積極看待生命的思想。綜合以上三個數字的特點，159連線也稱之為執著成效線，當這三個奇數組合在一起時，很奇妙地會創造出極大的能量，所以159連線也稱之為執行線，擁有159連線的人不管是在職場或是生活上的執行能力相對都比較強，但這是有一些先決條件，也就是說他們要認真投入做事的前提是必須是他們富有熱情和興趣的事務。有159連線的人通常在較年少時，對於喜好會是相當分明，因為當他們一旦決定要嘗試，除非自己放棄喊停，要不然就會不在乎時間成本、身心靈狀況、金錢能力等一股腦地做到底，支撐他們的是我喜歡的意念。但經過歲月的累積，透過些許失敗的經驗或是開始願意聆聽身邊人們的分析和評估，便更能將這個執著成效線轉換成達到有效成果的事業線，這個變化對於擁有159連線的人是加分的，因為一旦你們將此轉換為事業線，你們必將成為職場上的佼佼者喔。'
            }
        },
        {
            id: '42',
            numbers: [4, 2],
            name: { en: 'Optimization & Skill Line', cn: '主導精簡和優化的能力' },
            title: { en: 'Agility', cn: '靈巧線' },
            desc: {
                en: 'The number 4 represents discipline, following social expectations, and skill in planning and analysis. The number 2 represents high observation, sensitivity, and perception. Combining these traits, the 42 line is "Agility Line," meaning you are very smart, quick-reacting, and have high learning ability. You are a sharp person who can infer other things from one fact. Whether it\'s "book smarts" or "practical agility," you quickly absorb others\' experiences and sublimate them into your own methods. Besides learning ability, you are rational and find efficient shortcuts through precise planning. You dislike wasting time—meaning acting without evaluation or deep thought—because you believe analysis and combining others\' experiences is the best way.',
                cn: '4號數字代表富有紀律、願意遵守社會期待、且善於規劃和剖析事務；2號數字代表具有高觀察力、敏銳度高、且感受力強。綜合以上兩個數字的特點，42連線也稱之為靈巧線，這意涵著你們相當聰敏，你們經常被形容是一位反應快、不拖泥帶水、且具備高學習能力的人士，簡單來說就是一位精明並能舉一反三的代表，雖然有些是屬於書本型的聰明，有些則屬於能力上的靈巧，但不論是哪一種類型，你們都可以快速地經由觀察和吸取別人的經驗後，昇華成自己的做法，甚至會有更好的處理方式。42連線的人除了學習能力強大外，你們也兼顧著理性層面，且不忘記通過精準的規畫，找到一條最適合自己且具有高效率的捷徑。42連線人本質上非常不喜歡浪費時間，這邊定義的浪費時間是指不先進行評估或是未經深思熟慮後一股腦地亂衝，因為你們相信事事都要經過分析和結合他人的經驗才會是最佳的處理方式。'
            }
        },
        {
            id: '48',
            numbers: [4, 8],
            name: { en: 'Diligence Line', cn: '主導勤勞力' },
            title: { en: 'Diligence', cn: '勤勞線' },
            desc: {
                en: 'The number 4 represents high execution, stability, and enjoying planning. The number 8 represents high action, a pursuit of progress, and enjoying learning. Combining these traits, the 48 line is called the "Diligence Line," meaning you can\'t stay idle. This has two aspects: one is enjoying a full schedule, even on holidays, because relaxation for you isn\'t lying at home but seeing, hearing, and learning more. The other is financial: numbers 4 and 8 are high-execution but like steady progress. You invest to improve your financial ability, usually taking low-risk, steady-return approaches. People with the 48 line like to improve themselves, provided they feel stable and secure.',
                cn: '4號數字代表執行力高、穩定性高且享受規劃的過程；8號數字代表行動力高、追求進步且享受學習的過程。綜合以上兩個數字的特點，48連線也稱之為勤勞線，白話一點就是具有閒不下來的特質，所謂閒不下來的特質有兩個面向：一個是享受生活中時間被塞滿的感覺，即便是放假時也希望將自己的時間塞滿，因為你們對於放鬆的定義大多不是躺在家裡休息，而是多看、多聽、多學習；另一個閒不下來的面向指的是在財務上的操作，因為4和8這兩個數字都是屬於高執行力卻喜歡穩紮穩打的方式，因此他們會進行投資，提升自己在財務上的能力，但通常會採取風險低，投資報酬率是穩健開拓的形式。綜合以上的分析，48連線的人喜歡學習、提升自我能力，讓自己成為更好的人，但前提是要讓他們感到穩定且具有安全感。'
            }
        },
        {
            id: '62',
            numbers: [6, 2],
            name: { en: 'Peace & Warmth Line', cn: '主導和平力' },
            title: { en: 'Peace', cn: '和平線' },
            desc: {
                en: 'The number 6 represents a willingness to share and high warmth. The number 2 represents a willingness to listen, sharing experiences, and comfortable communication. Combining these traits, the 62 line is called the "Warmth Line." Both numbers have considerate qualities. You often "report good news but not bad," even when sharing sad things, using a lighthearted attitude. You want to create a positive atmosphere, which is why it\'s called the Warmth Line.',
                cn: '6號數字代表樂意分享、溫暖親切感高；2號數字代表願意聆聽和分享經驗、並且懂得運用對方認為舒服的方式去溝通。綜合以上兩個數字的特點，62連線也稱之和平線，也可以說是暖心線，因為這兩個數字都具有暖心和體體感的特質，所以你經常發現有62連線的人會有個特點就是報喜不報憂，即便是他們在分享悲傷的事情，也都是採用一種雲淡風輕的態度去分享，他們希望創造出來的氛圍都是正能量，這也是為什麼會稱62線是暖心線的原因。'
            }
        },
        {
            id: '68',
            numbers: [6, 8],
            name: { en: 'Honesty & Sincerity Line', cn: '主導誠懇力' },
            title: { en: 'Sincerity', cn: '誠實線' },
            desc: {
                en: 'The number 6 represents high tolerance, initiative, and enjoying planning. The number 8 represents high action, pursuing progress, and enjoying learning. Combining these traits, the 68 line is called the "Honesty Line." People with this line are very proactive and care about others\' opinions. You don\'t like being misunderstood because you are very real and honest. You are friendly and warm, especially to those you\'ve "accepted," willing to share everything. You believe that by treating others with sincerity, you can expect the same in return.',
                cn: '6號數字代表包容度高、積極主動且享受規劃的過程；8號數字代表行動力高、追求進步且享受學習的時光。綜合以上兩個數字的特點，68連線也稱之為「誠實線」，因為通常擁有68連線的人都非常積極上進且在意他人的看法，甚至不喜歡任何人對他們有所誤解，因為他們是非常真實且誠實的人。他們通常個性也相當親切和溫暖，尤其會對他們所認定的人特別好，彷彿願意將自己擁有的一切分享出去，這也是為什麼他們某一個程度也相信當自己用真誠的態度對待他人時，也期待能獲得相對的回應，因為真誠地分享是他們看重對方的一種表現。'
            }
        },
    ];

    const matchedLines = lines.map(line => ({
        ...line,
        matched: line.numbers.every(num => collected.has(num))
    }));

    return {
        innateNumbers,
        lifePathNumber,
        talentNumbers,
        zodiacInfo,
        matchedLines,
        allCollected: Array.from(collected).sort()
    };
};
