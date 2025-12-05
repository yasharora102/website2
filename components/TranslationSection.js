'use strict';
import { useState } from 'react';
import Section from './Section';
import CodeBlock from './CodeBlock';
import { ArrowRight, Languages } from 'lucide-react';

export default function TranslationSection({ inputText, onNext, isActive }) {
    const [trans1Complete, setTrans1Complete] = useState(false);
    const [trans2Complete, setTrans2Complete] = useState(false);

    const tokenCode = `
def tokenize_input(text):
    tokenizer = IndicTokenizer(lang='hin')
    tokens = tokenizer.encode(text)
    
    # Add special tokens
    tokens = [CLS] + tokens + [SEP]
    return tensor(tokens)
  `;

    const translateCode = `
def translate_seq2seq(tokens):
    model = TransformerModel.load('hin-eng')
    
    output_tokens = model.generate(
        tokens, 
        max_length=128, 
        beam_size=5
    )
    
    translated_text = decode(output_tokens)
    return translated_text
  `;

    const translatedOutput = "Hello world! This is a sample from Bhashini. We are breaking language barriers.";

    return (
        <Section id="translation" className="bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl items-start">
                {/* Left: Input/Output */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900">Machine Translation</h3>

                    <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <p className="text-sm text-gray-500 mb-2">Input (Hindi)</p>
                        <p className="text-lg text-gray-800 font-serif">{inputText}</p>
                    </div>

                    <div className="flex justify-center text-gray-400">
                        <Languages size={24} />
                    </div>

                    <div className={`bg-blue-50 p-6 rounded-xl border border-blue-100 transition-opacity duration-500 ${trans2Complete ? 'opacity-100' : 'opacity-50'}`}>
                        <p className="text-sm text-blue-500 mb-2">Output (English)</p>
                        <p className="text-lg text-gray-900 font-medium">
                            {trans2Complete ? translatedOutput : "..."}
                        </p>
                    </div>
                </div>

                {/* Right: Code */}
                <div className="space-y-6">
                    <div className="bg-gray-900 p-6 rounded-xl text-gray-300">
                        <p className="mb-4">
                            The text is tokenized and passed through a Transformer-based NMT model specifically trained for Indic languages.
                        </p>

                        <CodeBlock
                            title="tokenizer.py"
                            code={tokenCode}
                            autoStart={isActive}
                            onComplete={() => setTrans1Complete(true)}
                        />

                        <CodeBlock
                            title="translation_model.py"
                            code={translateCode}
                            autoStart={trans1Complete}
                            onComplete={() => setTrans2Complete(true)}
                        />

                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={() => onNext(translatedOutput)}
                                disabled={!trans2Complete}
                                className="btn btn-primary gap-2 bg-white text-gray-900 hover:bg-gray-100 border-none"
                            >
                                Generate Audio
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}
