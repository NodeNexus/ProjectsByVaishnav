export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  /** The website set for the repository on GitHub. */
  homepage?: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
  topics: string[];
  default_branch: string;
  fork: boolean;
}

export interface PortfolioMetadata {
  featured: boolean;
  title?: string;
  description?: string;
  hardware?: string[];
  software?: string[];
  demo?: string;
  order?: number;
  // File paths relative to repo root
  cover?: string;
  gallery?: string[];
  architecture?: string;
}

export interface ProjectData {
  repo: GitHubRepo;
  metadata: PortfolioMetadata | null;
  coverUrl: string | null;
  galleryUrls: string[];
  architectureUrl: string | null;
  highlights?: string[];
}

export interface GitHubStats {
  repositories: number;
  stars: number;
  languages: string[];
  projectsCompleted: number; // Based on repo count or a custom logic
}

const CACHE_KEY = 'github_portfolio_data';
const CACHE_EXPIRY = 1000 * 60 * 60; // 1 hour

/** Cards built from names alone, for when the GitHub API is unavailable (it limits requests per visitor). */
export function fallbackProjects(username: string, names: string[]): ProjectData[] {
  return names.map((name, i) => ({
    repo: {
      id: -(i + 1), name, description: '', html_url: `https://github.com/${username}/${name}`,
      stargazers_count: 0, forks_count: 0, language: '', updated_at: '', topics: [], default_branch: 'main', fork: false,
    },
    metadata: null,
    coverUrl: `https://opengraph.githubassets.com/1/${username}/${name}`,
    galleryUrls: [],
    architectureUrl: null,
  }));
}

export async function fetchGitHubData(username: string, featured: string[] = []): Promise<{ projects: ProjectData[], stats: GitHubStats }> {
  if (!username) throw new Error("Username required");
  // Check cache
  const cacheKey = `${CACHE_KEY}_${username}_${featured.join(',')}`;
  const cachedStr = sessionStorage.getItem(cacheKey);
  if (cachedStr) {
    const cached = JSON.parse(cachedStr);
    if (Date.now() - cached.timestamp < CACHE_EXPIRY) {
      return cached.data;
    }
  }

  const reposResponse = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
  if (!reposResponse.ok) {
    throw new Error('Failed to fetch repositories from GitHub');
  }
  
  const repos: GitHubRepo[] = await reposResponse.json();
  
  let totalStars = 0;
  const languagesSet = new Set<string>();
  
  repos.forEach(repo => {
    totalStars += repo.stargazers_count;
    if (repo.language) languagesSet.add(repo.language);
  });

  // The hand-picked list decides what is shown and in what order. Without one, take the latest work.
  const chosen = featured.length
    ? featured.flatMap(name => repos.filter(r => r.name === name))
    : repos.filter(r => !r.fork).slice(0, 6);

  const projects: ProjectData[] = await Promise.all(chosen.map(async (repo) => {
    const rawBaseUrl = `https://raw.githubusercontent.com/${username}/${repo.name}/${repo.default_branch}`;
    let metadata: PortfolioMetadata | null = null;
    try {
      // Optional per-repository details: portfolio/portfolio.json
      const response = await fetch(`${rawBaseUrl}/portfolio/portfolio.json`);
      if (response.ok) metadata = await response.json();
    } catch {
      // The card still works without it.
    }
    return {
      repo,
      metadata,
      coverUrl: metadata?.cover ? `${rawBaseUrl}/portfolio/${metadata.cover}` : `https://opengraph.githubassets.com/1/${username}/${repo.name}`,
      galleryUrls: metadata?.gallery?.map(img => `${rawBaseUrl}/portfolio/${img}`) ?? [],
      architectureUrl: metadata?.architecture ? `${rawBaseUrl}/portfolio/${metadata.architecture}` : null,
    };
  }));

  const data = {
    projects,
    stats: {
      repositories: repos.length,
      stars: totalStars,
      languages: Array.from(languagesSet),
      projectsCompleted: repos.length, 
    }
  };

  sessionStorage.setItem(cacheKey, JSON.stringify({
    timestamp: Date.now(),
    data
  }));

  return data;
}
