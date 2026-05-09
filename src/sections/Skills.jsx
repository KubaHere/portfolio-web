import { SiPython, SiJavascript, SiReact, SiNextdotjs, SiGit, SiCss, SiTypescript, SiTailwindcss, SiSupabase, SiPostgresql } from 'react-icons/si';
import { useI18n } from '../contexts/I18nContext';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './Skills.css';

const skills = [
  { name: 'Python',     icon: SiPython,      color: '#3776AB' },
  { name: 'JavaScript', icon: SiJavascript,   color: '#F7DF1E' },
  { name: 'React',      icon: SiReact,        color: '#61DAFB' },
  { name: 'Next.js',    icon: SiNextdotjs,    color: '#e5e7eb' },
  { name: 'TypeScript', icon: SiTypescript,   color: '#3178C6' },
  { name: 'Tailwind',   icon: SiTailwindcss,  color: '#06B6D4' },
  { name: 'CSS',        icon: SiCss,          color: '#1572B6' },
  { name: 'Git',        icon: SiGit,          color: '#F05032' },
  { name: 'Supabase',   icon: SiSupabase,     color: '#3ECF8E' },
  { name: 'PostgreSQL', icon: SiPostgresql,   color: '#4169E1' },
];

const Skills = () => {
  const { t } = useI18n();
  const [skillsRef, isSkillsVisible] = useIntersectionObserver();

  return (
    <section id="skills" className="skills" ref={skillsRef}>
      <div className="skills__container">
        <div className={`skills__content ${isSkillsVisible ? 'skills__content--visible' : ''}`}>
          <div className="skills__header">
            <h2 className="skills__title">{t('skills.title')}</h2>
          </div>

          <div className="skills__icons-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="skills__icon-item"
                  style={{ animationDelay: `${index * 0.07}s` }}
                >
                  <Icon className="skills__icon-svg" style={{ color: skill.color }} />
                  <span className="skills__icon-name">{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
