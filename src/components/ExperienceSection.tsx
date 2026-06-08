import FadeIn from './FadeIn';

const EXPERIENCE = [
  {
    role: 'Associate Software Engineer – Full Stack Developer',
    company: 'Bytes and Binaries, Pudukkottai',
    period: 'July 2024 – Present',
    bullets: [
      'Engineered a full-stack Job Planner web application for interior & exterior services using Java, Spring Boot, React.js, and Material UI.',
      'Designed and integrated 15+ RESTful APIs for job creation, project tracking, design customization, and role-based workflows.',
      'Built complete project lifecycle modules covering product selection, material pricing, installation scheduling, and delivery.',
      'Developed accounts and payment modules including cost estimation, billing, and status tracking, reducing manual processing overhead.',
      'Optimized MySQL database schemas with complex joins and indexed queries, improving data retrieval performance.',
      'Created dynamic PDF documents and email templates using Thymeleaf for quotations, invoices, and automated notifications.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'B.S. Abdur Rahman Crescent Institute of Science & Technology, Chennai',
    period: 'Oct 2022 – May 2024',
    details: 'CGPA: 7.95 / 10',
  },
  {
    degree: 'Bachelor of Science in Computer Science (B.Sc. CS)',
    institution: 'St. Xavier\'s College, Palayamkottai',
    period: 'Jun 2019 – Jun 2022',
    details: 'CGPA: 7.31 / 10',
  },
];

const CERTIFICATIONS = [
  {
    title: 'Java Full Stack Development',
    issuer: 'Greens Technology, Tambaram',
    period: 'Nov 2024 – May 2025',
  },
  {
    title: 'Java & Python Training Program',
    issuer: 'Spoken Tutorial, IIT Bombay',
    period: 'Completed',
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="journey"
      className="relative z-10 w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 sm:py-28 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          My Journey
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left column: Experience (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <FadeIn delay={0.1} y={20}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D7E2EA]/40 mb-6">
              Work Experience
            </h3>
          </FadeIn>

          <div className="flex flex-col gap-10">
            {EXPERIENCE.map((exp, idx) => (
              <FadeIn key={exp.company} delay={0.15 + idx * 0.1} y={30} className="relative pl-8 border-l border-[#D7E2EA]/10">
                {/* Timeline node dot */}
                <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-[#D7E2EA]" />

                <div className="flex flex-col gap-2 mb-5">
                  <span className="text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                    {exp.period}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-[#D7E2EA]">
                    {exp.role}
                  </h4>
                  <h5 className="text-base font-medium text-[#D7E2EA]/90">
                    {exp.company}
                  </h5>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {exp.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="text-base sm:text-lg text-[#D7E2EA]/85 font-light leading-relaxed relative pl-5 before:content-['•'] before:absolute before:left-0 before:text-[#D7E2EA]/50"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Right column: Education & Certifications (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-12">
          {/* Education Sub-section */}
          <div className="flex flex-col gap-8">
            <FadeIn delay={0.2} y={20}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D7E2EA]/40 mb-6">
                Education
              </h3>
            </FadeIn>

            <div className="flex flex-col gap-8">
              {EDUCATION.map((edu, idx) => (
                <FadeIn key={edu.degree} delay={0.25 + idx * 0.1} y={30} className="relative pl-8 border-l border-[#D7E2EA]/10">
                  <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-[#D7E2EA]/60" />

                  <div className="flex flex-col gap-2">
                    <span className="text-sm sm:text-base uppercase tracking-widest text-[#D7E2EA]/70 font-light">
                      {edu.period}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-bold text-[#D7E2EA]">
                      {edu.degree}
                    </h4>
                    <p className="text-base sm:text-lg text-[#D7E2EA]/85 font-medium">
                      {edu.institution}
                    </p>
                    <p className="text-sm sm:text-base uppercase tracking-wider text-[#D7E2EA]/60 font-semibold mt-0.5">
                      {edu.details}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Certifications Sub-section */}
          <div className="flex flex-col gap-8">
            <FadeIn delay={0.35} y={20}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D7E2EA]/40 mb-6">
                Certifications
              </h3>
            </FadeIn>

            <div className="flex flex-col gap-6">
              {CERTIFICATIONS.map((cert, idx) => (
                <FadeIn key={cert.title} delay={0.4 + idx * 0.1} y={30} className="flex flex-col gap-1.5">
                  <h4 className="text-xl sm:text-2xl font-bold text-[#D7E2EA]">
                    {cert.title}
                  </h4>
                  <div className="flex items-center gap-2 text-base sm:text-lg uppercase tracking-wider text-[#D7E2EA]/70 font-light">
                    <span>{cert.issuer}</span>
                    <span>•</span>
                    <span>{cert.period}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
