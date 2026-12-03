import { describe, expect, it } from 'vitest';
import { education, experience, projects, skillGroups } from './portfolio.data';

describe('portfolio content', () => {
  it('contains every existing portfolio entry', () => {
    expect(skillGroups).toHaveLength(4);
    expect(experience).toHaveLength(4);
    expect(projects).toHaveLength(9);
    expect(education).toHaveLength(3);
  });

  it('provides a destination and accessible preview text for each project', () => {
    for (const project of projects) {
      expect(project.href).toMatch(/^https:\/\//);
      expect(project.imageAlt.length).toBeGreaterThan(0);
    }
  });

  it('features EverydayStack first', () => {
    expect(projects[0].title).toBe('EverydayStack');
    expect(projects[0].description).toBe('Practical tools for everyday life.');
    expect(projects[0].href).toBe('https://everydaystack.netlify.app/');
    expect(projects[0].index).toBe('01');
  });

  it('links Resume LaTeX Studio to its live website', () => {
    const project = projects.find(({ title }) => title === 'Resume LaTeX Studio');

    expect(project?.href).toBe('https://resumelatex.netlify.app/');
    expect(project?.image).toBe('assets/Images/resume-latex-studio.svg');
  });

  it('links Guardian Card to its source repository', () => {
    const project = projects.find(({ title }) => title === 'Guardian Card');

    expect(project?.href).toBe('https://github.com/madhurpatil-dev/guardian-card');
    expect(project?.image).toBe('assets/Images/guardian-card.svg');
    expect(project?.tags).toContain('Angular');
  });
});
