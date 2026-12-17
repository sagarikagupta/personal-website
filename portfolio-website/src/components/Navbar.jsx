import React, { useState, useEffect, useRef } from 'react';
import { AiOutlineMenu, AiOutlineHome, AiOutlineProject, AiOutlineMail } from 'react-icons/ai';
import { BsPerson } from 'react-icons/bs';
import { GrProjects } from 'react-icons/gr';
import { GiSkills } from "react-icons/gi";

const Navbar = () => {
    const paragraphRef = useRef(null);

    const [nav, setNav] = useState(false);
    const handleNav = () => {
        setNav(!nav);
    };

    const [fadeInMain, setFadeInMain] = useState(false);
    const [fadeInText, setFadeInText] = useState(false);

    useEffect(() => {
        const timeoutIdMain = setTimeout(() => setFadeInMain(true), 900);
        const timeoutIdText = setTimeout(() => setFadeInText(true), 900);

        return () => {
            clearTimeout(timeoutIdMain);
            clearTimeout(timeoutIdText);
        };
    }, []);

    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState('main');

    useEffect(() => {
        const sections = ['main', 'about', 'experience', 'projects', 'skills', 'contact'];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: '-40% 0px -55% 0px' }
        );
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const linkClass = (id) =>
        `flex items-center mr-2 px-3 py-1.5 rounded-full hover:scale-105 transition-all duration-100 ease-out ${active === id ? 'bg-[oklch(var(--s))]/20 text-[oklch(var(--s))]' : 'text-white hover:bg-white/10'}`;

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className={`navbar fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[oklch(var(--n))]/70 backdrop-blur-md shadow-lg' : 'bg-transparent'} text-primary-content`}>
            <div className={`flex-1 transition-opacity duration-1000 ${fadeInText ? "opacity-100" : "opacity-0"}`}>
                <a className={`btn btn-ghost text-2xl py-2 drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] ${scrolled ? 'text-white' : 'text-white'}`}>
                    Sagarika Gupta
                </a>
            </div>
            <div className="flex-none">
                <AiOutlineMenu onClick={handleNav} className='absolute top-4 right-4 z-[99] md:hidden' />
                <div className={`md:block hidden z-10 transition-opacity duration-1000 ${fadeInText ? "opacity-100" : "opacity-0"}`}>
                    <div className='flex items-center'>
                        <a href='#main' className={linkClass('main')}>
                            <AiOutlineHome className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className={`pl-2 text-lg drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] ${scrolled ? 'text-white' : 'text-white'}`}>Home</span>
                        </a>
                        <a href='#about' className={linkClass('about')}>
                            <GrProjects className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className={`pl-2 text-lg whitespace-nowrap drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] ${scrolled ? 'text-white' : 'text-white'}`}>About Me</span>
                        </a>
                        <a href='#experience' className={linkClass('experience')}>
                            <BsPerson className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className='pl-2 text-lg drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] '>Experience</span>
                        </a>
                        <a href='#projects' className={linkClass('projects')}>
                            <AiOutlineProject className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className={`pl-2 text-lg drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] ${scrolled ? 'text-white' : 'text-white'}`}>Projects</span>
                        </a>
                        <a href='#skills' className={linkClass('skills')}>
                            <GiSkills className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className={`pl-2 text-lg drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] ${scrolled ? 'text-white' : 'text-white'}`}>Skills</span>
                        </a>
                        <a href='#contact' className={linkClass('contact')}>
                            <AiOutlineMail className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className={`pl-2 text-lg drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] ${scrolled ? 'text-white' : 'text-white'}`}>Contact</span>
                        </a>
                    </div>
                </div>
            </div>
            {nav && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-[oklch(var(--n))]/90 backdrop-blur-md flex flex-col items-center py-4 space-y-4 z-50">
                    <a href='#main' onClick={handleNav} className='text-white text-lg'>Home</a>
                    <a href='#about' onClick={handleNav} className='text-white text-lg'>About Me</a>
                    <a href='#experience' onClick={handleNav} className='text-white text-lg'>Experience</a>
                    <a href='#projects' onClick={handleNav} className='text-white text-lg'>Projects</a>
                    <a href='#skills' onClick={handleNav} className='text-white text-lg'>Skills</a>
                    <a href='#contact' onClick={handleNav} className='text-white text-lg'>Contact</a>
                </div>
            )}
        </div>
    )
}

export default Navbar;
