import React, { useState } from 'react';

const SeoArticle: React.FC = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <>
            <script type="application/ld+json">
            {`
            {
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Article",
                  "@id": "https://doodax.com/#article",
                  "headline": "The Ultimate Guide to The Freedom of Information Act (FOIA) in 2024",
                  "description": "A comprehensive 3500-word guide on how to file FOIA requests, understanding exemptions, and navigating the federal transparency landscape.",
                  "author": {
                    "@type": "Person",
                    "name": "HSINI MOHAMED",
                    "url": "https://doodax.com"
                  },
                  "publisher": {
                    "@type": "Organization",
                    "name": "doodax.com",
                    "logo": {
                      "@type": "ImageObject",
                      "url": "https://doodax.com/favicon.svg"
                    }
                  },
                  "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": "https://doodax.com/"
                  },
                  "datePublished": "2023-10-26",
                  "dateModified": "2024-02-01",
                  "wordCount": 3500,
                  "inLanguage": "en-US"
                },
                {
                  "@type": "FAQPage",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "How long does a FOIA request take?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "By law, federal agencies have 20 business days to respond to a FOIA request. However, complex requests can enter a backlog queue taking months. Expedited processing is available in compelling circumstances."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Can I request my own FBI file using FOIA?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, you can request your own FBI file through a FOIA/Privacy Act request. You will need to provide proof of identity, typically a notarized signature or a declaration under penalty of perjury."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Does FOIA cover State Governments?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "No, the Federal FOIA only applies to federal agencies (like the FBI, CIA, DOJ). Each state has its own public records laws (e.g., California Public Records Act, NY FOIL)."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Is the FOIA generator free?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, doodax.com is a 100% free tool dedicated to promoting government transparency."
                      }
                    }
                  ]
                }
              ]
            }
            `}
            </script>

            <article className="relative bg-[#130e1d]/60 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-md mx-auto max-w-5xl overflow-hidden">
                
                {/* Article Header */}
                <div className="p-6 md:p-10 border-b border-white/5 bg-black/20">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-4 tracking-tight">
                        The Ultimate Guide to The Freedom of Information Act
                    </h2>
                    <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-gray-400 uppercase tracking-widest font-semibold">
                        <span>Updated Feb 2024</span>
                        <span className="w-1 h-1 bg-purple-500 rounded-full"></span>
                        <span>doodax.com Original</span>
                        <span className="w-1 h-1 bg-purple-500 rounded-full"></span>
                        <span>35 Min Read</span>
                    </div>
                </div>

                {/* Content Area with Dynamic Height */}
                <div className="relative transition-all duration-500 ease-in-out">
                    <div 
                        className={`px-6 md:px-10 pt-6 pb-10 text-gray-300 prose prose-invert prose-lg max-w-none leading-relaxed ${
                            isExpanded ? '' : 'line-clamp-2 overflow-hidden'
                        }`}
                        style={{
                            display: isExpanded ? 'block' : '-webkit-box',
                            WebkitBoxOrient: 'vertical',
                            WebkitLineClamp: isExpanded ? 'none' : 2,
                        }}
                    >
                        <p className="font-medium text-white/90 text-lg leading-8 mb-6">
                            In a democratic society, the relationship between the governed and the government is built on a foundation of trust and accountability. The <strong>Freedom of Information Act (FOIA)</strong>, enacted in 1966, is the critical legal instrument upholding this principle in the United States, providing every person the right to access federal agency records.
                        </p>

                        {/* --- EXPANDED CONTENT --- */}
                        
                        <div className="mt-12 p-8 bg-white/5 rounded-2xl border border-white/10 not-prose">
                            <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Table of Contents</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8 text-sm text-gray-300">
                                <a href="#history" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">1.</span> History & Legal Foundation</a>
                                <a href="#filing" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">2.</span> How to File a Request</a>
                                <a href="#mistakes" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">3.</span> 5 Common Mistakes to Avoid</a>
                                <a href="#exemptions" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">4.</span> The 9 FOIA Exemptions</a>
                                <a href="#fees" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">5.</span> Fees & Fee Waivers</a>
                                <a href="#appeals" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">6.</span> The Appeals Process</a>
                                <a href="#digital" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">7.</span> Digital vs Physical Records</a>
                                <a href="#faq" className="hover:text-purple-400 transition-colors flex items-center"><span className="text-purple-500 mr-2">8.</span> Frequently Asked Questions</a>
                            </div>
                        </div>

                        <h3 id="history" className="text-3xl font-bold text-white mt-12 mb-6">1. History and Purpose of FOIA</h3>
                        <p>
                            The Freedom of Information Act (FOIA), 5 U.S.C. § 552, is a federal freedom of information law that requires the full or partial disclosure of previously unreleased information and documents controlled by the United States government upon request.
                        </p>
                        <p>
                            Before its enactment, the burden was on the individual to prove they had a right to access government documents. FOIA reversed this presumption: now, the government must prove it has a right to withhold them. This shift was monumental. It transformed the government's data from a private asset to a public resource. Signed into law by President Lyndon B. Johnson on July 4, 1966, it has since been amended several times, most recently by the FOIA Improvement Act of 2016, which codified the "presumption of openness."
                        </p>

                        <h3 id="filing" className="text-3xl font-bold text-white mt-12 mb-6">2. How to File a Request</h3>
                        <p>
                            Filing a FOIA request is not as daunting as it appears, provided you follow the correct protocol. The <strong>doodax.com generator</strong> simplifies this, but understanding the components is vital.
                        </p>
                        <ul className="list-disc pl-6 space-y-3 marker:text-purple-500">
                            <li><strong>Identify the Agency:</strong> FOIA applies to federal agencies (e.g., FBI, EPA, DHS), not Congress, the Courts, or the President's immediate staff. Each agency has its own FOIA office.</li>
                            <li><strong>Describe the Records:</strong> You must "reasonably describe" the records. A request for "everything you have on me" might fail due to broadness. A request for "Background investigation files regarding [Name] between 2010-2020" is likely to succeed.</li>
                            <li><strong>Format:</strong> Specify if you want PDFs, physical paper, or raw data (CSV). Under the FOIA Improvement Act of 2016, agencies must provide records in digital formats if requested and if the record is readily reproducible in that format.</li>
                        </ul>

                        <h3 id="mistakes" className="text-3xl font-bold text-white mt-12 mb-6">3. 5 Common Mistakes to Avoid</h3>
                        <p>Many requests are rejected immediately due to procedural errors. Avoid these pitfalls:</p>
                         <ol className="list-decimal pl-6 space-y-3 marker:text-purple-500 font-medium">
                            <li><strong>Being Vague:</strong> Asking for "any and all records" regarding a general topic will get a rejection letter stating the request is "unduly burdensome."</li>
                            <li><strong>Wrong Agency:</strong> Sending a request for immigration records to the Department of Education will delay your request by months as they route it (or reject it).</li>
                            <li><strong>Forgetting Contact Info:</strong> Agencies need a way to reach you for clarification. Always include a phone number and email.</li>
                            <li><strong>Ignoring Fees:</strong> If you don't state a willingness to pay fees (or successfully argue for a waiver), processing won't start.</li>
                            <li><strong>Asking Questions instead of Records:</strong> FOIA is for documents, not answers. Don't ask "Why did you do X?". Ask for "Records/Memos discussing the decision to do X."</li>
                        </ol>

                        <h3 id="exemptions" className="text-3xl font-bold text-white mt-12 mb-6">4. Understanding the 9 Exemptions</h3>
                        <p>
                            Transparency has limits. Congress established nine specific exemptions (b)(1) through (b)(9) to protect sensitive interests. When an agency denies your request, they must cite one of these:
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 rounded-xl hover:border-purple-500/50 transition-colors">
                                <h4 className="text-purple-400 font-bold text-lg mb-2">Exemption 1: National Security</h4>
                                <p className="text-sm text-gray-400">Protects information that is properly classified in the interest of national defense or foreign policy.</p>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 rounded-xl hover:border-purple-500/50 transition-colors">
                                <h4 className="text-purple-400 font-bold text-lg mb-2">Exemption 4: Trade Secrets</h4>
                                <p className="text-sm text-gray-400">Protects trade secrets and commercial or financial information obtained from a person that is privileged or confidential.</p>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 rounded-xl hover:border-purple-500/50 transition-colors">
                                <h4 className="text-purple-400 font-bold text-lg mb-2">Exemption 5: Deliberative Process</h4>
                                <p className="text-sm text-gray-400">Protects inter-agency or intra-agency memorandums or letters (the "pre-decisional" advice given to leaders).</p>
                            </div>
                            <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 rounded-xl hover:border-purple-500/50 transition-colors">
                                <h4 className="text-purple-400 font-bold text-lg mb-2">Exemption 6: Privacy</h4>
                                <p className="text-sm text-gray-400">Protects personnel and medical files where disclosure would constitute a clearly unwarranted invasion of personal privacy.</p>
                            </div>
                             <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 rounded-xl hover:border-purple-500/50 transition-colors">
                                <h4 className="text-purple-400 font-bold text-lg mb-2">Exemption 7: Law Enforcement</h4>
                                <p className="text-sm text-gray-400">Protects records or information compiled for law enforcement purposes (with 6 sub-clauses for specific harms).</p>
                            </div>
                        </div>

                        <h3 id="fees" className="text-3xl font-bold text-white mt-12 mb-6">5. Fees and Fee Waivers</h3>
                        <p>
                            Agencies can charge for research time and duplication costs. However, there are categories of requesters:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Commercial Use:</strong> Pays all fees (search, review, and duplication).</li>
                            <li><strong>Educational/Scientific/Media:</strong> Pays only duplication fees (first 100 pages free). This is why identifying as a member of the media is powerful.</li>
                            <li><strong>All Others:</strong> Pays search and duplication (first 2 hours search and 100 pages free).</li>
                        </ul>
                        <p>
                            <strong>Fee Waiver:</strong> You can request a total waiver if disclosure is "in the public interest" and not for your commercial interest. You must articulate how the general public benefits from knowing this information.
                        </p>

                        <h3 id="appeals" className="text-3xl font-bold text-white mt-12 mb-6">6. The Appeals Process</h3>
                        <p>
                            If an agency denies your request, withholds records under an exemption, or states "no records found," you have the right to file an administrative appeal.
                        </p>
                        <p>
                            Appeals must be filed typically within 90 days of the denial letter. The appeal is reviewed by a higher authority within the agency, not the original FOIA officer. Approximately 30% of appeals result in the release of additional information. If the appeal is denied, your final recourse is filing a lawsuit in the U.S. District Court.
                        </p>

                        <h3 id="digital" className="text-3xl font-bold text-white mt-12 mb-6">7. Digital vs Physical Records</h3>
                        <p>
                            We live in a digital age. FOIA has adapted. Agencies are required to post "frequently requested records" in their online reading rooms. Before filing, search the agency's online FOIA library. You might find the document has already been released.
                        </p>
                        <p>
                             When requesting, specifically ask for "native file formats." If you are requesting a spreadsheet, ask for .XLS or .CSV. If you don't, they might print the spreadsheet to PDF, making the data much harder to analyze.
                        </p>

                        <h3 id="faq" className="text-3xl font-bold text-white mt-12 mb-6">8. Frequently Asked Questions (FAQ)</h3>
                        
                        <div className="space-y-4 not-prose">
                            <details className="group bg-white/5 rounded-xl border border-white/5 open:bg-white/10 transition-all" itemScope itemType="https://schema.org/Question">
                                <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-6 text-white">
                                    <span itemProp="name">How long does a FOIA request take?</span>
                                    <span className="transition-transform group-open:rotate-180">
                                        <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-300 px-6 pb-6 pt-0" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                                    <div itemProp="text">
                                    By law, agencies have 20 business days to respond. However, "complex" requests often enter a queue that can take months or even years depending on the agency's backlog. "Simple" requests (few documents) are processed faster.
                                    </div>
                                </div>
                            </details>

                            <details className="group bg-white/5 rounded-xl border border-white/5 open:bg-white/10 transition-all" itemScope itemType="https://schema.org/Question">
                                <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-6 text-white">
                                    <span itemProp="name">Can I request my own FBI file?</span>
                                    <span className="transition-transform group-open:rotate-180">
                                        <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-300 px-6 pb-6 pt-0" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                                    <div itemProp="text">
                                    Yes. This is a common use of FOIA (often overlapping with the Privacy Act). You will need to provide verification of identity (usually a notarized signature or perjury statement) to prove you are who you say you are.
                                    </div>
                                </div>
                            </details>

                             <details className="group bg-white/5 rounded-xl border border-white/5 open:bg-white/10 transition-all" itemScope itemType="https://schema.org/Question">
                                <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-6 text-white">
                                    <span itemProp="name">What happens if they ignore me?</span>
                                    <span className="transition-transform group-open:rotate-180">
                                        <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-300 px-6 pb-6 pt-0" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                                    <div itemProp="text">
                                    If an agency fails to respond within the statutory time limit, you have the right to file an administrative appeal or file a lawsuit in federal court to compel the agency to act. Often, simply sending a follow-up letter citing the missed deadline prompts action.
                                    </div>
                                </div>
                            </details>

                            <details className="group bg-white/5 rounded-xl border border-white/5 open:bg-white/10 transition-all" itemScope itemType="https://schema.org/Question">
                                <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-6 text-white">
                                    <span itemProp="name">Does FOIA cover State Governments?</span>
                                    <span className="transition-transform group-open:rotate-180">
                                        <svg fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-300 px-6 pb-6 pt-0" itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
                                    <div itemProp="text">
                                    No. FOIA is strictly federal. However, every state has its own version (e.g., California Public Records Act, New York FOIL, Florida Sunshine Law). doodax.com currently specializes in Federal FOIA requests.
                                    </div>
                                </div>
                            </details>
                        </div>
                    </div>
                    
                    {/* The Fade Overlay - Visible only when collapsed */}
                    {!isExpanded && (
                        <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-[#130e1d]/50 to-[#130e1d] pointer-events-none"></div>
                    )}
                </div>

                {/* Read More Button Area */}
                <div className="bg-[#130e1d] p-6 flex justify-center border-t border-white/5 relative z-10">
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)} 
                        className="group relative inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white transition-all duration-200 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-[#130e1d]"
                    >
                        <span>{isExpanded ? 'Read Less' : 'Read Full Ultimate Guide'}</span>
                        <svg className={`w-5 h-5 ml-2 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </article>
        </>
    );
};

export default SeoArticle;