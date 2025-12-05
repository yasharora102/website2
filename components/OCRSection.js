'use strict';
import { useState, useEffect } from 'react';
import Section from './Section';
import CodeBlock from './CodeBlock';
import { ArrowRight, ScanText, Crop } from 'lucide-react';

export default function OCRSection({ inputImage, onNext, isActive }) {
    const [cropComplete, setCropComplete] = useState(false);
    const [ocrComplete, setOcrComplete] = useState(false);

    const cropCode = `
def smart_crop(image):
    # Detect text regions
    regions = detect_text_regions(image)
    
    # Calculate bounding box
    x, y, w, h = get_optimal_crop(regions)
    
    # Crop image
    cropped = image[y:y+h, x:x+w]
    return cropped
  `;

    const ocrCode = `
def extract_text(cropped_image):
    # Initialize OCR engine
    ocr = BhashiniOCR(lang='hin')
    
    # Perform recognition
    result = ocr.predict(cropped_image)
    
    # Post-process text
    text = clean_unicode(result.text)
    return text
  `;

    const outputText = "नमस्ते दुनिया! यह भाषिनि का एक नमूना है। हम भाषा की बाधाओं को तोड़ रहे हैं।";

    return (
        <Section id="ocr" className="bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl items-start">
                {/* Left: Code Execution */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900">Text Extraction</h3>
                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <p className="text-gray-600 mb-4">
                            First, we isolate the text regions using AI-based cropping, then pass the regions to the OCR engine.
                        </p>

                        <CodeBlock
                            title="smart_crop.py"
                            code={cropCode}
                            autoStart={isActive}
                            onComplete={() => setCropComplete(true)}
                        />

                        <CodeBlock
                            title="ocr_main.py"
                            code={ocrCode}
                            autoStart={cropComplete}
                            onComplete={() => setOcrComplete(true)}
                        />
                    </div>
                </div>

                {/* Right: Visualization */}
                <div className="space-y-6">
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-4 text-gray-500">
                            <Crop size={18} />
                            <span className="text-sm">Cropped Output</span>
                        </div>

                        {inputImage && (
                            <div className="relative overflow-hidden rounded-lg h-48 bg-gray-100">
                                {cropComplete ? (
                                    <img
                                        src={inputImage}
                                        alt="Cropped"
                                        className="w-full h-full object-cover scale-125 transition-transform duration-700"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        Waiting for crop...
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm animate-fade-in">
                        <div className="flex items-center gap-2 mb-4 text-gray-500">
                            <ScanText size={18} />
                            <span className="text-sm">OCR Output (Unicode)</span>
                        </div>

                        <div className="min-h-[120px] bg-gray-50 rounded-lg p-4 font-serif text-lg text-gray-900 leading-relaxed border border-gray-100">
                            {ocrComplete ? (
                                <span className="animate-fade-in">{outputText}</span>
                            ) : (
                                <span className="text-gray-400 italic">Processing text...</span>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={() => onNext(outputText)}
                            disabled={!ocrComplete}
                            className="btn btn-primary gap-2"
                        >
                            Translate
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </Section>
    );
}
