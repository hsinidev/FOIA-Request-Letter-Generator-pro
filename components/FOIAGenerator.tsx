import React, { useState, useEffect } from 'react';
import { generateFOIALetter } from '../lib/FOIATemplate';
import type { FOIAData } from '../types';

const FOIAGenerator: React.FC = () => {
    const defaultData: FOIAData = {
        requesterName: '',
        requesterAddress: '',
        requesterPhone: '',
        requesterEmail: '',
        agencyName: 'Department of Justice',
        agencyAddress: '950 Pennsylvania Avenue, NW\nWashington, DC 20530-0001',
        documentDescription: '',
        isFeeWaiver: false,
        feeWaiverJustification: '',
        requestedFormat: 'Electronic PDF',
    };

    const [formData, setFormData] = useState<FOIAData>(defaultData);
    const [generatedText, setGeneratedText] = useState('');
    const [copyButtonText, setCopyButtonText] = useState('Copy Text');
    const [loaded, setLoaded] = useState(false);

    // Load from LocalStorage on mount
    useEffect(() => {
        const savedData = localStorage.getItem('foia_form_data');
        if (savedData) {
            try {
                setFormData(JSON.parse(savedData));
            } catch (e) {
                console.error("Failed to parse saved form data");
            }
        }
        setLoaded(true);
    }, []);

    // Save to LocalStorage on change
    useEffect(() => {
        if (loaded) {
            localStorage.setItem('foia_form_data', JSON.stringify(formData));
        }
    }, [formData, loaded]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleAgencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { value } = e.target;
        const agencyMap: Record<string, string> = {
            'Department of Justice': '950 Pennsylvania Avenue, NW\nWashington, DC 20530-0001',
            'Department of Defense': '1000 Defense Pentagon\nWashington, DC 20301-1000',
            'Department of State': '2201 C Street NW\nWashington, DC 20520',
            'Federal Bureau of Investigation (FBI)': '935 Pennsylvania Avenue, NW\nWashington, D.C. 20535-0001',
            'Central Intelligence Agency (CIA)': 'Office of Public Affairs\nWashington, D.C. 20505',
            'Other': '',
        };
        setFormData(prev => ({
            ...prev,
            agencyName: value,
            agencyAddress: agencyMap[value] || '',
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const letter = generateFOIALetter(formData);
        setGeneratedText(letter);
        setTimeout(() => {
            document.getElementById('generated-letter-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };
    
    const handleCopy = () => {
        if(generatedText) {
            navigator.clipboard.writeText(generatedText).then(() => {
                setCopyButtonText('Copied!');
                setTimeout(() => setCopyButtonText('Copy Text'), 2000);
            }, () => {
                setCopyButtonText('Failed to copy');
                setTimeout(() => setCopyButtonText('Copy Text'), 2000);
            });
        }
    };
    
    const handlePrint = () => {
        window.print();
    };

    const handleReset = () => {
        if (window.confirm("Are you sure you want to clear all fields?")) {
            setFormData(defaultData);
            setGeneratedText('');
            localStorage.removeItem('foia_form_data');
        }
    };

    const inputStyle = "w-full bg-gray-900/50 border border-white/20 rounded-md p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-all duration-200 shadow-sm";
    const labelStyle = "block text-sm font-medium text-gray-300 mb-2";

    const FormSection: React.FC<{title: string, children: React.ReactNode}> = ({title, children}) => (
        <div className="space-y-4">
            <h2 className="text-xl font-bold text-white border-b border-white/20 pb-2 mb-4">{title}</h2>
            <div className="space-y-4">{children}</div>
        </div>
    );

    if (!loaded) return null;

    return (
        <section className="bg-gray-900/60 border border-white/10 rounded-xl shadow-2xl p-6 md:p-8 backdrop-blur-lg">
            
            {/* Print-only view */}
            <div id="printable-area" className="hidden">
                {generatedText}
            </div>

            <div className="flex justify-end mb-4">
                 <button type="button" onClick={handleReset} className="text-xs text-gray-500 hover:text-red-400 transition-colors underline">
                    Reset Form
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    <FormSection title="1. Requester Info">
                        <div>
                            <label htmlFor="requesterName" className={labelStyle}>Full Name</label>
                            <input type="text" id="requesterName" name="requesterName" value={formData.requesterName} onChange={handleInputChange} className={inputStyle} required placeholder="Jane Doe" />
                        </div>
                        <div>
                            <label htmlFor="requesterAddress" className={labelStyle}>Mailing Address</label>
                            <textarea id="requesterAddress" name="requesterAddress" value={formData.requesterAddress} onChange={handleInputChange} rows={3} className={inputStyle} required placeholder="123 Liberty Lane&#10;City, State, Zip Code"></textarea>
                        </div>
                        <div>
                            <label htmlFor="requesterPhone" className={labelStyle}>Phone Number</label>
                            <input type="tel" id="requesterPhone" name="requesterPhone" value={formData.requesterPhone} onChange={handleInputChange} className={inputStyle} placeholder="(555) 123-4567" />
                        </div>
                        <div>
                            <label htmlFor="requesterEmail" className={labelStyle}>Email Address</label>
                            <input type="email" id="requesterEmail" name="requesterEmail" value={formData.requesterEmail} onChange={handleInputChange} className={inputStyle} required placeholder="jane@example.com" />
                        </div>
                    </FormSection>

                    <FormSection title="2. Target Agency & Request">
                        <div>
                            <label htmlFor="agencyName" className={labelStyle}>Federal Department / Agency</label>
                            <select id="agencyName" name="agencyName" value={formData.agencyName} onChange={handleAgencyChange} className={inputStyle}>
                                <option>Department of Justice</option>
                                <option>Department of Defense</option>
                                <option>Department of State</option>
                                <option>Federal Bureau of Investigation (FBI)</option>
                                <option>Central Intelligence Agency (CIA)</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="agencyAddress" className={labelStyle}>Agency Name & FOIA Office Address</label>
                            <textarea id="agencyAddress" name="agencyAddress" value={formData.agencyAddress} onChange={handleInputChange} rows={3} className={inputStyle} required placeholder="Enter agency name and full address if 'Other' is selected."></textarea>
                        </div>
                        <div>
                            <label htmlFor="documentDescription" className={labelStyle}>Description of Records Requested</label>
                            <textarea id="documentDescription" name="documentDescription" value={formData.documentDescription} onChange={handleInputChange} rows={8} className={inputStyle} required placeholder="Be as specific as possible. Include dates, subjects, names, and any relevant identifiers. e.g. 'All email correspondence sent by Director Smith regarding Project Alpha between Jan 1 2022 and Dec 31 2022.'"></textarea>
                        </div>
                    </FormSection>
                </div>
                
                <FormSection title="3. Fees & Format">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 items-start">
                        <div className="space-y-4">
                            <div className="flex items-start bg-gray-900/50 p-4 rounded-md border border-white/20 transition-colors hover:bg-gray-800/50">
                                <div className="flex items-center h-5">
                                <input type="checkbox" id="isFeeWaiver" name="isFeeWaiver" checked={formData.isFeeWaiver} onChange={handleInputChange} className="h-4 w-4 text-indigo-500 bg-gray-700 border-gray-500 rounded focus:ring-indigo-500 cursor-pointer" />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label htmlFor="isFeeWaiver" className="font-medium text-white cursor-pointer">Request Fee Waiver/Reduction</label>
                                    <p className="text-gray-400 text-xs mt-1">Check this if release of information is in the public interest and not for commercial gain.</p>
                                </div>
                            </div>
                            {formData.isFeeWaiver && (
                                <div className="animate-fadeIn">
                                    <label htmlFor="feeWaiverJustification" className={labelStyle}>Fee Waiver Justification</label>
                                    <textarea id="feeWaiverJustification" name="feeWaiverJustification" value={formData.feeWaiverJustification} onChange={handleInputChange} rows={5} className={inputStyle} placeholder="Explain how this information will benefit the general public's understanding of government operations."></textarea>
                                </div>
                            )}
                        </div>
                         <div>
                            <label htmlFor="requestedFormat" className={labelStyle}>Requested Format</label>
                            <select id="requestedFormat" name="requestedFormat" value={formData.requestedFormat} onChange={handleInputChange} className={inputStyle}>
                                <option>Electronic PDF</option>
                                <option>Hard Copy</option>
                                <option>Digital Files (e.g., CSV, TXT)</option>
                            </select>
                        </div>
                    </div>
                </FormSection>

                <div>
                    <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 px-4 rounded-lg transition-all duration-200 text-lg shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transform hover:scale-[1.02]">
                        Generate Formal FOIA Request
                    </button>
                </div>
            </form>

            {generatedText && (
                <div id="generated-letter-section" className="mt-12 pt-8 border-t border-white/20">
                    <div className="flex items-center justify-between mb-4">
                         <h2 className="text-2xl font-bold text-white">Your Generated FOIA Letter</h2>
                         <div className="flex gap-2">
                             <button onClick={handlePrint} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition-colors text-sm flex items-center gap-2">
                                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                                 Print Letter
                             </button>
                             <button onClick={handleCopy} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors text-sm min-w-[100px]">
                                 {copyButtonText}
                             </button>
                         </div>
                    </div>
                    
                    <div className="bg-gray-900/70 border border-white/20 rounded-md shadow-inner relative group">
                        <textarea
                            readOnly
                            value={generatedText}
                            className="w-full h-[500px] p-6 bg-transparent text-gray-300 font-mono text-sm border-0 focus:ring-0 resize-y leading-relaxed"
                            spellCheck="false"
                        ></textarea>
                        <div className="flex flex-col sm:flex-row items-center justify-between p-3 bg-gray-800/80 border-t border-white/20 rounded-b-md gap-4">
                             <p className="text-xs text-yellow-400 font-semibold text-center sm:text-left">
                                DISCLAIMER: This is a template. Review carefully before sending.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default FOIAGenerator;