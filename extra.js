import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowDown, 
  Upload, 
  Play, 
  CheckCircle, 
  ChevronRight, 
  FileImage, 
  FileText, 
  Languages, 
  Volume2,
  Terminal,
  Loader2
} from 'lucide-react';

// --- Mock Data & Assets ---
const MOCK_OCR_TEXT = "यह एक नमूना पाठ है जिसे छवि से निकाला गया है। भाषिनी एआई की शक्ति।";
const MOCK_TRANSLATION = "This is sample text extracted from the image. The power of Bhashini AI.";
const MOCK_CODE_LAYOUT = `def layout_parser(image_path):
    import layout_engine
    
    print("Initializing Layout Model...")
    model = layout_engine.load("v2.1")
    
    print("Detecting regions...")
    regions = model.detect(image_path)
    
    return layout_engine.draw_boxes(image_path, regions)`;

const MOCK_CODE_CROP = `def crop_regions(image, regions):
    print("Cropping text regions...")
    crops = []
    for region in regions:
        crop = image.crop(region.box)
        crops.append(crop)
    return crops`;

const MOCK_CODE_OCR = `def perform_ocr(crops):
    import bhashini_ocr
    
    text_buffer = ""
    print("Loading OCR Model (Hindi)...")
    
    for i, crop in enumerate(crops):
        print(f"Processing region {i+1}/{len(crops)}...")
        text = bhashini_ocr.recognize(crop)
        text_buffer += text + " "
        
    return text_buffer.strip()`;

const MOCK_CODE_MT_1 = `def load_translation_model(source, target):
    import bhashini_mt
    print(f"Loading model {source}-{target}...")
    model = bhashini_mt.load_model("indic-trans-v2")
    return model`;

const MOCK_CODE_MT_2 = `def translate_text(model, text):
    print("Tokenizing input...")
    tokens = model.tokenize(text)
    
    print("Generating translation...")
    translated = model.generate(tokens)
    
    return translated.decode()`;

const MOCK_CODE_TTS_1 = `def text_to_speech_config(lang):
    print(f"Configuring voice for {lang}...")
    config = {
        "gender": "female",
        "speed": 1.0,
        "quality": "high"
    }
    return config`;

const MOCK_CODE_TTS_2 = `def synthesize_audio(text, config):
    import bhashini_tts
    print("Synthesizing waveform...")
    audio_data = bhashini_tts.synthesize(text, **config)
    print("Exporting to .wav...")
    return audio_data`;


// --- Components ---

const Button = ({ onClick, disabled, children, icon: Icon, variant = 'primary', className = '' }) => {
  const baseStyle = "flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 transform active:scale-95";
  const variants = {
    primary: "bg-gray-900 text-white hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg hover:shadow-xl",
    secondary: "bg-white text-gray-900 border border-gray-200 hover:border-gray-400 hover:bg-gray-50 shadow-sm",
    outline: "border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled} 
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  );
};

