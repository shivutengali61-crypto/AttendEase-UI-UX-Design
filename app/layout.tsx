import type { Metadata } from 'next';
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { PROFILE } from '@/data/portfolio';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['400', '500'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Shivakumar — AI & ML Developer Portfolio',
  description:
    'Portfolio of Shivakumar, a second-year B.Tech Computer Science (AI & ML) student at REVA University building intelligent web platforms and automated workflows.',
  keywords: [
    'Shivakumar',
    'AI & ML Developer',
    'REVA University',
    'Computer Science Portfolio',
    'Machine Learning',
    'React Developer',
    'Workflow Automation',
    'LearnSense',
    'RoadSafe AI',
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  openGraph: {
    title: 'Shivakumar — AI & ML Developer Portfolio',
    description:
      'Explore AI/ML projects, workflow simulations, technical skills, and resume for Shivakumar, B.Tech CSE (AI & ML) student at REVA University, Bangalore.',
    type: 'website',
    url: siteUrl,
    siteName: 'Shivakumar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shivakumar — AI & ML Developer Portfolio',
    description:
      'AI & ML Student and Aspiring Software Developer building intelligent software systems and automated workflows.',
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('sk-theme');
    var theme = saved === 'light' ? 'light' : 'dark';
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  email: `mailto:${PROFILE.email}`,
  url: siteUrl,
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: PROFILE.education.institution,
  },
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'React.js',
    'Python',
    'Workflow Automation',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakartaSans.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="font-sans bg-[#F7F8F6] text-[#0A0B0D] dark:bg-[#050505] dark:text-[#FFFFFF] antialiased selection:bg-[#C8FF00] selection:text-[#050505] transition-colors duration-200"
        suppressHydrationWarning
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
