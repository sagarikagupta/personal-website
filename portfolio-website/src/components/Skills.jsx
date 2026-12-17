import React from 'react'
import CircleIcon from './CircleIcon';
import {
    FaJava,
    FaJsSquare,
    FaReact,
    FaNodeJs,
    FaPython,
    FaDocker,
    FaGitAlt,
    FaDatabase,
    FaMicrosoft,
} from "react-icons/fa";
import { SiTypescript, SiCplusplus, SiKubernetes } from "react-icons/si";

const skills = [
    { icon: FaPython, label: "Python" },
    { icon: SiTypescript, label: "TypeScript" },
    { icon: FaJsSquare, label: "JavaScript" },
    { icon: FaJava, label: "Java" },
    { icon: SiCplusplus, label: "C++" },
    { icon: FaReact, label: "React" },
    { icon: FaNodeJs, label: "Node.js" },
    { icon: FaDocker, label: "Docker" },
    { icon: SiKubernetes, label: "Kubernetes" },
    { icon: FaMicrosoft, label: "Azure" },
    { icon: FaDatabase, label: "SQL" },
    { icon: FaGitAlt, label: "Git" },
];

const Skills = () => {
    return (
        <div id="skills" className="bg-base-200 py-20 px-6" style={{ scrollMarginTop: '60px' }}>
            <h1 className="text-4xl md:text-5xl font-bold text-center text-[oklch(var(--s))] pb-12">My Skills</h1>
            <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
              {skills.map(({ icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 w-20">
                  <CircleIcon icon={icon} />
                  <span className="text-sm text-white/80">{label}</span>
                </div>
              ))}
            </div>
        </div>
    )
}

export default Skills
