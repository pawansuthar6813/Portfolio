import React, { useState, useEffect, useRef } from 'react';
import { Code2, Trophy, Zap, Award, Target, Flame, TrendingUp, CheckCircle2 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import data from '../data.json';

const iconMap = {
  Code2: Code2,
  Trophy: Trophy,
  Zap: Zap,
  Award: Award,
};

const DSAStats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredPlatform, setHoveredPlatform] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { title, subtitle, underlineGradient, platforms, summary } = data.dsaStats;

  // Get LeetCode data for charts
  const leetcodeData = platforms.find(p => p.name === 'LeetCode');
  
  // Pie chart data for LeetCode difficulty distribution
  const pieChartData = leetcodeData ? [
    { name: 'Easy', value: leetcodeData.stats.easy, color: '#10b981' },
    { name: 'Medium', value: leetcodeData.stats.medium, color: '#f59e0b' },
    { name: 'Hard', value: leetcodeData.stats.hard, color: '#ef4444' },
  ] : [];

  // Bar chart data comparing all platforms
  const barChartData = platforms
    .filter(p => p.stats.totalSolved)
    .map(p => ({
      name: p.name,
      Easy: p.stats.easy,
      Medium: p.stats.medium,
      Hard: p.stats.hard,
    }));

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 shadow-xl">
          <p className="text-white font-semibold mb-1">{payload[0].name}</p>
          <p className="text-gray-300 text-sm">{payload[0].value} problems</p>
        </div>
      );
    }
    return null;
  };

  const getPlatformStats = (platform) => {
    if (platform.stats.totalSolved) {
      const { easy, medium, hard, totalSolved } = platform.stats;
      return {
        easy: { count: easy, percent: Math.round((easy / totalSolved) * 100) },
        medium: { count: medium, percent: Math.round((medium / totalSolved) * 100) },
        hard: { count: hard, percent: Math.round((hard / totalSolved) * 100) },
      };
    }
    return null;
  };

  return (
    <section id="dsa-stats" ref={ref} className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-5xl font-black text-white mb-2">{title}</h2>
          <p className="text-gray-400 text-lg mb-4">{subtitle}</p>
          <div className={`h-1 w-24 bg-gradient-to-r ${underlineGradient} mx-auto rounded-full`}></div>
        </div>

        {/* Summary Cards */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '100ms' }}
        >
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center group hover:border-blue-600 transition-all duration-300">
            <Target className="w-8 h-8 text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <div className="text-3xl font-black text-white mb-1">{summary.totalProblems}+</div>
            <div className="text-gray-400 text-sm">Problems Solved</div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center group hover:border-purple-600 transition-all duration-300">
            <TrendingUp className="w-8 h-8 text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <div className="text-3xl font-black text-white mb-1">{summary.contestsParticipated}+</div>
            <div className="text-gray-400 text-sm">Contests</div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center group hover:border-pink-600 transition-all duration-300">
            <Award className="w-8 h-8 text-pink-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <div className="text-3xl font-black text-white mb-1">{summary.globalRank}</div>
            <div className="text-gray-400 text-sm">Global Rank</div>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center group hover:border-orange-600 transition-all duration-300">
            <Flame className="w-8 h-8 text-orange-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
            <div className="text-3xl font-black text-white mb-1">{summary.streak}</div>
            <div className="text-gray-400 text-sm">Day Streak</div>
          </div>
        </div>

        {/* Charts Section */}
        <div
          className={`grid md:grid-cols-2 gap-6 mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          {/* Pie Chart - LeetCode Difficulty Distribution */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Code2 className="w-6 h-6 text-yellow-400" />
              LeetCode Problem Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-300 text-sm">Easy: {leetcodeData?.stats.easy}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-300 text-sm">Medium: {leetcodeData?.stats.medium}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-gray-300 text-sm">Hard: {leetcodeData?.stats.hard}</span>
              </div>
            </div>
          </div>

          {/* Bar Chart - Platform Comparison */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-400" />
              Platform Comparison
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <XAxis dataKey="name" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ color: '#fff' }} />
                <Bar dataKey="Easy" fill="#10b981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Medium" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Hard" fill="#ef4444" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {platforms.map((platform, idx) => {
            const Icon = iconMap[platform.icon];
            const stats = getPlatformStats(platform);
            const isCodeforces = platform.name === 'Codeforces';

            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredPlatform(idx)}
                onMouseLeave={() => setHoveredPlatform(null)}
                className={`group relative transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${(idx + 4) * 100}ms` }}
              >
                {/* Glow Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${platform.gradient} opacity-0 group-hover:opacity-20 rounded-2xl blur-2xl transition-all duration-500`}
                ></div>

                {/* Card */}
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden border-2 border-gray-800 hover:border-gray-700 transition-all duration-300 group-hover:shadow-2xl">
                  <div className={`h-2 bg-gradient-to-r ${platform.gradient}`}></div>

                  <div className="p-6">
                    {/* Platform Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 bg-gradient-to-br ${platform.gradient} rounded-xl p-2.5 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Icon className="w-full h-full text-white" strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            {platform.name}
                            <span className="text-2xl">{platform.stats.badge}</span>
                          </h3>
                          <p className="text-gray-400 text-sm">@{platform.username}</p>
                        </div>
                      </div>
                      <a
                        href={platform.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-4 py-2 bg-gradient-to-r ${platform.gradient} text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105`}
                      >
                        View Profile →
                      </a>
                    </div>

                    {/* Stats Display - Different for Codeforces */}
                    {isCodeforces ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-800 rounded-lg p-4">
                            <div className="text-2xl font-bold text-white mb-1">
                              {platform.stats.rating}
                            </div>
                            <div className="text-gray-400 text-xs">Current Rating</div>
                          </div>
                          <div className="bg-gray-800 rounded-lg p-4">
                            <div className="text-2xl font-bold text-white mb-1">
                              {platform.stats.maxRating}
                            </div>
                            <div className="text-gray-400 text-xs">Max Rating</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between bg-gray-800 rounded-lg p-4">
                          <div>
                            <div className="text-xl font-bold text-white">{platform.stats.rank}</div>
                            <div className="text-gray-400 text-xs">Rank</div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-white">
                              {platform.stats.contestsParticipated}
                            </div>
                            <div className="text-gray-400 text-xs">Contests</div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Total Problems & Rank */}
                        <div className="flex items-center justify-between mb-6">
                          <div>
                            <div className="text-4xl font-black text-white mb-1">
                              {platform.stats.totalSolved}
                            </div>
                            <div className="text-gray-400 text-sm">Problems Solved</div>
                          </div>
                          <div className="text-right">
                            <div
                              className={`text-xl font-bold bg-gradient-to-r ${platform.gradient} bg-clip-text text-transparent`}
                            >
                              {platform.stats.rank}
                            </div>
                            <div className="text-gray-400 text-sm">Rank</div>
                          </div>
                        </div>

                        {/* Difficulty Breakdown */}
                        {stats && (
                          <div className="space-y-3">
                            {/* Easy */}
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-green-400 font-semibold flex items-center gap-1">
                                  <CheckCircle2 className="w-4 h-4" />
                                  Easy
                                </span>
                                <span className="text-white font-bold">
                                  {stats.easy.count} ({stats.easy.percent}%)
                                </span>
                              </div>
                              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-1000 ease-out"
                                  style={{
                                    width: hoveredPlatform === idx ? `${stats.easy.percent}%` : '0%',
                                  }}
                                ></div>
                              </div>
                            </div>

                            {/* Medium */}
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-yellow-400 font-semibold flex items-center gap-1">
                                  <CheckCircle2 className="w-4 h-4" />
                                  Medium
                                </span>
                                <span className="text-white font-bold">
                                  {stats.medium.count} ({stats.medium.percent}%)
                                </span>
                              </div>
                              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 transition-all duration-1000 ease-out"
                                  style={{
                                    width: hoveredPlatform === idx ? `${stats.medium.percent}%` : '0%',
                                  }}
                                ></div>
                              </div>
                            </div>

                            {/* Hard */}
                            <div>
                              <div className="flex justify-between text-sm mb-2">
                                <span className="text-red-400 font-semibold flex items-center gap-1">
                                  <CheckCircle2 className="w-4 h-4" />
                                  Hard
                                </span>
                                <span className="text-white font-bold">
                                  {stats.hard.count} ({stats.hard.percent}%)
                                </span>
                              </div>
                              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-red-500 to-pink-500 transition-all duration-1000 ease-out"
                                  style={{
                                    width: hoveredPlatform === idx ? `${stats.hard.percent}%` : '0%',
                                  }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DSAStats;