'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
    ArrowDown,
    Upload,
    Play,
    CheckCircle,
    ChevronRight,
    FileImage,
    FileText,
    Volume2,
    Terminal,
    Loader2,
    Edit2,
    Save,
    RefreshCw,
    Cpu,
    Globe
} from 'lucide-react';

// --- API Service Layer ---
// EDIT HERE: Replace mock logic with your actual API calls.
const BhashiniService = {
    // 1. Layout Analysis
    analyzeLayout: async (imageUrl) => {
        // TODO: Replace with fetch('YOUR_LAYOUT_API', { method: 'POST', body: ... })
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    regions: [{ id: 1, type: 'text_block', box: [10, 15, 200, 150] }],
                    status: 'success'
                });
            }, 1000);
        });
    },

    // 2. OCR Service
    performOCR: async (imageBlob) => {
        // TODO: Replace with fetch('YOUR_OCR_API', { method: 'POST', body: ... })
        return new Promise((resolve) => {
            setTimeout(() => {
                // returning simple valid Hindi text for functional testing
                resolve({
                    text: "नमस्ते भारत! यह भाषिनी प्लेटफॉर्म का परीक्षण है।",
                    detectedLang: "hi_IN",
                    confidence: 0.99
                });
            }, 1500);
        });
    },

    // 3. Machine Translation Service
    translateText: async (text, sourceLang, targetLang) => {
        // TODO: Replace with fetch('YOUR_MT_API', { method: 'POST', body: ... })
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simple logic to ensure the app "works" logically based on input
                if (text.includes("नमस्ते")) {
                    resolve("Hello India! This is a test of the Bhashini Platform.");
                } else {
                    resolve("Translated output will appear here. (Connect API for dynamic translation)");
                }
            }, 1500);
        });
    },

    // 4. TTS Service (Browser Native Fallback)
    speakText: (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            // Attempt to use a natural sounding voice if available
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.lang.includes('en') && v.name.includes('Google')) || voices[0];
            utterance.voice = preferredVoice;
            utterance.rate = 1;
            window.speechSynthesis.speak(utterance);
            return true;
        }
        return false;
    }
};

// --- Helper Components ---

const Button = ({ onClick, disabled, children, icon: Icon, variant = 'primary', className = '', size = 'md' }) => {
    const baseStyle = "flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-300 transform active:scale-95";
    const sizes = { sm: "px-3 py-1.5 text-xs", md: "px-6 py-3 text-sm" };
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:shadow-xl",
        secondary: "bg-white text-gray-900 border border-gray-200 hover:border-blue-400 hover:bg-blue-50 shadow-sm",
        outline: "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white",
        ghost: "text-gray-500 hover:text-blue-600 hover:bg-blue-50"
    };

    return (
        <button onClick={onClick} disabled={disabled} className={`${baseStyle} ${sizes[size]} ${variants[variant]} ${className}`}>
            {Icon && <Icon size={size === 'sm' ? 14 : 18} />}
            {children}
        </button>
    );
};

const EditableTextArea = ({ label, value, onChange, readOnly = false, badge }) => {
    const [isEditing, setIsEditing] = useState(false);
    const textareaRef = useRef(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [value]);

    return (
        <div className={`group relative bg-white p-6 rounded-xl shadow-sm border-2 transition-all duration-300 ${isEditing ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-gray-100 hover:border-gray-300'}`}>
            <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-2">
                    {label}
                </label>
                <div className="flex items-center gap-2">
                    {badge && (
                        <span className="text-[10px] font-mono bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                            <Globe size={10} /> {badge}
                        </span>
                    )}
                    {!readOnly && (
                        <button onClick={() => setIsEditing(!isEditing)} className="text-gray-400 hover:text-blue-600 transition-colors">
                            {isEditing ? <CheckCircle size={16} /> : <Edit2 size={16} />}
                        </button>
                    )}
                </div>
            </div>
            <textarea
                ref={textareaRef}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                readOnly={!isEditing && !readOnly}
                className={`w-full bg-transparent resize-none outline-none font-serif text-lg leading-relaxed text-gray-800 transition-colors ${isEditing ? 'placeholder-gray-300' : ''}`}
                placeholder="Waiting for data..."
                rows={3}
            />
        </div>
    );
};

