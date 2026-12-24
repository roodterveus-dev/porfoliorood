import { usePortfolioData } from "../context/PortfolioDataContext";
import { useLanguage } from "../context/LanguageContext";
import SectionHeader from "./ui/SectionHeader";
import ProjectCard from "./ProjectCard";

export default function Work() {
  const { projects } = usePortfolioData();
  const { t } = useLanguage();

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-site">
        <SectionHeader
          id="work-title"
          index="01"
          label={t.nav.work}
          title={t.headings.work}
          intro={t.headings.workIntro}
        />
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
