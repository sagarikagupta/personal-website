import React, { useEffect, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { FaInstagram, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import ReactParticles from './ReactParticles';
import Projects from './Projects';
import Contact from './Contact';
import About from './About';
import Footer from './Footer';
import resumeBase64 from '../assets/resumeBase64.js';
import ProfilePicture from '../assets/headshotBase64.js';
import { RiFileUserLine } from 'react-icons/ri';


// LinkItem Component to handle icon hover effects
const LinkItem = ({ href, children }) => {
  const [hover, setHover] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-lg transition-colors duration-300"
      style={{ color: hover ? 'oklch(var(--s))' : 'white' }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {children}
    </a>
  );
};

const Main = () => {
  const [fadeInImage, setFadeInImage] = useState(false);
  const [fadeInH1, setFadeInH1] = useState(false);
  const [fadeInH2, setFadeInH2] = useState(false);
  const [fadeInIcons, setFadeInIcons] = useState(false);

  const openResume = () => {
    const bytes = Uint8Array.from(atob(resumeBase64), (c) => c.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    window.open(url, '_blank');
  };

  useEffect(() => {
    const timeoutIdImage = setTimeout(() => setFadeInImage(true), 2500);
    const timeoutIdH1 = setTimeout(() => setFadeInH1(true), 1000);
    const timeoutIdH2 = setTimeout(() => setFadeInH2(true), 1500);
    const timeoutIdIcons = setTimeout(() => setFadeInIcons(true), 2000);

    return () => {
      clearTimeout(timeoutIdImage);
      clearTimeout(timeoutIdH1);
      clearTimeout(timeoutIdH2);
      clearTimeout(timeoutIdIcons);
    };
  }, []);

  return (
    <>
      <div id="main" className="hero min-h-screen relative px-6 pt-24 pb-16">
        <div className="hero-content relative z-10 flex flex-col-reverse lg:flex-row items-center text-center lg:text-left gap-10 lg:gap-16">
          <div className={`w-full max-w-md min-w-0 mx-auto lg:mx-0 overflow-hidden transition-opacity duration-1000 ${fadeInH1 ? 'opacity-100' : 'opacity-0'}`}>
            <h1 className="text-5xl md:text-8xl font-bold leading-tight">
              Hi, I'm <span style={{ color: 'oklch(var(--s))' }}>Sagarika</span>
            </h1>
            <div className={`pt-4 transition-opacity duration-1000 ${fadeInH2 ? 'opacity-100' : 'opacity-0'}`}>
              <span className="badge badge-lg bg-[oklch(var(--s))] text-white border-none px-4 py-3 h-auto text-center leading-snug">Seeking Winter 2027 and Summer 2027 co-op roles</span>
            </div>
            <h2 className={`flex justify-center lg:justify-start text-xl sm:text-2xl md:text-3xl py-2 text-white whitespace-nowrap overflow-hidden w-full max-w-full h-12 items-center transition-opacity duration-1000 ${fadeInH2 ? 'opacity-100' : 'opacity-0'}`}>
              <TypeAnimation
                sequence={[
                  'Building innovative solutions.',
                  2000,
                  'Crafting efficient code.',
                  2000,
                  'Turning ideas into reality.',
                  2000,
                  'Passionate about technology.',
                  2000,
                  'Solving complex problems.',
                  2000,
                  'Creating seamless user experiences.',
                  2000,
                  'Bringing projects to life.',
                  2000,
                  'Driven by curiosity and creativity.',
                  2000,
                  'Writing clean, scalable code.',
                  2000,
                  'Engineering with purpose.',
                  2000,
                ]}
                speed={50}
                deletionSpeed={30}
                repeat={Infinity}
                wrapper="span"
                style={{ display: 'inline-block', color: '#FFFFFF' }}
              />
            </h2>
            <div className={`flex justify-center lg:justify-between gap-8 lg:gap-0 pt-2 w-full lg:max-w-[150px] transition-opacity duration-1000 ${fadeInIcons ? 'opacity-100' : 'opacity-0'}`}>
              <LinkItem href="https://github.com/sagarikagupta">
                <FaGithub className="cursor-pointer" size={30} />
              </LinkItem>
              <LinkItem href="https://www.linkedin.com/in/sagarika-gupta/">
                <FaLinkedinIn className="cursor-pointer" size={30} />
              </LinkItem>
              <LinkItem href="https://www.instagram.com/__sagarika__/">
                <FaInstagram className="cursor-pointer" size={30} />
              </LinkItem>
            </div>
            <button
              onClick={openResume}
              className={`btn bg-[oklch(var(--s))] hover:bg-[oklch(var(--s))]/85 text-white border-none mt-6 rounded-full px-7 shadow-lg transition-opacity duration-1000 ${fadeInIcons ? 'opacity-100' : 'opacity-0'}`}
            >
              <RiFileUserLine size={20} />
              Resume
            </button>
          </div>
          <div
            className={`w-64 h-64 md:w-80 md:h-80 mx-auto mt-4 rounded-full overflow-hidden ring-4 ring-[oklch(var(--s))] shadow-2xl transition-opacity duration-1000 ${fadeInImage ? 'opacity-100' : 'opacity-0'}`}
          >
            <img
              className="w-full h-full object-cover rounded-full"
              style={{ objectPosition: '50% 50%' }}
              src={ProfilePicture}
              alt="Sagarika Gupta"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Main;
