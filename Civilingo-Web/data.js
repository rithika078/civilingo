// Civilingo — Offline-First Seed Dataset (All 25 Prompts + Multilingual Templates + Guides + Glossary)

window.CIVILINGO_DATA = {
  languages: {
    en: { name: "English", native: "English" },
    hi: { name: "Hindi", native: "हिन्दी" },
    ta: { name: "Tamil", native: "தமிழ்" },
    es: { name: "Spanish", native: "Español" },
    fr: { name: "French", native: "Français" }
  },

  // All 25 user prompts mapped directly to working app features
  prompts: [
    { id: 1, title: "Translate government documents into simple language", category: "Translation", action: "translate", mode: "simplify", desc: "Simplify legal/official text with key date, amount & deadline extraction." },
    { id: 2, title: "Explain public office document requirements", category: "Procedures", action: "guides", mode: "requirements", desc: "Grouped identity, address, supporting, photo, and conditional requirements." },
    { id: 3, title: "Find documents needed for government applications", category: "Procedures", action: "guides", mode: "finder", desc: "Smart finder filtered by goal and applicant profile." },
    { id: 4, title: "Translate birth certificates into different languages", category: "Certificates", action: "translate", mode: "structured", docType: "birth", desc: "Field-by-field bilingual birth certificate summary." },
    { id: 5, title: "Explain passport application procedures", category: "Procedures", action: "guide-detail", guideId: "passport", desc: "New, renewal, and minor passport steps, docs, and tips." },
    { id: 6, title: "Guide users through visa documentation", category: "Procedures", action: "guide-detail", guideId: "visa", desc: "Tourist, student, work, and dependent visa document groups." },
    { id: 7, title: "Translate income certificates", category: "Certificates", action: "translate", mode: "structured", docType: "income", desc: "Preserve annual income, financial year, validity & issuer details." },
    { id: 8, title: "Explain community certificate requirements", category: "Certificates", action: "guide-detail", guideId: "community", desc: "Eligibility, family records, and verification overview." },
    { id: 9, title: "Provide step-by-step government service guidance", category: "Procedures", action: "guides", mode: "all", desc: "Track step-by-step progress offline across civic services." },
    { id: 10, title: "Translate official letters accurately", category: "Translation", action: "translate", mode: "structured", docType: "letter", desc: "Line-by-line letter translation + At-a-Glance action summary." },
    { id: 11, title: "Explain property registration documents", category: "Procedures", action: "guide-detail", guideId: "property", desc: "Sale deed, title deed, encumbrance records & tax receipts." },
    { id: 12, title: "Help users understand legal terminology", category: "Translation", action: "tools", mode: "glossary", desc: "Searchable offline plain-language glossary with examples." },
    { id: 13, title: "Provide residence certificate information", category: "Certificates", action: "guide-detail", guideId: "residence", desc: "Domicile proof, uses, eligibility & standard documents." },
    { id: 14, title: "Explain how to apply for a driving licence", category: "Procedures", action: "guide-detail", guideId: "driving", desc: "Learner's, permanent & renewal tests, docs, and issuance." },
    { id: 15, title: "Translate government forms", category: "Translation", action: "translate", mode: "structured", docType: "form", desc: "Side-by-side form field labels and abbreviation help." },
    { id: 16, title: "Guide users through document verification", category: "Procedures", action: "guide-detail", guideId: "verification", desc: "Pre-appointment routine for originals, copies, and attestation." },
    { id: 17, title: "Explain voter ID application procedures", category: "Procedures", action: "guide-detail", guideId: "voter", desc: "New voter ID, corrections, address transfer & status tracking." },
    { id: 18, title: "Provide pension application guidance", category: "Procedures", action: "guide-detail", guideId: "pension", desc: "Senior, retirement, widow & disability pension checklist." },
    { id: 19, title: "Translate educational certificates", category: "Certificates", action: "translate", mode: "structured", docType: "education", desc: "Degree/mark sheet field summary with equivalency notes." },
    { id: 20, title: "Explain marriage certificate procedures", category: "Certificates", action: "guide-detail", guideId: "marriage", desc: "Documents for both partners, witnesses & registration steps." },
    { id: 21, title: "Generate document checklists", category: "Tools", action: "tools", mode: "checklist", desc: "Offline checkable list with Have It / Needs Copy / Missing status." },
    { id: 22, title: "Provide information about required application fees", category: "Procedures", action: "guides", mode: "fees", desc: "Official fee categories, payment modes & jurisdiction notes." },
    { id: 23, title: "Help users understand public office instructions", category: "Translation", action: "translate", mode: "instructions", desc: "Turn dense notices into numbered actions & rejection warnings." },
    { id: 24, title: "Create personalized government document guides", category: "Tools", action: "tools", mode: "wizard", desc: "Custom plan that skips documents you already have." },
    { id: 25, title: "Save translated documents for future reference", category: "Tools", action: "saved", mode: "all", desc: "Encrypted-free local vault: rename, tag, export & delete offline." }
  ],

  // Structured bilingual document translator templates (#4, #7, #10, #15, #19)
  docTemplates: {
    birth: {
      title: "Birth Certificate",
      promptId: 4,
      note: "Reference summary only — official submissions abroad or in court may require a certified translation.",
      fields: [
        { key: "regNo", en: "Registration Number", hi: "पंजीकरण संख्या", ta: "பதிவு எண்", es: "Número de Registro", fr: "Numéro d'enregistrement", placeholder: "e.g., BC-2024-004812", help: "Unique official registry ID printed at the top." },
        { key: "fullName", en: "Child's Full Name", hi: "बच्चे का पूरा नाम", ta: "குழந்தையின் முழுப் பெயர்", es: "Nombre Completo del Niño/a", fr: "Nom complet de l'enfant", placeholder: "e.g., Aarav Sharma", help: "Exact spelling matching other ID records." },
        { key: "dob", en: "Date of Birth", hi: "जन्म तिथि", ta: "பிறந்த தேதி", es: "Fecha de Nacimiento", fr: "Date de naissance", placeholder: "e.g., 14 Aug 2024", help: "Include month name to avoid DD/MM vs MM/DD confusion." },
        { key: "place", en: "Place of Birth", hi: "जन्म स्थान", ta: "பிறந்த இடம்", es: "Lugar de Nacimiento", fr: "Lieu de naissance", placeholder: "e.g., City General Hospital, District", help: "Hospital/home address and city/district." },
        { key: "sex", en: "Sex / Gender", hi: "लिंग", ta: "பாலினம்", es: "Sexo", fr: "Sexe", placeholder: "e.g., Male / Female", help: "As printed on the original registry record." },
        { key: "mother", en: "Mother's Full Name", hi: "माता का पूरा नाम", ta: "தாயின் முழுப் பெயர்", es: "Nombre Completo de la Madre", fr: "Nom complet de la mère", placeholder: "e.g., Meera Sharma", help: "Full legal name of mother." },
        { key: "father", en: "Father's Full Name", hi: "पिता का पूरा नाम", ta: "தந்தையின் முழுப் பெயர்", es: "Nombre Completo del Padre", fr: "Nom complet du père", placeholder: "e.g., Rohan Sharma", help: "Full legal name of father." },
        { key: "authority", en: "Issuing Authority & Date", hi: "जारी करने वाला प्राधिकरण और तिथि", ta: "வழங்கும் அதிகாரி மற்றும் தேதி", es: "Autoridad Emisora y Fecha", fr: "Autorité émettrice et date", placeholder: "e.g., Municipal Registrar, 20 Aug 2024", help: "Registrar office seal and issue date." }
      ]
    },
    income: {
      title: "Income Certificate",
      promptId: 7,
      note: "Used for scholarships, fee concessions, subsidies, and welfare applications.",
      fields: [
        { key: "certNo", en: "Certificate Number", hi: "प्रमाणपत्र संख्या", ta: "சான்றிதழ் எண்", es: "Número de Certificado", fr: "Numéro du certificat", placeholder: "e.g., INC-2026-99124", help: "Official reference ID for online verification." },
        { key: "applicant", en: "Applicant Full Name", hi: "आवेदक का पूरा नाम", ta: "விண்ணப்பதாரரின் முழுப் பெயர்", es: "Nombre del Solicitante", fr: "Nom du demandeur", placeholder: "e.g., Priya Nair", help: "Name of the student or household member." },
        { key: "household", en: "Parent / Spouse / Household Head", hi: "माता-पिता / जीवनसाथी / मुखिया", ta: "பெற்றோர் / துணைவர் / குடும்பத் தலைவர்", es: "Padre / Madre / Cónyuge", fr: "Parent / Conjoint", placeholder: "e.g., S/O or D/O Suresh Nair", help: "Family relationship shown on the certificate." },
        { key: "finYear", en: "Financial Year", hi: "वित्तीय वर्ष", ta: "நிதியாண்டு", es: "Año Fiscal", fr: "Année fiscale", placeholder: "e.g., 2025–2026", help: "The assessment period the income covers." },
        { key: "annualIncome", en: "Declared Annual Income & Currency", hi: "घोषित वार्षिक आय", ta: "அறிவிக்கப்பட்ட ஆண்டு வருமானம்", es: "Ingresos Anuales Declarados", fr: "Revenu annuel déclaré", placeholder: "e.g., ₹2,40,000 / year", help: "Check digits and written words match." },
        { key: "source", en: "Primary Income Source", hi: "आय का मुख्य स्रोत", ta: "வருமானத்தின் முக்கிய ஆதாரம்", es: "Fuente Principal de Ingresos", fr: "Source principale de revenus", placeholder: "e.g., Salary / Agriculture / Business", help: "Declared occupation or source." },
        { key: "validity", en: "Issue Date & Validity Period", hi: "जारी तिथि और वैधता", ta: "வழங்கிய தேதி மற்றும் செல்லுபடியாகும் காலம்", es: "Fecha de Emisión y Validez", fr: "Date d'émission et validité", placeholder: "e.g., Issued 05 Jun 2026 (Valid 1 year)", help: "Many offices reject expired income certificates." },
        { key: "issuer", en: "Issuing Office / Officer", hi: "जारी करने वाला कार्यालय", ta: "வழங்கிய அலுவலகம் / அதிகாரி", es: "Oficina Emisora", fr: "Bureau émetteur", placeholder: "e.g., Tehsildar / Revenue Office", help: "Office signature, stamp, or digital sign." }
      ]
    },
    letter: {
      title: "Official Letter",
      promptId: 10,
      note: "Keep exact reference numbers and deadlines together when replying to a public office.",
      fields: [
        { key: "refNo", en: "Letter / File Reference No.", hi: "पत्र / फ़ाइल संदर्भ संख्या", ta: "கடிதம் / கோப்பு எண்", es: "Número de Referencia", fr: "Numéro de référence", placeholder: "e.g., REV/2026/1142", help: "Quote this number in every reply or visit." },
        { key: "sender", en: "Sender Office / Department", hi: "भेजने वाला कार्यालय", ta: "அனுப்பிய அலுவலகம்", es: "Oficina Remitente", fr: "Bureau expéditeur", placeholder: "e.g., Regional Licensing Office", help: "Department that issued the letter." },
        { key: "recipient", en: "Recipient Name & Address", hi: "प्राप्तकर्ता का नाम और पता", ta: "பெறுநர் பெயர் மற்றும் முகவரி", es: "Destinatario", fr: "Destinataire", placeholder: "e.g., Your Name & Mailing Address", help: "Verify the letter is addressed to you." },
        { key: "letterDate", en: "Letter Date", hi: "पत्र दिनांक", ta: "கடிதத் தேதி", es: "Fecha de la Carta", fr: "Date de la lettre", placeholder: "e.g., 10 Dec 2026", help: "Date deadlines are counted from." },
        { key: "subject", en: "Subject / Reason Sent", hi: "विषय / कारण", ta: "பொருள் / காரணம்", es: "Asunto / Motivo", fr: "Objet / Motif", placeholder: "e.g., Verification of address proof pending", help: "Plain-language reason the office wrote." },
        { key: "action", en: "Required Action", hi: "आवश्यक कार्रवाई", ta: "தேவையான நடவடிக்கை", es: "Acción Requerida", fr: "Action requise", placeholder: "e.g., Upload clear copy of utility bill", help: "Exact step requested from you." },
        { key: "deadline", en: "Response Deadline", hi: "उत्तर की अंतिम तिथि", ta: "கடைசி தேதி", es: "Fecha Límite", fr: "Date limite", placeholder: "e.g., 24 Dec 2026 (within 14 days)", help: "Act before this date to prevent rejection." },
        { key: "contact", en: "Contact / Appeal Channel", hi: "संपर्क / अपील माध्यम", ta: "தொடர்பு / மேல்முறையீட்டு வழி", es: "Contacto / Apelación", fr: "Contact / Recours", placeholder: "e.g., Helpdesk email, counter, portal", help: "Where to submit documents or ask questions." }
      ]
    },
    form: {
      title: "Government Form",
      promptId: 15,
      note: "Match every field label side-by-side with the original printed or online form.",
      fields: [
        { key: "formCode", en: "Form Name / Number", hi: "फ़ॉर्म नाम / संख्या", ta: "படிவம் பெயர் / எண்", es: "Nombre / Código del Formulario", fr: "Nom / Numéro du formulaire", placeholder: "e.g., Form 6 / Application Form A", help: "Confirms you are using the latest edition." },
        { key: "applicantName", en: "Applicant Name (Block Letters)", hi: "आवेदक का नाम (बड़े अक्षरों में)", ta: "விண்ணப்பதாரர் பெயர் (பெரிய எழுத்துகள்)", es: "Nombre en Mayúsculas", fr: "Nom en majuscules", placeholder: "Matches ID proof exactly", help: "Avoid nicknames or unexpanded initials." },
        { key: "parentSpouse", en: "S/O, D/O, W/O (Relation Name)", hi: "पुत्र / पुत्री / पत्नी (रिश्तेदार का नाम)", ta: "மகன் / மகள் / மனைவி பெயர்", es: "Nombre de Padre/Madre/Cónyuge", fr: "Nom du parent / conjoint", placeholder: "S/O = Son of, D/O = Daughter of, W/O = Wife of", help: "Common abbreviations on official forms." },
        { key: "presentAddr", en: "Present / Correspondence Address", hi: "वर्तमान / पत्राचार पता", ta: "தற்போதைய முகவரி", es: "Dirección Actual", fr: "Adresse actuelle", placeholder: "Where mail or cards should arrive", help: "Include postal/PIN code and landmark." },
        { key: "permAddr", en: "Permanent Address", hi: "स्थायी पता", ta: "நிரந்தர முகவரி", es: "Dirección Permanente", fr: "Adresse permanente", placeholder: "Write 'Same as above' if identical", help: "Home/domicile address on official records." },
        { key: "idRef", en: "ID / Proof Number (KYC)", hi: "पहचान संख्या (KYC)", ta: "அடையாள எண் (KYC)", es: "Número de Identificación", fr: "Numéro d'identité", placeholder: "ID type + document number", help: "KYC = Know Your Customer identity verification." },
        { key: "declaration", en: "Declaration / Affidavit Box", hi: "घोषणा / शपथ पत्र", ta: "உறுதிமொழிப் பகுதி", es: "Declaración Jurada", fr: "Déclaration sur l'honneur", placeholder: "Confirm facts are true before signing", help: "Read carefully before ticking/signing." },
        { key: "signature", en: "Applicant Signature / Thumbprint & Date", hi: "हस्ताक्षर / अंगूठे का निशान और तिथि", ta: "கையொப்பம் / கைரேகை மற்றும் தேதி", es: "Firma / Huella y Fecha", fr: "Signature et date", placeholder: "Sign inside the box without crossing border", help: "Keep signature consistent across documents." }
      ]
    },
    education: {
      title: "Educational Certificate",
      promptId: 19,
      note: "For use abroad, institutions may ask for a transcript equivalency or credential evaluation.",
      fields: [
        { key: "institution", en: "Institution / University / Board", hi: "संस्थान / विश्वविद्यालय / बोर्ड", ta: "கல்வி நிறுவனம் / பல்கலைக்கழகம்", es: "Institución / Universidad", fr: "Établissement / Université", placeholder: "e.g., State Board of Education", help: "Full official issuing body name." },
        { key: "studentName", en: "Student Full Name", hi: "छात्र का पूरा नाम", ta: "மாணவரின் முழுப் பெயர்", es: "Nombre del Estudiante", fr: "Nom de l'étudiant", placeholder: "e.g., Kavya Reddy", help: "Must match passport for study visas." },
        { key: "rollNo", en: "Registration / Roll Number", hi: "पंजीकरण / रोल नंबर", ta: "பதிவு / தேர்வு எண்", es: "Número de Matrícula", fr: "Numéro d'inscription", placeholder: "e.g., REG-2023-44109", help: "Unique exam or student record ID." },
        { key: "program", en: "Program / Degree / Qualification", hi: "पाठ्यक्रम / डिग्री / योग्यता", ta: "படிப்பு / பட்டம் / தகுதி", es: "Programa / Título", fr: "Diplôme / Programme", placeholder: "e.g., Bachelor of Science (Computer Science)", help: "Exact degree title awarded." },
        { key: "subjects", en: "Key Subjects / Major", hi: "मुख्य विषय", ta: "முக்கியப் பாடங்கள்", es: "Asignaturas Principales", fr: "Matières principales", placeholder: "List subjects as printed on mark sheet", help: "Keep course titles faithful to original." },
        { key: "grade", en: "Marks / Percentage / CGPA / Division", hi: "अंक / प्रतिशत / सीजीपीए", ta: "மதிப்பெண் / சதவீதம் / தரநிலை", es: "Calificaciones / Promedio", fr: "Notes / Moyenne", placeholder: "e.g., 8.6 / 10 CGPA (First Class)", help: "Include grading scale for equivalency checks." },
        { key: "completion", en: "Passing / Completion Date", hi: "उत्तीर्ण होने की तिथि", ta: "தேர்ச்சி பெற்ற தேதி", es: "Fecha de Graduación", fr: "Date d'obtention", placeholder: "e.g., May 2025", help: "Month and year of final result." },
        { key: "seal", en: "Seal / Verification Code / Signatures", hi: "मुहर / सत्यापन कोड", ta: "முத்திரை / சரிபார்ப்புக் குறியீடு", es: "Sello / Código de Verificación", fr: "Sceau / Code de vérification", placeholder: "e.g., QR code or Controller of Exams seal", help: "Notes authenticity marks on the original." }
      ]
    }
  },

  // Sample realistic official texts for instant testing in Translate Studio
  samples: {
    simplify: `NOTICE OF DEFICIENCY — REF: MUN/2026/08412\nPursuant to Section 14(b) of the Municipal Records Rules, the undersigned hereby notifies the applicant that the submitted application dated 02 Dec 2026 lacks satisfactory documentary evidence of current residential occupancy. You are directed to furnish a self-attested photocopy of a utility bill or registered lease agreement within 15 days, failing which the aforesaid application shall be deemed withdrawn without refund of the processing fee of ₹250.`,
    instructions: `1. Applicants must carry original identity proof and one self-attested photocopy.\n2. Photographs must be recent (within 6 months), white background, 35mm x 45mm, matte finish.\n3. Optional SMS tracking may be enabled at the counter.\n4. Submit the signed declaration form before 12:30 PM on the appointment date (latest by 30 Dec 2026).\n5. File scans must be PDF format under 2 MB. Handwritten corrections with white fluid are strictly prohibited and cause immediate rejection.\n6. Retain the acknowledgement receipt until the final certificate is delivered.`
  },

  // Plain-language rule dictionary for on-device simplification (#1, #12, #23)
  plainReplacements: [
    [/\bpursuant to\b/gi, "under"],
    [/\bhereby\b/gi, "officially"],
    [/\bthe undersigned\b/gi, "the issuing officer"],
    [/\baforesaid\b/gi, "mentioned above"],
    [/\bfurnish\b/gi, "provide"],
    [/\bdirected to\b/gi, "asked to"],
    [/\bsatisfactory documentary evidence\b/gi, "valid proof documents"],
    [/\bresidential occupancy\b/gi, "current home address"],
    [/\bfailing which\b/gi, "if you do not do this,"],
    [/\bshall be deemed\b/gi, "will be treated as"],
    [/\bcommence\b/gi, "start"],
    [/\bprior to\b/gi, "before"],
    [/\bsubsequent to\b/gi, "after"],
    [/\bin lieu of\b/gi, "instead of"],
    [/\bnotwithstanding\b/gi, "even though"],
    [/\bendeavour\b/gi, "try"],
    [/\bremit\b/gi, "pay"],
    [/\bforthwith\b/gi, "immediately"],
    [/\bnull and void\b/gi, "no longer valid"],
    [/\bstrictly prohibited\b/gi, "not allowed"]
  ],

  // Legal & civic terminology offline glossary (#12)
  glossary: [
    { term: "Affidavit", simple: "A written statement you swear is true, signed before an authorized officer or notary.", context: "Used when an official record is missing, lost, or has a spelling change.", example: "A name-change affidavit explains why one certificate uses an initial." },
    { term: "Self-Attested Copy", simple: "A photocopy you sign yourself (with date) to confirm it matches your original.", context: "Most public offices accept self-attested copies instead of notary stamps.", example: "Write 'Self-attested', sign, and add today's date in the corner of the copy." },
    { term: "Domicile / Residence Certificate", simple: "An official proof confirming how long you have lived in a specific state or district.", context: "Requested for local education quotas, jobs, or welfare schemes.", example: "Students often submit this during state college admissions." },
    { term: "Encumbrance Certificate (EC)", simple: "A property record showing whether a property has any loans, mortgages, or legal claims.", context: "Checked before buying, selling, or registering land/property.", example: "A 'Nil EC' confirms no registered loans or claims appear for that period." },
    { term: "Apostille", simple: "An international authentication stamp confirming a public document is genuine for use in member countries.", context: "Required for birth, marriage, or degree certificates used abroad.", example: "Study visa applicants may need an apostille on their degree certificate." },
    { term: "Notarization", simple: "Verification of your signature or copy by a licensed Notary Public.", context: "Needed for affidavits, powers of attorney, and certain consent letters.", example: "A notary stamps your passport consent letter for a minor child." },
    { term: "Deed / Sale Deed", simple: "The legal contract that officially transfers property ownership from seller to buyer.", context: "Registered at the local Sub-Registrar / Land Registry office.", example: "Keep the registered sale deed safely as primary proof of ownership." },
    { term: "KYC (Know Your Customer)", simple: "Standard identity and address verification required before issuing services or accounts.", context: "Seen on bank, pension, telecom, and government portal forms.", example: "Submitting government ID + address proof completes KYC." },
    { term: "Acknowledgement Receipt", simple: "The official slip or PDF with a reference number proving your application was submitted.", context: "Always keep it until your final document arrives.", example: "Enter the acknowledgement number online to check application status." },
    { term: "Jurisdiction", simple: "The geographic area or office that legally handles your request.", context: "Applying to the wrong district office can delay or cancel an application.", example: "Address certificates are issued under your local district jurisdiction." },
    { term: "Deficiency Notice", simple: "An official message saying your application is missing a document or detail.", context: "Gives you a short deadline to fix the issue before rejection.", example: "Upload a clearer scan of your address proof within 15 days." },
    { term: "Validity Period", simple: "The time window during which a document or certificate is accepted as current.", context: "Income, bank statements, and utility bills expire quickly for applications.", example: "An address bill older than 3 months may not be accepted." },
    { term: "Life Certificate (Jeevan Pramaan)", simple: "Periodic proof confirming a pensioner is alive so pension payments continue.", context: "Submitted annually via bank, portal, or digital biometric check.", example: "Senior citizens submit their life certificate each year." },
    { term: "Power of Attorney (PoA)", simple: "A legal document letting another trusted person sign or act on your behalf.", context: "Common for property or banking matters when you cannot attend in person.", example: "A parent overseas grants PoA to manage a local property sale." },
    { term: "Certified Copy", simple: "An official duplicate issued and stamped directly by the office that holds the original register.", context: "Needed when originals are lost or court/embassy proof is demanded.", example: "Request a certified birth certificate copy from the municipal registrar." },
    { term: "Gazette Notification", simple: "An official public government bulletin announcing legal changes such as a name change.", context: "Used to update passports, degrees, and bank accounts after a legal name change.", example: "Carry the Gazette page if changing your full surname permanently." },
    { term: "Stamp Duty", simple: "A government tax paid to legally register agreements such as property sales or leases.", context: "Calculated as a percentage/slab set by each state or region.", example: "Pay stamp duty online before booking your property registration slot." },
    { term: "Equivalency Certificate", simple: "An official letter confirming a foreign or older qualification equals a local degree level.", context: "Requested by universities, licensing boards, or employers.", example: "International graduates request equivalency before applying for a local license." }
  ],

  // Full Government Service Guides (#2, #3, #5, #6, #8, #9, #11, #13, #14, #16, #17, #18, #20, #22)
  guides: [
    {
      id: "passport",
      title: "Passport Application",
      category: "Identity & Travel",
      tags: ["First-time", "Renewal", "Minor", "Travel"],
      promptRef: 5,
      summary: "Step-by-step guide for applying, renewing, or replacing a passport, including verification prep.",
      requirements: [
        { group: "Identity Proof", item: "Government photo ID (National ID / Voter ID / Driver's Licence)", level: "Required", alt: "Any accepted official photo ID listed by your passport office" },
        { group: "Address Proof", item: "Recent utility bill, bank passbook, or registered rental agreement", level: "Required", alt: "Must show current address where you reside" },
        { group: "Date of Birth Proof", item: "Birth certificate or official school leaving certificate", level: "Required", alt: "Needed especially for first-time and minor applicants" },
        { group: "Supporting Certificates", item: "Existing passport (for renewal) / Parents' passports (for minors)", level: "Conditional", alt: "Police report if renewing a lost passport" },
        { group: "Forms & Photos", item: "Online application form printout + recent passport photographs (check size)", level: "Required", alt: "Some offices capture photos live at biometrics" }
      ],
      steps: [
        { title: "Check Eligibility & Type", desc: "Confirm whether you need a New Passport, Renewal, Damaged/Lost replacement, or Minor passport.", where: "Online portal" },
        { title: "Match Name & Dates Across Records", desc: "Check that your name spelling, parent names, and DOB match identically across ID, address, and birth records.", where: "At home" },
        { title: "Fill Application & Book Appointment", desc: "Complete the official online form, choose the nearest passport office, and book a verification slot.", where: "Official portal" },
        { title: "Pay Official Application Fee", desc: "Pay the prescribed fee online using approved payment modes and save the payment receipt.", where: "Online portal" },
        { title: "Attend Biometric & Document Verification", desc: "Carry all originals plus self-attested photocopies; complete photo/fingerprint capture.", where: "Passport office" },
        { title: "Track Verification & Delivery", desc: "Monitor status using your file/reference number and keep ID ready at home for postal delivery.", where: "Online / Home" }
      ],
      fees: [
        { category: "Standard Application Fee", type: "Official", note: "Varies by booklet pages (e.g., 36 vs 60) and age category" },
        { category: "Expedited / Tatkaal Service", type: "Optional", note: "Higher fee if fast-track processing is requested" },
        { category: "SMS / Postal Dispatch", type: "Official / Optional", note: "Confirm whether courier charge is included" }
      ],
      tips: ["Even a single-letter mismatch between your birth certificate and ID can put the application on hold.", "Verify exact fees on your country's official passport authority site before paying any agent."]
    },
    {
      id: "visa",
      title: "Visa Documentation",
      category: "Identity & Travel",
      tags: ["Tourist", "Student", "Work", "Family", "Travel"],
      promptRef: 6,
      summary: "Structured checklist covering identity, travel itinerary, financial proof, and purpose-of-visit records.",
      requirements: [
        { group: "Identity Proof", item: "Valid passport (typically 6+ months validity remaining & blank pages)", level: "Required", alt: "Include previous passports showing travel history if available" },
        { group: "Forms & Photos", item: "Completed visa application form + embassy-spec photos", level: "Required", alt: "Photo dimensions vary by destination country" },
        { group: "Financial Proof", item: "Recent bank statements (3–6 months), pay slips, or sponsorship letter", level: "Required", alt: "Check minimum balance & statement stamp rules" },
        { group: "Supporting Certificates", item: "Purpose proof: university offer, employer letter, or hotel/flight itinerary", level: "Required", alt: "Invitation letter for visiting family/friends" },
        { group: "Conditional Documents", item: "Travel insurance, medical certificate, police clearance, or translated civil records", level: "Conditional", alt: "Depends on destination embassy checklist" }
      ],
      steps: [
        { title: "Confirm Correct Visa Category", desc: "Select Tourist, Student, Work, or Dependent visa based on your exact purpose and length of stay.", where: "Embassy website" },
        { title: "Verify Passport & Document Validity", desc: "Ensure passport has 6+ months validity and translations/apostilles are ready if requested.", where: "At home" },
        { title: "Organize Financial & Ties Proof", desc: "Gather recent bank statements, tax returns, employment/enrollment letters, and return plans.", where: "Bank / Employer" },
        { title: "Submit Form & Book Biometrics", desc: "Complete the online form honestly and reserve a visa center or consulate slot.", where: "Visa portal" },
        { title: "Pay Visa Fee & Attend Appointment", desc: "Bring printed appointment letter, receipts, and originals organized in order.", where: "Visa center" },
        { title: "Track Passport Return", desc: "Save your tracking number and inspect the visa dates immediately upon receipt.", where: "Online" }
      ],
      fees: [
        { category: "Consular / Visa Processing Fee", type: "Official", note: "Usually non-refundable regardless of outcome" },
        { category: "Biometric / Service Center Fee", type: "Official", note: "Applies when using an authorized application center" },
        { category: "Certified Translation / Courier", type: "Optional", note: "Third-party charges if needed for non-accepted languages" }
      ],
      tips: ["Do not buy non-refundable flight tickets before checking if the embassy accepts a reservation itinerary.", "Final rules always depend on the destination embassy or consulate."]
    },
    {
      id: "community",
      title: "Community / Caste Certificate",
      category: "Civil Certificates",
      tags: ["First-time", "Student", "Family"],
      promptRef: 8,
      summary: "Eligibility overview, family lineage proof, and typical verification flow for community certificates.",
      requirements: [
        { group: "Identity Proof", item: "Applicant identity proof (ID card / Birth certificate / School ID)", level: "Required", alt: "Parent ID if applying for a minor" },
        { group: "Address Proof", item: "Current residence/ration card/utility bill under local jurisdiction", level: "Required", alt: "Matches district revenue office" },
        { group: "Supporting Certificates", item: "Parent's or sibling's existing community certificate", level: "Required", alt: "School Transfer Certificate (TC) listing community if applicable" },
        { group: "Forms & Photos", item: "Signed application form + self-declaration + passport-size photo", level: "Required", alt: "Online upload or counter form" }
      ],
      steps: [
        { title: "Confirm Local Revenue Office", desc: "Check which district, taluk, or municipal office has jurisdiction over your residence.", where: "Online portal / Office" },
        { title: "Collect Family Supporting Records", desc: "Gather parent/sibling certificate and school record showing community details.", where: "At home" },
        { title: "Submit Application & Upload Scans", desc: "File online via the citizen service portal or in person at an authorized service center.", where: "Portal / Center" },
        { title: "Field / Record Verification", desc: "Revenue officials may verify family documents and residence details.", where: "Revenue office" },
        { title: "Download Digitally Signed Certificate", desc: "Use your acknowledgement number to download and verify the signed copy.", where: "Online portal" }
      ],
      fees: [
        { category: "Statutory Processing Fee", type: "Official", note: "Modest fixed fee set by state/local revenue rules" },
        { category: "Service Center Assistance Fee", type: "Optional", note: "Applies only if filed via an authorized kiosk/e-center" }
      ],
      tips: ["Rules and accepted supporting lineage records differ by district — verify locally before applying."]
    },
    {
      id: "residence",
      title: "Residence / Domicile Certificate",
      category: "Civil Certificates",
      tags: ["First-time", "Student", "Family"],
      promptRef: 13,
      summary: "When a residence/domicile certificate is needed, eligibility overview, and proof documents.",
      requirements: [
        { group: "Identity Proof", item: "Government photo ID matching applicant name", level: "Required", alt: "Birth certificate for minors" },
        { group: "Address Proof", item: "Utility bills, property tax receipt, voter record, or lease covering required years", level: "Required", alt: "Ration card or official household record" },
        { group: "Supporting Certificates", item: "School/employment continuity record (if proving multi-year stay)", level: "Conditional", alt: "Required by some states for domicile quotas" },
        { group: "Forms & Photos", item: "Application form, passport photo & self-declaration", level: "Required", alt: "Check if witness/local officer signature is needed" }
      ],
      steps: [
        { title: "Verify Minimum Residency Period", desc: "Check how many continuous years of residence your state/district requires.", where: "Official portal" },
        { title: "Compile Proof Spanning the Required Period", desc: "Collect old and recent address bills or school records showing continuous stay.", where: "At home" },
        { title: "Submit Form & Fee", desc: "Apply online or at the local revenue/district service center and save the receipt.", where: "Portal / Office" },
        { title: "Complete Address Verification", desc: "Keep originals ready in case a local officer checks records or residence.", where: "Home / Office" },
        { title: "Collect & Save Certificate", desc: "Download or collect the signed certificate and verify your name and address spelling.", where: "Online / Office" }
      ],
      fees: [
        { category: "Application / Certificate Fee", type: "Official", note: "Small fixed statutory fee depending on state" },
        { category: "Stamp / Affidavit (if required)", type: "Conditional", note: "Only when self-declaration is not accepted alone" }
      ],
      tips: ["Common uses include student admissions, state scholarships, and local government recruitment."]
    },
    {
      id: "property",
      title: "Property Registration Documents",
      category: "Property & Legal",
      tags: ["Family", "First-time", "Senior"],
      promptRef: 11,
      summary: "Plain-language guide to sale deeds, title deeds, encumbrance certificates, and tax records.",
      requirements: [
        { group: "Supporting Certificates", item: "Draft Sale Deed / Transfer Deed signed by buyer, seller & witnesses", level: "Required", alt: "Verify exact boundaries, survey numbers & price" },
        { group: "Supporting Certificates", item: "Previous Title Deed (mother deed / chain of ownership)", level: "Required", alt: "Proves seller legally owns the property" },
        { group: "Supporting Certificates", item: "Encumbrance Certificate (EC)", level: "Required", alt: "Checks for existing loans, mortgages, or legal claims" },
        { group: "Supporting Certificates", item: "Latest property tax receipt & land/survey measurement record", level: "Required", alt: "Confirms dues are cleared and measurements match" },
        { group: "Identity Proof", item: "Photo ID, tax ID (e.g., PAN) & photos for buyer, seller, and witnesses", level: "Required", alt: "2 witnesses typically required at registration" }
      ],
      steps: [
        { title: "Verify Title Chain & Clearances", desc: "Review previous title deeds, EC, and local tax receipts before signing any final payment.", where: "At home / Lawyer" },
        { title: "Check Official Valuation & Stamp Duty", desc: "Confirm official guideline/market value, stamp duty, and registration fee slabs.", where: "Registrar portal" },
        { title: "Prepare Final Deed & Pay Duties", desc: "Draft the final deed accurately and pay stamp duty/registration fee through official channels.", where: "Online / Bank" },
        { title: "Book Sub-Registrar Appointment", desc: "Schedule a slot for buyer, seller, and witnesses to appear together.", where: "Registrar portal" },
        { title: "Complete Biometrics & Registration", desc: "Bring original deeds, payment receipts, and all party IDs for signing and scanning.", where: "Sub-Registrar office" },
        { title: "Update Land & Tax Records (Mutation)", desc: "Apply for ownership transfer on municipal property tax and utility accounts afterward.", where: "Local municipality" }
      ],
      fees: [
        { category: "Stamp Duty", type: "Official", note: "Percentage/slab set by local state law (often varies by buyer/location)" },
        { category: "Registration Fee", type: "Official", note: "Statutory fee paid to register the deed" },
        { category: "Legal Drafting / Independent Check", type: "Optional", note: "Professional fee — separate from government charges" }
      ],
      tips: ["Always confirm ownership title and local stamp duty rules with the relevant registrar or a qualified legal professional."]
    },
    {
      id: "driving",
      title: "Driving Licence Application",
      category: "Transport & Civic",
      tags: ["First-time", "Renewal", "Student"],
      promptRef: 14,
      summary: "Learner's permit, permanent driving licence, renewal, medical checks, and road test prep.",
      requirements: [
        { group: "Identity Proof", item: "Official photo ID & proof of age", level: "Required", alt: "Confirm minimum age for vehicle class" },
        { group: "Address Proof", item: "Current address proof accepted by your transport office", level: "Required", alt: "Utility bill, national ID, or rental proof" },
        { group: "Forms & Photos", item: "Application form + recent passport-size photos + signature scan", level: "Required", alt: "Self-declaration of physical fitness (or medical form)" },
        { group: "Conditional Documents", item: "Valid Learner's Licence (for permanent test) or Old Licence (for renewal)", level: "Conditional", alt: "Medical certificate often required above certain ages" }
      ],
      steps: [
        { title: "Check Age & Vehicle Class Eligibility", desc: "Select two-wheeler, car, or commercial class according to minimum age rules.", where: "Transport portal" },
        { title: "Apply for Learner's Licence", desc: "Upload ID/address proof, pay the learner fee, and complete the traffic rules knowledge test.", where: "Online / RTO" },
        { title: "Practice During Waiting Window", desc: "Keep the learner's permit valid for the required minimum practice period before the road test.", where: "Road / Driving school" },
        { title: "Book Permanent Driving Test Slot", desc: "Choose a test date and bring a roadworthy vehicle of the matching class.", where: "Transport portal" },
        { title: "Pass Practical Test & Biometrics", desc: "Complete driving track inspection and carry originals for verification.", where: "Testing ground / RTO" },
        { title: "Receive Digital & Smart Card Licence", desc: "Download the digital copy while the physical card is dispatched.", where: "Online / Mail" }
      ],
      fees: [
        { category: "Learner's Licence & Test Fee", type: "Official", note: "Fixed per vehicle class" },
        { category: "Permanent Licence & Smart Card Fee", type: "Official", note: "Paid before booking the practical road test" },
        { category: "Medical Check / Driving School", type: "Optional", note: "Separate from government licensing fees" }
      ],
      tips: ["Review traffic signs, right-of-way rules, and lane signals before your knowledge and practical tests."]
    },
    {
      id: "voter",
      title: "Voter ID Application",
      category: "Identity & Travel",
      tags: ["First-time", "Student", "Renewal"],
      promptRef: 17,
      summary: "Register as a new voter, correct personal details, or transfer your address after moving.",
      requirements: [
        { group: "Identity Proof", item: "Age proof / DOB document (Birth cert, School cert, Passport, or ID)", level: "Required", alt: "Check minimum voting age eligibility" },
        { group: "Address Proof", item: "Current residence proof in your constituency", level: "Required", alt: "Utility bill, rent agreement, bank passbook, or parent ID" },
        { group: "Forms & Photos", item: "Voter registration / correction form + recent color passport photo", level: "Required", alt: "Different form numbers apply for new vs correction/shift" }
      ],
      steps: [
        { title: "Pick the Right Request Type", desc: "Choose New Registration, Correction of Details, or Constituency Address Transfer.", where: "Electoral portal" },
        { title: "Verify Spelling Before Submitting", desc: "Double-check full name, relative's name, DOB, and exact street address.", where: "Online / Form" },
        { title: "Upload Proofs & Submit", desc: "Attach clear scans of age and address proof and save the reference tracking ID.", where: "Electoral portal" },
        { title: "Field Officer Verification", desc: "A local election officer may verify residence details at your listed address.", where: "At home" },
        { title: "Check Electoral Roll & Download Card", desc: "Confirm your name appears on the roll and download the digital voter card.", where: "Online portal" }
      ],
      fees: [
        { category: "New Voter Registration / Correction", type: "Official", note: "Usually FREE on official electoral portals" },
        { category: "Duplicate Card Replacement", type: "Conditional", note: "Check if a small fee applies in your jurisdiction" }
      ],
      tips: ["Never register at two addresses at once — use the Address Transfer/Shifting form when you move."]
    },
    {
      id: "pension",
      title: "Pension Application",
      category: "Welfare & Senior",
      tags: ["Senior", "Family", "First-time"],
      promptRef: 18,
      summary: "Clear, caregiver-friendly guidance for retirement, senior citizen, widow, or disability pensions.",
      requirements: [
        { group: "Identity Proof", item: "Photo ID + official proof of age / retirement", level: "Required", alt: "Birth cert, school record, or service exit order" },
        { group: "Address Proof", item: "Current residence / domicile proof", level: "Required", alt: "Voter card, ration card, or utility bill" },
        { group: "Supporting Certificates", item: "Bank account passbook (single or eligible joint) with account & routing/IFSC", level: "Required", alt: "Must match applicant's legal name" },
        { group: "Conditional Documents", item: "Income certificate, service record, death certificate (widow), or disability certificate", level: "Conditional", alt: "Depends on pension scheme category" },
        { group: "Forms & Photos", item: "Completed pension form + recent photographs + nominee details", level: "Required", alt: "Keep a copy of the signed nomination page" }
      ],
      steps: [
        { title: "Confirm Scheme Eligibility", desc: "Verify age, income ceiling, service years, or qualifying category for your pension type.", where: "Welfare / HR office" },
        { title: "Check Bank Account Details", desc: "Confirm the bank account is active, matches your ID name, and has KYC complete.", where: "Bank branch" },
        { title: "Gather Supporting Certificates", desc: "Prepare originals and copies; ask a family member or caregiver to review dates.", where: "At home" },
        { title: "Submit Application & Keep Receipt", desc: "File online or at the pension/welfare counter and safely store the acknowledgement number.", where: "Portal / Office" },
        { title: "Complete Verification & First Credit Check", desc: "Respond promptly if the office requests an extra proof or signature.", where: "Office / Bank" },
        { title: "Set Annual Life-Certificate Reminder", desc: "Mark your calendar for yearly renewal or digital life-certificate submission if required.", where: "Yearly reminder" }
      ],
      fees: [
        { category: "Social / Government Pension Application", type: "Official", note: "Typically FREE through official welfare offices" },
        { category: "Assistance / Photocopying", type: "Optional", note: "Keep any third-party charges separate from official forms" }
      ],
      tips: ["Write down the exact date of submission, office name, and nominee details in your Saved Vault for caregivers."]
    },
    {
      id: "marriage",
      title: "Marriage Certificate",
      category: "Civil Certificates",
      tags: ["Family", "First-time"],
      promptRef: 20,
      summary: "Registering a marriage and getting a marriage certificate: documents for both partners & witnesses.",
      requirements: [
        { group: "Identity Proof", item: "Photo ID + age proof for both partners", level: "Required", alt: "Passport, birth certificate, or national ID" },
        { group: "Address Proof", item: "Current residence proof for at least one or both partners (per local rule)", level: "Required", alt: "Confirm which registrar has jurisdiction" },
        { group: "Supporting Certificates", item: "Marriage proof (invitation card, ceremony photos, religious/venue record)", level: "Required", alt: "Divorce decree / death certificate if previously married" },
        { group: "Identity Proof", item: "Witness photo IDs & address proofs (typically 2–3 adult witnesses)", level: "Required", alt: "Witnesses must attend signing in person" },
        { group: "Forms & Photos", item: "Joint registration form + individual and couple photographs", level: "Required", alt: "Check exact photo size & background rules" }
      ],
      steps: [
        { title: "Confirm Applicable Marriage Law & Office", desc: "Check whether your marriage is registered under civil notice rules or post-ceremony registration.", where: "Registrar office" },
        { title: "Collect Both Partners' & Witness Proofs", desc: "Match names, parents' names, and DOB across all records before booking.", where: "At home" },
        { title: "Submit Joint Application & Notice", desc: "File online or in person and note any mandatory public notice/waiting period.", where: "Portal / Office" },
        { title: "Appear With Witnesses for Signing", desc: "Both partners and required witnesses sign the register with originals present.", where: "Registrar office" },
        { title: "Collect Certificate & Check Spelling", desc: "Inspect names, ceremony date, and place immediately; request corrections right away if needed.", where: "Registrar office" }
      ],
      fees: [
        { category: "Statutory Registration Fee", type: "Official", note: "Fixed fee set by state/local registrar" },
        { category: "Certified Extra Copies / Late Fee", type: "Conditional", note: "Extra charge may apply for delayed registration or extra copies" }
      ],
      tips: ["Order 2–3 certified copies at once if you expect to apply for visas, bank updates, or spouse benefits."]
    },
    {
      id: "verification",
      title: "Document Verification Prep",
      category: "Transport & Civic",
      tags: ["First-time", "Renewal", "Student", "Family", "Senior", "Travel"],
      promptRef: 16,
      summary: "Pre-appointment routine to prevent rejections, missing copies, and name/date mismatches.",
      requirements: [
        { group: "Originals to Carry", item: "Every original document listed on your appointment checklist", level: "Required", alt: "Keep them flat in a waterproof folder" },
        { group: "Photocopies / Scans", item: "1–2 self-attested photocopies of each original (front and back)", level: "Required", alt: "Digital PDFs under 2 MB if online upload" },
        { group: "Forms & Photos", item: "Printed appointment letter, application summary & extra photos", level: "Required", alt: "Write reference number lightly on back of extra photos" },
        { group: "Receipts & Confirmations", item: "Fee payment receipt & acknowledgement slip", level: "Required", alt: "Save both printed and digital copies" }
      ],
      steps: [
        { title: "Cross-Check Every Name & Date", desc: "Compare spelling, middle initials, parent names, and DOB across every document line by line.", where: "48 hrs before" },
        { title: "Verify Expiry / Validity Dates", desc: "Make sure IDs, passports, income certificates, and utility bills are still within accepted validity.", where: "48 hrs before" },
        { title: "Prepare Front-and-Back Photocopies", desc: "Copy both sides of cards/certificates and check text, stamps, and barcodes are sharp and readable.", where: "Day before" },
        { title: "Self-Attest or Notarize Only If Asked", desc: "Sign copies neatly only where required; never laminate or mark original certificates.", where: "Day before" },
        { title: "Arrange Folder in Checklist Order", desc: "Put Appointment Slip + Receipt first, followed by ID, Address, and Supporting records.", where: "Before leaving" },
        { title: "Back Up Scans Offline on Your Phone", desc: "Keep readable PDF/image backups ready in case an officer asks for an email/portal re-upload.", where: "On device" }
      ],
      fees: [
        { category: "Official Counter Verification", type: "Official", note: "Included in most application fees" },
        { category: "Notary / Certified Copy", type: "Conditional", note: "Only when explicitly demanded by the office instructions" }
      ],
      tips: ["Top 3 reasons for rejection: blurry scans, expired supporting proof, and name mismatches across records."]
    }
  ],

  // Smart Document Finder profiles (#3)
  finderGoals: [
    { id: "passport", label: "Passport", profile: "Travel / ID" },
    { id: "visa", label: "Visa", profile: "Travel" },
    { id: "driving", label: "Driving Licence", profile: "Transport" },
    { id: "voter", label: "Voter ID", profile: "Civic ID" },
    { id: "community", label: "Community Certificate", profile: "Certificate" },
    { id: "residence", label: "Residence / Domicile", profile: "Certificate" },
    { id: "property", label: "Property Registration", profile: "Property" },
    { id: "pension", label: "Pension Application", profile: "Senior / Welfare" },
    { id: "marriage", label: "Marriage Certificate", profile: "Family" },
    { id: "verification", label: "Verification Appointment", profile: "Prep" }
  ]
};
