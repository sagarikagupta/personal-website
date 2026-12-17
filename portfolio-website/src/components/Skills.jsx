import React from 'react'
import { GiSkills } from "react-icons/gi";
import CircleIcon from './CircleIcon';
import {
    FaUniversity,
    FaCode,
    FaRobot,
    FaHeart,
    FaJava,
    FaJsSquare,
    FaReact,
    FaNodeJs,
    FaPython,
    FaDocker,
    FaGitAlt,
    FaDatabase,
} from "react-icons/fa";

const Skills = () => {
    return (
        <div id="skills" className="bg-base-200 py-20" style={{ scrollMarginTop: '60px' }}>
            <h1 className="text-5xl font-bold text-center text-[oklch(var(--s))] pb-12">My Skills</h1>
            <div className="flex flex-wrap justify-center gap-4 px-4">
              <CircleIcon icon={FaPython} />
              <CircleIcon icon={FaJava} />
              <CircleIcon icon={FaJsSquare} />
              <CircleIcon icon={FaReact} />
              <CircleIcon icon={FaNodeJs} />
              <CircleIcon icon={FaDocker} />
              <CircleIcon icon={FaGitAlt} />
              <CircleIcon icon={FaDatabase} />
            </div>

        </div>
    )
}

export default Skills