'use strict';
import { useState } from 'react';
import Section from './Section';
import { Upload, ArrowRight, Image as ImageIcon } from 'lucide-react';

export default function UploadSection({ onNext }) {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected) {
            setFile(selected);
            const objectUrl = URL.createObjectURL(selected);
            setPreview(objectUrl);
        }
    };

    return (
        <Section id="upload" className="bg-gray-50">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Upload Document</h2>

                <div className={`
          relative border-2 border-dashed rounded-xl p-12 transition-all
          ${preview ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}
        `}>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />

                    {preview ? (
                        <div className="relative h-64 w-full flex items-center justify-center">
                            <img
                                src={preview}
                                alt="Preview"
                                className="max-h-full max-w-full rounded-lg shadow-sm object-contain"
                            />
                            <div className="absolute bottom-2 right-2 bg-white px-3 py-1 rounded-full text-xs font-medium shadow text-gray-600">
                                Click to change
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                                <Upload size={32} />
                            </div>
                            <div>
                                <p className="text-lg font-medium text-gray-900">Click to upload</p>
                                <p className="text-sm text-gray-500">SVG, PNG, JPG or GIF (max. 5MB)</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={() => onNext(preview)}
                        disabled={!file}
                        className="btn btn-primary gap-2"
                    >
                        Process Image
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </Section>
    );
}
