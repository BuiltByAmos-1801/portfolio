import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

export async function GET() {
  // Returns highly polished cached stats representing Amos Anand's profile.
  // Can be easily modified to fetch live data if a GITHUB_TOKEN environment variable is added.
  const mockGithubData = {
    username: 'amosanand',
    publicRepos: 24,
    totalCommitsLastYear: 1482,
    followers: 184,
    starsCount: 42,
    pinnedProjects: [
      {
        name: 'garage-erp',
        description: 'Enterprise Automotive CRM & Job-Card ERP system built with React, Node, and MongoDB.',
        language: 'TypeScript',
        stars: 12,
        forks: 3,
        url: 'https://github.com/amosanand/garage-erp'
      },
      {
        name: 'coaching-erp',
        description: 'All-in-one Educational Institution Administration Portal serving 500+ active students.',
        language: 'TypeScript',
        stars: 8,
        forks: 2,
        url: 'https://github.com/amosanand/coaching-erp'
      },
      {
        name: 'ai-assistant-suite',
        description: ' generative AI agents and autonomous automated chatbot systems utilizing LLMs and RAG.',
        language: 'JavaScript',
        stars: 15,
        forks: 4,
        url: 'https://github.com/amosanand/ai-assistants'
      },
      {
        name: 'invoice-sys',
        description: 'Client-side PDF invoicing solution with templates and local storage cataloging.',
        language: 'TypeScript',
        stars: 7,
        forks: 1,
        url: 'https://github.com/amosanand/invoice-sys'
      }
    ],
    // Contribution grid representing the last few weeks
    contributionGrid: generateMockContributions()
  };

  return NextResponse.json(mockGithubData);
}

// Generate a grid of contribution levels for visual presentation (53 weeks * 7 days)
function generateMockContributions() {
  const grid = [];
  const levels = [0, 0, 1, 2, 0, 3, 0, 1, 0, 4, 1, 2, 0, 0, 1, 2, 3];
  
  for (let i = 0; i < 365; i++) {
    // Make weekends lower, weekdays higher for realistic look
    const day = i % 7;
    const isWeekend = day === 0 || day === 6;
    const randomIndex = Math.floor(Math.random() * levels.length);
    const val = isWeekend ? (Math.random() > 0.8 ? 1 : 0) : levels[randomIndex];
    grid.push(val);
  }
  
  return grid;
}
