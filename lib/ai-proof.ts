/**
 * Content for the /ai-proof-jobs guide ("AI proof jobs", "jobs AI can't
 * replace"). `jobSlug` links to the matching /jobs page where one exists.
 */

export interface AiProofJob {
  name: string;
  why: string;
  aiChanges: string;
  pathIn: string;
  jobSlug?: string;
}

export interface AiProofGroup {
  id: string;
  heading: string;
  intro: string;
  jobs: AiProofJob[];
}

export const AI_PROOF_GROUPS: AiProofGroup[] = [
  {
    id: "skilled-trades",
    heading: "Skilled trades",
    intro:
      "Trades work happens in cramped, messy, one-of-a-kind spaces: inside walls, under sinks, on rooftops. Software can't reach in there, and robots are still nowhere near handling that variety.",
    jobs: [
      {
        name: "Electricians",
        jobSlug: "electricians",
        why: "Every building is wired differently. The job means tracing faults through old wiring, working around live circuits and making safety calls that a licensed person has to sign off on.",
        aiChanges: "Faster load calculations, estimates and code lookups, plus smart diagnostic tools that point to where a fault probably is.",
        pathIn: "Apprenticeship (usually 4–5 years) and a state license.",
      },
      {
        name: "Plumbers",
        why: "Emergency calls, decades-old pipes and tight crawl spaces make each job different. Customers want someone they can trust in their home.",
        aiChanges: "Scheduling, quoting and leak-detection sensors that flag problems early. Someone still has to fix them.",
        pathIn: "Apprenticeship and a state or local license.",
      },
      {
        name: "HVAC technicians",
        why: "Diagnosing and repairing heating and cooling systems takes hands-on work in attics, basements and rooftops, often in bad weather.",
        aiChanges: "Smart thermostats and connected equipment report faults remotely, which creates more service calls, not fewer.",
        pathIn: "Trade school or apprenticeship; EPA Section 608 certification to handle refrigerants.",
      },
      {
        name: "Field and repair welders",
        why: "Robots already handle repetitive welds on factory lines, but pipeline, structural and repair welding happens on site, in awkward positions, on one-off jobs.",
        aiChanges: "Factory welding keeps automating, so the safest welding work is in the field and in specialized repair.",
        pathIn: "Trade school or on-the-job training, plus welding certifications.",
      },
      {
        name: "Automotive and diesel technicians",
        why: "Computers can read fault codes, but someone has to take the vehicle apart, find the real cause and repair it.",
        aiChanges: "Better diagnostic software and more electric vehicles change which skills are in demand, not whether a technician is needed.",
        pathIn: "Post-secondary program or on-the-job training; ASE certification helps.",
      },
    ],
  },
  {
    id: "healthcare",
    heading: "Hands-on healthcare",
    intro:
      "AI is getting good at reading scans and drafting notes. It can't lift a patient, calm a frightened family or take legal responsibility for treatment.",
    jobs: [
      {
        name: "Registered nurses",
        jobSlug: "nurses",
        why: "Nursing is physical care, constant judgment and human reassurance, around the clock. Patients and families want a person at the bedside.",
        aiChanges: "Less charting and paperwork, and early-warning alerts from patient monitors.",
        pathIn: "Nursing degree (ADN or BSN) and passing the NCLEX-RN licensing exam.",
      },
      {
        name: "Doctors and surgeons",
        jobSlug: "doctors",
        why: "Diagnosis support from AI is improving fast, but examining patients, making the final call and carrying legal responsibility stay with the physician. Surgical robots are controlled by surgeons.",
        aiChanges: "AI-assisted diagnosis, imaging analysis and automated notes will reshape the routine parts of the job.",
        pathIn: "Medical school, residency and a state medical license.",
      },
      {
        name: "Physical and occupational therapists",
        why: "Treatment is hands-on, and much of the job is motivating people through slow, frustrating recovery.",
        aiChanges: "Motion-tracking apps and AI-generated exercise plans support therapy between sessions.",
        pathIn: "Graduate degree (DPT for physical therapists, master's or doctorate for OTs) and a state license.",
      },
      {
        name: "Paramedics and EMTs",
        why: "Emergency scenes are chaotic and unpredictable. Treating and moving patients takes physical skill and fast judgment.",
        aiChanges: "Better dispatch routing and decision-support tools on the way to hospital.",
        pathIn: "EMT training, then a paramedic program and certification.",
      },
      {
        name: "Home health and personal care aides",
        why: "Helping people bathe, dress, eat and move safely at home is physical, personal work built on trust. An ageing population keeps demand high.",
        aiChanges: "Scheduling apps and remote monitoring, but the care itself stays human.",
        pathIn: "Short training programs; certification requirements vary by state.",
      },
      {
        name: "Mental health counselors and therapists",
        why: "Therapy works through the relationship. Clients in crisis need a trained, accountable person, and licensing rules require one.",
        aiChanges: "AI chat tools may handle check-ins and self-help between sessions, which can widen access to care.",
        pathIn: "Master's degree, supervised clinical hours and a state license.",
      },
      {
        name: "Dental hygienists",
        why: "The work is precise, hands-on and done inside a patient's mouth. Patients expect a person.",
        aiChanges: "AI reading of dental X-rays and automated records.",
        pathIn: "Associate degree in dental hygiene and a state license.",
      },
      {
        name: "Speech-language pathologists",
        why: "Assessing and treating speech, language and swallowing problems takes close, in-person work tailored to each client, from toddlers to stroke patients.",
        aiChanges: "Practice apps and speech-analysis tools extend therapy between sessions.",
        pathIn: "Master's degree, clinical fellowship and a state license.",
      },
    ],
  },
  {
    id: "people",
    heading: "Teaching and working with people",
    intro:
      "When the job is to motivate, protect or develop people, the human relationship is what's being paid for.",
    jobs: [
      {
        name: "Teachers (especially early years and K–12)",
        jobSlug: "teachers",
        why: "AI can explain a topic, but it can't run a classroom, notice a struggling child or keep thirty teenagers engaged.",
        aiChanges: "Lesson planning, grading and personalized practice get much faster.",
        pathIn: "Bachelor's degree and state teaching certification.",
      },
      {
        name: "Social workers",
        why: "Home visits, crisis decisions and protecting vulnerable people require judgment, legal authority and trust.",
        aiChanges: "Case notes and paperwork, which take up a large part of the job today.",
        pathIn: "Bachelor's or master's in social work; clinical roles need a license.",
      },
      {
        name: "Childcare workers",
        why: "Caring for young children is physical, unpredictable and built on trust. Parents want people, not machines.",
        aiChanges: "Parent communication and admin apps.",
        pathIn: "Varies by state; often a high school diploma plus a credential such as the CDA.",
      },
      {
        name: "Fitness trainers and coaches",
        why: "Clients pay for in-person accountability, motivation and form correction.",
        aiChanges: "AI-generated workout plans handle the programming, so trainers who sell coaching and community do best.",
        pathIn: "Certification from a recognized fitness organization.",
      },
    ],
  },
  {
    id: "safety-and-services",
    heading: "Public safety and personal services",
    intro:
      "These jobs combine physical work, live judgment and face-to-face service, all things AI and robots still struggle with.",
    jobs: [
      {
        name: "Firefighters",
        why: "Every fire and rescue is different and dangerous. The work is physical, and the decisions are made in seconds.",
        aiChanges: "Drones, sensors and better incident data for planning.",
        pathIn: "Fire academy training, and often EMT certification.",
      },
      {
        name: "Veterinarians",
        why: "Animals can't describe their symptoms. Examining, treating and operating on them is hands-on work, and owners want a trusted person.",
        aiChanges: "AI help with reading lab results and imaging.",
        pathIn: "Doctor of Veterinary Medicine degree and a state license.",
      },
      {
        name: "Chefs and head cooks",
        why: "Running a kitchen means creativity, taste, physical speed and leading a team under pressure.",
        aiChanges: "Ordering, inventory and menu costing; some fast-food tasks are being automated.",
        pathIn: "Culinary school or working up through kitchens.",
      },
      {
        name: "Hairstylists and cosmetologists",
        why: "Precise, hands-on personal service, and clients come back for the relationship.",
        aiChanges: "Booking, marketing and virtual try-on tools.",
        pathIn: "Cosmetology program and a state license.",
      },
      {
        name: "Construction managers",
        why: "Coordinating crews, inspectors and suppliers on a live job site means solving problems on the spot.",
        aiChanges: "Scheduling, cost estimating and progress tracking from site photos and drones.",
        pathIn: "Construction experience, often with a degree in construction management.",
      },
    ],
  },
];

export const AI_PROOF_TRAITS = [
  {
    title: "Physical work in unpredictable places",
    desc: "Robots are good at repeating the same movement in a factory. They're poor at crawling into a different attic every day. This is why so many skilled trades are safe.",
  },
  {
    title: "Care, trust and empathy at the core",
    desc: "When the value of the job is a human relationship, such as nursing, therapy or teaching young children, people keep choosing people.",
  },
  {
    title: "Accountability and licensing",
    desc: "Someone has to sign off and be legally responsible. Licensed professions keep a person in charge even when AI does much of the analysis.",
  },
  {
    title: "Real-time judgment in messy situations",
    desc: "Emergencies, live job sites and classrooms change minute by minute. AI is weakest where the situation is new and the stakes are high.",
  },
  {
    title: "Work that has to happen in person",
    desc: "If the job can be done from a laptop, it can be automated or outsourced more easily. Local, in-person work is much harder to replace.",
  },
];

export function aiProofJobCount(): number {
  return AI_PROOF_GROUPS.reduce((n, g) => n + g.jobs.length, 0);
}
