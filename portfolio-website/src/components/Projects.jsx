import React from 'react'
import Card from './Card'
import pipelinePicture from '../assets/pipelineBase64.js'
import aiVideoPicture from '../assets/ai-video.svg'
import financePicture from '../assets/finance.svg'
import breakoutPicture from '../assets/breakout.svg'
import p2pPicture from '../assets/p2p.svg'
import websitePicture from '../assets/website.svg'

const projects = [
    {
        title: "Global Pipeline Network",
        description: "Full stack geospatial visualization platform rendering 1.5M+ global pipeline features with WebGL vector tiles. Python ETL scripts cleaned 50GB+ of data and removed 900,000+ malformed features, and PMTiles on Cloudflare R2 cut spatial queries to sub second response times.",
        link: "https://github.com/sagarikagupta",
        image: pipelinePicture,
        tags: ["TypeScript", "React", "Python", "MapLibreGL", "Cloudflare R2"],
    },
    {
        title: "AI Video Streaming Platform",
        description: "An agentic live streaming engine that watches streams in real time with vision models, enabling semantic search over video, automated clipping, and instant visual Q&A through vector indexed frames.",
        link: "https://github.com/sagarikagupta/AI-Video-Streaming-Platform",
        image: aiVideoPicture,
        tags: ["Python", "Go", "WebRTC", "Vision LLMs", "RAG"],
    },
    {
        title: "Personal Finance Tracker",
        description: "A finance tracker application that allows users to easily log, categorize, and visualize their income and expenses over time.",
        link: "https://github.com/sagarikagupta/Finance-Tracker",
        image: financePicture,
        tags: ["Python"],
    },
    {
        title: "Breakout Game",
        description: "A paddle and ball game where the player controls a paddle to prevent the ball from falling while breaking blocks to progress through levels.",
        link: "https://github.com/sagarikagupta/brick-breaker-game",
        image: breakoutPicture,
        tags: ["JavaScript"],
    },
    {
        title: "Peer to Peer File Sharing System",
        description: "A peer to peer file sharing system in Python for decentralized file sharing in chunks for users over a network.",
        link: "https://github.com/sagarikagupta/Peer-to-peer-File-Sharing-System",
        image: p2pPicture,
        tags: ["Python", "Networking"],
    },
    {
        title: "This Website",
        description: "My personal portfolio site, built with React, Vite, and Tailwind CSS, deployed automatically to GitHub Pages on every push.",
        link: "https://github.com/sagarikagupta/personal-website",
        live: "https://sagarikagupta.github.io/personal-website/",
        image: websitePicture,
        tags: ["React", "Vite", "Tailwind CSS"],
    },
]

const Projects = () => {
    return (
        <div id="projects" className='bg-[oklch(var(--b2))] z-10 py-20 px-6' style={{ scrollMarginTop: '60px' }}>
            <h1 className="text-4xl md:text-5xl font-bold text-center pb-12">My <span style={{ color: "oklch(var(--s))" }}>Projects</span></h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
                {projects.map((project) => (
                    <Card key={project.title} {...project} />
                ))}
            </div>
        </div>
    )
}

export default Projects
