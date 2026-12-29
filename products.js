// ============================================================
// EDIT THIS LIST — your product catalogue
// ============================================================
const products = [
  {
    name: "Digital EA",
    tagline: "CAPS curriculum tracking for teachers",
    description:
      "A web app for South African teachers to track CAPS curriculum progress and term plans.",
    features: [
      "Lesson plans with daily and weekly teaching content",
      "Custom lesson plan templates",
      "Lesson tracking and \"Mark as Taught\""
    ],
    featuresFull: [
      "Lesson plans with daily and weekly teaching content",
      "Custom lesson plan templates",
      "Lesson tracking and \"Mark as Taught\"",
      "School calendar, term tracker and curriculum coverage",
      "Assessments, examinations, projects and memorandums",
      "Document uploads (Word, text, spreadsheets, typed PDFs) and photos kept as notes",
      "Printing and PDF export",
      "Normal English level",
      "Data stored on the device",
      "Batch lesson generation for several weeks or a term",
      "Simple English and In-Depth levels",
      "Text reading (OCR) from photos and scanned PDFs",
      "Learner Notes Generator",
      "Notes Summarizer",
      "Lesson Helper with built-in guidance (not live AI)",
      "Cloud synchronisation"
    ],
    price: "120 days free, then paid licence",
    version: "1.0",
    buttonText: "Open App",
    buttonLink: "https://caps-teacher-app.vercel.app/",
    icon: "📚",
    colour: "#2563eb",
    poster: "poster-digital-ea.png"
  },
  {
    name: "DFG Analytics",
    tagline: "School marks & results analysis",
    description:
      "A desktop programme to analyse school marks and results quickly and easily.",
    features: [
      "Import from SA-SAMS: learners, subjects, classes, marks, attendance and promotion history",
      "Dashboard with grade, class, subject and learner performance",
      "Term-by-term and multi-year trends"
    ],
    featuresFull: [
      "Import from SA-SAMS: learners, subjects, classes, marks, attendance and promotion history",
      "Dashboard with grade, class, subject and learner performance",
      "Term-by-term and multi-year trends",
      "At-risk learners and intervention tracking",
      "Teacher analysis and school evaluation by grade and subject",
      "What-if analysis, predictive risk and class forecasts",
      "Learner reports, PDF exports and Excel exports",
      "Offline use, safety backups and database health checks"
    ],
    price: "6 months trial, then annual licence",
    version: "1.0",
    buttonText: "Download Free",
    buttonLink: "https://github.com/dfgpty-Mfekzin/dfg-capital/releases/download/v1.0/DFG-Analytics.exe",
    icon: "📊",
    colour: "#059669",
    poster: "poster-analytics.png"
  },
  {
    name: "DFG Simple Timetable",
    tagline: "Simple school timetable maker",
    description:
      "A lightweight desktop programme for building simple school timetables.",
    features: [
      "School name, type (primary, high or combined) and school year",
      "Fixed Monday to Friday week",
      "Set the number of periods per day, with start and end times for each"
    ],
    featuresFull: [
      "School name, type (primary, high or combined) and school year",
      "Fixed Monday to Friday week",
      "Set the number of periods per day, with start and end times for each",
      "Enter teacher surname, subject, class and hours per week",
      "Add, remove and save rows",
      "Checks for incomplete rows and invalid hours",
      "Generates automatically using the bundled FET engine",
      "Warns if a FET run fails or lessons can't all be placed",
      "Shows the resulting teacher and class timetables inside the app, saved as HTML files",
      "Works offline and saves data on the computer",
      "Startup splash screen and About page with your contact details"
    ],
    price: "Free 2-year licence",
    version: "1.0",
    buttonText: "Download Free",
    buttonLink: "https://github.com/dfgpty-Mfekzin/dfg-capital/releases/download/v1.0/DFG-Simple-Timetable.exe",
    icon: "🕒",
    colour: "#0891b2",
    poster: "poster-simple-timetable.png"
  },
  {
    name: "DFG Timetabler",
    tagline: "Full school timetabler",
    description:
      "A full-featured desktop timetabler for complete school scheduling needs.",
    features: [
      "Import from SA-SAMS, with the database opened read-only",
      "Primary, high or combined school setup, with grade and subject locks",
      "Bell times, including registration, break, lunch and assembly"
    ],
    featuresFull: [
      "Import from SA-SAMS, with the database opened read-only",
      "Primary, high or combined school setup, with grade and subject locks",
      "Bell times, including registration, break, lunch and assembly",
      "Rooms, custom subjects and manual teacher-to-class matching",
      "Grade 10–12 choice blocks",
      "Automatic generation, including double periods",
      "Teacher availability and restrictions",
      "Master timetable and manual lesson moves",
      "January-only retraining using the latest results, saved as a draft first",
      "CAPS hours check and clash check",
      "Teacher load (CSV export) and hours summary",
      "Room finder and room clashes",
      "APS check for Grades 10–12",
      "Teacher performance and \"AI Class Composer\" tabs",
      "PDF and printable output",
      "Suggested substitute teachers and weekly relief",
      "Printable cover sheets and copyable WhatsApp messages",
      "Late-reporting log"
    ],
    price: "6 months trial, then annual licence",
    version: "1.0",
    buttonText: "Download Free",
    buttonLink: "https://github.com/dfgpty-Mfekzin/dfg-capital/releases/download/v1.0/DFG-Timetabler.exe",
    icon: "📅",
    colour: "#7c3aed",
    poster: "poster-timetabler.png"
  }
];