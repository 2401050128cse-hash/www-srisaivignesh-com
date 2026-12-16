import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, Linkedin, Github, ArrowUpRight, Download, Sparkles, MessageSquareCode, FlaskConical, Workflow, Server, Rocket, ShieldCheck } from "lucide-react";
import {
  SiJenkins, SiSelenium, SiGithub, SiJira, SiApachemaven, SiPostman,
  SiSap, SiLinux, SiDocker, SiTrello,
  SiTerraform, SiKubernetes, SiAnsible, SiRedhat, SiPython,
  SiNginx, SiVmware, SiJavascript, SiApachetomcat,
} from "react-icons/si";
import { FaAws, FaBug, FaJava } from "react-icons/fa";
import type { IconType } from "react-icons";
import vigneshPhoto from "@/assets/vignesh.jpg.asset.json";
import resumePdf from "@/assets/kadiyala_resume_updated_1.pdf.asset.json";
import sapBasisCert from "@/assets/Vignesh_SAP_BASIS_certificate.pdf.asset.json";
import qspidersCert from "@/assets/Q_Spider_software_testing_certificate.pdf.asset.json";
import aorsCert from "@/assets/Vignesh_AI_ChatBots_Certificate_AORSDCN357.pdf.asset.json";
import zidioTrainingCert from "@/assets/Zidio_UIUX_training_certificate.pdf.asset.json";
import zidioCert from "@/assets/Zidio_UIUX_certificate.pdf.asset.json";
import nipunaCert from "@/assets/Nipuna_AWS_DevOps_Certificate.pdf.asset.json";

