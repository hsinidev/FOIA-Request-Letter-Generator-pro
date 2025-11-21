import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- Helper Components defined outside Layout ---

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ title, onClose, children }) => {
  // Handle Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex justify-center items-center z-50 p-4 transition-opacity duration-300 modal-backdrop" onClick={onClose}>
      <div
        className="bg-[#120d1d] border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(120,50,255,0.2)] w-full max-w-4xl max-h-[85vh] overflow-y-auto transform transition-all duration-300 scale-100 relative animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-[#120d1d]/95 backdrop-blur border-b border-white/10 px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-8 text-gray-300 prose prose-invert prose-sm md:prose-base max-w-none leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

// Comprehensive content for modals to satisfy compliance requirements
const modalContent: Record<string, { title: string; content: React.ReactNode }> = {
    'About': { 
        title: 'About doodax.com', 
        content: (
            <div className="space-y-6">
                <p className="text-lg leading-relaxed">Welcome to <strong>doodax.com</strong>, your trusted resource for civic transparency. Our mission is simple: to empower every individual with the tools they need to exercise their rights under the Freedom of Information Act (FOIA).</p>
                <p>In a complex bureaucratic landscape, the right to know is often obstructed by the difficulty of the process. We remove those barriers. doodax.com provides a professional, privacy-centric interface that transforms complex legal requirements into simple, actionable documents.</p>
                
                <h3 className="text-xl font-bold text-white">Our Core Values</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-400">
                    <li><strong>Privacy First:</strong> We do not collect, store, or sell your data. All generation happens on your device.</li>
                    <li><strong>Accessibility:</strong> Government information belongs to the people. Accessing it should be free and easy.</li>
                    <li><strong>Transparency:</strong> We believe that an open government is an accountable government.</li>
                </ul>
                
                <div className="bg-white/5 p-6 rounded-lg border-l-4 border-purple-500 mt-6">
                    <p className="italic text-gray-300">"Information is the currency of democracy." – Thomas Jefferson</p>
                </div>
                
                <p className="pt-4">This project is proudly developed and maintained by <strong>HSINI MOHAMED</strong>, a developer committed to building digital public infrastructure that serves the common good.</p>
            </div>
        )
    },
    'Contact': { 
        title: 'Contact Us', 
        content: (
            <div className="space-y-6">
                <p>We value your feedback and are here to assist you. Whether you have a technical question, a suggestion for a new feature, or a media inquiry, please don't hesitate to reach out.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-white/10 shadow-lg">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            General Support
                        </h3>
                        <p className="text-gray-400 text-sm mb-2">For general inquiries and feedback:</p>
                        <a href="mailto:hsini.web@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors font-mono text-lg">hsini.web@gmail.com</a>
                    </div>

                    <div className="bg-gradient-to-br from-gray-900 to-black p-6 rounded-xl border border-white/10 shadow-lg">
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                            Website Info
                        </h3>
                        <p className="text-gray-400 text-sm mb-2">Official Domain:</p>
                        <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-pink-400 hover:text-pink-300 transition-colors font-mono text-lg">doodax.com</a>
                    </div>
                </div>
                
                <div className="mt-8 p-6 bg-white/5 rounded-xl">
                     <h3 className="text-lg font-semibold text-white mb-2">Business Address</h3>
                     <p>Please direct all physical mail correspondence to our electronic contact methods for the fastest response times. We operate globally with a digital-first approach.</p>
                </div>
            </div>
        )
    },
    'Guide': { 
        title: 'User Guide & FAQ', 
        content: (
            <div className="space-y-8">
                <div>
                    <h3 className="text-xl font-bold text-white mb-3">How to Use the FOIA Generator</h3>
                    <ol className="list-decimal pl-5 space-y-4 marker:text-purple-500">
                        <li className="pl-2">
                            <strong>Enter Requester Details:</strong> Provide your legal name and current mailing address. Federal agencies are required to send physical responses to this address.
                        </li>
                        <li className="pl-2">
                            <strong>Select Target Agency:</strong> Choose from our database of top federal agencies (DOJ, CIA, FBI) or select "Other" to manually input the address of a specific bureau.
                        </li>
                        <li className="pl-2">
                            <strong>Describe the Records:</strong> This is the most critical step. Be specific. Include date ranges, subject matter, and names of officials if known. A vague request (e.g., "All emails about aliens") will be rejected. A specific request (e.g., "Emails sent by Director X to Director Y regarding 'Project Blue' between Jan 1, 2022 and Jan 1, 2023") has a higher success rate.
                        </li>
                        <li className="pl-2">
                            <strong>Fee Waiver:</strong> If you are a journalist, researcher, or non-profit, check "Request Fee Waiver". You must explain how releasing this info benefits the public.
                        </li>
                        <li className="pl-2">
                            <strong>Generate & Send:</strong> Click generate. Review the text. Copy it into an email or print it to mail via USPS Certified Mail.
                        </li>
                    </ol>
                </div>
            </div>
        )
    },
    'Privacy Policy': { 
        title: 'Privacy Policy', 
        content: (
            <div className="space-y-4 text-sm md:text-base">
                <p><strong>Effective Date: October 26, 2023</strong></p>
                <p>At <strong>doodax.com</strong>, accessible from https://doodax.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by doodax.com and how we use it.</p>
                
                <h3 className="text-white font-bold text-lg mt-6">1. Zero-Knowledge Architecture</h3>
                <p>We utilize a "Zero-Knowledge" approach for our generator tool. When you enter personal information (Name, Address, Phone) into the FOIA generator forms:</p>
                <ul className="list-disc pl-5 text-gray-400">
                    <li>The data is processed <strong>strictly within your browser's local memory</strong> (Client-Side).</li>
                    <li>The data is <strong>NEVER</strong> sent to our servers.</li>
                    <li>We have no way to view, access, or store the text of the letters you generate.</li>
                </ul>

                <h3 className="text-white font-bold text-lg mt-6">2. Log Files</h3>
                <p>doodax.com follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as a part of hosting services' analytics. The information collected includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.</p>

                <h3 className="text-white font-bold text-lg mt-6">3. Cookies and Web Beacons</h3>
                <p>Like any other website, doodax.com uses "cookies". These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.</p>
                
                <h3 className="text-white font-bold text-lg mt-6">4. Third Party Privacy Policies</h3>
                <p>doodax.com's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information.</p>
                
                <h3 className="text-white font-bold text-lg mt-6">5. GDPR Data Protection Rights</h3>
                <p>We would like to make sure you are fully aware of all of your data protection rights. Every user is entitled to the right to access, rectification, erasure, restriction of processing, objection to processing, and data portability.</p>

                <p className="mt-4 border-t border-white/10 pt-4">If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us via email at <strong>hsini.web@gmail.com</strong>.</p>
            </div>
        ) 
    },
    'Terms of Service': { 
        title: 'Terms of Service', 
        content: (
             <div className="space-y-4 text-sm md:text-base">
                <p><strong>Last Updated: October 26, 2023</strong></p>
                <p>By accessing this website we assume you accept these terms and conditions. Do not continue to use doodax.com if you do not agree to take all of the terms and conditions stated on this page.</p>
                
                <h3 className="text-white font-bold text-lg mt-6">1. License</h3>
                <p>Unless otherwise stated, HSINI MOHAMED and/or its licensors own the intellectual property rights for all material on doodax.com. All intellectual property rights are reserved. You may access this from doodax.com for your own personal use subjected to restrictions set in these terms and conditions.</p>

                <h3 className="text-white font-bold text-lg mt-6">2. User Responsibilities</h3>
                <p>You are responsible for the accuracy of the information you input into the generator. You agree not to use this service to generate fraudulent, harassing, or illegal documents.</p>

                <h3 className="text-white font-bold text-lg mt-6">3. Disclaimer of Warranties</h3>
                <p>This website provides a tool to generate text based on standard templates. <strong>We are not a law firm, and we are not your attorney.</strong> The information and tools provided do not constitute legal advice. We make no warranties about the completeness, reliability, and accuracy of this information. Any action you take upon the information you find on this website (doodax.com) is strictly at your own risk.</p>

                <h3 className="text-white font-bold text-lg mt-6">4. Limitation of Liability</h3>
                <p>In no event shall doodax.com, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this Website.</p>
            </div>
        )
    },
    'DMCA': { 
        title: 'DMCA Policy', 
        content: (
            <div className="space-y-4">
                <p><strong>Digital Millennium Copyright Act Notice</strong></p>
                <p>doodax.com respects the intellectual property rights of others and expects its users to do the same. In accordance with the Digital Millennium Copyright Act of 1998 ("DMCA"), the text of which may be found on the U.S. Copyright Office website at http://www.copyright.gov/legislation/dmca.pdf, doodax.com will respond expeditiously to claims of copyright infringement committed using the doodax.com service that are reported to the doodax.com Designated Copyright Agent, identified in the sample notice below.</p>
                
                <div className="bg-white/5 p-6 rounded-lg border border-white/10 mt-4">
                    <h4 className="text-white font-bold mb-2">Designated Copyright Agent</h4>
                    <p>Attn: Copyright Agent / HSINI MOHAMED</p>
                    <p>Email: <a href="mailto:hsini.web@gmail.com" className="text-purple-400 hover:underline">hsini.web@gmail.com</a></p>
                    <p>Website: https://doodax.com</p>
                </div>
                
                <p>If you are a copyright owner, or are authorized to act on behalf of one, or authorized to act under any exclusive right under copyright, please report alleged copyright infringements taking place on or through the Site by completing the following DMCA Notice of Alleged Infringement and delivering it to the doodax.com Designated Copyright Agent.</p>
            </div>
        ) 
    },
};


// --- Main Layout Component ---

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  };

  // --- Nebula & Starfield Animation Logic with Swaying Effect ---
  const draw = useCallback((ctx: CanvasRenderingContext2D, stars: any[], clouds: any[]) => {
    // Clear with a slight fade for trail effect (very subtle)
    ctx.fillStyle = 'rgb(10, 5, 15)'; 
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Global Sway Time
    const time = Date.now() * 0.0005;
    
    // Create a "Swinging Universe" effect
    // We oscillate the "camera" position
    const cameraX = Math.sin(time * 0.5) * 40; 
    const cameraY = Math.cos(time * 0.3) * 25;

    // 1. Draw Multi-colored Nebula Clouds
    // Using screen blending for glow
    ctx.globalCompositeOperation = 'screen';
    
    clouds.forEach(cloud => {
        // Calculate visual position with parallax + camera sway
        // Clouds are "far away", so they move slightly with the sway
        const parallax = 0.05; 
        const visualX = cloud.x + (cameraX * parallax * 5) + cloud.offsetX;
        const visualY = cloud.y + (cameraY * parallax * 5) + cloud.offsetY;

        ctx.beginPath();
        const gradient = ctx.createRadialGradient(visualX, visualY, 0, visualX, visualY, cloud.radius);
        
        // Cloud colors with alpha
        gradient.addColorStop(0, cloud.color); 
        gradient.addColorStop(0.5, cloud.color.replace(/0\.\d+\)/, '0.03)')); 
        gradient.addColorStop(1, 'transparent'); 
        
        ctx.fillStyle = gradient;
        ctx.arc(visualX, visualY, cloud.radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Slow drift
        cloud.offsetX += cloud.vx;
        cloud.offsetY += cloud.vy;
        
        // Gentle rotation/morphing of radius (simulated breathing)
        // cloud.radius += Math.sin(time + cloud.x) * 0.2;
    });

    // 2. Draw Stars with Parallax Mouse Effect + Sway
    ctx.globalCompositeOperation = 'source-over';
    const mouseX = mouseRef.current.x;
    const mouseY = mouseRef.current.y;

    stars.forEach(star => {
        ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
        ctx.beginPath();
        
        // Parallax calculation: Mouse influence + Camera Sway
        // Stars closer (larger size) move MORE with the sway to create depth
        const depth = star.size * 0.5; 
        
        const mouseOffsetX = (mouseX - ctx.canvas.width / 2) * star.parallaxFactor;
        const mouseOffsetY = (mouseY - ctx.canvas.height / 2) * star.parallaxFactor;
        
        const swayOffsetX = cameraX * depth;
        const swayOffsetY = cameraY * depth;

        let finalX = star.x + mouseOffsetX + swayOffsetX;
        let finalY = star.y + mouseOffsetY + swayOffsetY;

        // Wrap logic needs to account for the offset so they don't pop
        // We just draw them; if they go off screen, that's fine for this effect
        
        ctx.arc(finalX, finalY, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Twinkle
        star.alpha += star.dAlpha;
        if (star.alpha <= 0.2 || star.alpha >= 1) star.dAlpha *= -1;
        
        // Natural drift
        star.y -= star.speed;
        if (star.y < -10) star.y = ctx.canvas.height + 10;
    });

    requestAnimationFrame(() => draw(ctx, stars, clouds));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const setup = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Stars: Tiny, white, with varied depth
        const stars = Array.from({ length: 300 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2, // Size relates to depth
            alpha: Math.random(),
            dAlpha: (Math.random() - 0.5) * 0.03,
            speed: Math.random() * 0.15 + 0.05,
            parallaxFactor: (Math.random() * 0.04) + 0.01
        }));

        // Multi-colored Nebula Clouds
        const colors = [
            'rgba(124, 58, 237, 0.12)',  // Violet
            'rgba(236, 72, 153, 0.1)',   // Pink
            'rgba(59, 130, 246, 0.1)',   // Blue
            'rgba(16, 185, 129, 0.08)',  // Emerald
            'rgba(139, 92, 246, 0.12)'   // Purple
        ];

        const clouds = Array.from({ length: 15 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            offsetX: 0,
            offsetY: 0,
            radius: Math.random() * 300 + 200,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: (Math.random() - 0.5) * 0.2,
            vy: (Math.random() - 0.5) * 0.2
        }));
        
        animationFrameId = requestAnimationFrame(() => draw(ctx, stars, clouds));
    }

    const handleResize = () => {
        cancelAnimationFrame(animationFrameId);
        setup();
    };
    
    setup();
    window.addEventListener('resize', handleResize);
    
    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
    };
  }, [draw]);


  const handleOpenModal = (modalName: string) => {
    setActiveModal(modalName);
  };
  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const navLinks = ['About', 'Contact', 'Guide', 'Privacy Policy', 'Terms of Service', 'DMCA'];

  return (
    <div 
        className="relative min-h-screen flex flex-col font-sans text-gray-100 overflow-x-hidden"
        onMouseMove={handleMouseMove}
    >
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full z-[-1] bg-[#0a0510]"></canvas>
      
      <div className="flex-grow flex flex-col">
        {/* Header */}
        <header className="py-4 px-4 sm:px-6 lg:px-8 bg-black/10 backdrop-blur-md sticky top-0 z-40 border-b border-white/5 transition-all duration-300">
          <nav className="container mx-auto flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {navLinks.map(link => (
                <button 
                    key={link} 
                    onClick={() => handleOpenModal(link)}
                    className="text-xs sm:text-sm font-medium text-gray-300 hover:text-white uppercase tracking-wider hover:scale-110 transition-all duration-300 relative group py-2"
                >
                    {link}
                    <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </button>
            ))}
          </nav>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {children}
        </main>

        {/* Footer */}
        <footer className="w-full py-12 px-4 text-center text-gray-400 text-sm border-t border-white/5 bg-black/40 backdrop-blur-xl mt-auto">
          <div className="container mx-auto flex flex-col items-center space-y-8">
              
              {/* Branding / Power By */}
              <div className="flex flex-col items-center space-y-3 animate-pulse-slow">
                  <p className="text-gray-400 font-medium tracking-wide">Powered by</p>
                  <a 
                    href="https://github.com/hsinidev" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="group relative inline-block"
                  >
                    <span className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 group-hover:to-purple-400 transition-all duration-500">
                        HSINI MOHAMED
                    </span>
                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
                  </a>
              </div>

              {/* Divider */}
              <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

              {/* Links */}
              <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-xs md:text-sm text-gray-500">
                  <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-300 transition-colors flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                      doodax.com
                  </a>
                  <span className="hidden md:inline text-gray-700">|</span>
                  <a href="mailto:hsini.web@gmail.com" className="hover:text-purple-300 transition-colors flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                      hsini.web@gmail.com
                  </a>
              </div>
              
              <p className="text-[11px] text-gray-600">
                  &copy; {new Date().getFullYear()} FOIA Generator | doodax.com. All rights reserved.
              </p>
          </div>
        </footer>
      </div>

      {activeModal && modalContent[activeModal] && (
        <Modal title={modalContent[activeModal].title} onClose={handleCloseModal}>
            {modalContent[activeModal].content}
        </Modal>
      )}
    </div>
  );
};

export default Layout;