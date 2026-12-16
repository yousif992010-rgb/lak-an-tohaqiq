window.LAK_DATA = {
  GRADES: {
    p1: { name: "أولى إعدادي (2026-2027)", nameEn: "Prep 1" },
    p2: { name: "تانية إعدادي (2026-2027)", nameEn: "Prep 2" },
    p3: { name: "تالتة إعدادي — الشهادة الإعدادية", nameEn: "Prep 3" },
    g1: { name: "أولى بكالوريا (2026-2027)", nameEn: "Baccalaureate 1" },
    g2: { name: "تانية بكالوريا (2026-2027)", nameEn: "Baccalaureate 2" }
  },

  G2_TRACKS: {
    medicine: { name: "مسار الطب وعلوم الحياة", nameEn: "Medicine & Life Sciences", specIds: ["g2_physics", "g2_math"] },
    engineering: { name: "مسار الهندسة وعلوم الحاسب", nameEn: "Engineering & CS", specIds: ["g2_chemistry", "g2_programming"] },
    business: { name: "مسار الأعمال", nameEn: "Business Track", specIds: ["g2_accounting", "g2_management"] },
    arts: { name: "مسار الآداب والفنون", nameEn: "Arts & Humanities", specIds: ["g2_psychology", "g2_lang2"] }
  },

  EN_SUBS: [
    "p1_english", "p1_math", "p1_science", "p1_ict",
    "p2_english", "p2_math", "p2_science", "p2_ict",
    "p3_english", "p3_math", "p3_science", "p3_ict",
    "g1_english", "g1_math", "g1_science", "g1_philosophy", "g1_programming", "g1_lang2",
    "g2_english", "g2_physics", "g2_math", "g2_chemistry", "g2_programming", "g2_accounting", "g2_management", "g2_psychology", "g2_lang2"
  ],

  SUBJECTS: {
    // ===== PREP 1 =====
    p1_arabic: { id:"p1_arabic", grade:"p1", name:"اللغة العربية (1 إعدادي)", type:"أساسية — ترم 1 و 2", badge:"green", units:[
      "النحو: همزة القطع وألف الوصل + أنواع الخبر",
      "النحو: الضمائر البارزة والمستترة + الفعل الصحيح والمعتل",
      "النحو (الترم 2): أسلوب الشرط + الفعل اللازم والمتعدي + المبني للمعلوم والمجهول + ظن وأخواتها",
      "القراءة والنصوص المتنوعة + القصة المقررة والتعبير"
    ]},
    p1_english: { id:"p1_english", grade:"p1", name:"اللغة الإنجليزية (1 إعدادي)", nameEn:"English (Prep 1)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "Term 1 Units 1-3: Family, School & Hobbies (Present Simple & Adverbs of Frequency)",
      "Term 1 Units 4-6: Technology, Holidays & Food (Countable/Uncountable & Past Simple)",
      "Term 2 Units 7-12: Adventures, Future (will / going to), Comparatives & Modal Verbs"
    ]},
    p1_math: { id:"p1_math", grade:"p1", name:"الرياضيات (1 إعدادي)", nameEn:"Mathematics (Prep 1)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "الجبر: الأعداد النسبية والعمليات عليها + الحدود والمقادير الجبرية",
      "الجبر (الترم 2): القوى الصحيحة + الصورة القياسية + المعادلات والمتباينات والاحتمال",
      "الهندسة: المفاهيم الهندسية، التطابق، التوازي، والمضلعات ونظرية فيثاغورس والتحويلات الهندسية"
    ], unitsEn:[
      "Algebra: Rational Numbers, Operations & Algebraic Expressions",
      "Algebra (Term 2): Powers, Scientific Notation, Equations, Inequalities & Probability",
      "Geometry: Congruence, Parallelism, Polygons, Pythagoras & Transformations"
    ]},
    p1_science: { id:"p1_science", grade:"p1", name:"العلوم (1 إعدادي)", nameEn:"Science (Prep 1)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "الوحدة 1: المادة وتركيبها (الكثافة، الذرة، التوزيع الإلكتروني، والجدول والروابط)",
      "الوحدة 2: الطاقة وتحولاتها والطاقة الحرارية",
      "الوحدة 3 (الترم 2): التفاعلات الكيميائية + القوى والحركة + الأجرام السماوية والصخور"
    ], unitsEn:[
      "Unit 1: Matter, Density, Atomic Structure & Chemical Bonding",
      "Unit 2: Energy Forms, Transformations & Thermal Energy",
      "Unit 3 (Term 2): Chemical Reactions, Forces & Motion, Celestial Bodies & Earth"
    ]},
    p1_social: { id:"p1_social", grade:"p1", name:"الدراسات الاجتماعية (1 إعدادي)", type:"أساسية", badge:"green", units:[
      "الجغرافيا: الظواهر الكونية، المجموعة الشمسية، شكل الأرض وفصول السنة، واليابس والماء",
      "الجغرافيا (الترم 2): المناخ والأقاليم المناخية والأخطار الطبيعية",
      "التاريخ: مصر القديمة (الدولة القديمة والوسطى والحديثة والحياة الدينية والاقتصادية والثقافية) + البطالمة والرومان"
    ]},
    p1_ict: { id:"p1_ict", grade:"p1", name:"تكنولوجيا المعلومات ICT (1 إعدادي)", nameEn:"ICT (Prep 1)", type:"خارج المجموع", badge:"amber", units:[
      "الأنظمة الرقمية، الشبكات، وأساسيات البرمجة والأمن الرقمي"
    ]},
    p1_religion: { id:"p1_religion", grade:"p1", name:"التربية الدينية (1 إعدادي)", type:"خارج المجموع", badge:"", units:[
      "التوحيد والعبادات والسيرة والأخلاق المقررة (ترم 1 و 2)"
    ]},

    // ===== PREP 2 =====
    p2_arabic: { id:"p2_arabic", grade:"p2", name:"اللغة العربية (2 إعدادي)", type:"أساسية — ترم 1 و 2", badge:"green", units:[
      "النحو (الترم 1): المعرب والمبني من الأسماء والأفعال + النعت + العطف",
      "النحو (الترم 1): الحال + التوكيد (اللفظي والمعنوي)",
      "النحو (الترم 2): التمييز (تمييز العدد والمفرد) + المجرد والمزيد + الميزان الصرفي والكشف في المعجم",
      "القراءة والنصوص + قصة كفاح شعب مصر"
    ]},
    p2_english: { id:"p2_english", grade:"p2", name:"اللغة الإنجليزية (2 إعدادي)", nameEn:"English (Prep 2)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "Term 1 Units 1-6: Home, Feelings, Heroes, History & Volunteering (Past Continuous, Used to, Relative Pronouns)",
      "Term 2 Units 7-12: Technology, Healthy Food, Arts & Future Careers (Conditionals, Passive & Present Perfect)"
    ]},
    p2_math: { id:"p2_math", grade:"p2", name:"الرياضيات (2 إعدادي)", nameEn:"Mathematics (Prep 2)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "الجبر (الترم 1): الجذر التكعيبي والأعداد غير النسبية والحقيقية والفترات والعلاقة بين متغيرين والميل",
      "الجبر (الترم 2): التحليل بأنواعه (الثلاثي، المربعين، المكعبين، التقسيم) + القوى الصحيحة والاحتمال",
      "الهندسة (الترم 1): متوسطات المثلث، المثلث المتساوي الساقين، والتباين",
      "الهندسة (الترم 2): تساوي مساحتي متوازيي أضلاع ومثلثين + التشابه + فيثاغورس وإقليدس"
    ], unitsEn:[
      "Algebra (Term 1): Cube Root, Irrational & Real Numbers, Intervals & Slope",
      "Algebra (Term 2): Factorization (Trinomials, Difference of Squares/Cubes), Powers & Probability",
      "Geometry (Term 1): Medians of Triangle, Isosceles Triangle & Inequalities",
      "Geometry (Term 2): Areas of Parallelograms & Triangles, Similarity, Pythagoras & Euclid"
    ]},
    p2_science: { id:"p2_science", grade:"p2", name:"العلوم (2 إعدادي)", nameEn:"Science (Prep 2)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "الترم 1: الجدول الدوري الحديث وتدرج خواص العناصر + المجموعات الرئيسية والماء",
      "الترم 1: طبقات الغلاف الجوي والأوزون والاحتباس الحراري + الحفريات وحماية الكائنات",
      "الترم 2: الحركة الاهتزازية والموجية + الصوت والضوء (الانعكاس والانكسار) + التكاثر في النبات والإنسان"
    ], unitsEn:[
      "Term 1: Modern Periodic Table, Element Properties, Atmosphere, Ozone & Fossils",
      "Term 2: Oscillatory & Wave Motion, Sound & Light (Reflection/Refraction) & Reproduction"
    ]},
    p2_social: { id:"p2_social", grade:"p2", name:"الدراسات الاجتماعية (2 إعدادي)", type:"أساسية", badge:"green", units:[
      "الجغرافيا: وطننا العربي (الموقع، التضاريس، المناخ، السكان، الزراعة، المعادن، والتكامل الاقتصادي)",
      "التاريخ: السيرة النبوية والخلفاء الراشدون + الدولة الأموية والعباسية والفاطمية والأيوبية والمملوكية"
    ]},
    p2_ict: { id:"p2_ict", grade:"p2", name:"الكمبيوتر و ICT (2 إعدادي)", nameEn:"Computer & ICT (Prep 2)", type:"خارج المجموع", badge:"amber", units:[
      "تصميم المواقع (HTML / JavaScript Basics) وأمن المعلومات"
    ]},
    p2_religion: { id:"p2_religion", grade:"p2", name:"التربية الدينية (2 إعدادي)", type:"خارج المجموع", badge:"", units:[
      "العقيدة والعبادات والقرآن والسيرة والأخلاق (ترم 1 و 2)"
    ]},

    // ===== PREP 3 =====
    p3_arabic: { id:"p3_arabic", grade:"p3", name:"اللغة العربية (الشهادة الإعدادية)", type:"أساسية — ترم 1 و 2", badge:"green", units:[
      "النحو (الترم 1): أسلوب النداء وأنواع المنادى + البدل بأنواعه",
      "النحو (الترم 1): أسلوب المدح والذم (نعم وبئس وحبذا) + الممنوع من الصرف",
      "النحو (الترم 2): المشتقات (اسم الفاعل، صيغ المبالغة، اسم المفعول)",
      "النحو (الترم 2): اسما الزمان والمكان + اسم الآلة + اسم التفضيل",
      "القراءة والنصوص + قصة طموح جارية (شجرة الدر ونجم الدين — ترم 1 و 2)"
    ]},
    p3_english: { id:"p3_english", grade:"p3", name:"اللغة الإنجليزية (الشهادة الإعدادية)", nameEn:"English (Prep 3)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "Term 1 Units 1-6: Around Town, Shopping, Community, Experiences & Young Achievers (Prepositions, Present Simple/Perfect, Comparative)",
      "Term 2 Units 7-12: Our World, Protecting Planet, Future Tech & Media (Passive, Conditionals 1 & 2, Reported Speech, used to)"
    ]},
    p3_math: { id:"p3_math", grade:"p3", name:"الرياضيات (الشهادة الإعدادية)", nameEn:"Mathematics (Prep 3)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "الجبر (الترم 1): حاصل الضرب الديكارتي، العلاقات والدوال، الدوال كثيرات الحدود، النسبة والتناسب، والتغير الطردي والعكسي + الإحصاء",
      "حساب المثلثات والهندسة التحليلية (الترم 1): النسب المثلثية، البعد بين نقطتين، المنتصف، ميل الخط المستقيم ومعادلته",
      "الجبر (الترم 2): حل معادلتين من الدرجة 1 و 2 + أصفار ومجال الدوال الكسرية والعمليات عليها + الاحتمال",
      "الهندسة (الترم 2): الدائرة، الأوتار، الزاوية المركزية والمحيطية، الشكل الرباعي الدائري، والمماسات"
    ], unitsEn:[
      "Algebra (Term 1): Cartesian Product, Relations, Polynomials, Ratio, Direct/Inverse Variation & Statistics",
      "Trigonometry & Analytic Geometry (Term 1): Trig Ratios, Distance, Midpoint, Slope & Equation of Line",
      "Algebra (Term 2): Simultaneous Equations, Algebraic Fractions (Domain/Zeros) & Probability",
      "Geometry (Term 2): Circle Theorems, Central & Inscribed Angles, Cyclic Quadrilateral & Tangents"
    ]},
    p3_science: { id:"p3_science", grade:"p3", name:"العلوم (الشهادة الإعدادية)", nameEn:"Science (Prep 3)", type:"أساسية", typeEn:"Core", badge:"green", units:[
      "الترم 1: القوى والحركة (الحركة في اتجاه واحد، العجلة، التمثيل البياني، الكميات القياسية والمتجهة)",
      "الترم 1: الطاقة الضوئية (المرايا الكرية والمستوية، والعدسات المحدبة والمقعرة وعيوب الإبصار)",
      "الترم 1: الكون والنظام الشمسي + التكاثر الخلوي (الميتوزي والميوزي) والتكاثر الجنسي واللاجنسي",
      "الترم 2: التفاعلات الكيميائية وسرعتها + التيار الكهربي وقانون أوم والأعمدة والنشاط الإشعاعي + الوراثة (مندل) والهرمونات"
    ], unitsEn:[
      "Term 1: Motion in One Direction, Acceleration, Vectors, Mirrors & Lenses",
      "Term 1: Universe & Solar System, Cell Division (Mitosis/Meiosis) & Reproduction",
      "Term 2: Chemical Reactions & Rate, Electric Current (Ohm's Law), Radioactivity, Mendel's Genetics & Hormones"
    ]},
    p3_social: { id:"p3_social", grade:"p3", name:"الدراسات الاجتماعية (الشهادة الإعدادية)", type:"أساسية", badge:"green", units:[
      "الجغرافيا (الترم 1): قارات العالم (الموقع، التضاريس، المناخ والنبات، السلالات وتوزيع وخصائص السكان)",
      "الجغرافيا (الترم 2): النشاط الزراعي والرعوي والتعديني والصناعي + دراسة الدول المختارة",
      "التاريخ (الترم 1): مصر العثمانية، الحملة الفرنسية، محمد علي، الحركة الوطنية والثورة العرابية وكفاح مصطفى كامل ومحمد فريد",
      "التاريخ (الترم 2): ثورة 1919، ثورة 23 يوليو 1952، حرب أكتوبر 1973، القضية الفلسطينية، وثورتي 25 يناير و 30 يونيو"
    ]},
    p3_ict: { id:"p3_ict", grade:"p3", name:"الكمبيوتر (الشهادة الإعدادية)", nameEn:"Computer (Prep 3)", type:"خارج المجموع", badge:"amber", units:[
      "الترم 1: حل المشكلات وخرائط التدفق (Flowcharts) + واجهة Visual Basic.NET",
      "الترم 2: المتغيرات والثوابت، التفرع (If...Then / Select Case)، والحلقات (For...Next / Do While)"
    ]},
    p3_religion: { id:"p3_religion", grade:"p3", name:"التربية الدينية (3 إعدادي)", type:"خارج المجموع", badge:"", units:[
      "القرآن والأحاديث والعقيدة والعبادات والسيرة المقررة (ترم 1 و 2)"
    ]},

    // ===== GRADE 1 BACCALAUREATE =====
    g1_arabic: { id:"g1_arabic", grade:"g1", name:"اللغة العربية (1 بكالوريا)", type:"أساسية — 100 درجة", badge:"green", units:[
      "الوحدة 1: الحضارة والهوية + النحو: أسلوب الاستثناء (إلا، غير، سوى، عدا، خلا، حاشا)",
      "الوحدة 2: القيم والحياة + النحو: الاسم المقصور والمنقوص والممدود (التثنية والجمع والإعراب)",
      "الوحدة 3: التثبيت والتلخيص + النحو: الملحق بالمثنى وجمع المذكر والمؤنث + إسناد الأفعال للضمائر",
      "الأدب (العصر الجاهلي، صدر الإسلام، الأموي، العباسي) + البلاغة (التشبيه، الاستعارة، الكناية، المجاز المرسل)",
      "القراءة المتحررة والنصوص المتحررة والقصة والتقييمات الأسبوعية"
    ]},
    g1_english: { id:"g1_english", grade:"g1", name:"اللغة الإنجليزية (1 بكالوريا)", nameEn:"English 1st Lang (Bac 1)", type:"أساسية — 100 درجة", typeEn:"Core — 100 Marks", badge:"green", units:[
      "Units 1-3: Eco-tourism, Supporting Community & Improving Lives (Past Simple/Cont, Present Perfect)",
      "Units 4-6: Making Friends, Communication & Literature (Articles, Future Forms, Infinitive/Gerund)",
      "Term 2 Units 7-12: Health, Tech, Work & Education (Modals, Conditionals, Passive, Reported Speech)",
      "Story: Treasure Island (Chapters 1-12) + Essay & Translation"
    ]},
    g1_history: { id:"g1_history", grade:"g1", name:"التاريخ المصري (1 بكالوريا)", type:"أساسية — 100 درجة", badge:"green", units:[
      "الوحدة 1: الحضارة والتاريخ ومصادر دراسة الحضارات وعوامل قيامها",
      "الوحدة 2: حضارة مصر القديمة (ملامح التاريخ، الحياة الاقتصادية، السياسية، الاجتماعية، الدينية، والثقافية)",
      "الوحدة 3 (الترم 2): حضارة بلاد العراق القديم وحضارة فينيقيا",
      "الوحدة 4 (الترم 2): الحضارة اليونانية والرومانية ومصر في عصري البطالمة والرومان"
    ]},
    g1_math: { id:"g1_math", grade:"g1", name:"الرياضيات (1 بكالوريا)", nameEn:"Mathematics (Bac 1 Languages)", type:"أساسية — 100 درجة", typeEn:"Core — 100 Marks", badge:"green", units:[
      "الجبر (الترم 1): المعادلة التربيعية، الأعداد المركبة، علاقة الجذرين، وبحث إشارة الدالة والمتباينات",
      "حساب المثلثات: الزاوية الموجهة، القياس الدائري والستيني، الدوال المثلثية، الزوايا المنتسبة، وقانون الجيب وجيب التمام",
      "الهندسة (الترم 1): تشابه المضلعات والمثلثات، نظريات التناسب، وقوة النقطة بالنسبة لدائرة",
      "الجبر والهندسة (الترم 2): المصفوفات والمحددات والبرمجة الخطية + المتجهات وتقسيم قطعة مستقيمة ومعادلة الخط المستقيم"
    ], unitsEn:[
      "Algebra (Term 1): Quadratic Equations, Complex Numbers, Sum/Product of Roots & Sign of Function",
      "Trigonometry: Directed Angle, Radian Measure, Trig Functions, Related Angles & Sine/Cosine Laws",
      "Geometry (Term 1): Similarity, Proportionality Theorems & Power of a Point",
      "Term 2: Matrices, Determinants, Linear Programming, Vectors & Equation of Straight Line"
    ]},
    g1_science: { id:"g1_science", grade:"g1", name:"العلوم المتكاملة (1 بكالوريا)", nameEn:"Integrated Sciences (Bac 1)", type:"أساسية — 100 درجة", typeEn:"Core — 100 Marks", badge:"green", units:[
      "الفصل 1: النظام البيئي المائي (قطبية الماء، الرابطة الهيدروجينية، الكثافة، الأس الهيدروجيني pH، الضغط الأسموزي)",
      "الفصل 2: الغلاف الجوي (طبقات الجو، الضغط الجوي، الأوزون، والاحتباس الحراري)",
      "الفصل 3: التربة (مكونات التربة، التبادل الأيوني، التملح، والاستدامة الزراعية)",
      "الفصل 4 والترم 2: تحولات الطاقة، الموارد المتجددة، التوازن البيئي والاستدامة"
    ], unitsEn:[
      "Ch 1: Aquatic Ecosystem (Water Polarity, Hydrogen Bonding, Density, pH & Osmosis)",
      "Ch 2: Atmosphere (Layers, Atmospheric Pressure, Ozone & Greenhouse Effect)",
      "Ch 3: Soil (Composition, Ion Exchange, Salinization & Sustainability)",
      "Ch 4 & Term 2: Energy Transformations, Renewable Energy & Environmental Balance"
    ]},
    g1_philosophy: { id:"g1_philosophy", grade:"g1", name:"الفلسفة والمنطق (1 بكالوريا)", nameEn:"Philosophy & Logic (Bac 1)", type:"أساسية — 100 درجة", typeEn:"Core — 100 Marks", badge:"green", units:[
      "الوحدة 1: التفكير الإنساني وأهمية الفلسفة وخصائصها ومهاراتها (الشك، النقد، الحوار، التسامح)",
      "الوحدة 2: التفكير العلمي (خصائصه، خطواته، معوقاته) + التفكير الناقد والإبداعي",
      "الوحدة 3 (المنطق — الترم 2): مبادئ المنطق، الحدود والقضايا الحملية، مربع أرسطو، والاستدلال والقياس"
    ], unitsEn:[
      "Unit 1: Human & Philosophical Thinking (Characteristics, Doubt, Critique, Tolerance)",
      "Unit 2: Scientific Thinking Steps, Obstacles, Critical & Creative Thinking",
      "Unit 3 (Logic): Terms, Propositions, Square of Opposition & Syllogism"
    ]},
    g1_programming: { id:"g1_programming", grade:"g1", name:"البرمجة والذكاء الاصطناعي (1 بكالوريا)", nameEn:"Programming & AI (Bac 1)", type:"خارج المجموع", badge:"amber", units:[
      "الخوارزميات وخرائط التدفق والمتغيرات والشروط والحلقات التكرارية (منصة Qureo)",
      "أساسيات الويب (HTML / CSS / JS) ومعالجة البيانات",
      "مقدمة الأمن السيبراني وأساسيات الذكاء الاصطناعي وتطبيقاته"
    ]},
    g1_lang2: { id:"g1_lang2", grade:"g1", name:"اللغة الأجنبية الثانية (1 بكالوريا)", nameEn:"2nd Foreign Lang (Bac 1)", type:"خارج المجموع", badge:"amber", units:[
      "الوحدة 1 و 2: التحيات، التقديم، الأعداد، الألوان، وأدوات المعرفة والنكرة (الترم 1)",
      "الوحدة 3 و 4: المدرسة، الأسرة، المواعيد، والأفعال الأساسية (الترم 2)"
    ]},
    g1_religion: { id:"g1_religion", grade:"g1", name:"التربية الدينية (1 بكالوريا)", type:"خارج المجموع (70%)", badge:"", units:[
      "القرآن والنصوص والعقيدة والعبادات والسيرة والأخلاق (ترم 1 و 2)"
    ]},
    g1_civics: { id:"g1_civics", grade:"g1", name:"التربية الوطنية (1 بكالوريا)", type:"خارج المجموع", badge:"", units:[
      "الشخصية المصرية، المواطنة، الدستور، والمشاركة المجتمعية"
    ]},

    // ===== GRADE 2 BACCALAUREATE =====
    g2_arabic: { id:"g2_arabic", grade:"g2", name:"اللغة العربية (2 بكالوريا)", type:"أساسية — 100 درجة", badge:"green", units:[
      "الوحدة 1: العلم والضمير + النحو: الأسماء الخمسة وشروط إعرابها بالحروف والحركات",
      "الوحدة 2: سلطان الكلمة الرقمية + النحو: الممنوع من الصرف لعلة واحدة ولعلتين وإعرابه",
      "الوحدة 3: الإنسان وكرامته + النحو: التوابع (النعت، البدل، العطف، التوكيد)",
      "الوحدة 4: بناء الوعي + البلاغة (الإيجاز والإطناب والمحسنات البديعية)",
      "الوحدة 5: فن التفاوض + القراءة والنصوص المتحررة",
      "الوحدة 6: الثقافة أسلوب حياة + الأدب",
      "كتاب القصة والأعمال الأدبية (10 قصص: كفاح طيبة، عودة الروح، وا إسلاماه، الأرض...)"
    ]},
    g2_english: { id:"g2_english", grade:"g2", name:"اللغة الإنجليزية (2 بكالوريا)", nameEn:"English 1st Lang (Bac 2)", type:"أساسية — 100 درجة", typeEn:"Core — 100 Marks", badge:"green", units:[
      "Unit 1: Social Reflection & Shared Responsibility (Correlative Conjunctions & Tense Review)",
      "Unit 2: Leisure in a Digital World & Lifelong Activity (Modal Verbs & Digital Habits)",
      "Remaining Term 1 & Term 2 Units (Vocabulary, Grammar, Translation & Essay)",
      "Prescribed Reader Chapters + Weekly Assessments"
    ]},
    g2_history: { id:"g2_history", grade:"g2", name:"التاريخ المصري (2 بكالوريا)", type:"أساسية — 100 درجة", badge:"green", units:[
      "الوحدة 1: مصر بين الماضي والحاضر (بناء الدولة، مقاومة الاحتلال، التحولات في الوسيط والحديث)",
      "الوحدة 2: تحولات القوة وبناء الوعي (سياسات الاحتلال، صمود الشعب، ثورة 23 يوليو، الهوية الوطنية)",
      "الوحدة 3: مصر وقضايا التحرر الوطني في الوطن العربي وإفريقيا",
      "الوحدة 4: الحرب العالمية الأولى والثانية وتحولات النظام الدولي والحرب الباردة",
      "الوحدة 5: مصر والقضية الفلسطينية والتحولات الدولية"
    ]},
    g2_physics: { id:"g2_physics", grade:"g2", name:"الفيزياء (2 بكالوريا)", nameEn:"Physics (Bac 2 Languages)", type:"تخصص الطب — 100 درجة", typeEn:"Medicine Elective — 100 Marks", badge:"amber", units:[
      "الفصل 1: متجهات السرعة والسرعة النسبية وتطبيقاتها في نفس الاتجاه وعكسه",
      "الحركة الموجية والصوت والضوء / الميكانيكا والموائع وفق الكتاب الأول",
      "كتاب الطالب — الجزء الثاني والتقييمات الأسبوعية"
    ], unitsEn:[
      "Ch 1: Velocity Vectors & Relative Velocity (Same & Opposite Directions)",
      "Remaining Book 1 Chapters (Waves, Mechanics/Fluids) & Assessments",
      "Student Book — Part 2 (Term 2)"
    ]},
    g2_math: { id:"g2_math", grade:"g2", name:"الرياضيات (2 بكالوريا)", nameEn:"Mathematics (Bac 2 Languages)", type:"تخصص الطب — 100 درجة", typeEn:"Medicine Elective — 100 Marks", badge:"amber", units:[
      "الجبر والتفاضل: الدوال الحقيقية، العمليات، تركيب الدوال، والنهايات والاتصال",
      "الأسس واللوغاريتمات وحساب المثلثات (قانون الجيب وجيب التمام)",
      "الجزء الثاني: الاشتقاق وتطبيقاته والمتتابعات والتباديل والتوافيق"
    ], unitsEn:[
      "Real Functions, Operations, Composition, Limits & Continuity",
      "Exponents, Logarithms & Trigonometry (Sine/Cosine Rules)",
      "Term 2: Differentiation, Applications, Sequences & Permutations"
    ]},
    g2_chemistry: { id:"g2_chemistry", grade:"g2", name:"الكيمياء (2 بكالوريا)", nameEn:"Chemistry (Bac 2 Languages)", type:"تخصص الهندسة — 100 درجة", typeEn:"Engineering Elective — 100 Marks", badge:"amber", units:[
      "بنية الذرة، أعداد الكم الأربعة، مبدأ باولي، وهوند والتوزيع الإلكتروني",
      "الجدول الدوري الحديث وتدرج الخواص (نصف القطر، جهد التأين، الميل، السالبية)",
      "الروابط الكيميائية (الأيونية، التساهمية، التناسقية، الهيدروجينية) والجزء الثاني"
    ], unitsEn:[
      "Atomic Structure, Quantum Numbers, Pauli Exclusion & Hund's Rule",
      "Modern Periodic Table & Trends (Radius, Ionization, Electronegativity)",
      "Chemical Bonding (Ionic, Covalent, Coordinate, Hydrogen) & Part 2"
    ]},
    g2_programming: { id:"g2_programming", grade:"g2", name:"البرمجة والذكاء الاصطناعي (2 بكالوريا)", nameEn:"Programming & AI (Bac 2)", type:"تخصص الهندسة — 100 درجة", typeEn:"Engineering Elective — 100 Marks", badge:"amber", units:[
      "الفصل 1: تكنولوجيا المعلومات والمجتمع وأخلاقيات الذكاء الاصطناعي والتحيز الخوارزمي",
      "الفصل 2: الأمن السيبراني (التشفير Encryption، المصادقة 2FA، أمن الشبكات، وإدارة المخاطر)",
      "الفصل 3: تطبيقات الويب (Frontend / Backend وبروتوكولات HTTP / HTTPS)",
      "الفصل 4 + منهج الترم الثاني والمشروعات العملية"
    ], unitsEn:[
      "Ch 1: IT, Society, AI Ethics & Algorithmic Bias",
      "Ch 2: Cybersecurity (Encryption, Authentication 2FA, Network Security & Risk)",
      "Ch 3: Web Applications (Client-Server, HTTP vs HTTPS)",
      "Ch 4 + Term 2 Practical Projects"
    ]},
    g2_accounting: { id:"g2_accounting", grade:"g2", name:"المحاسبة (2 بكالوريا)", nameEn:"Accounting (Bac 2 Languages)", type:"تخصص الأعمال — 100 درجة", typeEn:"Business Elective — 100 Marks", badge:"amber", units:[
      "الجزء الأول: المفاهيم المحاسبية، تحليل وتسجيل العمليات، وميزان المراجعة والتقارير",
      "الجزء الثاني: القيد المفرد والسجلات غير المكتملة وحسابات المراقبة",
      "الجزء الثاني: مذكرة تسوية البنك (Bank Reconciliation) والتقييمات"
    ], unitsEn:[
      "Part 1: Accounting Equation, Journal/Ledger, Trial Balance & Financial Statements",
      "Part 2: Single Entry, Incomplete Records & Control Accounts",
      "Part 2: Bank Reconciliation Statement & Weekly Assessments"
    ]},
    g2_management: { id:"g2_management", grade:"g2", name:"إدارة الأعمال (2 بكالوريا)", nameEn:"Business Management (Bac 2)", type:"تخصص الأعمال — 100 درجة", typeEn:"Business Elective — 100 Marks", badge:"amber", units:[
      "وظائف الإدارة الأساسية (التخطيط، التنظيم، القيادة، الرقابة)",
      "بيئة الأعمال الداخلية والخارجية واتخاذ القرارات الإدارية",
      "الجزء الثاني: التسويق، الموارد البشرية، وريادة الأعمال"
    ], unitsEn:[
      "Management Functions (Planning, Organizing, Leading, Controlling)",
      "Business Environment & Decision Making",
      "Part 2: Marketing, HR & Entrepreneurship"
    ]},
    g2_psychology: { id:"g2_psychology", grade:"g2", name:"علم النفس (2 بكالوريا)", nameEn:"Psychology (Bac 2 Languages)", type:"تخصص الآداب — 100 درجة", typeEn:"Arts Elective — 100 Marks", badge:"amber", units:[
      "تعريف علم النفس، مدارسه، ومناهج البحث النفسي (التجريبي، الإكلينيكي، الوصفي)",
      "الدوافع والانفعالات والإحساس والانتباه والإدراك والذاكرة",
      "كتاب الطالب الجزء الثاني + التقييمات"
    ], unitsEn:[
      "Schools of Psychology & Research Methods",
      "Motivation, Emotions, Sensation, Attention, Perception & Memory",
      "Student Book Part 2 & Assessments"
    ]},
    g2_lang2: { id:"g2_lang2", grade:"g2", name:"اللغة الأجنبية الثانية (2 بكالوريا)", nameEn:"2nd Foreign Lang (Bac 2)", type:"تخصص الآداب — 100 درجة", typeEn:"Arts Elective — 100 Marks", badge:"amber", units:[
      "الجزء الأول: قواعد الأزمنة، الضمائر، المواقف اليومية، والإيميل والموضوع",
      "الجزء الثاني + التقييمات الأسبوعية والشاملة"
    ]},
    g2_financial: { id:"g2_financial", grade:"g2", name:"الثقافة المالية (2 بكالوريا)", type:"خارج المجموع (نجاح ورسوب)", badge:"", units:[
      "الميزانية الشخصية، الاحتياجات والرغبات، الادخار، والوعي المالي والائتماني"
    ]},
    g2_pe: { id:"g2_pe", grade:"g2", name:"التربية الرياضية (2 بكالوريا)", type:"نشاط عملي إجباري", badge:"", units:["التقييم العملي للنشاط البدني"] }
  },

  MONTHLY_SUMMARIES: {
    p1: {
      oct: { title:"ملخص أكتوبر — أولى إعدادي", items:[
        {sub:"العربي والعلوم والدراسات", pts:["همزة القطع تُنطق وتُكتب (أَ، إِ) وألف الوصل لا تُكتب همزتها (ا).","الكثافة = الكتلة ÷ الحجم؛ المواد الأقل كثافة من الماء تطفو فوقه.","المجموعة الشمسية 8 كواكب أقربها عطارد وأكبرها المشتري."]}
      ]},
      nov: { title:"ملخص نوفمبر — أولى إعدادي", items:[
        {sub:"النحو والرياضيات", pts:["الخبر 3 أنواع: مفرد، جملة (اسمية/فعلية وبها رابط)، شبه جملة.","الفعل الصحيح خلت أصوله من حروف العلة (سالم، مهموز، مضعف).","المستقيمان الموازيان لثالث متوازيان."]}
      ]},
      dec: { title:"مراجعة الترم الأول — أولى إعدادي", items:[
        {sub:"ليلة الامتحان", pts:["راجع الضمائر البارزة والمستترة والتطابق (SSS, SAS, ASA, RHS) وتحولات الطاقة."]}
      ]},
      mar: { title:"ملخص مارس (الترم 2) — أولى إعدادي", items:[
        {sub:"النحو والرياضيات", pts:["أسلوب الشرط: أداة شرط جازمة + فعل الشرط + جواب الشرط (يجزم بالسكون أو حذف حرف العلة أو حذف النون).","عند ضرب الأساسات المتشابهة نجمع الأسس، وعند القسمة نطرحها."]}
      ]},
      apr: { title:"مراجعة أبريل ونهاية العام — أولى إعدادي", items:[
        {sub:"النقاط الحاسمة", pts:["الفعل المبني للمجهول يُرفع نائبه؛ الماضي يُضم أوله ويُكسر ما قبل آخره.","في الهندسة: مجموع زوايا المضلع = (ن - 2) × 180°."]}
      ]}
    },
    p2: {
      oct: { title:"ملخص أكتوبر — تانية إعدادي", items:[
        {sub:"العربي والعلوم والدراسات", pts:["كل الأسماء معربة ما عدا 6 أنواع: الضمائر، أسماء الإشارة (عدا هذان وهاتان)، الموصولة، الاستفهام، الشرط، وبعض الظروف.","الجدول الدوري الحديث رتب العناصر تصاعديًا حسب العدد الذري.","مضيق جبل طارق وباب المندب وهرمز وقناة السويس أهم ممرات الوطن العربي."]}
      ]},
      nov: { title:"ملخص نوفمبر — تانية إعدادي", items:[
        {sub:"النحو والهندسة", pts:["الحال نكرة منصوبة تبين هيئة صاحبها المعرفة وقت الفعل؛ الجملة بعد النكرات صفات وبعد المعارف أحوال.","نقطة تقاطع متوسطات المثلث تقسم كل منها بنسبة 1 : 2 من القاعدة."]}
      ]},
      dec: { title:"مراجعة الترم الأول — تانية إعدادي", items:[
        {sub:"ليلة الامتحان", pts:["راجع التوكيد اللفظي والمعنوي (نفس، عين، كلا، كلتا، كل، جميع)، والخواص الفلزية واللافلزية، وطبقات الجو."]}
      ]},
      mar: { title:"ملخص مارس (الترم 2) — تانية إعدادي", items:[
        {sub:"النحو والجبر", pts:["التمييز بعد الأعداد 11–99 مفرد منصوب، وبعد 3–10 جمع مجرور.","التحليل: أخرج العامل المشترك الأكبر أولًا قبل تحليل المقدار الثلاثي أو الفرق بين مربعين."]}
      ]},
      apr: { title:"مراجعة أبريل ونهاية العام — تانية إعدادي", items:[
        {sub:"نقاط الامتحان", pts:["مساحة المثلث = نصف مساحة متوازي الأضلاع المشترك معه في القاعدة والمحصورين بين مستقيمين متوازيين.","تردد الموجة = عدد الموجات ÷ الزمن بالثانية، وسرعة الموجة = التردد × الطول الموجي."]}
      ]}
    },
    p3: {
      oct: { title:"ملخص أكتوبر — الشهادة الإعدادية (3 إعدادي)", items:[
        {sub:"العربي (المنادى) والعلوم والرياضيات", pts:["المنادى المعرب المنصوب: المضاف، الشبيه بالمضاف، والنكرة غير المقصودة | المبني على ما يُرفع به: العلم المفرد والنكرة المقصودة.","السرعة المتوسطة = المسافة الكلية ÷ الزمن الكلي | العجلة = (ع₂ - ع₁) ÷ ز.","البعد بين نقطتين = √((س₂ - س₁)² + (ص₂ - ص₁)²)."]}
      ]},
      nov: { title:"ملخص نوفمبر — الشهادة الإعدادية", items:[
        {sub:"النحو والمرايا والتاريخ", pts:["البدل 3 أنواع: مطابق، بعض من كل، اشتمال | المدح بـ(نعم وحبذا) والذم بـ(بئس ولا حبذا).","في المرايا والعدسات: البعد البؤري = نصف نق | قصر النظر يُصحح بعدسة مقعرة وطول النظر بمحدبة.","الحملة الفرنسية (1798) نبهت العالم لأهمية موقع مصر، وحجر رشيد فك رموز الكتابة المصرية القديمة."]}
      ]},
      dec: { title:"مراجعة ليلة امتحان الترم الأول — 3 إعدادي", items:[
        {sub:"خلاصة الشهادة الإعدادية (الترم 1)", pts:["النحو: راجع الممنوع من الصرف والبدل والمنادى + قصة طموح جارية.","الهندسة: ميل المستقيمين المتوازيين متساوٍ (م₁ = م₂)، والمتعامدين حاصل ضرب ميلهما = -1.","الكمبيوتر: متوازي الأضلاع للإدخال/الإخراج، المستطيل للعمليات، والمعين لاتخاذ القرار."]}
      ]},
      mar: { title:"ملخص مارس (الترم 2) — الشهادة الإعدادية", items:[
        {sub:"المشتقات والكيمياء والكهرباء", pts:["اسم الفاعل من الثلاثي على وزن (فاعل)، ومن غير الثلاثي ميم مضمومة وكسر ما قبل الآخر.","الأكسدة: فقد إلكترونات أو زيادة أكسجين | الاختزال: اكتساب إلكترونات.","قانون أوم: المقاومة = فرق الجهد ÷ شدة التيار (م = ج ÷ ت)."]}
      ]},
      apr: { title:"المراجعة النهائية — الشهادة الإعدادية (ترم 2)", items:[
        {sub:"ليلة امتحان 3 إعدادي", pts:["الهندسة: الزاوية المحيطية = نصف المركزية المشتركة معها في نفس القوس؛ وفي الشكل الرباعي الدائري كل زاويتين متقابلتين متكاملتان (180°).","الوراثة: قانون مندل الأول (انعزال العوامل) بنسبة 3 سائد : 1 متنحٍ في الجيل الثاني."]}
      ]}
    },
    g1: {
      oct: { title:"ملخص أكتوبر — أولى بكالوريا", items:[
        {sub:"العربي والعلوم المتكاملة والرياضيات", pts:["الاستثناء بـ(إلا): تام مثبت واجب النصب، تام منفي جائز النصب أو بدل، ناقص منفي حسب موقعه.","الماء قطبي بروابط هيدروجينية تسبب ارتفاع غليانه (100°C) وشذوذ كثافته عند 4°C.","المميز Δ = b² - 4ac يحدد نوع جذري المعادلة التربيعية."]}
      ]},
      nov: { title:"ملخص نوفمبر — أولى بكالوريا", items:[
        {sub:"النحو والغلاف الجوي والهندسة", pts:["عدا وخلا وحاشا مع (ما) أفعال ماضية فقط وما بعدها مفعول به منصوب.","الأوزون O₃ يتركز في الستراتوسفير ويحمي من الأشعة فوق البنفسجية.","التشابه: زاويتان (AA) أو 3 أضلاع متناسبة (SSS) أو ضلعان وزاوية محصورة (SAS)."]}
      ]},
      dec: { title:"مراجعة الترم الأول — أولى بكالوريا", items:[
        {sub:"ليلة الامتحان", pts:["راجع المقصور والمنقوص والممدود، والتوازن المائي والتربة، وتكوين المعادلة التربيعية ومبادئ التفكير الفلسفي."]}
      ]},
      mar: { title:"ملخص مارس (الترم 2) — أولى بكالوريا", items:[
        {sub:"المصفوفات والمنطق", pts:["شرط ضرب مصفوفتين: أعمدة الأولى = صفوف الثانية | المعكوس يوجد إذا المحدد ≠ 0.","القضية الحملية تتكون من موضوع ومحمول ورابطة."]}
      ]},
      apr: { title:"مراجعة الترم الثاني — أولى بكالوريا", items:[
        {sub:"نهاية العام", pts:["المتجهات متعامدة إذا x₁x₂ + y₁y₂ = 0 ومتوازية إذا x₁y₂ - y₁x₂ = 0.","الحضارة الهلينستية نتجت عن امتزاج الحضارة المصرية بالإغريقية."]}
      ]}
    },
    g2: {
      oct: { title:"ملخص أكتوبر — تانية بكالوريا", items:[
        {sub:"العربي والإنجليزي والتاريخ والتخصص", pts:["الأسماء الخمسة (أب، أخ، حم، فو، ذو) تُرفع بالواو وتُنصب بالألف وتُجر بالياء بشرط إضافتها لغير ياء المتكلم.","Grammar: Neither...nor / Either...or — الفعل يتبع الفاعل الأقرب.","الفيزياء: السرعة النسبية في نفس الاتجاه = |ع₁ - ع₂|، وفي عكس الاتجاه = ع₁ + ع₂."]}
      ]},
      nov: { title:"ملخص نوفمبر — تانية بكالوريا", items:[
        {sub:"الممنوع من الصرف والأمن السيبراني والمحاسبة", pts:["الممنوع من الصرف يُجر بالفتحة إذا تجرد من (أل) والإضافة، وبالكسرة إذا عُرّف أو أُضيف.","التشفير يحمي سرية البيانات والمصادقة الثنائية (2FA) تتحقق من الهوية.","المحاسبة: الأصول = الالتزامات + حقوق الملكية، ومذكرة تسوية البنك تطابق الدفاتر وكشف الحساب."]}
      ]},
      dec: { title:"مراجعة الترم الأول — تانية بكالوريا", items:[
        {sub:"ليلة الامتحان (50% مقالي + 50% اختياري)", pts:["راجع الأسماء الخمسة والممنوع من الصرف والتوابع + الأسئلة الاستنتاجية في التاريخ + التقييمات الأسبوعية للتخصص."]}
      ]},
      mar: { title:"ملخص مارس (الترم 2) — تانية بكالوريا", items:[
        {sub:"نقاط الترم الثاني", pts:["مصر وقضايا التحرر الوطني في الوطن العربي وإفريقيا، والتحول من الحرب العالمية الثانية للحرب الباردة.","بروتوكول HTTPS يشفّر بيانات تطبيقات الويب."]}
      ]},
      apr: { title:"المراجعة النهائية — تانية بكالوريا", items:[
        {sub:"أهم نقاط نهاية العام", pts:["مصر والقضية الفلسطينية (الوحدة 5) محور مهم للأسئلة المقالية.","الثقافة المالية: أولوية الاحتياجات (Needs) والادخار على الرغبات (Wants)."]}
      ]}
    }
  },

  ASSESSMENT_BANK: {
    // Prep 1
    p1_arabic_0:[
      {type:"mcq",q:"أي الكلمات الآتية تبدأ بألف وصل؟",opts:["أكرم","إسلام","استخرج","أحمد"],ans:2,exp:"(استخرج) فعل ماضٍ سداسي فألفه ألف وصل."},
      {type:"mcq",q:"(الحديقةُ أزهارُها متفتحةٌ) — نوع الخبر في الجملة:",opts:["مفرد","جملة اسمية","جملة فعلية","شبه جملة"],ans:1,exp:"(أزهارها متفتحة) جملة اسمية بها ضمير رابط يعود على المبتدأ."}
    ],
    p1_english_0:[
      {type:"mcq",q:"My brother ____ goes to school early; he is never late.",opts:["never","always","hardly","rarely"],ans:1,exp:"'never late' means he always goes early."}
    ],
    p1_math_0:[
      {type:"mcq",q:"المعكوس الجمعي للعدد (-3/5) هو:",opts:["5/3","3/5","-5/3","0"],ans:1,exp:"نغيّر الإشارة فقط: المعكوس الجمعي لـ (-3/5) هو (3/5)."},
      {type:"mcq",q:"If 3x - 5 = 10, then x equals:",opts:["3","5","15","10"],ans:1,exp:"3x = 15, so x = 5."}
    ],
    p1_science_0:[
      {type:"mcq",q:"جسم كتلته 40 جم وحجمه 8 سم³، تكون كثافته:",opts:["320 جم/سم³","5 جم/سم³","0.2 جم/سم³","32 جم/سم³"],ans:1,exp:"الكثافة = الكتلة ÷ الحجم = 40 ÷ 8 = 5 جم/سم³."},
      {type:"mcq",q:"Which subatomic particle carries a negative charge?",opts:["Proton","Neutron","Electron","Nucleus"],ans:2,exp:"Electrons carry a negative charge and orbit the nucleus."}
    ],
    p1_social_0:[
      {type:"mcq",q:"أقرب كواكب المجموعة الشمسية إلى الشمس هو:",opts:["الزهرة","عطارد","الأرض","المريخ"],ans:1,exp:"عطارد هو أقرب كوكب للشمس وأصغرها حجمًا."}
    ],

    // Prep 2
    p2_arabic_0:[
      {type:"mcq",q:"أي الأسماء الآتية مبني دائمًا؟",opts:["القلم","هذان","الذي","مدرسة"],ans:2,exp:"الأسماء الموصولة مبنية (ما عدا اللذان واللتان)."},
      {type:"mcq",q:"(جاء الطالبُ يبتسمُ) — محل جملة (يبتسمُ) من الإعراب:",opts:["في محل رفع نعت","في محل نصب حال","في محل جر مضاف إليه","خبر"],ans:1,exp:"الجمل بعد المعارف (الطالبُ) أحوال."}
    ],
    p2_english_0:[
      {type:"mcq",q:"This is the hospital ____ my father works.",opts:["which","where","who","whose"],ans:1,exp:"'where' refers to a place where an action happens."}
    ],
    p2_math_0:[
      {type:"mcq",q:"مجموع الجذرين التربيعي والتكعيبي: √16 + ∛(-8) يساوي:",opts:["6","2","-2","4"],ans:1,exp:"√16 = 4، و ∛(-8) = -2، إذن 4 + (-2) = 2."},
      {type:"mcq",q:"In a right-angled triangle with legs 6 cm and 8 cm, the hypotenuse is:",opts:["14 cm","10 cm","48 cm","7 cm"],ans:1,exp:"√(6² + 8²) = √(36 + 64) = √100 = 10 cm."}
    ],
    p2_science_0:[
      {type:"mcq",q:"رتب العالم موزلي العناصر في جدوله تصاعديًا حسب:",opts:["أوزانها الذرية","أعدادها الذرية","كثافتها","ألوانها"],ans:1,exp:"اعتمد موزلي على العدد الذري بعد اكتشاف البروتونات."}
    ],
    p2_social_0:[
      {type:"mcq",q:"المضيق الذي يربط بين البحر المتوسط والمحيط الأطلنطي هو:",opts:["باب المندب","جبل طارق","هرمز","تيران"],ans:1,exp:"مضيق جبل طارق يفصل بين المغرب وإسبانيا ويربط المتوسط بالأطلنطي."}
    ],

    // Prep 3
    p3_arabic_0:[
      {type:"mcq",q:"(يا طالبَ العلمِ اجتهد) — نوع المنادى وحكمه:",opts:["نكرة مقصودة مبني","منادى مضاف منصوب","شبيه بالمضاف","علم مفرد"],ans:1,exp:"جاء بعده مضاف إليه (العلمِ) فهو منادى مضاف منصوب بالفتحة."},
      {type:"mcq",q:"(نعمَ الخلقُ الصدقُ) — إعراب كلمة (الصدقُ):",opts:["فاعل مرفوع","مبتدأ مؤخر مرفوع (أو خبر لمبتدأ محذوف)","تمييز منصوب","بدل"],ans:1,exp:"المخصوص بالمدح مع (نعم) يُعرب مبتدأ مؤخرًا مرفوعًا أو خبرًا لمبتدأ محذوف."}
    ],
    p3_arabic_2:[
      {type:"mcq",q:"اسم الفاعل من الفعل (استخرج) هو:",opts:["مُستخرَج","مُستخرِج","خارج","استخراج"],ans:1,exp:"غير الثلاثي نأتي بالمضارع ونقلب حرف المضارعة ميمًا مضمومة ونكسر ما قبل الآخر."}
    ],
    p3_english_0:[
      {type:"mcq",q:"If I ____ enough money, I would buy a new laptop.",opts:["have","had","will have","having"],ans:1,exp:"Second conditional: If + Past Simple, would + infinitive."}
    ],
    p3_math_0:[
      {type:"mcq",q:"إذا كانت النقطة (5، ب - 3) تقع على محور السينات، فإن ب تساوي:",opts:["5","3","-3","0"],ans:1,exp:"أي نقطة على محور السينات إحداثيها الصادي = 0، إذن ب - 3 = 0 ← ب = 3."},
      {type:"mcq",q:"البعد بين النقطتين (0، 0) و (3، 4) يساوي:",opts:["7","5","12","25"],ans:1,exp:"√(3² + 4²) = √25 = 5 وحدات طول."},
      {type:"mcq",q:"Two lines with slopes m1 = 2 and m2 = -1/2 are:",opts:["Parallel","Perpendicular","Coincident","Horizontal"],ans:1,exp:"m1 × m2 = 2 × (-1/2) = -1, so they are perpendicular."}
    ],
    p3_science_0:[
      {type:"mcq",q:"لتصحيح عيب (قصر النظر) يستخدم الشخص نظارة ذات عدسات:",opts:["محدبة","مقعرة","مستوية","أسطوانية فقط"],ans:1,exp:"العدسة المقعرة تفرق الأشعة الضوئية قبل دخولها للعين لتتجمع على الشبكية."},
      {type:"mcq",q:"What is the unit of Electric Resistance according to Ohm's Law (R = V/I)?",opts:["Volt","Ampere","Ohm (Ω)","Coulomb"],ans:2,exp:"Resistance is measured in Ohms (Ω)."}
    ],
    p3_social_0:[
      {type:"mcq",q:"أكبر قارات العالم من حيث المساحة هي قارة:",opts:["إفريقيا","آسيا","أوروبا","أمريكا الشمالية"],ans:1,exp:"آسيا هي أكبر القارات مساحة وسكانًا."}
    ],
    p3_social_2:[
      {type:"mcq",q:"أُنشئت القناطر الخيرية في عهد:",opts:["سعيد باشا","محمد علي باشا","الخديوي إسماعيل","نابليون"],ans:1,exp:"أقام محمد علي القناطر الخيرية لتنظيم الري بالوجه البحري."}
    ],

    // Grade 1 & 2 (kept & enriched)
    g1_arabic_0:[
      {type:"mcq",q:"ما إعراب (طالبًا) في: (حضر الطلاب إلا طالبًا)؟",opts:["مستثنى منصوب وجوبًا","بدل مرفوع","مفعول به","خبر"],ans:0,exp:"الأسلوب تام مثبت فما بعد (إلا) واجب النصب."},
      {type:"mcq",q:"(لا ينال العلا غيرُ المجدين) — إعراب (غيرُ):",opts:["مستثنى منصوب","فاعل مرفوع","مفعول به","مبتدأ"],ans:1,exp:"تأخذ (غير) إعراب ما بعد (إلا) في الناقص المنفي (فاعل مرفوع)."}
    ],
    g1_english_0:[
      {type:"mcq",q:"While I ____ home, it started to rain heavily.",opts:["walk","was walking","walked","am walking"],ans:1,exp:"While + Past Continuous for an interrupted ongoing action."}
    ],
    g1_history_0:[
      {type:"mcq",q:"تتميز المصادر الأولية عن المراجع الثانوية بأنها:",opts:["تُكتب بعد قرون","أكثر دقة لمعاصرتها زمن وقوع الحدث","خيالية","مجهولة"],ans:1,exp:"المصادر الأولية عاصرت زمن وقوع الحدث."}
    ],
    g1_math_0:[
      {type:"mcq",q:"أبسط صورة للعدد التخيلي i²⁷ هي:",opts:["1","-1","i","-i"],ans:3,exp:"27 = 4×6 + 3، إذن i²⁷ = i³ = -i."},
      {type:"mcq",q:"If α and β are roots of x² - 5x + 6 = 0, then α + β =:",opts:["5","-5","6","-6"],ans:0,exp:"Sum = -b/a = 5."}
    ],
    g1_science_0:[
      {type:"mcq",q:"يرجع ارتفاع درجة غليان الماء إلى:",opts:["كبر ذرة الهيدروجين","الروابط الهيدروجينية بين جزيئاته","انعدام القطبية","كونه أيونيًا"],ans:1,exp:"الروابط الهيدروجينية تحتاج طاقة حرارية عالية لكسرها."}
    ],
    g1_philosophy_0:[
      {type:"mcq",q:"رفض معلومة إلا بعد فحص أدلتها يعبر عن:",opts:["التعصب","التفكير الناقد والشك المنهجي","التسرع","الانفعال"],ans:1,exp:"التفكير الناقد يعتمد على فحص الأدلة والبراهين."}
    ],
    g1_programming_0:[
      {type:"mcq",q:"تُستخدم الحلقات التكرارية (Loops) في البرمجة لـ:",opts:["تكرار تنفيذ الأوامر تلقائيًا بكفاءة","إغلاق الجهاز","حذف الصور","إبطاء البرنامج"],ans:0,exp:"تختصر التكرارات في الكود."}
    ],
    g2_arabic_0:[
      {type:"mcq",q:"أعرب (ذو) في: (كان أخوك ذو علم) — الصواب النحوي:",opts:["الجملة صحيحة","(ذا) لأنها خبر كان منصوب بالألف","(ذي)","(ذوو)"],ans:1,exp:"خبر كان منصوب بالألف لأنه من الأسماء الخمسة."},
      {type:"mcq",q:"أي جملة تُعرب فيها الكلمة بالحركات المقدرة؟",opts:["حضر أبوك","أطعتُ أبي","رأيت ذا علم","لا فض فوك"],ans:1,exp:"(أبي) مضافة لياء المتكلم فتُعرب بحركات مقدرة."}
    ],
    g2_arabic_1:[
      {type:"mcq",q:"أي الكلمات الآتية ممنوعة من الصرف لعلة واحدة؟",opts:["عمر","أحمد","مساجد","عثمان"],ans:2,exp:"(مساجد) صيغة منتهى الجموع."}
    ],
    g2_english_0:[
      {type:"mcq",q:"Neither Ali nor his friends ____ ready for the trip.",opts:["was","were","is","has been"],ans:1,exp:"Verb agrees with the closer subject ('friends' -> 'were')."}
    ],
    g2_history_0:[
      {type:"mcq",q:"من المبادئ الستة لثورة 23 يوليو 1952:",opts:["بقاء الاحتلال","القضاء على الاستعمار وإقامة عدالة اجتماعية وجيش وطني قوي","إلغاء التعليم","تقسيم الأرض"],ans:1,exp:"أحد الأهداف الأساسية لثورة 23 يوليو."}
    ],
    g2_physics_0:[
      {type:"mcq",q:"سيارتان في نفس الاتجاه بسرعة 90 و 60 كم/س. السرعة النسبية:",opts:["150 كم/س","30 كم/س","1.5 كم/س","90 كم/س"],ans:1,exp:"في نفس الاتجاه نطرح: 90 - 60 = 30 كم/س."}
    ],
    g2_math_0:[
      {type:"mcq",q:"If f(x) = 3x - 1 and g(x) = x², find (f ∘ g)(2):",opts:["25","11","5","12"],ans:1,exp:"g(2)=4, f(4)=11."}
    ],
    g2_chemistry_0:[
      {type:"mcq",q:"Which quantum number defines the main shell of an electron?",opts:["Principal (n)","Azimuthal (l)","Magnetic (m_l)","Spin (m_s)"],ans:0,exp:"Principal quantum number (n) defines the main shell."}
    ],
    g2_programming_0:[
      {type:"mcq",q:"الغرض من التشفير (Encryption) في الأمن السيبراني:",opts:["تسريع الشاشة","حماية سرية البيانات بتحويلها لصيغة غير مقروءة","حذف النظام","تلوين الشاشة"],ans:1,exp:"التشفير يحمي سرية البيانات."}
    ],
    g2_accounting_0:[
      {type:"mcq",q:"المعادلة المحاسبية الأساسية:",opts:["الأصول = الالتزامات + حقوق الملكية","الأصول = المصروفات + الإيرادات","رأس المال = الأصول + الالتزامات","الإيرادات = الأصول"],ans:0,exp:"Assets = Liabilities + Owner's Equity."}
    ],
    g2_management_0:[
      {type:"mcq",q:"أول وظيفة إدارية تُحدد فيها الأهداف هي:",opts:["الرقابة","التخطيط (Planning)","التوجيه","التوظيف"],ans:1,exp:"التخطيط أساس الإدارة."}
    ],
    g2_psychology_0:[
      {type:"mcq",q:"المنهج الذي يدرس أثر المتغير المستقل على التابع في ظروف مضبوطة:",opts:["الإكلينيكي","المنهج التجريبي","الاستبطان","الملاحظة"],ans:1,exp:"هو المنهج التجريبي."}
    ],
    g2_financial_0:[
      {type:"mcq",q:"التخطيط المالي السليم يقدّم دائمًا:",opts:["الكماليات","الاحتياجات الأساسية والادخار قبل الرغبات","الديون","الإسراف"],ans:1,exp:"الأولوية للضروريات والادخار."}
    ]
  }
};
