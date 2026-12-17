import React from 'react';
import { MdOutlineWavingHand } from 'react-icons/md';
import QuoteMachine from './QuoteMachine'; // Make sure this path is correct

const About = () => {
  return (
    <div id="about" className="bg-base-100 px-6 py-20 flex flex-col items-center" style={{ scrollMarginTop: '60px' }}>
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-10"><span className='text-[oklch(var(--s))]'>About</span> Me</h1>
      <div className="flex flex-col md:flex-row w-full max-w-6xl mx-auto items-center">
        <div className="w-full md:w-1/2 p-5">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="flex items-center text-justify text-3xl font-bold text-white mb-2">
              <MdOutlineWavingHand className="mr-2" />
              Hi there!
            </h2>
            <p className="text-lg leading-relaxed text-white/90">
              I am a third year Computer Science Honours student at Carleton University,
              expected to graduate in April 2028. I build software with Python, TypeScript, JavaScript, C, C++, Java, and C#,
              and I work with React, Node.js, Docker, Kubernetes, Azure, and SQL. As a Software Developer with cuHacking
              since 2024, I design and test REST APIs and manage databases serving more than 2,000 users. I also do freelance
              web development through Vezalo, and I built a geospatial visualization platform handling more than 1.5 million
              features with Python data pipelines cleaning over 50GB of data.

              <span className="font-bold text-lg text-white"> I am currently seeking co-op and internship roles
                for Winter 2027 and Summer 2027. </span>
            </p>
          </div>
        </div>
        <div className="w-full md:w-1/2 p-5">
          <QuoteMachine />
        </div>
      </div>
    </div>
  );
};

export default About;
