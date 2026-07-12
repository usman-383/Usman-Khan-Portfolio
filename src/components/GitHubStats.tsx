import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  Github, 
  Star, 
  GitFork, 
  Users, 
  BookOpen, 
  MapPin, 
  Link as LinkIcon, 
  ArrowUpRight, 
  Loader2, 
  RefreshCw, 
  Search, 
  AlertCircle,
  FolderDot
} from 'lucide-react';

interface GitHubProfile {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string;
  blog: string;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  html_url: string;
  updated_at: string;
}

export default function GitHubStats() {
  const [username, setUsername] = useState('usman-383');
  const [searchInput, setSearchInput] = useState('usman-383');
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Analyze language stats from loaded repositories
  const [languageStats, setLanguageStats] = useState<{ name: string; count: number; percentage: number; color: string }[]>([]);

  const languageColors: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Dart: '#00B4AB',
    Flutter: '#02569B',
    Python: '#3572A5',
    Go: '#00ADD8',
    Rust: '#dea584',
    C: '#555555',
    'C++': '#f34b7d',
    Java: '#b07219',
    Kotlin: '#A97BFF',
    Swift: '#F05138',
  };

  const fetchGitHubData = async (targetUser: string) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch user profile
      const profileRes = await fetch(`https://api.github.com/users/${targetUser}`);
      if (!profileRes.ok) {
        if (profileRes.status === 404) {
          throw new Error('User not found. Please try another GitHub username.');
        } else if (profileRes.status === 403) {
          throw new Error('GitHub API rate limit exceeded. Please try again later.');
        }
        throw new Error('Failed to fetch GitHub profile.');
      }
      const profileData = await profileRes.json();
      setProfile(profileData);

      // Fetch user repositories
      const reposRes = await fetch(`https://api.github.com/users/${targetUser}/repos?sort=updated&per_page=8`);
      if (!reposRes.ok) {
        throw new Error('Failed to fetch repositories.');
      }
      const reposData: GitHubRepo[] = await reposRes.json();
      
      // Filter out forks if there are enough original repositories, otherwise keep them
      const filteredRepos = reposData.sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);
      setRepos(filteredRepos);

      // Calculate language distribution
      const languages: Record<string, number> = {};
      let totalCount = 0;
      
      filteredRepos.forEach(repo => {
        if (repo.language) {
          languages[repo.language] = (languages[repo.language] || 0) + 1;
          totalCount++;
        }
      });

      const stats = Object.entries(languages).map(([name, count]) => {
        const pct = Math.round((count / totalCount) * 100);
        return {
          name,
          count,
          percentage: pct,
          color: languageColors[name] || '#8b5cf6' // fallback purple
        };
      }).sort((a, b) => b.count - a.count);

      setLanguageStats(stats);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData(username);
  }, [username]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setUsername(searchInput.trim());
    }
  };

  return (
    <section id="github" className="py-24 px-6 relative overflow-hidden bg-[#030303]/40 border-y border-zinc-900/60">
      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h3 className="text-primary font-bold uppercase tracking-widest text-[10px] mb-3">Integrations</h3>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
              GitHub <span className="text-primary italic">Workspace</span>
            </h2>
            <p className="text-muted mt-2 max-w-xl">
              Dynamically fetched open-source contribution metrics, repository statistics, and stack distribution.
            </p>
          </div>

          {/* User Finder Search Input */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
              <input
                type="text"
                placeholder="Search GitHub username..."
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                className="w-full bg-zinc-900/80 border border-zinc-800 focus:border-primary/40 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none transition-all font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-zinc-950 font-bold text-xs rounded-lg border border-primary/20 hover:border-transparent transition-all flex items-center gap-1.5 active:scale-95 disabled:opacity-50"
            >
              {loading ? <Loader2 size={12} className="animate-spin" /> : 'Fetch'}
            </button>
          </form>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Profile Skeleton */}
            <div className="lg:col-span-4 space-y-6">
              {/* Profile Card Skeleton */}
              <div className="bento-card bg-zinc-900/60 border-zinc-800/80 flex flex-col items-center text-center p-8 relative overflow-hidden">
                {/* Profile Image Circle Skeleton */}
                <div className="w-24 h-24 rounded-full bg-zinc-800/60 animate-pulse mb-5" />
                {/* Profile Name Skeleton */}
                <div className="h-5 w-32 bg-zinc-800/60 animate-pulse rounded-md mb-2" />
                {/* Username Skeleton */}
                <div className="h-4 w-20 bg-zinc-800/40 animate-pulse rounded-md mb-4" />
                {/* Bio Skeleton */}
                <div className="space-y-2 w-full flex flex-col items-center">
                  <div className="h-3 w-5/6 bg-zinc-800/40 animate-pulse rounded" />
                  <div className="h-3 w-4/6 bg-zinc-800/40 animate-pulse rounded" />
                </div>
                {/* Info List Skeleton */}
                <div className="w-full border-t border-zinc-800/60 mt-6 pt-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-zinc-800/40 animate-pulse" />
                    <div className="h-3 w-24 bg-zinc-800/40 animate-pulse rounded" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-zinc-800/40 animate-pulse" />
                    <div className="h-3 w-36 bg-zinc-800/40 animate-pulse rounded" />
                  </div>
                </div>
                {/* Button Skeleton */}
                <div className="w-full h-10 bg-zinc-800/40 animate-pulse rounded-xl mt-6" />
              </div>

              {/* Counts Skeleton */}
              <div className="bento-card bg-zinc-900/60 border-zinc-800/80 grid grid-cols-3 gap-2 text-center p-5">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="space-y-2 flex flex-col items-center">
                    <div className="w-7 h-7 bg-zinc-800/40 animate-pulse rounded-lg" />
                    <div className="h-4 w-10 bg-zinc-800/60 animate-pulse rounded" />
                    <div className="h-2.5 w-12 bg-zinc-800/40 animate-pulse rounded" />
                  </div>
                ))}
              </div>

              {/* Tech Distribution Skeleton */}
              <div className="bento-card bg-zinc-900/60 border-zinc-800/80 p-6 space-y-4">
                <div className="h-3 w-28 bg-zinc-800 animate-pulse rounded" />
                <div className="h-2.5 w-full bg-zinc-950 rounded-full overflow-hidden relative">
                  <div className="h-full w-full bg-zinc-800/60 animate-pulse" />
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-800/40 animate-pulse" />
                        <div className="h-3 w-12 bg-zinc-800/40 animate-pulse rounded" />
                      </div>
                      <div className="h-2.5 w-6 bg-zinc-800/40 animate-pulse rounded" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Repositories List/Grid Skeleton */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex justify-between items-center px-1">
                <div className="h-3 w-40 bg-zinc-800 animate-pulse rounded" />
                <div className="h-5 w-24 bg-zinc-800/40 animate-pulse rounded-full" />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="p-5 bg-zinc-900/60 border border-zinc-800/80 rounded-xl flex flex-col justify-between min-h-[170px]"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <div className="h-4 w-1/2 bg-zinc-800 animate-pulse rounded" />
                        <div className="w-6 h-6 bg-zinc-800/40 animate-pulse rounded-lg" />
                      </div>
                      <div className="space-y-2 mt-4">
                        <div className="h-3 w-full bg-zinc-800/40 animate-pulse rounded" />
                        <div className="h-3 w-4/5 bg-zinc-800/40 animate-pulse rounded" />
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-5 pt-3 border-t border-zinc-800/40">
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-800/40 animate-pulse" />
                        <div className="h-3 w-12 bg-zinc-800/40 animate-pulse rounded" />
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-8 bg-zinc-800/40 animate-pulse rounded" />
                        <div className="h-3 w-8 bg-zinc-800/40 animate-pulse rounded" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="min-h-[300px] flex flex-col items-center justify-center border border-red-500/20 rounded-2xl bg-zinc-950/40 p-8 text-center max-w-2xl mx-auto">
            <AlertCircle className="text-red-500 mb-4" size={36} />
            <h4 className="text-white font-bold text-sm mb-2">API Connection Interrupted</h4>
            <p className="text-red-400/80 font-mono text-xs max-w-md leading-relaxed mb-6">
              {error}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => fetchGitHubData(username)}
                className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-white font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <RefreshCw size={12} />
                <span>Retry Connection</span>
              </button>
              <button
                onClick={() => {
                  setUsername('usman-383');
                  setSearchInput('usman-383');
                }}
                className="px-4 py-2 bg-primary text-zinc-950 rounded-lg font-bold text-xs hover:bg-primary/90 transition-colors"
              >
                Reset to Usman Khan
              </button>
            </div>
          </div>
        )}

        {/* Main Dashboard Panel */}
        {!loading && !error && profile && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: User Profile Details */}
            <div className="lg:col-span-4 space-y-6">
              {/* Profile Card */}
              <div className="bento-card bg-zinc-900/60 border-zinc-800/80 flex flex-col items-center text-center p-8 relative overflow-hidden group">
                <div className="absolute top-4 right-4 text-zinc-700 group-hover:text-primary/30 transition-colors">
                  <Github size={24} />
                </div>
                
                {/* Profile Image with Ring */}
                <div className="w-24 h-24 rounded-full border-2 border-primary/30 p-1.5 mb-5 relative overflow-hidden group-hover:border-primary transition-all duration-500">
                  <img
                    src={profile.avatar_url}
                    alt={profile.name || profile.login}
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <h3 className="text-lg font-display font-bold text-white leading-tight">
                  {profile.name || profile.login}
                </h3>
                <p className="text-primary font-mono text-[11px] mt-1">@{profile.login}</p>
                
                {profile.bio && (
                  <p className="text-muted mt-4 text-xs leading-relaxed max-w-xs">
                    {profile.bio}
                  </p>
                )}

                {/* Info List */}
                <div className="w-full border-t border-zinc-800/60 mt-6 pt-5 space-y-3 text-left">
                  {profile.location && (
                    <div className="flex items-center gap-2.5 text-zinc-500 text-xs">
                      <MapPin size={13} className="text-zinc-600 shrink-0" />
                      <span className="truncate">{profile.location}</span>
                    </div>
                  )}
                  {profile.blog && (
                    <div className="flex items-center gap-2.5 text-zinc-500 text-xs">
                      <LinkIcon size={13} className="text-zinc-600 shrink-0" />
                      <a 
                        href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors truncate"
                      >
                        {profile.blog}
                      </a>
                    </div>
                  )}
                </div>

                {/* CTA Link */}
                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-6 py-2.5 bg-zinc-950 hover:bg-zinc-800/80 border border-zinc-800 rounded-xl text-zinc-300 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2 group-hover:border-primary/20"
                >
                  <span>Explore Profile</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>

              {/* Counts Bento Box */}
              <div className="bento-card bg-zinc-900/60 border-zinc-800/80 grid grid-cols-3 gap-2 text-center p-5">
                <div className="space-y-1">
                  <div className="p-1.5 bg-zinc-950 rounded-lg w-fit mx-auto text-primary border border-zinc-800/80 mb-2">
                    <BookOpen size={14} />
                  </div>
                  <div className="text-lg font-mono font-bold text-white">{profile.public_repos}</div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Repos</div>
                </div>
                <div className="space-y-1 border-x border-zinc-800/60">
                  <div className="p-1.5 bg-zinc-950 rounded-lg w-fit mx-auto text-teal-400 border border-zinc-800/80 mb-2">
                    <Users size={14} />
                  </div>
                  <div className="text-lg font-mono font-bold text-white">{profile.followers}</div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Followers</div>
                </div>
                <div className="space-y-1">
                  <div className="p-1.5 bg-zinc-950 rounded-lg w-fit mx-auto text-secondary border border-zinc-800/80 mb-2">
                    <Users size={14} />
                  </div>
                  <div className="text-lg font-mono font-bold text-white">{profile.following}</div>
                  <div className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Following</div>
                </div>
              </div>

              {/* Dynamic Languages Distribution */}
              {languageStats.length > 0 && (
                <div className="bento-card bg-zinc-900/60 border-zinc-800/80 p-6">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-4">Tech Distribution (Top Repos)</h4>
                  <div className="space-y-3">
                    {/* Visual Combined Bar */}
                    <div className="h-2 w-full rounded-full flex overflow-hidden bg-zinc-950">
                      {languageStats.map((stat, idx) => (
                        <div
                          key={idx}
                          style={{ 
                            width: `${stat.percentage}%`,
                            backgroundColor: stat.color
                          }}
                          className="h-full first:rounded-l-full last:rounded-r-full"
                          title={`${stat.name}: ${stat.percentage}%`}
                        />
                      ))}
                    </div>

                    {/* Language Legends */}
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-2">
                      {languageStats.map((stat, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1.5 text-zinc-400">
                            <span 
                              className="w-2 h-2 rounded-full shrink-0" 
                              style={{ backgroundColor: stat.color }} 
                            />
                            <span className="truncate max-w-[90px]">{stat.name}</span>
                          </div>
                          <span className="text-zinc-500 font-mono text-[10px]">{stat.percentage}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Repositories List/Grid */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex justify-between items-center px-1">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Popular & Recent Repositories</h4>
                <span className="text-[10px] font-mono text-primary/80 bg-primary/5 border border-primary/10 px-2 py-0.5 rounded-full">
                  Real-time synchronization
                </span>
              </div>

              {repos.length === 0 ? (
                <div className="text-center py-16 border border-zinc-900 rounded-2xl bg-zinc-950/40">
                  <FolderDot className="mx-auto text-zinc-600 mb-3" size={28} />
                  <p className="text-muted text-xs">No public repositories found for this user.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {repos.map((repo, idx) => (
                    <motion.div
                      key={repo.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className="group p-5 bg-zinc-900/60 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 rounded-xl flex flex-col justify-between min-h-[170px] transition-all"
                    >
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <h5 className="font-display font-bold text-white text-sm group-hover:text-primary transition-colors truncate">
                            {repo.name}
                          </h5>
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 rounded-lg bg-zinc-950/50 text-zinc-500 hover:text-white border border-zinc-800 group-hover:border-primary/20 transition-all shrink-0"
                          >
                            <ArrowUpRight size={12} />
                          </a>
                        </div>

                        <p className="text-muted text-[11px] mt-2.5 leading-relaxed line-clamp-2 min-h-[32px]">
                          {repo.description || 'No description available for this repository.'}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-5 pt-3 border-t border-zinc-800/40">
                        {/* Language */}
                        <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                          {repo.language ? (
                            <>
                              <span 
                                className="w-2 h-2 rounded-full shrink-0" 
                                style={{ backgroundColor: languageColors[repo.language] || '#a855f7' }} 
                              />
                              <span className="font-mono text-[10px]">{repo.language}</span>
                            </>
                          ) : (
                            <span className="font-mono text-[10px] text-zinc-600">Text</span>
                          )}
                        </div>

                        {/* Stars & Forks */}
                        <div className="flex items-center gap-3 text-[10px] text-zinc-500 font-mono">
                          <div className="flex items-center gap-1" title={`${repo.stargazers_count} Stars`}>
                            <Star size={11} className="text-zinc-600" />
                            <span>{repo.stargazers_count}</span>
                          </div>
                          <div className="flex items-center gap-1" title={`${repo.forks_count} Forks`}>
                            <GitFork size={11} className="text-zinc-600" />
                            <span>{repo.forks_count}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
