import React from 'react'

const roles = [
    {
        title: "Freelance Web Developer",
        org: "Vezalo",
        dates: "Mar 2026 to Present",
        points: [
            "Build frontend and backend web applications with React and Next.js, reaching 95+ Google Lighthouse scores.",
            "Work directly with clients on requirements, boosting inbound leads by 40% through targeted service listings.",
            "Own projects end to end with a 100% on time delivery rate and 30% faster page loads.",
        ],
    },
    {
        title: "Software Developer",
        org: "cuHacking",
        dates: "Sep 2024 to Present",
        points: [
            "Built CI/CD pipelines with Docker and Kubernetes deploying applicant software for 2,000+ users.",
            "Designed and tested REST APIs for a React and Next.js frontend, improving load speeds by 25%.",
            "Designed 5+ SQL schemas and migrated the database to GCP Cloud SQL with 99.9% uptime during the hackathon.",
        ],
    },
    {
        title: "Game Development Instructor",
        org: "Code Ninjas",
        dates: "May 2025 to Aug 2025",
        points: [
            "Taught 50+ students C# and Python through game development camps in Unity, Minecraft Education, and Roblox Studio.",
            "Delivered 30+ interactive lessons, increasing student engagement by 40%.",
        ],
    },
]

const Experience = () => {
    return (
        <div id="experience" className="bg-base-100 py-20 px-6" style={{ scrollMarginTop: '60px' }}>
            <h1 className="text-4xl md:text-5xl font-bold text-center pb-12">My <span className='text-[oklch(var(--s))]'>Experience</span></h1>
            <div className="max-w-3xl mx-auto">
                {roles.map((role) => (
                    <div key={role.org} className="relative pl-8 pb-10 border-l-2 border-[oklch(var(--s))]/40 last:pb-0">
                        <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[oklch(var(--s))]" />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h2 className="text-2xl font-bold text-white">{role.title} <span className="text-[oklch(var(--s))]">· {role.org}</span></h2>
                            <span className="text-sm text-white/60">{role.dates}</span>
                        </div>
                        <ul className="list-disc pl-5 pt-3 space-y-2 text-white/85 leading-relaxed">
                            {role.points.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Experience
