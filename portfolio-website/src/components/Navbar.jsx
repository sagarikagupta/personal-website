import React, { useState, useEffect, useRef } from 'react';
import { AiOutlineMenu, AiOutlineClose, AiOutlineHome, AiOutlineProject, AiOutlineMail } from 'react-icons/ai';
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
        <div className={`navbar fixed top-0 left-0 right-0 w-full max-w-none px-4 md:px-8 z-50 transition-colors duration-300 border-b ${scrolled ? 'bg-[oklch(var(--n))]/70 backdrop-blur-md border-white/10 shadow-lg' : 'bg-[oklch(var(--n))]/40 backdrop-blur-md border-transparent'} text-primary-content`}>
            <div className={`flex-1 transition-opacity duration-1000 ${fadeInText ? "opacity-100" : "opacity-0"}`}>
                <a href='#main' className='btn btn-ghost py-2 px-2 flex items-center gap-2'>
                    <span className='flex items-center justify-center w-9 h-9 rounded-lg bg-[#111827] border border-[oklch(var(--s))] text-[oklch(var(--s))] font-bold text-sm'>SG</span>
                    <span className='hidden md:inline text-lg font-semibold text-white'>Sagarika Gupta</span>
                </a>
            </div>
            <div className="flex-none">
                <button onClick={handleNav} aria-label='Menu' className='absolute top-2.5 right-3 z-[99] md:hidden p-2 text-white'><AiOutlineMenu size={30} /></button>
                <div className={`md:block hidden z-10 transition-opacity duration-1000 ${fadeInText ? "opacity-100" : "opacity-0"}`}>
                    <div className='flex items-center'>
                        <a href='#main' className={linkClass('main')}>
                            <AiOutlineHome className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className='pl-2 text-lg'>Home</span>
                        </a>
                        <a href='#about' className={linkClass('about')}>
                            <GrProjects className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className='pl-2 text-lg whitespace-nowrap'>About Me</span>
                        </a>
                        <a href='#experience' className={linkClass('experience')}>
                            <BsPerson className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className='pl-2 text-lg'>Experience</span>
                        </a>
                        <a href='#projects' className={linkClass('projects')}>
                            <AiOutlineProject className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className='pl-2 text-lg'>Projects</span>
                        </a>
                        <a href='#skills' className={linkClass('skills')}>
                            <GiSkills className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className='pl-2 text-lg'>Skills</span>
                        </a>
                        <a href='#contact' className={linkClass('contact')}>
                            <AiOutlineMail className='drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]'  size={22} />
                            <span className='pl-2 text-lg'>Contact</span>
                        </a>
                    </div>
                </div>
            </div>
            <div className={`md:hidden fixed inset-0 z-40 transition-opacity duration-300 ${nav ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
                <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={handleNav} />
                <div className={`absolute top-0 right-0 h-full w-1/3 min-w-[220px] bg-[#0b2e2a] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${nav ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                        <span className="flex items-center gap-3">
                            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#111827] border border-[oklch(var(--s))] text-[oklch(var(--s))] font-bold text-sm">SG</span>
                            <span className="text-white font-semibold">Sagarika Gupta</span>
                        </span>
                        <button onClick={handleNav} aria-label="Close menu" className="p-2 text-white/80 hover:text-white"><AiOutlineClose size={24} /></button>
                    </div>
                    <nav className="flex flex-col px-4 py-4 gap-1">
                        {[['main','Home'],['about','About Me'],['experience','Experience'],['projects','Projects'],['skills','Skills'],['contact','Contact']].map(([id,label]) => (
                            <a key={id} href={`#${id}`} onClick={handleNav} className={`flex items-center justify-between text-base font-medium py-3.5 px-4 rounded-xl transition-colors ${active === id ? 'bg-[oklch(var(--s))]/15 text-[oklch(var(--s))]' : 'text-white/85 hover:bg-white/5'}`}>
                                {label}
                                {active === id && <span className="w-2 h-2 rounded-full bg-[oklch(var(--s))]" />}
                            </a>
                        ))}
                    </nav>
                    <div className="mt-auto px-6 py-6 border-t border-white/10">
                        <p className="text-sm text-white/50">Seeking Winter 2027 and Summer 2027 co-op roles</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar;