const CodeBlock = ({ title, code, onRun, status, logs }) => {
    return (
        <div className="bg-[#0d1117] rounded-lg overflow-hidden shadow-2xl border border-gray-800 font-mono text-sm my-4 w-full max-w-2xl mx-auto flex flex-col">
            <div className="bg-[#161b22] px-4 py-2 flex items-center justify-between border-b border-gray-800">
                <div className="flex items-center gap-3">
                    <Terminal size={14} className="text-gray-500" />
                    <span className="text-gray-400 text-xs font-semibold tracking-wide">{title}</span>
                </div>
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-700"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-700"></div>
                </div>
            </div>
            <div className="p-4 relative min-h-[160px] flex flex-col">
                <pre className="text-blue-300/90 overflow-x-auto mb-4 text-xs leading-5">
                    <code>{code}</code>
                </pre>
                <div className="mt-auto border-t border-gray-800 pt-3">
                    <div className="flex flex-col gap-1 text-xs font-medium">
                        {logs.length === 0 && status === 'idle' && (
                            <span className="text-gray-600">Standard Output (stdout) waiting...</span>
                        )}
                        {logs.map((log, i) => (
                            <span key={i} className="text-green-400/90 animate-in fade-in slide-in-from-left-2 duration-300">
                                <span className="text-gray-600 mr-2">$</span>{log}
                            </span>
                        ))}
                        {status === 'running' && (
                            <span className="flex items-center gap-2 text-yellow-500/80 mt-1">
                                <Loader2 className="animate-spin" size={12} /> Executing...
                            </span>
                        )}
                        {status === 'completed' && (
                            <span className="text-blue-400 mt-1 pb-1 border-b border-transparent inline-block">
                                <span className="text-gray-600 mr-2">✔</span> Process exited with code 0
                            </span>
                        )}
                    </div>
                </div>
                {status === 'idle' && onRun && (
                    <div className="absolute top-4 right-4">
                        <button onClick={onRun} className="flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white px-3 py-1.5 rounded text-xs font-semibold tracking-wide transition-all shadow-lg hover:shadow-green-900/20">
                            <Play size={10} fill="currentColor" /> EXECUTE
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const Section = ({ id, children, isActive, className = "" }) => {
    return (
        <section id={id} className={`min-h-screen w-full flex flex-col items-center justify-center p-6 md:p-12 transition-all duration-700 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-8 pointer-events-none grayscale'} ${className}`}>
            <div className="w-full max-w-6xl">
                {children}
            </div>
        </section>
    );
};

// --- Main Application ---

export default function Home() {
    const [activeStep, setActiveStep] = useState(0);

    // Refs for scrolling
    const section1Ref = useRef(null);
    const section2Ref = useRef(null);
    const section3Ref = useRef(null);
    const section4Ref = useRef(null);
    const section5Ref = useRef(null);
    const section6Ref = useRef(null);

    // Core Data State
    const [inputImage, setInputImage] = useState(null);
    const [extractedText, setExtractedText] = useState("");
    const [detectedLang, setDetectedLang] = useState("Unknown");
    const [translatedText, setTranslatedText] = useState("");

    // Process State
    const [layoutProcessed, setLayoutProcessed] = useState(false);
    const [ocrProcessed, setOcrProcessed] = useState(false);
    const [mtProcessed, setMtProcessed] = useState(false);
    const [ttsProcessed, setTtsProcessed] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    // Execution States
    const [layoutStatus, setLayoutStatus] = useState('idle');
    const [layoutLogs, setLayoutLogs] = useState([]);

    const [ocrStatus1, setOcrStatus1] = useState('idle');
    const [ocrStatus2, setOcrStatus2] = useState('idle');
    const [ocrLogs, setOcrLogs] = useState([]);

    const [mtStatus1, setMtStatus1] = useState('idle');
    const [mtLogs, setMtLogs] = useState([]);

    const [ttsStatus1, setTtsStatus1] = useState('idle');
    const [ttsLogs, setTtsLogs] = useState([]);

    const scrollToSection = (ref, stepIndex) => {
        setActiveStep(stepIndex);
        setTimeout(() => {
            ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setInputImage(url);
        }
    };

    const runLayoutCode = async () => {
        setLayoutStatus('running');
        setLayoutLogs(['Initializing Runtime...', 'Model: layout_parser_v2.1']);

        await BhashiniService.analyzeLayout(inputImage);

        setLayoutLogs(prev => [...prev, 'Inference: 142ms', 'Regions: [Text_Block]']);
        setTimeout(() => {
            setLayoutStatus('completed');
            setLayoutProcessed(true);
        }, 500);
    };

    const runOCRSequence = async () => {
        // Step 1: Crop
        setOcrStatus1('running');
        setOcrLogs(['Layout Mapped.', 'Cropping ROI...']);

        setTimeout(async () => {
            setOcrStatus1('completed');

            // Auto start Step 2
            setTimeout(async () => {
                setOcrStatus2('running');
                setOcrLogs(prev => [...prev, 'Calling /v1/recognize', 'Model: bhashini_ocr_multi']);

                const result = await BhashiniService.performOCR(inputImage);

                setExtractedText(result.text);
                setDetectedLang(result.detectedLang);
                setOcrLogs(prev => [...prev, 'Success: 200 OK', `Detected: ${result.detectedLang}`, 'Text Normalized.']);
                setOcrStatus2('completed');
                setOcrProcessed(true);
            }, 800);
        }, 1000);
    };

    const runMTSequence = async () => {
        setMtStatus1('running');
        setMtLogs([`Model: indic-trans-v2`, `Source: ${detectedLang} -> Target: en`]);

        setTimeout(async () => {
            setMtLogs(prev => [...prev, 'Tokenizing...', 'Beam Search (k=5)']);

            const translation = await BhashiniService.translateText(extractedText, detectedLang, 'en');

            setTranslatedText(translation);
            setMtLogs(prev => [...prev, 'Detokenized.', 'BLEU: 0.89']);
            setMtStatus1('completed');
            setMtProcessed(true);
        }, 1500);
    };

    const runTTSSequence = () => {
        setTtsStatus1('running');
        setTtsLogs(['Audio Context: Active', 'Model: fast_speech_v2']);

        setTimeout(() => {
            setTtsLogs(prev => [...prev, 'Synthesizing...', 'Buffer Ready.']);
            setTimeout(() => {
                setTtsStatus1('completed');
                setTtsProcessed(true);
            }, 1000);
        }, 1000);
    };

    const handleRealPlay = () => {
        setIsPlaying(true);
        BhashiniService.speakText(translatedText);
        setTimeout(() => setIsPlaying(false), 5000);
    };

    return (
        <div className="bg-gray-50 text-gray-800 font-sans selection:bg-blue-100">

            {/* --- Section 1: Landing --- */}
            <section ref={section1Ref} className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-white">
                {/* Background Banner */}
                <div className="absolute inset-0 z-0">
                    <img src="/banner-bg.png" alt="Background" className="w-full h-full object-cover opacity-10" />
                </div>
                <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden"
                    style={{
                        background: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)',
                        backgroundSize: '10px 10px',
                        maskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
                    }}
                ></div>

                <div className="z-10 text-center space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 max-w-4xl px-6 relative">
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-gray-200 shadow-xl mb-6">
                        {/* Bhashini Logo */}
                        <div className="flex items-center gap-2">
                            <img src="/bhashini-logo.jpeg" alt="Bhashini Logo" className="w-8 h-8 rounded-full object-cover" />
                            <span className="font-bold text-gray-900 tracking-tight">BHASHINI</span>
                        </div>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-none mb-4">
                        Bhashini API
                    </h1>

                    <p className="text-2xl text-gray-500 font-light leading-relaxed max-w-2xl mx-auto">
                        Digital India's Open Language Data & Compute Platform
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-12">
                        <Button onClick={() => scrollToSection(section2Ref, 1)} variant="primary" icon={ArrowDown} size="md" className="px-8 py-4 text-lg shadow-blue-500/30">
                            Initialize Pipeline
                        </Button>
                    </div>
                </div>
            </section>

            {/* --- Section 2: Upload --- */}
            <div ref={section2Ref}>
                <Section id="upload" isActive={activeStep >= 1}>
                    <div className="flex flex-col items-center gap-10">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold text-gray-900">Data Ingestion</h2>
                            <p className="text-gray-500 mt-2">Upload source document for processing</p>
                        </div>
                        <div className="bg-white p-2 rounded-3xl shadow-2xl border border-gray-100 w-full max-w-2xl transition-all">
                            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-12 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 transition-colors relative min-h-[300px]">
                                {inputImage ? (
                                    <div className="relative group w-full h-full flex items-center justify-center">
                                        <img src={inputImage} alt="Uploaded" className="max-h-[300px] w-auto object-contain rounded-lg shadow-sm" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg backdrop-blur-sm">
                                            <label className="cursor-pointer bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-2 shadow-lg">
                                                <RefreshCw size={18} /> Replace Source
                                                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                            </label>
                                        </div>
                                    </div>
                                ) : (
                                    <label className="cursor-pointer flex flex-col items-center gap-4 text-gray-400 hover:text-blue-600 transition-colors w-full h-full justify-center">
                                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-md mb-2">
                                            <Upload size={32} className="text-blue-600" />
                                        </div>
                                        <span className="text-xl font-medium text-gray-900">Drop files here or click to upload</span>
                                        <span className="text-sm text-gray-400">Supports JPG, PNG, TIFF (Max 25MB)</span>
                                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                    </label>
                                )}
                            </div>
                        </div>
                        <Button disabled={!inputImage} onClick={() => scrollToSection(section3Ref, 2)} variant="primary" icon={ChevronRight} className="mt-4">
                            Start Analysis
                        </Button>
                    </div>
                </Section>
            </div>

            {/* --- Section 3: Layout Analysis --- */}
            <div ref={section3Ref}>
                <Section id="layout" isActive={activeStep >= 2}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-2xl font-bold flex items-center gap-2 text-gray-900">
                                    <FileImage className="text-blue-600" /> Computer Vision
                                </h3>
                                <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-500">model: layout_parser_v2.1</span>
                            </div>
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-gray-900 min-h-[400px] flex items-center justify-center p-4">
                                <img src={inputImage || "https://via.placeholder.com/400"} alt="Input" className="max-h-[50vh] w-auto max-w-full object-contain opacity-80" />
                                {layoutStatus === 'completed' && (
                                    <div className="absolute top-[30%] left-[20%] w-[60%] h-[40%] border-2 border-blue-400 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.3)] animate-pulse rounded">
                                        <span className="absolute -top-6 left-0 text-[10px] bg-blue-600 text-white px-1.5 py-0.5 rounded">DETECTED REGION (0.98)</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col gap-6 pt-8">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">Layout Segmentation</h2>
                                <p className="text-gray-500 leading-relaxed">
                                    The input image is passed through a ResNet-50 backbone to identify semantic regions.
                                </p>
                            </div>
                            <CodeBlock
                                title="layout_engine.py"
                                code={`import layout_parser\n\nmodel = layout_parser.load("v2.1")\nregions = model.detect(image)\nreturn draw_boxes(image, regions)`}
                                onRun={runLayoutCode}
                                status={layoutStatus}
                                logs={layoutLogs}
                            />
                            <div className="flex justify-end pt-4">
                                <Button disabled={!layoutProcessed} onClick={() => scrollToSection(section4Ref, 3)} variant={layoutProcessed ? "primary" : "secondary"} icon={ChevronRight}>
                                    Proceed to Extraction
                                </Button>
                            </div>
                        </div>
                    </div>
                </Section>
            </div>

            {/* --- Section 4: OCR --- */}
            <div ref={section4Ref}>
                <Section id="ocr" isActive={activeStep >= 3}>
                    <div className="w-full max-w-7xl flex flex-col gap-12">
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-3xl font-bold text-gray-900">Multilingual OCR</h2>
                            <p className="text-gray-500 mt-2">
                                Regions are cropped and processed. Script type is automatically detected.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                            <div className="lg:col-span-3 bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col gap-4">
                                <span className="text-xs font-bold uppercase text-gray-400">Source Region</span>
                                <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden relative flex items-center justify-center">
                                    <img src={inputImage} className="w-full h-full object-cover grayscale opacity-60 mix-blend-multiply absolute inset-0" alt="Context" />
                                    <div className="relative z-10 w-2/3 h-1/3 border-2 border-dashed border-gray-400 bg-white/10 backdrop-blur-[2px]"></div>
                                </div>
                            </div>
                            <div className="lg:col-span-4 flex flex-col justify-center gap-4">
                                <CodeBlock
                                    title="1_cropper.py"
                                    code={`def crop_regions(image, regions):\n    return [image.crop(r.box) for r in regions]`}
                                    status={ocrStatus1}
                                    logs={ocrLogs.filter(l => l.includes('Layout') || l.includes('Cropping'))}
                                    onRun={ocrStatus1 === 'idle' ? runOCRSequence : undefined}
                                />
                                <div className="flex justify-center text-gray-300 py-2">
                                    <ArrowDown size={24} className="animate-bounce" />
                                </div>
                                <CodeBlock
                                    title="2_ocr_core.py"
                                    code={`import bhashini_ocr\n\n# Auto-detect script\nreturn bhashini_ocr.recognize(crop, lang='auto')`}
                                    status={ocrStatus2}
                                    logs={ocrLogs.filter(l => l.includes('Success') || l.includes('Calling') || l.includes('Text'))}
                                />
                            </div>
                            <div className={`lg:col-span-5 flex flex-col transition-all duration-700 ${ocrProcessed ? 'opacity-100 translate-x-0' : 'opacity-50 translate-x-8'}`}>
                                <div className="h-full">
                                    <EditableTextArea
                                        label="Extracted Text"
                                        value={extractedText}
                                        onChange={setExtractedText}
                                        badge={ocrProcessed ? `Detected: ${detectedLang}` : null}
                                    />
                                    <div className="flex justify-between items-center mt-3 px-1">
                                        <span className="text-xs text-gray-400">Confidence Score: 0.99</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-center mt-12 border-t border-gray-100 pt-8">
                            <Button disabled={!ocrProcessed || !extractedText} onClick={() => scrollToSection(section5Ref, 4)} variant="primary" icon={ChevronRight}>
                                Confirm & Translate
                            </Button>
                        </div>
                    </div>
                </Section>
            </div>

            {/* --- Section 5: Translation --- */}
            <div ref={section5Ref}>
                <Section id="translation" isActive={activeStep >= 4}>
                    <div className="w-full max-w-6xl flex flex-col gap-10">
                        <div className="flex items-end justify-between border-b border-gray-200 pb-6">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900">Neural Translation</h2>
                                <p className="text-gray-500 mt-2">IndicTrans2 Transformer Model</p>
                            </div>
                            <div className="hidden md:flex gap-4">
                                <div className="text-right">
                                    <span className="block text-2xl font-bold text-gray-900">{detectedLang !== 'Unknown' ? detectedLang : 'Auto'}</span>
                                    <span className="text-xs text-gray-500 uppercase">Source</span>
                                </div>
                                <ArrowDown className="-rotate-90 self-center text-gray-300" />
                                <div>
                                    <span className="block text-2xl font-bold text-blue-600">English</span>
                                    <span className="text-xs text-gray-500 uppercase">Target</span>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                            <div className="space-y-6">
                                <EditableTextArea label="Source Input" value={extractedText} onChange={setExtractedText} />
                                <CodeBlock
                                    title="nmt_pipeline.py"
                                    code={`import bhashini_mt\n\nmodel = bhashini_mt.load("indic-trans-v2")\ntranslated = model.generate(text, src="${detectedLang}", tgt="en")\nreturn translated`}
                                    status={mtStatus1}
                                    logs={mtLogs}
                                    onRun={mtStatus1 === 'idle' ? runMTSequence : undefined}
                                />
                            </div>
                            <div className={`space-y-6 transition-all duration-700 ${mtProcessed ? 'opacity-100' : 'opacity-40 blur-sm'}`}>
                                <EditableTextArea label="Translated Output (English)" value={translatedText} onChange={setTranslatedText} />
                                {!mtProcessed && (
                                    <div className="flex items-center gap-2 text-gray-400 justify-center py-4">
                                        <Loader2 className="animate-spin" /> Awaiting Pipeline...
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex justify-end pt-6">
                            <Button disabled={!mtProcessed || !translatedText} onClick={() => scrollToSection(section6Ref, 5)} variant="primary" icon={ChevronRight}>
                                Synthesize Speech
                            </Button>
                        </div>
                    </div>
                </Section>
            </div>

            {/* --- Section 6: TTS --- */}
            <div ref={section6Ref}>
                <Section id="tts" isActive={activeStep >= 5}>
                    <div className="flex flex-col items-center gap-12 w-full max-w-5xl">
                        <div className="text-center space-y-4">
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-900 to-gray-800 text-white shadow-2xl mb-4">
                                <Volume2 size={40} />
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900">Audio Synthesis</h2>
                            <p className="text-gray-500">Final artifact generation using FastSpeech architecture.</p>
                        </div>
                        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div className="flex flex-col gap-6 order-2 md:order-1">
                                <CodeBlock
                                    title="tts_engine.py"
                                    code={`import bhashini_tts\n\n# Using standard male/female voice config\nwav = bhashini_tts.synthesize(text)\nreturn wav`}
                                    status={ttsStatus1}
                                    logs={ttsLogs}
                                    onRun={ttsStatus1 === 'idle' ? runTTSSequence : undefined}
                                />
                            </div>
                            <div className="flex items-center justify-center order-1 md:order-2">
                                {ttsProcessed ? (
                                    <div className="bg-white p-10 rounded-[2rem] shadow-2xl border border-gray-100 w-full text-center animate-in zoom-in duration-500 relative overflow-hidden group">
                                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-8">Ready for Playback</span>
                                        <div className="flex items-center justify-center gap-2 mb-8 h-16">
                                            {[...Array(8)].map((_, i) => (
                                                <div key={i} className={`w-1.5 bg-gray-800 rounded-full transition-all duration-150 ${isPlaying ? 'animate-[bounce_0.5s_infinite]' : 'h-2'}`} style={{ height: isPlaying ? `${Math.random() * 40 + 10}px` : '4px', animationDelay: `${i * 0.1}s` }}></div>
                                            ))}
                                        </div>
                                        <div className="space-y-4">
                                            <Button onClick={handleRealPlay} variant="primary" className="w-full py-4 text-lg shadow-blue-200" icon={isPlaying ? Volume2 : Play}>
                                                {isPlaying ? "Speaking..." : "Play Audio"}
                                            </Button>
                                            <Button onClick={() => window.location.reload()} variant="ghost" className="w-full text-xs">
                                                Process New Document
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-gray-300 flex flex-col items-center justify-center h-64 w-full border-2 border-dashed border-gray-200 rounded-3xl">
                                        <div className="p-4 bg-gray-50 rounded-full mb-4">
                                            <Loader2 size={32} className={`text-gray-400 ${ttsStatus1 !== 'idle' ? 'animate-spin' : ''}`} />
                                        </div>
                                        <span className="font-medium">Waiting for TTS Engine...</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </Section>
            </div>

        </div>
    );
}
