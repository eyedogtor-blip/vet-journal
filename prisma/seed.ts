import { PrismaClient, ArticleType, UserRole, ManuscriptStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // ============================================================
  // USERS (Editorial Board + Sample Authors)
  // ============================================================

  const password = await bcrypt.hash("password123", 10);

  const editorInChief = await prisma.user.upsert({
    where: { email: "eic@journalname.org" },
    update: {},
    create: {
      email: "eic@journalname.org",
      name: "Dr. Sarah Mitchell",
      password,
      role: UserRole.EDITOR_IN_CHIEF,
      institution: "Cornell University College of Veterinary Medicine",
      expertise: ["Internal Medicine", "Immune-Mediated Diseases", "Clinical Trials"],
      bio: "Board-certified internist with over 20 years of experience in academic veterinary medicine. Research focuses on immune-mediated diseases and clinical trial methodology.",
      orcid: "0000-0001-0001-0001",
    },
  });

  const assocEditor1 = await prisma.user.upsert({
    where: { email: "ae1@journalname.org" },
    update: {},
    create: {
      email: "ae1@journalname.org",
      name: "Dr. James Thornton",
      password,
      role: UserRole.ASSOCIATE_EDITOR,
      institution: "University of Pennsylvania School of Veterinary Medicine",
      expertise: ["Soft Tissue Surgery", "Surgical Oncology", "Minimally Invasive Surgery"],
      bio: "Specializes in minimally invasive surgery and surgical oncology. Published extensively on laparoscopic and thoracoscopic techniques in small animals.",
      orcid: "0000-0001-0002-0001",
    },
  });

  const assocEditor2 = await prisma.user.upsert({
    where: { email: "ae2@journalname.org" },
    update: {},
    create: {
      email: "ae2@journalname.org",
      name: "Dr. Elena Vasquez-Ruiz",
      password,
      role: UserRole.ASSOCIATE_EDITOR,
      institution: "Royal Veterinary College, University of London",
      expertise: ["Neurology", "Epilepsy", "Neuroimaging"],
      bio: "European-certified veterinary neurologist with research interests in epilepsy, neurodegenerative diseases, and advanced neuroimaging techniques in companion animals.",
      orcid: "0000-0001-0003-0001",
    },
  });

  const assocEditor3 = await prisma.user.upsert({
    where: { email: "ae3@journalname.org" },
    update: {},
    create: {
      email: "ae3@journalname.org",
      name: "Dr. Michael Chen",
      password,
      role: UserRole.ASSOCIATE_EDITOR,
      institution: "UC Davis School of Veterinary Medicine",
      expertise: ["Ophthalmology", "Corneal Disease", "Microsurgery"],
      bio: "Board-certified ophthalmologist specializing in corneal diseases and microsurgical techniques. Active in clinical research on novel therapies for ocular surface disease.",
      orcid: "0000-0001-0004-0001",
    },
  });

  const sectionEditor1 = await prisma.user.upsert({
    where: { email: "se1@journalname.org" },
    update: {},
    create: {
      email: "se1@journalname.org",
      name: "Dr. Aisha Okonkwo",
      password,
      role: UserRole.SECTION_EDITOR,
      institution: "University of Georgia College of Veterinary Medicine",
      expertise: ["Emergency Medicine", "Critical Care", "Sepsis", "Point-of-Care Diagnostics"],
      bio: "Leads clinical research in veterinary emergency medicine, with focus on sepsis, trauma, and point-of-care diagnostics.",
      orcid: "0000-0001-0005-0001",
    },
  });

  const sectionEditor2 = await prisma.user.upsert({
    where: { email: "se2@journalname.org" },
    update: {},
    create: {
      email: "se2@journalname.org",
      name: "Dr. Henrik Lindberg",
      password,
      role: UserRole.SECTION_EDITOR,
      institution: "Swedish University of Agricultural Sciences",
      expertise: ["Dermatology", "Allergic Disease", "Immunotherapy"],
      bio: "Researches allergic skin disease in companion animals, with expertise in immunotherapy and emerging biological therapies.",
      orcid: "0000-0001-0006-0001",
    },
  });

  const statAdvisor = await prisma.user.upsert({
    where: { email: "stats@journalname.org" },
    update: {},
    create: {
      email: "stats@journalname.org",
      name: "Dr. Priya Ramachandran",
      password,
      role: UserRole.REVIEWER,
      institution: "Harvard T.H. Chan School of Public Health",
      expertise: ["Biostatistics", "Clinical Trial Design", "Meta-Analysis", "Epidemiology"],
      bio: "Biostatistician with extensive experience in veterinary clinical trial design, meta-analysis, and statistical methodology review for peer-reviewed journals.",
      orcid: "0000-0001-0007-0001",
    },
  });

  const aiAdvisor = await prisma.user.upsert({
    where: { email: "ai-ethics@journalname.org" },
    update: {},
    create: {
      email: "ai-ethics@journalname.org",
      name: "Dr. David Park",
      password,
      role: UserRole.REVIEWER,
      institution: "Stanford University",
      expertise: ["AI Ethics", "Science Policy", "Algorithmic Transparency"],
      bio: "Expert in the ethical deployment of AI in scientific research and publishing. Advises on responsible AI integration, algorithmic transparency, and bias mitigation.",
      orcid: "0000-0001-0008-0001",
    },
  });

  // Editorial Board Members
  const boardMembers = [
    { userId: editorInChief.id, role: "Editor-in-Chief", specialty: "Internal Medicine", displayOrder: 1 },
    { userId: assocEditor1.id, role: "Associate Editor", specialty: "Surgery", displayOrder: 2 },
    { userId: assocEditor2.id, role: "Associate Editor", specialty: "Neurology", displayOrder: 3 },
    { userId: assocEditor3.id, role: "Associate Editor", specialty: "Ophthalmology", displayOrder: 4 },
    { userId: sectionEditor1.id, role: "Section Editor", specialty: "Emergency & Critical Care", displayOrder: 5 },
    { userId: sectionEditor2.id, role: "Section Editor", specialty: "Dermatology", displayOrder: 6 },
    { userId: statAdvisor.id, role: "Statistical Advisor", specialty: "Biostatistics", displayOrder: 7 },
    { userId: aiAdvisor.id, role: "AI Ethics Advisor", specialty: "AI Ethics", displayOrder: 8 },
  ];

  for (const member of boardMembers) {
    await prisma.editorialBoardMember.upsert({
      where: { userId: member.userId },
      update: {},
      create: member,
    });
  }

  // Sample authors
  const author1 = await prisma.user.upsert({
    where: { email: "knakamura@example.edu" },
    update: {},
    create: {
      email: "knakamura@example.edu",
      name: "Dr. Kenji Nakamura",
      password,
      role: UserRole.AUTHOR,
      institution: "North Carolina State University CVM",
      expertise: ["Cardiology", "Diagnostic Imaging", "Machine Learning"],
      orcid: "0000-0002-0001-0001",
    },
  });

  // ============================================================
  // SAMPLE MANUSCRIPTS & PUBLISHED ARTICLES
  // ============================================================

  const articlesData = [
    {
      title: "Machine Learning\u2013Assisted Detection of Feline Hypertrophic Cardiomyopathy from Standard Thoracic Radiographs",
      slug: "ml-feline-hcm-detection",
      abstract: "Objective: To evaluate the diagnostic accuracy of a convolutional neural network (CNN) for detecting radiographic features of hypertrophic cardiomyopathy (HCM) in cats from standard thoracic radiographs.\n\nAnimals: 8,400 feline thoracic radiographs from 14 referral centers (4,200 confirmed HCM, 4,200 controls).\n\nProcedures: A DenseNet-121 architecture was trained on 6,720 radiographs, validated on 840, and tested on 840. Performance was compared against interpretation by 12 general practitioners and 4 board-certified cardiologists.\n\nResults: The CNN achieved 94.3% sensitivity (95% CI: 92.1-96.0%) and 91.7% specificity (95% CI: 89.2-93.8%) for HCM detection. This significantly exceeded general practitioner performance (sensitivity 72.1%, specificity 78.4%; P < 0.001) and approached board-certified cardiologist performance (sensitivity 96.8%, specificity 94.2%; P = 0.12).\n\nConclusions and Clinical Relevance: A CNN-based screening tool can detect radiographic features of feline HCM with high accuracy, potentially enabling earlier detection in primary care settings where specialist echocardiography is not immediately available.",
      body: "## Introduction\n\nHypertrophic cardiomyopathy (HCM) is the most common cardiac disease in domestic cats, with an estimated prevalence of 15-30% in the general feline population. Early detection is critical for management and prognosis, yet diagnosis typically requires echocardiography by a trained specialist. Thoracic radiography is more widely available but has historically shown limited sensitivity for HCM detection by general practitioners.\n\nRecent advances in deep learning have demonstrated promising results in human cardiac imaging. This study evaluated whether a convolutional neural network could improve HCM screening accuracy from standard feline thoracic radiographs.\n\n## Materials and Methods\n\nA retrospective multicenter study was conducted using thoracic radiographs collected from 14 veterinary referral centers across North America between 2018 and 2024. The DenseNet-121 architecture was selected based on preliminary experiments comparing five CNN architectures.\n\n## Results\n\nThe final CNN model demonstrated robust performance across all test metrics. Sensitivity was 94.3% and specificity was 91.7%, with an area under the receiver operating characteristic curve of 0.967.\n\n## Discussion\n\nThese results suggest that AI-assisted radiographic screening could serve as a valuable triage tool for feline HCM, particularly in practices without immediate access to specialist echocardiography. The model's performance approached that of board-certified cardiologists, though it should be emphasized that the CNN is intended to assist, not replace, clinical judgment.",
      keywords: ["feline", "hypertrophic cardiomyopathy", "machine learning", "convolutional neural network", "thoracic radiography", "diagnostic imaging"],
      specialty: "Cardiology",
      articleType: ArticleType.ORIGINAL_RESEARCH,
      authors: [
        { name: "Kenji Nakamura", institution: "North Carolina State University CVM", isCorresponding: true },
        { name: "Diana R. Blackwell", institution: "University of Florida CVM" },
        { name: "Maria Espinoza-Vega", institution: "Texas A&M CVM" },
        { name: "Thomas L. Johannsen", institution: "Colorado State University CVM" },
      ],
      publishedAt: new Date("2026-03-08"),
      views: 1247,
      downloads: 389,
      citationCount: 3,
    },
    {
      title: "Antimicrobial Stewardship in Veterinary Surgery: A Systematic Review of Perioperative Prophylaxis Protocols Across Species",
      slug: "antimicrobial-stewardship-surgery",
      abstract: "Objective: To systematically review and synthesize evidence on perioperative antimicrobial prophylaxis protocols across veterinary surgical populations.\n\nProcedures: A systematic search of PubMed, CAB Abstracts, and Web of Science identified 62 studies meeting inclusion criteria, published between 2005 and 2025, covering canine (n=34), equine (n=18), and bovine (n=10) surgical populations.\n\nResults: Significant protocol heterogeneity was identified across all species. Cefazolin was the most commonly used prophylactic agent in small animal surgery (68% of studies), while penicillin-based protocols predominated in equine (56%) and food animal (70%) surgery. Duration of prophylaxis varied from single preoperative dose to 7 days postoperatively. Only 23% of studies reported surgical site infection rates as a primary outcome.\n\nConclusions: Current perioperative antimicrobial prophylaxis practices in veterinary surgery are highly heterogeneous, with limited high-quality evidence supporting specific protocols. Standardized reporting frameworks and multicenter randomized trials are urgently needed to establish evidence-based guidelines.",
      body: "## Introduction\n\nAntimicrobial resistance represents one of the most pressing challenges in both human and veterinary medicine. Perioperative antimicrobial prophylaxis is among the most common indications for antimicrobial use in veterinary surgery, yet practice patterns vary widely.\n\n## Materials and Methods\n\nThis systematic review was conducted in accordance with PRISMA 2020 guidelines. Two independent reviewers screened 1,847 titles and abstracts, with 62 studies ultimately meeting inclusion criteria.\n\n## Results\n\nThe 62 included studies encompassed a total of 28,419 surgical procedures across three species groups. Protocol heterogeneity was the most striking finding across all parameters evaluated.\n\n## Discussion\n\nOur findings reveal a substantial evidence gap in veterinary perioperative antimicrobial prophylaxis. The heterogeneity of current protocols suggests that clinical decision-making is often based on tradition or personal preference rather than robust evidence.",
      keywords: ["antimicrobial stewardship", "perioperative prophylaxis", "surgical site infection", "systematic review", "antimicrobial resistance"],
      specialty: "Surgery",
      articleType: ArticleType.REVIEW,
      authors: [
        { name: "Folasade O. Oduya", institution: "University of Pennsylvania SVM", isCorresponding: true },
        { name: "Stefan Reinhardt", institution: "University of Zurich Vetsuisse Faculty" },
        { name: "Mei Zhao", institution: "China Agricultural University" },
        { name: "Arjun N. Patel", institution: "University of Sydney Veterinary School" },
        { name: "Ji-Soo Kim", institution: "Seoul National University CVM" },
      ],
      publishedAt: new Date("2026-03-05"),
      views: 892,
      downloads: 312,
      citationCount: 1,
    },
    {
      title: "Successful Management of Bilateral Phacoemulsification in a Red-Tailed Hawk (Buteo jamaicensis) with Post-Traumatic Cataracts",
      slug: "phacoemulsification-red-tailed-hawk",
      abstract: "A 4-year-old female red-tailed hawk (Buteo jamaicensis) presented with bilateral mature cataracts secondary to head trauma sustained in a vehicular collision. Bilateral phacoemulsification was performed in two staged procedures 4 weeks apart using a modified technique adapted for the avian lens. Postoperative management included topical anti-inflammatory therapy and systemic analgesia. At 18-month follow-up, the hawk demonstrated functional vision bilaterally as assessed by maze navigation testing and was successfully returned to a wildlife education program. This case demonstrates the feasibility of bilateral phacoemulsification in raptors and provides a detailed surgical protocol for avian cataract surgery.",
      body: "## Introduction\n\nCataracts are a recognized cause of vision loss in raptors, yet surgical management remains uncommonly reported in the avian ophthalmology literature. Phacoemulsification has become the standard of care for cataract extraction in dogs and cats, but adaptation of this technique to avian patients presents unique anatomical and physiological challenges.\n\n## Case Presentation\n\nA 4-year-old female red-tailed hawk was referred to our ophthalmology service with a 6-week history of bilateral vision loss following vehicular trauma.\n\n## Surgical Technique\n\nA modified phacoemulsification technique was employed, accounting for the unique anatomy of the avian lens and anterior segment.\n\n## Outcome\n\nAt 18 months postoperatively, the hawk demonstrated functional vision as assessed by standardized maze navigation testing.",
      keywords: ["phacoemulsification", "cataract surgery", "raptor", "red-tailed hawk", "avian ophthalmology", "Buteo jamaicensis"],
      specialty: "Ophthalmology",
      articleType: ArticleType.CASE_REPORT,
      authors: [
        { name: "Patricia A. Welch", institution: "University of Wisconsin-Madison SVM", isCorresponding: true },
        { name: "Natalia R. Torres-Garcia", institution: "University of Wisconsin-Madison SVM" },
        { name: "Babajide O. Adeyemi", institution: "Purdue University CVM" },
      ],
      publishedAt: new Date("2026-02-28"),
      views: 654,
      downloads: 187,
      citationCount: 0,
    },
    {
      title: "Validation of a Point-of-Care Competency Assessment Framework for Veterinary Nursing: The ASCEND Model",
      slug: "ascend-competency-framework",
      abstract: "Objective: To validate the Assessment of Skills, Clinical knowledge, and Experiential Nursing Development (ASCEND) competency framework for veterinary nursing across multiple hospital settings.\n\nProcedures: A prospective multi-site validation study was conducted across 28 veterinary hospitals in the United States and United Kingdom. A total of 412 veterinary nurses/technicians were assessed using the ASCEND framework by 86 trained evaluators over a 12-month period.\n\nResults: Inter-rater reliability was excellent (weighted Cohen's \u03BA = 0.84, 95% CI: 0.81-0.87). ASCEND scores demonstrated significant positive correlation with patient safety event rates (r = -0.62, P < 0.001) and client satisfaction scores (r = 0.47, P < 0.01). Factor analysis confirmed the five-domain structure of the framework.\n\nConclusions and Clinical Relevance: The ASCEND model provides a valid and reliable tool for assessing veterinary nursing competency with meaningful correlation to clinical outcomes.",
      body: "## Introduction\n\nCompetency assessment in veterinary nursing has historically relied on subjective evaluation or simple skills checklists. The need for a validated, standardized assessment framework has been recognized as the profession expands its scope of practice.\n\n## Materials and Methods\n\nThe ASCEND framework assesses competency across five domains: technical skills, clinical reasoning, communication, professional conduct, and emergency response. This study aimed to validate this framework across diverse practice settings.\n\n## Results\n\nInter-rater reliability analysis demonstrated excellent agreement between evaluators across all five domains.\n\n## Discussion\n\nThe ASCEND model addresses a critical gap in veterinary nursing education and professional development by providing a psychometrically validated assessment tool that correlates with meaningful clinical outcomes.",
      keywords: ["veterinary nursing", "competency assessment", "validation", "clinical outcomes", "inter-rater reliability", "ASCEND"],
      specialty: "Education",
      articleType: ArticleType.TECHNICAL_NOTE,
      authors: [
        { name: "Catherine L. Barrett", institution: "The Ohio State University CVM", isCorresponding: true },
        { name: "Mark H. Kowalski", institution: "University of Bristol Veterinary School" },
        { name: "Nneka E. Okonkwo", institution: "Tuskegee University CVM" },
        { name: "Rajesh J. Singh", institution: "Massey University IVABS" },
      ],
      publishedAt: new Date("2026-02-22"),
      views: 523,
      downloads: 198,
      citationCount: 2,
    },
    {
      title: "Comparative Efficacy of Novel Monoclonal Antibody Therapy Versus Oclacitinib for Canine Atopic Dermatitis: A Multicenter Randomized Controlled Trial",
      slug: "monoclonal-antibody-canine-atopic-dermatitis",
      abstract: "Objective: To compare the efficacy and safety of a novel anti-IL-31 monoclonal antibody (mAb-X) with oclacitinib for the treatment of canine atopic dermatitis.\n\nAnimals: 342 client-owned dogs with naturally occurring atopic dermatitis from 18 referral dermatology practices.\n\nProcedures: Double-blind, active-controlled randomized trial. Dogs were randomized 1:1 to receive either monthly subcutaneous mAb-X (n=171) or twice-daily oral oclacitinib (n=171) for 16 weeks. Primary endpoint was \u226550% reduction in CADESI-4 score at week 16.\n\nResults: The primary endpoint was achieved by 78.4% of dogs in the mAb-X group versus 71.3% in the oclacitinib group (difference 7.1%, 95% CI: -1.8 to 16.0%; P = 0.12 for superiority). mAb-X demonstrated significantly fewer adverse events (12.3% vs 24.0%; P = 0.006), particularly gastrointestinal effects.\n\nConclusions: mAb-X showed comparable efficacy to oclacitinib with a superior safety profile in dogs with atopic dermatitis, supporting its use as a well-tolerated alternative for long-term management.",
      body: "## Introduction\n\nCanine atopic dermatitis (CAD) is one of the most common dermatological conditions in dogs, affecting an estimated 10-15% of the canine population. While oclacitinib has been a mainstay of treatment, the need for alternative therapeutic approaches with potentially improved safety profiles remains.\n\n## Materials and Methods\n\nThis double-blind, active-controlled, multicenter randomized trial enrolled 342 dogs from 18 referral dermatology practices across North America and Europe.\n\n## Results\n\nBoth treatment groups demonstrated substantial improvement from baseline. The primary efficacy endpoint of 50% or greater reduction in CADESI-4 score was achieved in 78.4% and 71.3% of dogs in the mAb-X and oclacitinib groups, respectively.\n\n## Discussion\n\nThis trial demonstrates that mAb-X provides comparable efficacy to oclacitinib for canine atopic dermatitis with a meaningfully improved safety profile.",
      keywords: ["canine atopic dermatitis", "monoclonal antibody", "oclacitinib", "randomized controlled trial", "immunotherapy", "IL-31"],
      specialty: "Dermatology",
      articleType: ArticleType.ORIGINAL_RESEARCH,
      authors: [
        { name: "Rosa Martinez-Chen", institution: "University of Minnesota CVM", isCorresponding: true },
        { name: "Adaeze E. Okafor", institution: "Royal Veterinary College" },
        { name: "Hanna Lindstr\u00f6m", institution: "Swedish University of Agricultural Sciences" },
        { name: "Thomas K. Weber", institution: "Ludwig-Maximilians-Universit\u00e4t M\u00fcnchen" },
        { name: "Yuki Tanaka", institution: "University of Tokyo Graduate School of Agricultural and Life Sciences" },
      ],
      publishedAt: new Date("2026-03-10"),
      views: 2134,
      downloads: 567,
      citationCount: 5,
    },
    {
      title: "Pharmacokinetics of Extended-Release Buprenorphine in Domestic Rabbits (Oryctolagus cuniculus) Following Subcutaneous Administration",
      slug: "buprenorphine-pharmacokinetics-rabbits",
      abstract: "Objective: To characterize the pharmacokinetics of a sustained-release buprenorphine formulation in domestic rabbits following subcutaneous administration.\n\nAnimals: 24 healthy adult New Zealand White rabbits (12 male, 12 female).\n\nProcedures: Single subcutaneous dose of sustained-release buprenorphine at 0.12 mg/kg. Serial plasma samples collected at 14 timepoints over 120 hours. Buprenorphine and norbuprenorphine concentrations quantified by LC-MS/MS.\n\nResults: Peak plasma concentration (Cmax) of 4.8 \u00b1 1.2 ng/mL was achieved at 8.2 \u00b1 2.1 hours (Tmax). Plasma concentrations remained above the estimated therapeutic threshold (1.0 ng/mL) for 72.4 \u00b1 8.6 hours. Terminal half-life was 18.3 \u00b1 3.7 hours. No significant sex-based differences in pharmacokinetic parameters were observed.\n\nConclusions: Sustained-release buprenorphine at 0.12 mg/kg SC provides therapeutic plasma concentrations for approximately 72 hours in rabbits, supporting a 3-day dosing interval for perioperative analgesia.",
      body: "## Introduction\n\nPain management in rabbits is complicated by their prey species behavior, which often masks signs of pain, and by the limited pharmacokinetic data available for many analgesic agents in this species.\n\n## Materials and Methods\n\nTwenty-four healthy adult New Zealand White rabbits were enrolled in this pharmacokinetic study following IACUC approval.\n\n## Results\n\nBuprenorphine was detectable in plasma by 30 minutes post-injection in all rabbits. The pharmacokinetic profile demonstrated sustained drug release with therapeutic concentrations maintained for approximately 72 hours.\n\n## Discussion\n\nThese results provide the first comprehensive pharmacokinetic characterization of a sustained-release buprenorphine formulation in domestic rabbits and support a practical 72-hour dosing interval.",
      keywords: ["buprenorphine", "pharmacokinetics", "rabbit", "analgesia", "sustained-release", "LC-MS/MS"],
      specialty: "Anesthesiology",
      articleType: ArticleType.ORIGINAL_RESEARCH,
      authors: [
        { name: "Lauren M. Fitzgerald", institution: "University of Tennessee CVM", isCorresponding: true },
        { name: "Carlos J. Delgado", institution: "University of California Davis SVM" },
        { name: "Ayumi Watanabe", institution: "Nihon University College of Bioresource Sciences" },
      ],
      publishedAt: new Date("2026-02-15"),
      views: 431,
      downloads: 156,
      citationCount: 1,
    },
    {
      title: "Epidemiological Analysis of Leptospirosis in Urban Dog Populations: A Five-Year Retrospective Study Across Three Metropolitan Areas",
      slug: "leptospirosis-urban-dogs-epidemiology",
      abstract: "Objective: To characterize the epidemiology of leptospirosis in urban dog populations and identify risk factors associated with seroprevalence and clinical disease.\n\nAnimals: 12,847 dogs tested for Leptospira spp. across three metropolitan areas (New York, Chicago, Houston) from 2020 to 2025.\n\nProcedures: Retrospective analysis of microscopic agglutination test (MAT) results, signalment data, geographic location, vaccination status, and clinical outcomes. Multivariable logistic regression was used to identify risk factors.\n\nResults: Overall seroprevalence was 8.4% (1,079/12,847). Seroprevalence increased significantly over the study period (5.2% in 2020 to 12.1% in 2025; P < 0.001). L. interrogans serovar Copenhageni was the most commonly identified serovar (34%), followed by Grippotyphosa (28%). Risk factors for seropositivity included access to urban water sources (OR 3.2, 95% CI: 2.4-4.3), incomplete vaccination (OR 2.8, 95% CI: 2.1-3.7), and body weight over 25 kg (OR 1.9, 95% CI: 1.4-2.5).\n\nConclusions: Leptospirosis seroprevalence in urban dogs is increasing, with changing serovar distribution suggesting shifting wildlife reservoir dynamics in metropolitan environments.",
      body: "## Introduction\n\nLeptospirosis is a re-emerging zoonotic disease of global importance. Historically considered a rural or tropical disease, recent evidence suggests increasing incidence in urban companion animal populations.\n\n## Materials and Methods\n\nThis retrospective multicenter study analyzed MAT results from three large urban veterinary hospital systems.\n\n## Results\n\nThe study population comprised 12,847 dogs that underwent Leptospira testing during the five-year study period. A statistically significant upward trend in seroprevalence was observed.\n\n## Discussion\n\nOur findings confirm that leptospirosis is an emerging concern in urban dog populations and highlight the need for updated vaccination protocols and client education regarding urban exposure risks.",
      keywords: ["leptospirosis", "epidemiology", "urban", "canine", "seroprevalence", "zoonosis", "MAT"],
      specialty: "Internal Medicine",
      articleType: ArticleType.ORIGINAL_RESEARCH,
      authors: [
        { name: "Roberto A. Mendez", institution: "Animal Medical Center, New York", isCorresponding: true },
        { name: "Sarah J. Washington", institution: "University of Illinois CVM" },
        { name: "Deepak Sharma", institution: "Texas A&M CVM" },
        { name: "Emily K. Lawson", institution: "Cornell University CVM" },
      ],
      publishedAt: new Date("2026-02-08"),
      views: 789,
      downloads: 234,
      citationCount: 4,
    },
    {
      title: "Three-Dimensional Printed Patient-Specific Surgical Guides for Tibial Plateau Leveling Osteotomy: A Cadaveric Accuracy Study",
      slug: "3d-printed-surgical-guides-tplo",
      abstract: "Objective: To evaluate the accuracy of 3D-printed patient-specific surgical guides for tibial plateau leveling osteotomy (TPLO) compared with conventional freehand technique.\n\nAnimals: 20 cadaveric canine stifles (10 per group).\n\nProcedures: CT scans were obtained and patient-specific 3D-printed guides were designed using custom surgical planning software. Ten stifles underwent TPLO with patient-specific guides, and 10 underwent conventional freehand TPLO performed by a board-certified surgeon. Postoperative CT scans were compared with preoperative surgical plans.\n\nResults: Mean deviation from planned tibial plateau angle was significantly lower in the guided group (1.2\u00b0 \u00b1 0.8\u00b0) compared with the freehand group (3.4\u00b0 \u00b1 1.9\u00b0; P < 0.001). Osteotomy position deviation was 0.9 \u00b1 0.4 mm (guided) versus 2.7 \u00b1 1.3 mm (freehand; P < 0.001).\n\nConclusions: 3D-printed patient-specific guides significantly improve the accuracy of TPLO in a cadaveric model, warranting clinical evaluation.",
      body: "## Introduction\n\nTibial plateau leveling osteotomy (TPLO) is one of the most commonly performed orthopedic procedures in dogs. Accurate osteotomy positioning and rotation are critical for achieving the target tibial plateau angle.\n\n## Materials and Methods\n\nTwenty cadaveric canine hindlimbs were obtained from dogs euthanized for reasons unrelated to this study. CT scans were performed and used for surgical planning.\n\n## Results\n\nAll 20 procedures were completed successfully. The 3D-printed guides fit the tibial surface accurately in all cases.\n\n## Discussion\n\nThese cadaveric results demonstrate that patient-specific surgical guides can significantly improve the precision of TPLO, potentially reducing complications associated with inaccurate osteotomy positioning.",
      keywords: ["TPLO", "3D printing", "surgical guide", "orthopedic surgery", "canine", "tibial plateau leveling osteotomy"],
      specialty: "Surgery",
      articleType: ArticleType.ORIGINAL_RESEARCH,
      authors: [
        { name: "Alexandra K. Petrov", institution: "Colorado State University CVM", isCorresponding: true },
        { name: "Daniel W. Foster", institution: "University of Zurich Vetsuisse Faculty" },
        { name: "Ingrid M. Haugen", institution: "Norwegian University of Life Sciences" },
      ],
      publishedAt: new Date("2026-01-30"),
      views: 1102,
      downloads: 445,
      citationCount: 2,
    },
  ];

  for (const articleData of articlesData) {
    // Create manuscript
    const manuscript = await prisma.manuscript.upsert({
      where: {
        id: `ms-${articleData.slug}`,
      },
      update: {},
      create: {
        id: `ms-${articleData.slug}`,
        title: articleData.title,
        abstract: articleData.abstract,
        keywords: articleData.keywords,
        articleType: articleData.articleType,
        specialty: articleData.specialty,
        status: ManuscriptStatus.PUBLISHED,
        submittedAt: new Date(articleData.publishedAt.getTime() - 60 * 24 * 60 * 60 * 1000),
        correspondingAuthorId: author1.id,
        editorId: editorInChief.id,
      },
    });

    // Create published article
    await prisma.article.upsert({
      where: { slug: articleData.slug },
      update: {},
      create: {
        manuscriptId: manuscript.id,
        slug: articleData.slug,
        title: articleData.title,
        authors: articleData.authors,
        abstract: articleData.abstract,
        body: articleData.body,
        keywords: articleData.keywords,
        specialty: articleData.specialty,
        articleType: articleData.articleType,
        doi: `10.XXXXX/jn.2026.${articleData.slug}`,
        publishedAt: articleData.publishedAt,
        views: articleData.views,
        downloads: articleData.downloads,
        citationCount: articleData.citationCount,
      },
    });
  }

  console.log("Seed completed successfully!");
  console.log(`  - ${boardMembers.length} editorial board members created`);
  console.log(`  - ${articlesData.length} sample articles created`);
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