const HIGHLIGHTS: { label: string; Icon: IconType | React.ComponentType<{ className?: string }> }[] = [
  { label: "AWS", Icon: FaAws },
  { label: "Jenkins CI/CD", Icon: SiJenkins },
  { label: "Selenium", Icon: SiSelenium },
  { label: "GitHub", Icon: SiGithub },
  { label: "Jira", Icon: SiJira },
  { label: "Maven", Icon: SiApachemaven },
  { label: "Postman", Icon: SiPostman },
  { label: "SAP BASIS", Icon: SiSap },
  { label: "Linux", Icon: SiLinux },
  { label: "Docker", Icon: SiDocker },
  { label: "Trello", Icon: SiTrello },
  { label: "AI", Icon: Sparkles },
  { label: "Prompting", Icon: MessageSquareCode },
  { label: "AI Testing", Icon: FlaskConical },
  { label: "Bugzilla", Icon: FaBug },
  { label: "Terraform", Icon: SiTerraform },
  { label: "Kubernetes", Icon: SiKubernetes },
  { label: "Ansible", Icon: SiAnsible },
  { label: "RHEL", Icon: SiRedhat },
  { label: "Automation", Icon: Workflow },
  { label: "Python Scripting", Icon: SiPython },
  { label: "Nginx", Icon: SiNginx },
  { label: "VMware", Icon: SiVmware },
  { label: "Server Administration", Icon: Server },
  { label: "Deployment", Icon: Rocket },
  { label: "JavaScript", Icon: SiJavascript },
  { label: "Core Java", Icon: FaJava },
  { label: "SAP HANA", Icon: SiSap },
  { label: "SAP Security", Icon: ShieldCheck },
  { label: "Apache Tomcat", Icon: SiApachetomcat },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sri Sai Vignesh Kadiyala | DevOps, QA & AI Portfolio" },
      { name: "description", content: "Portfolio of Sri Sai Vignesh Kadiyala, featuring AWS Cloud and DevOps training, QA automation experience, and AI research." },
      { property: "og:title", content: "Sri Sai Vignesh Kadiyala | DevOps, QA & AI Portfolio" },
      { property: "og:description", content: "Explore Sri Sai Vignesh Kadiyala's AWS Cloud and DevOps training, QA automation experience, and AI research." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  ["top", "Home"],
  ["work", "Work"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
];

function Portfolio() {
  return (
    <div className="min-h-screen grain">
      {/* Top nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/70 border-b border-border">
        <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
          <a href="#top" className="font-display text-lg tracking-tight">
            SSV<span className="text-accent">.</span>Kadiyala
          </a>
          <nav className="hidden md:flex gap-8 text-sm text-muted-foreground">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="hover:text-foreground transition-colors">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="mailto:kssvignesh1999@gmail.com"
            className="text-sm inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink text-background hover:bg-accent transition-colors"
          >
            Get in touch <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="mx-auto max-w-6xl px-6 pt-20 pb-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-8">
          ◍ Vijayawada, India · Available for opportunities
        </p>
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <h1 className="md:col-span-8 font-display text-[clamp(2.75rem,9vw,7rem)] leading-[0.95] tracking-tight text-ink">
            Sri Sai Vignesh<br />
            <span className="italic font-normal text-accent">Kadiyala.</span>
          </h1>
          <div className="md:col-span-4 relative">
            <div className="aspect-[4/5] overflow-hidden rounded-sm border border-border bg-surface">
              <img
                src={vigneshPhoto.url}
                alt="Sri Sai Vignesh Kadiyala — portrait"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
        <div className="mt-16 grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7">
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed">
              QA Automation Engineer with 1+ years in Selenium WebDriver, Java, TestNG, Maven,
              Jenkins, Jira and API testing — with exposure to SAP BASIS operations and AI &
              data science. I design and execute manual and automated test cases, track defects
              and ship in agile teams, with a strong interest in test automation frameworks,
              SAP system administration and data-driven AI solutions. Driven by continuous
              learning and improving software reliability through automation and intelligent systems.
            </p>
          </div>
          <div className="md:col-span-5 md:pl-8 md:border-l border-border space-y-4 text-sm">
            <Stat k="Experience" v="1y 4m · QA Automation" />
            <Stat k="Completed" v="M.Tech AI & DS, KLU" />
            <Stat k="Stack" v="Selenium · TestNG · Python · PyTorch" />
            <Stat k="Certified" v="AWS · Aviatrix · Oracle Fusion" />
            <div className="flex flex-wrap gap-2">
              <a
                href={resumePdf.url}
                download
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-border rounded-md text-sm font-medium hover:bg-ink hover:text-background transition-colors"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="rule mx-auto max-w-6xl" />

      {/* Professional Highlights */}
      <section id="highlights" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid md:grid-cols-12 gap-8 mb-10">
          <p className="md:col-span-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground pt-2">
            ✦ — Professional Highlights
          </p>
          <h2 className="md:col-span-8 font-display text-4xl md:text-5xl text-ink">
            Tools I <span className="italic text-accent">work with</span>.
          </h2>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {HIGHLIGHTS.map(({ label, Icon }) => (
            <li
              key={label}
              className="group flex items-center gap-3 px-4 py-3 border border-border rounded-md bg-surface hover:bg-ink hover:text-background hover:border-ink transition-colors"
            >
              <Icon className="w-5 h-5 shrink-0 text-accent group-hover:text-background transition-colors" />
              <span className="text-sm font-medium truncate">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="rule mx-auto max-w-6xl" />

      {/* Work */}
      <Section id="work" eyebrow="01 — Experience" title="Work">

        <div className="space-y-12">
          <Role
            company="Gemini Consulting & Services Pvt. Ltd."
            title="Associate QA Engineer — Automation"
            period="Mar 2023 — Aug 2024"
            location="Hyderabad"
            bullets={[
              "Built and maintained Selenium WebDriver + TestNG automation suites with the Page Object Model, integrated into Jenkins CI via Maven.",
              "Executed regression, smoke, and functional cycles across QA environments; triaged and escalated critical defects to dev teams.",
              "Owned test scripts end-to-end: element locators, WebDriver methods, Java + TestNG annotations, debugging, and enhancements.",
              "Partnered with clients and BAs in weekly status reviews; delivered individual contributor tasks on time and with quality.",
            ]}
            tags={["Selenium", "TestNG", "Java", "Maven", "Jenkins", "Jira", "POM"]}
          />
          <Role
            company="Gemini Consulting & Services — Drupal Engagement"
            title="Manual Tester"
            period="Sep 2023 — Dec 2023"
            location="Hyderabad · Team of 4"
            bullets={[
              "Authored test cases, executed manual test cycles, and tracked defects in JIRA.",
              "Modified database stored procedures, functions, and triggers per evolving requirements.",
              "Customized reports and provided technical support and training to end users.",
            ]}
            tags={["Manual QA", "JIRA", "SQL", "Drupal"]}
          />
          <Role
            company="Willsys Technologies — Internship"
            title="SAP BASIS & SAP Security · Trainee"
            period="Dec 2023 — May 2024"
            location="6 months · Training + real-time project"
            bullets={[
              "Trained end-to-end on SAP system architecture, installation, configuration, client administration, transport management, monitoring and performance tuning.",
              "Hands-on with SAP Security: user management, role design, authorisation objects and system security controls.",
              "Completed real-time project practice and interview preparation for SAP support roles.",
            ]}
            tags={["SAP GUI", "STMS", "Solution Manager", "SM21", "SM50/SM51", "SM37", "SU01", "SPRO"]}
            certificate={{ url: sapBasisCert.url, label: "Download Certificate" }}
          />
          <Role
            company="AORS — Internship"
            title="AI & NLP · Build & Deploy Chatbots"
            period="Feb 2026 — Apr 2026"
            location="Remote · 3 months · Cert No. AORSDCN357"
            bullets={[
              "Built and deployed conversational AI chatbots end-to-end using Python, NLP techniques and prompt engineering.",
              "Designed intent flows, response handling and deployment pipelines for production-ready chatbot applications.",
              "Recognised for performance, dedication and successful project delivery; certificate awarded 27 May 2026.",
            ]}
            tags={["Python", "NLP", "Conversational AI", "Prompt Engineering", "Chatbots"]}
            certificate={{ url: aorsCert.url, label: "Download Certificate" }}
          />
          <Role
            company="QSpiders — Software Testing Internship"
            title="Manual + Automation Testing Trainee"
            period=""
            location="Software Testing Training"
            bullets={[
              "Learned Manual Testing, Selenium Automation Testing, Core Java, and SQL.",
              "Gained knowledge of the Software Development Life Cycle (SDLC) and Software Testing Life Cycle (STLC).",
              "Designed and executed test cases and reported defects using the Defect Life Cycle.",
              "Performed smoke, sanity, functional, regression, integration, system, and UAT testing.",
              "Automated web applications using Selenium WebDriver with Java.",
              "Worked with XPath, CSS selectors, WebDriver methods, waits, alerts, frames, windows, and dropdowns.",
              "Built automation scripts using TestNG and managed dependencies with Maven.",
              "Applied Object-Oriented Programming (OOP) concepts in Core Java.",
              "Wrote SQL queries using joins, subqueries, aggregate functions, and CRUD operations for database validation.",
              "Used Eclipse IDE, Git/GitHub (basics), and WebDriverManager for automation development.",
            ]}
            tags={["Manual Testing", "Selenium WebDriver", "Core Java", "TestNG", "Maven", "SQL", "SDLC", "STLC", "Eclipse", "Git"]}
            certificate={{ url: qspidersCert.url, label: "Download Certificate" }}
          />
          <Role
            company="Zidio Development — Internship"
            title="UI/UX Design Intern"
            location="Remote"
            period=""
            bullets={[
              "Designed wireframes, mockups, and interactive prototypes for web and mobile applications.",
              "Applied UI/UX design principles, user-centered methodologies, and usability best practices.",
              "Worked with Figma, Adobe XD, and Canva to build and iterate on interface designs.",
              "Created responsive, user-friendly interfaces with consistent design systems.",
              "Collaborated with developers and mentors throughout the design process on real-world projects.",
              "Improved problem-solving, communication, and teamwork skills.",
            ]}
            tags={["Figma", "Adobe XD", "Canva", "Wireframing", "Prototyping", "Responsive Design", "Design Systems"]}
            certificates={[
              { url: zidioCert.url, label: "Download Certificate" },
              { url: zidioTrainingCert.url, label: "Download Training Certificate" },
            ]}
          />
          <Role
            company="Nipuna Technology Pvt. Ltd."
            title="AWS Cloud & DevOps"
            location="DevOps Training"
            period="July 2026 — Nov 2026"
            bullets={[
              "AWS Cloud: EC2, S3, VPC, IAM, EBS, Load Balancer, Auto Scaling, and CloudWatch.",
              "Jenkins: Installation, Jobs, Pipelines, CI/CD, Maven Integration, and Automated Builds.",
              "Terraform: Infrastructure as Code (IaC), AWS Resource Provisioning, EC2, S3, Security Groups, and EBS.",
              "Ansible: Installation, Inventory, Playbooks, Modules, Roles, and Configuration Management.",
              "GitHub: Repositories, Git Commands, Branching, Merging, Version Control, and Jenkins Integration.",
              "Docker: Images, Containers, Dockerfiles, Docker Hub, Volumes, Networks, and Docker Compose.",
              "Apache Tomcat: Installation, Configuration, Server Management, and WAR File Deployment.",
              "Kubernetes: Clusters, Nodes, Pods, Deployments, Services, Scaling, and Container Orchestration.",
              "CI/CD Pipeline: Automated Build, Testing, Deployment, Infrastructure Provisioning, and Application Monitoring.",
            ]}
            tags={["AWS", "Jenkins", "Terraform", "Ansible", "GitHub", "Docker", "Apache Tomcat", "Kubernetes", "CI/CD", "CloudWatch", "VPC", "IAM"]}
            certificate={{ url: nipunaCert.url, label: "Download Certificate" }}
          />
        </div>
      </Section>

      <div className="rule mx-auto max-w-6xl" />

      {/* Projects */}
      <Section id="projects" eyebrow="02 — Selected Projects" title="Research">
        <div className="space-y-16">
          <article className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">2024 — Thesis</p>
              <p className="mt-2 text-sm text-muted-foreground">PyTorch · H-VT · Cross-Modal Attention · OpenCV · MONAI · Grad-CAM</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="font-display text-3xl md:text-4xl leading-tight text-ink">
                Advanced fracture diagnosis using a Hierarchical Vision Transformer
                with Cross-Modal Attention.
              </h3>
              <p className="mt-5 text-foreground/80 leading-relaxed">
                An H-VT classification system fusing X-ray, CT and MRI inputs through
                CNN + transformer architectures and cross-modal attention. Layered
                uncertainty quantification and explainable AI — attention maps,
                feature attribution and interactive probing — to earn clinical trust.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4">
                <Metric value="96.1%" label="Multi-modal accuracy" />
                <Metric value="92.3%" label="Single-modality accuracy" />
                <Metric value="−93%" label="Diagnostic time" />
              </div>
              <p className="mt-6 text-sm text-muted-foreground">
                Validated on 54,900 images across a multi-center dataset. Deployed
                via cloud + edge with Docker and Flask APIs; 93% of outputs rated
                clinically actionable by specialists.
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Python", "PyTorch", "H-VT", "Cross-Modal Attention", "OpenCV", "MONAI", "Grad-CAM"].map((t) => (
                  <span key={t} className="font-mono text-[11px] px-2 py-1 border border-border rounded-full text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
          </article>

          <article className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">2025 — Research</p>
              <p className="mt-2 text-sm text-muted-foreground">PyTorch · Hugging Face · Librosa · OpenCV · SHAP</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="font-display text-3xl md:text-4xl leading-tight text-ink">
                Multimodal emotion recognition with explainable AI across text,
                audio and live video — <span className="italic">Telugu, Hindi &amp; English</span>.
              </h3>
              <p className="mt-5 text-foreground/80 leading-relaxed">
                A multilingual pipeline that extracts text features via Hugging Face
                transformers, audio features via Librosa and facial cues via OpenCV,
                then fuses them through multimodal techniques and trains DL models
                to predict emotion. SHAP and LIME surface per-modality contributions
                so each prediction is auditable, not a black box.
              </p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Python", "PyTorch", "Transformers", "Librosa", "OpenCV", "SHAP", "LIME", "Multimodal Fusion"].map((t) => (
                  <span key={t} className="font-mono text-[11px] px-2 py-1 border border-border rounded-full text-muted-foreground">{t}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </Section>

      <div className="rule mx-auto max-w-6xl" />

      {/* Skills */}
      <Section id="skills" eyebrow="03 — Toolkit" title="Skills">
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          <SkillBlock label="Programming Languages" items={["Java", "Python", "DSA (Basics)", "SAP BASIS"]} />
          <SkillBlock label="QA & Automation" items={["Selenium WebDriver", "TestNG", "JUnit", "POM", "Maven", "Jenkins", "Postman", "API Testing"]} />
          <SkillBlock label="Data & ML" items={["NumPy", "Pandas", "PyTorch", "Vision Transformers"]} />
          <SkillBlock label="Databases" items={["MySQL", "MongoDB", "SAP HANA 2.0", "MS SQL"]} />
          <SkillBlock label="ERP / Platforms" items={["S/4 HANA 1909", "ECC 6.0", "NetWeaver 7.5", "BW", "CRM", "SOLMAN", "SAP GUI 740/760"]} />
          <SkillBlock label="Certifications" items={[
            "AWS Certified Cloud Practitioner",
            "AWS Well-Architected Proficient",
            "Aviatrix ACE Associate",
            "Oracle Fusion Cloud ERP",
            "Jenkins CI/CD — Great Learning",
            "Scrum Fundamentals (SFC)",
          ]} />
          <SkillBlock label="Soft Skills" items={["Teamwork", "Problem Solving", "Time Management", "Adaptability"]} />
          <SkillBlock label="Interests" items={["Badminton", "Technology", "Travelling"]} />
          <SkillBlock label="Languages" items={["English", "Telugu", "Hindi"]} />
        </div>
      </Section>

      <div className="rule mx-auto max-w-6xl" />

      {/* Education */}
      <Section id="education" eyebrow="04 — Academics" title="Education">
        <div className="space-y-8">
          <EduRow
            degree="M.Tech in AI & Data Science"
            school="KLU University, Vaddeswaram"
            period="2024 — 2026"
          />
          <EduRow
            degree="B.Tech in Mechanical Engineering"
            school="VLITS · JNTUK, Guntur"
            period="2017 — 2021"
          />
          <EduRow
            degree="Senior Secondary"
            school="Vignan Junior College, Guntur"
            period="2015 — 2017"
          />
        </div>
      </Section>

      <div className="rule mx-auto max-w-6xl" />

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">05 — Contact</p>
        <h2 className="mt-4 font-display text-5xl md:text-7xl leading-[0.95] text-ink">
          Let's <span className="italic text-accent">build</span><br />something reliable.
        </h2>
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <ContactCard icon={<Mail className="w-4 h-4" />} label="Email" value="kssvignesh1999@gmail.com" href="mailto:kssvignesh1999@gmail.com" />
          <ContactCard icon={<Phone className="w-4 h-4" />} label="Phone (IN)" value="+91 63029 12083" href="tel:+916302912083" />
          <ContactCard icon={<Phone className="w-4 h-4" />} label="Phone (QA)" value="+974 7175 6426" href="tel:+97471756426" />
          <ContactCard icon={<Linkedin className="w-4 h-4" />} label="LinkedIn" value="sri-sai-vignesh-kadiyala" href="https://linkedin.com/in/sri-sai-vignesh-kadiyala-1b0633191" />
          <ContactCard icon={<Github className="w-4 h-4" />} label="GitHub" value="VigneshKadiyala9999" href="https://github.com/VigneshKadiyala9999" />
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
          <span>© {new Date().getFullYear()} Sri Sai Vignesh Kadiyala</span>
          <span>Crafted with care · Vijayawada → World</span>
        </div>
      </footer>
    </div>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid md:grid-cols-12 gap-8 mb-14">
        <p className="md:col-span-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground pt-2">{eyebrow}</p>
        <h2 className="md:col-span-8 font-display text-5xl md:text-6xl text-ink">{title}</h2>
      </div>
      <div className="md:pl-[33.333%]">{children}</div>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-3">
      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{k}</span>
      <span className="text-right text-foreground">{v}</span>
    </div>
  );
}

function Role({ company, title, period, location, bullets, tags, certificate, certificates }: {
  company: string; title: string; period: string; location: string; bullets: string[]; tags: string[];
  certificate?: { url: string; label: string };
  certificates?: { url: string; label: string }[];
}) {
  const certs = certificates ?? (certificate ? [certificate] : []);
  return (
    <article className="group">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
        <h3 className="font-display text-2xl md:text-3xl text-ink">{company}</h3>
        <span className="font-mono text-xs text-muted-foreground">{period}</span>
      </div>
      <p className="text-sm text-muted-foreground mb-5">{title} · {location}</p>
      <ul className="space-y-2.5 text-foreground/85">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-3">
            <span className="font-mono text-xs text-accent pt-1.5">{String(i + 1).padStart(2, "0")}</span>
            <span className="leading-relaxed">{b}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span key={t} className="font-mono text-[11px] px-2 py-1 border border-border rounded-full text-muted-foreground">{t}</span>
        ))}
      </div>
      {certs.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {certs.map((c) => (
            <a
              key={c.url}
              href={c.url}
              download
              className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-ink hover:text-background transition-colors"
            >
              <Download className="w-4 h-4" /> {c.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-t border-border pt-3">
      <div className="font-display text-3xl md:text-4xl text-accent">{value}</div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function SkillBlock({ label, items, stacked = false }: { label: string; items: string[]; stacked?: boolean }) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{label}</p>
      {stacked ? (
        <ul className="space-y-1.5 text-foreground/90">
          {items.map((it) => (
            <li key={it} className="text-base">{it}</li>
          ))}
        </ul>
      ) : (
        <p className="text-base text-foreground/90 leading-relaxed">
          {items.join(", ")}
        </p>
      )}
    </div>
  );
}

function EduRow({ degree, school, period, score }: { degree: string; school: string; period: string; score?: string }) {
  return (
    <div className="grid md:grid-cols-12 gap-4 items-baseline border-b border-border pb-6">
      <p className="md:col-span-2 font-mono text-xs text-muted-foreground">{period}</p>
      <div className="md:col-span-7">
        <h3 className="font-display text-xl text-ink">{degree}</h3>
        <p className="text-sm text-muted-foreground mt-1">{school}</p>
      </div>
      {score && <p className="md:col-span-3 md:text-right font-mono text-sm text-accent">{score}</p>}
    </div>
  );
}

function ContactCard({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group block p-6 border border-border rounded-md bg-surface hover:bg-ink hover:text-background transition-colors"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider opacity-70">
          {icon} {label}
        </div>
        <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
      </div>
      <p className="mt-3 font-display text-xl">{value}</p>
    </a>
  );
}
