import { describe, expect, it } from 'vitest';
import { education, experience, projects, skillGroups } from './portfolio.data';

describe('portfolio content', () => {
  it('contains every existing portfolio entry', () => {
    expect(skillGroups).toHaveLength(4);
    expect(experience).toHaveLength(4);
    expect(projects).toHaveLength(8);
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

  it('includes Resume LaTeX Studio with its source repository', () => {
    const project = projects.find(({ title }) => title === 'Resume LaTeX Studio');

    expect(project?.href).toBe('https://github.com/madhurpatil-dev/resume-latex-studio');
    expect(project?.image).toBe('assets/Images/resume-latex-studio.svg');
  });
});
