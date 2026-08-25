export const site = {
  name: "English Cult",
  trainer: "Ram Mohan Varanasi",
  phone: "[PHONE_NUMBER]",
  whatsapp: "[WHATSAPP_NUMBER]",
  email: "[EMAIL_ADDRESS]",
  location: "[LOCATION]",
  hours: "[WORKING_HOURS]",
  booking: "[CONSULTATION_BOOKING_URL]",
  social: { instagram: "[INSTAGRAM_URL]", linkedin: "[LINKEDIN_URL]", youtube: "[YOUTUBE_URL]" },
};

export const nav = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Programs", "/programs"],
  ["College Training", "/college-training"], ["Success Stories", "/success-stories"],
  ["Resources", "/resources"], ["Contact", "/contact"],
] as const;

export const stats = [
  ["20+", "Years of experience"], ["Thousands", "Students trained"], ["500+", "SOPs written & reviewed"],
  ["7.5+", "Average IELTS score"], ["Colleges", "Group training programs"],
] as const;

export const services = [
  { slug: "ielts", title: "IELTS Training", icon: "Languages", intro: "Structured preparation across all four skills, built around your current band and target.", points: ["Listening, reading, writing and speaking", "Mock tests and writing-task correction", "Speaking practice and band strategies", "Beginner to advanced batches", "One-to-one and group coaching"] },
  { slug: "gre", title: "GRE Verbal & Writing", icon: "BookOpen", intro: "A focused plan for sharper verbal reasoning, reading and analytical writing.", points: ["Verbal reasoning and vocabulary", "Reading comprehension", "Analytical writing and essay review", "Study planning and practice tests", "Individual performance feedback"] },
  { slug: "sop", title: "SOP Writing & Review", icon: "FilePenLine", intro: "Ethical, truthful application narratives shaped around your real academic and professional journey.", points: ["Complete writing or review", "University and program customization", "Story development and positioning", "Grammar and structure correction", "Master’s, MBA, PhD and specialized programs"] },
  { slug: "communication", title: "English Communication", icon: "MessagesSquare", intro: "Practical coaching for clearer speech, stronger language and professional confidence.", points: ["Spoken English and grammar", "Vocabulary and pronunciation", "Fluency and confidence", "Workplace English and email writing", "Presentation skills"] },
  { slug: "soft-skills", title: "Soft-Skills Training", icon: "Sparkles", intro: "Human skills that make academic learning visible in teams, interviews and the workplace.", points: ["Leadership and teamwork", "Time management and problem-solving", "Adaptability and emotional intelligence", "Professional etiquette and networking", "Workplace readiness"] },
  { slug: "interviews", title: "Interview Preparation", icon: "BriefcaseBusiness", intro: "Rehearse high-stakes conversations with thoughtful feedback and practical refinement.", points: ["Admission, visa and job interviews", "HR and mock interviews", "Feedback sessions", "Self-introduction development", "Common-question preparation"] },
  { slug: "academic-writing", title: "Academic Writing & Thesis", icon: "GraduationCap", intro: "Guidance that strengthens structure, language and presentation while preserving your authorship.", points: ["Thesis structure and topic clarity", "Literature-review support", "Academic language and readability", "Presentation and viva preparation", "Ethical guidance"] },
  { slug: "college", title: "College Group Coaching", icon: "School", intro: "Customized communication and placement-readiness programs for student cohorts and faculty.", points: ["Campus communication programs", "Placement and soft-skills boot camps", "IELTS and GRE workshops", "Group discussion and presentations", "Online and on-campus delivery"] },
] as const;

export const programs = [
  ["IELTS Foundation Program", "Learners building core English and test familiarity", "[DURATION]", "Online / Classroom", "Stronger fundamentals and a clear band pathway", "[SESSIONS_INCLUDED]", "Diagnostic + progress mocks"],
  ["IELTS Intensive Program", "Test-takers seeking focused band improvement", "[DURATION]", "Online / Classroom", "Test strategy, timed practice and precise feedback", "[SESSIONS_INCLUDED]", "Weekly mock tests"],
  ["GRE Verbal & Writing Program", "Graduate-school applicants", "[DURATION]", "Online / Hybrid", "Stronger verbal reasoning and analytical writing", "[SESSIONS_INCLUDED]", "Section tests + essays"],
  ["SOP Premium Support", "Master’s, MBA, PhD and specialized applicants", "[DURATION]", "One-to-one online", "A truthful, distinctive and polished application story", "[SESSIONS_INCLUDED]", "Draft review milestones"],
  ["Spoken English Program", "Students and adults seeking confidence", "[DURATION]", "Online / Classroom", "Clearer speech, fluency and practical vocabulary", "[SESSIONS_INCLUDED]", "Speaking assessment"],
  ["Professional Communication Program", "Fresh graduates and working professionals", "[DURATION]", "Online / Corporate", "Confident workplace writing, speaking and presenting", "[SESSIONS_INCLUDED]", "Role-play assessment"],
  ["College Placement Readiness Program", "Final-year college cohorts", "[DURATION]", "On campus / Online", "Interview, GD and campus-to-corporate readiness", "[SESSIONS_INCLUDED]", "Pre/post skill report"],
  ["Academic Writing & Thesis Support", "Postgraduate and research students", "[DURATION]", "One-to-one online", "Clearer structure, academic language and viva readiness", "[SESSIONS_INCLUDED]", "Draft-based review"],
  ["Interview Excellence Program", "Admission, visa and job candidates", "[DURATION]", "One-to-one online", "Clear, credible and confident interview responses", "[SESSIONS_INCLUDED]", "Recorded mock feedback"],
] as const;

export const faqs = [
  ["Do you provide online and offline classes?", "Yes. Delivery options can include online, offline and hybrid formats, subject to location and batch availability."],
  ["Are one-to-one sessions available?", "Yes. One-to-one coaching is available for selected programs and can be tailored to your assessment and goals."],
  ["How long does IELTS preparation take?", "The right duration depends on your starting level, target band and weekly study time. A diagnostic assessment helps us recommend a realistic plan."],
  ["Can you write or review my SOP?", "Yes. Support ranges from structured story development to complete review and editing. Every SOP must be based on accurate information you provide."],
  ["Do you provide GRE verbal-only coaching?", "Yes. Focused verbal reasoning, vocabulary, reading comprehension and analytical-writing support can be arranged."],
  ["Can colleges request customized training?", "Yes. Programs can be tailored to student level, cohort size, placement calendar and institutional outcomes."],
  ["Do you offer mock interviews?", "Yes. Admission, visa, HR and job mock interviews include practice, specific feedback and response refinement."],
  ["Is thesis-writing support available?", "Yes. Guidance supports structure, language, literature review, presentation and viva preparation without misrepresenting authorship."],
  ["How are students assessed?", "Programs may include a diagnostic, observation, assignments, mock tests and a closing progress review."],
  ["Can working professionals join communication classes?", "Yes. Professional communication programs can focus on workplace speaking, email, meetings and presentations."],
  ["Are weekend batches available?", "Weekend availability is listed as [BATCH_AVAILABILITY]. Please contact us for the current schedule."],
  ["Do you guarantee an IELTS score or admission?", "No. Results depend on attendance, effort, preparation, background and performance. We provide expert guidance and honest feedback, but no score, admission, visa or job outcome can be guaranteed."],
] as const;
