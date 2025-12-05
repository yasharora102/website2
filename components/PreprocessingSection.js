'use strict';
import { useState, useEffect } from 'react';
import Section from './Section';
import CodeBlock from './CodeBlock';
import { ArrowRight, ArrowDown } from 'lucide-react';

export default function PreprocessingSection({ inputImage, onNext, isActive }) {
    const [step1Complete, setStep1Complete] = useState(false);

    // Reset state if section becomes inactive (optional, but good for re-runs)
    // keeping simple for now.

    const codeString = `
def optimize_image(image_path):
    print(f"Loading image from {image_path}...")
    img = cv2.imread(image_path)
    
    # Resize for standardization
    target_size = (1024, 1024)
    img_resized = cv2.resize(img, target_size)
    
    # Enhance contrast
    lab = cv2.cvtColor(img_resized, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8,8))
    cl = clahe.apply(l)
    limg = cv2.merge((cl,a,b))
    final = cv2.cvtColor(limg, cv2.COLOR_LAB2BGR)
    
    return final
  `;

    return (
        <Section id="preprocessing" className="bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl items-start">
                {/* Left: Visualization */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900">Image Preprocessing</h3>
                    <div className="bg-gray-100 p-4 rounded-xl border border-gray-200">
                        <p className="text-sm text-gray-500 mb-2">Input</p>
                        {inputImage && (
                            <img
                                src={inputImage}
                                alt="Input"
                                className="w-full h-64 object-cover rounded-lg shadow-sm filter grayscale-[20%]"
                            />
                        )}
                    </div>

                    {step1Complete && (
                        <div className="bg-gray-100 p-4 rounded-xl border border-gray-200 animate-slide-up">
                            <p className="text-sm text-gray-500 mb-2">Output (Optimized)</p>
                            {inputImage && (
                                <img
                                    src={inputImage}
                                    alt="Output"
                                    className="w-full h-64 object-cover rounded-lg shadow-sm"
                                    style={{ filter: 'contrast(1.2) brightness(1.1)' }}
                                />
                            )}
                        </div>
                    )}
                </div>

                {/* Right: Code Execution */}
                <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <p className="text-gray-600 mb-4">
                            The uploaded image is passed through an optimization pipeline to enhance contrast and standardize resolution for better OCR results.
                        </p>

                        <CodeBlock
                            title="preprocessing.py"
                            code={codeString}
                            autoStart={isActive}
                            onComplete={() => setStep1Complete(true)}
                        />

                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={onNext}
                                disabled={!step1Complete}
                                className="btn btn-primary gap-2"
                            >
                                Start OCR
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