const CodeBlock = ({ title, code, onRun, status, logs }) => {
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-gray-700 font-mono text-sm my-4 w-full max-w-2xl mx-auto">
      <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
        </div>
        <span className="text-gray-400 text-xs uppercase tracking-wider">{title}</span>
      </div>
      <div className="p-6 relative">
        <pre className="text-gray-300 overflow-x-auto mb-4">
          <code>{code}</code>
        </pre>
        
        {/* Console Output Overlay */}
        {status !== 'idle' && (
          <div className="mt-4 pt-4 border-t border-gray-700">
             <div className="flex flex-col gap-1 text-green-400">
                {logs.map((log, i) => (
                  <span key={i} className="animate-pulse">&gt; {log}</span>
                ))}
                {status === 'running' && (
                  <span className="flex items-center gap-2 text-gray-400">
                    <Loader2 className="animate-spin" size={14} /> Processing...
                  </span>
                )}
                {status === 'completed' && (
                  <span className="text-blue-400 font-bold">&gt; Execution Completed (0.4s)</span>
                )}
             </div>
          </div>
        )}

        {status === 'idle' && onRun && (
          <div className="absolute bottom-4 right-4">
            <button 
              onClick={onRun}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-3 py-1.5 rounded text-xs uppercase tracking-wide transition-colors"
            >
              <Play size={12} fill="currentColor" /> Run Script
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const Section = ({ id, children, isActive, className = "" }) => {
  return (
    <section 
      id={id}
      className={`min-h-screen w-full flex flex-col items-center justify-center p-8 transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-30 pointer-events-none'} ${className}`}
    >
      <div className="w-full max-w-5xl">
        {children}
      </div>
    </section>
  );
};

// --- Main Application ---

export default function AntigravityPlatform() {
  const [activeStep, setActiveStep] = useState(0);
  
  // Refs for scrolling
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);
  const section4Ref = useRef(null);
  const section5Ref = useRef(null);
  const section6Ref = useRef(null);

  // Data State
  const [inputImage, setInputImage] = useState(null);
  const [layoutProcessed, setLayoutProcessed] = useState(false);
  const [ocrProcessed, setOcrProcessed] = useState(false);
  const [mtProcessed, setMtProcessed] = useState(false);
  const [ttsProcessed, setTtsProcessed] = useState(false);

  // Execution States (Simulated)
  const [layoutStatus, setLayoutStatus] = useState('idle');
  const [layoutLogs, setLayoutLogs] = useState([]);
  
  const [ocrStatus1, setOcrStatus1] = useState('idle'); // Crop
  const [ocrStatus2, setOcrStatus2] = useState('idle'); // Recognize
  const [ocrLogs, setOcrLogs] = useState([]);

  const [mtStatus1, setMtStatus1] = useState('idle'); // Load
  const [mtStatus2, setMtStatus2] = useState('idle'); // Translate
  const [mtLogs, setMtLogs] = useState([]);

  const [ttsStatus1, setTtsStatus1] = useState('idle'); // Config
  const [ttsStatus2, setTtsStatus2] = useState('idle'); // Synth
  const [ttsLogs, setTtsLogs] = useState([]);

  const scrollToSection = (ref, stepIndex) => {
    setActiveStep(stepIndex);
    setTimeout(() => {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // --- Handlers ---

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setInputImage(url);
    }
  };

  const runLayoutCode = () => {
    setLayoutStatus('running');
    setLayoutLogs(['Connecting to runtime environment...', 'Loading Layout Model v2.1...']);
    setTimeout(() => {
        setLayoutLogs(prev => [...prev, 'Detecting bounding boxes...', 'Rendering output...']);
        setTimeout(() => {
            setLayoutStatus('completed');
            setLayoutProcessed(true);
        }, 1500);
    }, 1500);
  };

  const runOCRSequence = () => {
    // Step 1: Crop
    setOcrStatus1('running');
    setOcrLogs(['Parsing layout regions...']);
    
    setTimeout(() => {
      setOcrStatus1('completed');
      setOcrLogs(prev => [...prev, 'Cropped 4 text regions successfully.']);
      
      // Auto start Step 2
      setTimeout(() => {
        setOcrStatus2('running');
        setOcrLogs(prev => [...prev, 'Initializing OCR engine...', 'Recognizing Hindi characters...']);
        
        setTimeout(() => {
          setOcrStatus2('completed');
          setOcrProcessed(true);
        }, 2000);
      }, 500);
    }, 1500);
  };

  const runMTSequence = () => {
    setMtStatus1('running');
    setMtLogs(['Fetching IndicTrans v2 weights...']);
    
    setTimeout(() => {
      setMtStatus1('completed');
      setMtLogs(prev => [...prev, 'Model loaded into memory.']);
      
      setTimeout(() => {
        setMtStatus2('running');
        setMtLogs(prev => [...prev, 'Translating Hi -> En...', 'Detokenizing output...']);
        
        setTimeout(() => {
          setMtStatus2('completed');
          setMtProcessed(true);
        }, 2000);
      }, 500);
    }, 1500);
  };

  const runTTSSequence = () => {
    setTtsStatus1('running');
    setTtsLogs(['Loading voice profile: Female/Neural...']);
    
    setTimeout(() => {
      setTtsStatus1('completed');
      setTtsLogs(prev => [...prev, 'Configuration applied.']);
      
      setTimeout(() => {
        setTtsStatus2('running');
        setTtsLogs(prev => [...prev, 'Synthesizing speech...', 'Encoding WAV...']);
        
        setTimeout(() => {
          setTtsStatus2('completed');
          setTtsProcessed(true);
        }, 2000);
      }, 500);
    }, 1500);
  };

  return (
    <div className="bg-gray-50 text-gray-800 font-sans selection:bg-gray-200">
      
      {/* --- Section 1: Landing --- */}
      <section ref={section1Ref} className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50 pointer-events-none"></div>
        <div className="z-10 text-center space-y-8 animate-in fade-in zoom-in duration-1000">
          <div className="inline-block p-4 rounded-2xl bg-white shadow-xl mb-4">
             {/* Logo Placeholder */}
             <div className="text-4xl font-black tracking-tighter text-gray-900 flex items-center gap-2">
                <div className="w-10 h-10 bg-gray-900 rounded-lg"></div>
                Bhashini API
             </div>
          </div>
          <h1 className="text-6xl font-light text-gray-600 tracking-tight">
            The <span className="text-gray-900 font-semibold">Antigravity</span> Platform
          </h1>
          <p className="text-xl text-gray-400 max-w-lg mx-auto">
            Experience the fluid flow of AI-powered translation and synthesis.
          </p>
          <div className="pt-8">
            <Button onClick={() => scrollToSection(section2Ref, 1)} variant="primary" icon={ArrowDown}>
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* --- Section 2: Upload --- */}
      <div ref={section2Ref}>
        <Section id="upload" isActive={activeStep >= 1}>
          <div className="flex flex-col items-center gap-8">
            <h2 className="text-3xl font-light">Input Source</h2>
            
            <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 w-full max-w-xl text-center transition-all hover:shadow-2xl">
              {inputImage ? (
                <div className="relative group">
                  <img src={inputImage} alt="Uploaded" className="w-full h-64 object-cover rounded-xl shadow-inner" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-xl">
                    <label className="cursor-pointer text-white flex items-center gap-2">
                      <Upload size={20} /> Change Image
                      <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                    </label>
                  </div>
                </div>
              ) : (
                <label className="cursor-pointer flex flex-col items-center gap-4 text-gray-400 hover:text-gray-600 transition-colors">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                    <Upload size={32} />
                  </div>
                  <span className="text-lg font-medium">Click to upload document</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
              )}
            </div>

            <Button 
              disabled={!inputImage} 
              onClick={() => scrollToSection(section3Ref, 2)} 
              variant="primary"
              icon={ChevronRight}
            >
              Next Step
            </Button>
          </div>
        </Section>
      </div>

      {/* --- Section 3: Layout Analysis --- */}
      <div ref={section3Ref}>
        <Section id="layout" isActive={activeStep >= 2}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left: Input Visualization */}
            <div className="space-y-4">
              <h3 className="text-2xl font-light flex items-center gap-2"><FileImage className="text-gray-400"/> Input Processing</h3>
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white p-2">
                <img src={inputImage || "https://via.placeholder.com/400"} alt="Input" className="w-full rounded-xl" />
                
                {/* Overlay simulating layout detection boxes */}
                {layoutStatus === 'completed' && (
                  <div className="absolute top-[20%] left-[10%] w-[80%] h-[15%] border-2 border-green-500 bg-green-500/10 animate-pulse rounded"></div>
                )}
                {layoutStatus === 'completed' && (
                  <div className="absolute top-[40%] left-[10%] w-[80%] h-[40%] border-2 border-green-500 bg-green-500/10 animate-pulse rounded delay-100"></div>
                )}
              </div>
            </div>

            {/* Right: Code & Controls */}
            <div className="flex flex-col gap-6">
              <div>
                 <h2 className="text-3xl font-bold text-gray-900 mb-2">Layout Analysis</h2>
                 <p className="text-gray-500">Detect structure and regions using Computer Vision.</p>
              </div>

              <CodeBlock 
                title="layout_engine.py" 
                code={MOCK_CODE_LAYOUT} 
                onRun={runLayoutCode}
                status={layoutStatus}
                logs={layoutLogs}
              />

              <div className="flex justify-end">
                <Button 
                  disabled={!layoutProcessed} 
                  onClick={() => scrollToSection(section4Ref, 3)} 
                  variant={layoutProcessed ? "primary" : "secondary"}
                  icon={ChevronRight}
                >
                  Proceed to OCR
                </Button>
              </div>
            </div>
          </div>
        </Section>
      </div>

      {/* --- Section 4: OCR --- */}
      <div ref={section4Ref}>
        <Section id="ocr" isActive={activeStep >= 3}>
          <div className="w-full max-w-6xl flex flex-col gap-12">
            <div className="text-center">
               <h2 className="text-3xl font-bold text-gray-900">Text Extraction (OCR)</h2>
               <p className="text-gray-500 mt-2">Sequential execution: Region Cropping → Optical Character Recognition</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* 1. Source */}
               <div className="bg-white p-4 rounded-xl shadow border border-gray-200 flex flex-col gap-4 opacity-70">
                  <span className="text-sm font-bold uppercase text-gray-400">Input Layout</span>
                  <img src={inputImage} className="rounded-lg grayscale opacity-50" alt="Context" />
               </div>

               {/* 2. Process (Code) */}
               <div className="flex flex-col gap-4">
                  <CodeBlock 
                    title="1_cropper.py" 
                    code={MOCK_CODE_CROP} 
                    status={ocrStatus1}
                    logs={ocrLogs.filter(l => l.includes('Region') || l.includes('Crop'))}
                    onRun={ocrStatus1 === 'idle' ? runOCRSequence : undefined}
                  />
                  <div className="flex justify-center text-gray-300">
                    <ArrowDown />
                  </div>
                  <CodeBlock 
                    title="2_ocr_core.py" 
                    code={MOCK_CODE_OCR} 
                    status={ocrStatus2}
                    logs={ocrLogs.filter(l => l.includes('OCR') || l.includes('Loading') || l.includes('Processing'))}
                  />
               </div>

               {/* 3. Output */}
               <div className={`bg-white p-6 rounded-xl shadow-xl border border-gray-200 transition-all duration-500 flex flex-col ${ocrProcessed ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4'}`}>
                  <div className="flex items-center justify-between mb-4 border-b pb-4">
                    <span className="flex items-center gap-2 font-bold text-gray-900"><FileText size={18}/> Extracted Text</span>
                    {ocrProcessed && <CheckCircle size={18} className="text-green-500" />}
                  </div>
                  <div className="flex-grow font-serif text-lg leading-relaxed text-gray-700">
                    {ocrProcessed ? MOCK_OCR_TEXT : <span className="text-gray-300 italic">Waiting for process...</span>}
                  </div>
               </div>
            </div>

            <div className="flex justify-center mt-8">
               <Button 
                  disabled={!ocrProcessed} 
                  onClick={() => scrollToSection(section5Ref, 4)} 
                  variant="primary"
                  icon={ChevronRight}
                >
                  Proceed to Translation
                </Button>
            </div>
          </div>
        </Section>
      </div>

      {/* --- Section 5: Translation --- */}
      <div ref={section5Ref}>
        <Section id="translation" isActive={activeStep >= 4}>
           <div className="w-full max-w-5xl flex flex-col gap-8">
             <div className="text-center">
                 <h2 className="text-3xl font-bold text-gray-900">Machine Translation</h2>
                 <p className="text-gray-500 mt-2">Converting extracted Hindi text to English.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                 {/* Left: Input Text & Code */}
                 <div className="space-y-6">
                    <div className="bg-gray-100 p-4 rounded-lg border border-gray-200 text-gray-500">
                      <span className="text-xs font-bold uppercase mb-2 block text-gray-400">Input</span>
                      "{MOCK_OCR_TEXT}"
                    </div>

                    <CodeBlock 
                      title="mt_loader.py" 
                      code={MOCK_CODE_MT_1} 
                      status={mtStatus1}
                      logs={mtLogs.filter(l => l.includes('Loading') || l.includes('memory'))}
                      onRun={mtStatus1 === 'idle' ? runMTSequence : undefined}
                    />
                    <CodeBlock 
                      title="translator.py" 
                      code={MOCK_CODE_MT_2} 
                      status={mtStatus2}
                      logs={mtLogs.filter(l => l.includes('Translating') || l.includes('Tokenizing'))}
                    />
                 </div>

                 {/* Right: Output */}
                 <div className={`bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 h-full flex flex-col justify-center transition-all duration-700 ${mtProcessed ? 'opacity-100 scale-100' : 'opacity-90 scale-95'}`}>
                    <div className="mb-6 flex items-center gap-3 text-gray-400">
                       <Languages />
                       <span className="text-sm font-medium uppercase tracking-widest">English Output</span>
                    </div>
                    
                    <p className={`text-3xl font-light text-gray-900 leading-normal transition-opacity duration-500 ${mtProcessed ? 'opacity-100' : 'opacity-0'}`}>
                       {MOCK_TRANSLATION}
                    </p>

                    {!mtProcessed && (
                      <div className="flex flex-col gap-2">
                        <div className="h-4 bg-gray-100 rounded w-full animate-pulse"></div>
                        <div className="h-4 bg-gray-100 rounded w-2/3 animate-pulse"></div>
                      </div>
                    )}
                 </div>
              </div>

              <div className="flex justify-end">
                <Button 
                    disabled={!mtProcessed} 
                    onClick={() => scrollToSection(section6Ref, 5)} 
                    variant="primary"
                    icon={ChevronRight}
                  >
                    Generate Audio
                  </Button>
              </div>
           </div>
        </Section>
      </div>

      {/* --- Section 6: TTS & Audio Output --- */}
      <div ref={section6Ref}>
        <Section id="tts" isActive={activeStep >= 5}>
          <div className="flex flex-col items-center gap-10 w-full max-w-4xl">
             <div className="text-center space-y-2">
                 <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-900 text-white mb-4 shadow-lg">
                    <Volume2 size={32} />
                 </div>
                 <h2 className="text-4xl font-light text-gray-900">Audio Synthesis</h2>
                 <p className="text-gray-500">Final Step: Text-to-Speech generation.</p>
             </div>

             <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-4">
                  <CodeBlock 
                    title="tts_config.py" 
                    code={MOCK_CODE_TTS_1} 
                    status={ttsStatus1}
                    logs={ttsLogs.filter(l => l.includes('Loading') || l.includes('Config'))}
                    onRun={ttsStatus1 === 'idle' ? runTTSSequence : undefined}
                  />
                   <CodeBlock 
                    title="synthesizer.py" 
                    code={MOCK_CODE_TTS_2} 
                    status={ttsStatus2}
                    logs={ttsLogs.filter(l => l.includes('Synthesizing') || l.includes('Exporting'))}
                  />
                </div>

                <div className="flex items-center justify-center">
                   {ttsProcessed ? (
                     <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 w-full text-center animate-in zoom-in duration-500">
                        <span className="text-sm font-bold text-gray-400 uppercase tracking-wider block mb-6">Generated Audio File</span>
                        
                        <div className="flex items-center justify-center gap-4 mb-6">
                          <div className="h-12 w-1 bg-gray-800 rounded-full animate-[bounce_1s_infinite]"></div>
                          <div className="h-16 w-1 bg-gray-800 rounded-full animate-[bounce_1.2s_infinite]"></div>
                          <div className="h-8 w-1 bg-gray-800 rounded-full animate-[bounce_0.8s_infinite]"></div>
                          <div className="h-20 w-1 bg-gray-800 rounded-full animate-[bounce_1.5s_infinite]"></div>
                          <div className="h-10 w-1 bg-gray-800 rounded-full animate-[bounce_1.1s_infinite]"></div>
                        </div>

                        <audio controls className="w-full mb-6">
                          <source src="#" type="audio/wav" />
                          Your browser does not support the audio element.
                        </audio>

                        <Button onClick={() => window.location.reload()} variant="outline" className="w-full">
                           Start Over
                        </Button>
                     </div>
                   ) : (
                     <div className="text-gray-300 flex flex-col items-center">
                        <Loader2 size={48} className={`mb-4 ${ttsStatus1 !== 'idle' ? 'animate-spin text-gray-400' : ''}`} />
                        <span>Waiting for synthesis...</span>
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