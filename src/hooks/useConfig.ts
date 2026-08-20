import { useState, useEffect } from 'react';

export interface ResearchProjectConfig {
  id: number;
  title: string;
  description: string;
  coverUrl: string;
  githubUrl: string;
  hardware: string[];
  software: string[];
}

export interface ProjectInfo {
  title: string;
  summary: string;
  cover: string;
  tech: string[];
  highlights: string[];
}

export interface Config {
  /** Shown above the headline when set, e.g. "Open to summer 2027 internships". */
  availability?: string;
  highlights?: { value: string; label: string }[];
  about?: string;
  skills?: { group: string; items: string[] }[];
  timeline?: { when: string; title: string; place: string; detail: string }[];
  patents?: { kind: string; title: string; detail: string }[];
  achievements?: string[];
  projectInfo?: Record<string, ProjectInfo>;
  name: string;
  heroHeadline: string;
  heroSubheadline: string;
  githubUsername: string;
  githubLink: string;
  linkedin: string;
  email: string;
  resume: string;
  twitter: string;
  latestTagText?: string;
  /** Repository names shown under Featured Systems, in this order. */
  featuredProjects?: string[];
  /** Page that lists every project. */
  allProjects?: string;
  researchProjects?: ResearchProjectConfig[];
}

export function useConfig() {
  const [config, setConfig] = useState<Config | null>(null);

  useEffect(() => {
    fetch('/config.json?v=' + Date.now())
      .then(res => res.json())
      .then(data => setConfig(data))
      .catch(err => console.error("Failed to load config", err));
  }, []);

  return config;
}
