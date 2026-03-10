import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Textify from 'textify.js';
import './index.css';
import ArrowSvg from './ARROW.svg';
import TextPressure from './TextPressure';

gsap.registerPlugin(ScrollTrigger);

function App() {
    const containerRef = useRef(null);
    const introRef = useRef(null);
    const cursorRef = useRef(null);

    useEffect(() => {
        // Initialize Lenis
        const lenis = new Lenis();

        lenis.on('scroll', ScrollTrigger.update);

        const updateLenis = (time) => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(updateLenis);

        gsap.ticker.lagSmoothing(0);

        // Custom Cursor Logic
        const cursor = cursorRef.current;

        // Using quickTo for smoother, high-performance tracking
        const xTo = gsap.quickTo(cursor, "x", { duration: 0.4, ease: "power3" }),
            yTo = gsap.quickTo(cursor, "y", { duration: 0.4, ease: "power3" });

        const moveCursor = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };

        window.addEventListener("mousemove", moveCursor);

        // Cursor color swap on red backgrounds (instant, no transition)
        const footer = document.querySelector('.montro-footer');
        const onFooterEnter = () => cursor.classList.add('cursor-on-red');
        const onFooterLeave = () => cursor.classList.remove('cursor-on-red');
        if (footer) {
            footer.addEventListener('mouseenter', onFooterEnter);
            footer.addEventListener('mouseleave', onFooterLeave);
        }

        // Hide cursor when mouse leaves the browser window
        document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
        document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });

        // Expand cursor on image hover
        const images = document.querySelectorAll('.content-image');
        images.forEach(img => {
            img.addEventListener('mouseenter', () => cursor.classList.add('cursor-expanded'));
            img.addEventListener('mouseleave', () => cursor.classList.remove('cursor-expanded'));
        });

        // Textify.js Animation
        new Textify({
            el: '.large-animation-3',
            splitType: 'lines',
            largeText: true,
            animation: {
                by: 'lines',
                stagger: 0.1, // Slightly slower stagger
                duration: 2.0, // Significantly longer duration for a slower feel
                ease: 'power4.out',
                transformOrigin: 'left top',
                animateProps: { "y": "0", "opacity": 0 }
            }
        }, gsap);

        // Basic GSAP Setup for slang-section
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.slang-section',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
            );

            // Common animation configuration
            const wrappers = gsap.utils.toArray('.image-reveal-wrapper');

            wrappers.forEach((wrapper) => {
                const img = wrapper.querySelector('img');
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: wrapper,
                        start: 'top 75%',
                        once: true,
                    }
                });

                // Check directional classes to define origin
                if (wrapper.classList.contains('reveal-left')) {
                    gsap.set(wrapper, { clipPath: 'inset(0% 100% 0% 0%)' });
                    gsap.set(img, { scale: 1.2, x: -50 });
                } else if (wrapper.classList.contains('reveal-right')) {
                    gsap.set(wrapper, { clipPath: 'inset(0% 0% 0% 100%)' });
                    gsap.set(img, { scale: 1.2, x: 50 });
                } else {
                    // Default / reveal-top
                    gsap.set(wrapper, { clipPath: 'inset(100% 0% 0% 0%)' });
                    gsap.set(img, { scale: 1.2, y: -50 });
                }

                // The Unveil Sequence
                tl.to(wrapper, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' })
                    .to(img, { scale: 1, x: 0, y: 0, duration: 1.5, ease: 'power4.inOut' }, '<');
            });
        }, containerRef);

        return () => {
            gsap.ticker.remove(updateLenis);
            lenis.destroy();
            window.removeEventListener("mousemove", moveCursor);
            ctx.revert();
        };
    }, []);

    return (
        <div className="container" ref={containerRef}>
            <div className="custom-cursor" ref={cursorRef}><span className="cursor-text">explore</span></div>
            <header className="header">
                <div className="header-logo">
                    <div className="logo-box">
                        <div className="logo-circle"></div>
                    </div>
                    <div className="logo-text">MONTRO</div>
                </div>
            </header>

            <section className="slang-section" ref={introRef}>
                <div className="slogan-wrapper">
                    <div className="slogan-circle"></div>
                    <h1>
                        art<br />direction<br />&amp; visual<br />strategy
                    </h1>
                </div>
            </section>

            <section className="paragraph-section">
                <p className="intro-paragraph large-animation-3">
                    Architecture is more than the creation of buildings; it is the<br />
                    shaping of experiences. Our studio approaches each project<br />
                    as an opportunity to translate ideas into <span className="highlight-text">spatial form, balancing</span><br />
                    <span className="highlight-text">innovation, functionality, and environmental awareness.</span><br />
                    Through careful attention to materials, light, and proportion, we<br />
                    design spaces that feel timeless while responding to the<br />
                    needs of contemporary life.
                </p>
            </section>

            <section className="gallery">
                <div className="gallery-full-width box-full">
                    <div className="image-reveal-wrapper reveal-top">
                        <img src="https://pub-a8aaf87b41a4461ba58bee624d9ef385.r2.dev/Project/1.webp" alt="Project Wide View" className="content-image" decoding="async" />
                    </div>
                </div>
                <div className="gallery-row">
                    <div className="box-gallery-left">
                        <div className="image-reveal-wrapper reveal-left">
                            <img src="https://pub-a8aaf87b41a4461ba58bee624d9ef385.r2.dev/Project/2.webp" alt="Project Shot 2" className="content-image" decoding="async" />
                        </div>
                    </div>
                    <div className="box-gallery-right">
                        <div className="image-reveal-wrapper reveal-right">
                            <img src="https://pub-a8aaf87b41a4461ba58bee624d9ef385.r2.dev/Project/3.webp" alt="Project Shot 3" className="content-image" decoding="async" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="content-row">
                <div className="content-text-col">
                    <div className="text-content-wrapper">
                        <p className="content-paragraph left-align large-animation-3">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>
                        <img src={ArrowSvg} alt="Arrow Graphic" className="decorator-arrow-right" />
                    </div>
                </div>
                <div className="content-image-col">
                    <div className="box-half">
                        <div className="image-reveal-wrapper reveal-right">
                            <img src="https://pub-a8aaf87b41a4461ba58bee624d9ef385.r2.dev/Project/4.webp" alt="Project Shot 4" className="content-image" decoding="async" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="content-row reverse">
                <div className="content-image-col">
                    <div className="box-half">
                        <div className="image-reveal-wrapper reveal-left">
                            <img src="https://pub-a8aaf87b41a4461ba58bee624d9ef385.r2.dev/Project/5.webp" alt="Interior Shot" className="content-image" decoding="async" />
                        </div>
                    </div>
                </div>
                <div className="content-text-col">
                    <div className="text-content-wrapper">
                        <img src={ArrowSvg} alt="Arrow Graphic" className="decorator-arrow-left" />
                        <p className="content-paragraph right-align large-animation-3">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Montro Interactive Footer */}
            <footer className="montro-footer">
                <div className="footer-links">
                    <a href="#">Home</a>
                    <a href="#">About Us</a>
                    <a href="#">Works</a>
                    <a href="#">Contact Us</a>
                    <a href="#">Interior</a>
                </div>
                <div className="footer-title-container">
                    <TextPressure
                        text="MONTRO"
                        flex={true}
                        alpha={false}
                        stroke={false}
                        width={true}
                        weight={true}
                        italic={true}
                        textColor="#ffffff"
                    />
                </div>
                <div className="footer-circle-container">
                    <div className="footer-circle"></div>
                </div>
            </footer>
        </div>
    );
}

export default App;
