'use strict';
import { useState } from 'react';
import Section from './Section';
import CodeBlock from './CodeBlock';
import { Volume2, Play, Pause, RefreshCw } from 'lucide-react';

export default function AudioSection({ inputText, onReset, isActive }) {
    const [tts1Complete, setTts1Complete] = useState(false);
    const [tts2Complete, setTts2Complete] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    // Mock audio playing
    const handlePlay = () => {
        setIsPlaying(true);
        setTimeout(() => setIsPlaying(false), 3000);
    };

    const synthesisCode = `
def synthesize_speech(text):
    # Load Tacotron2 model
    mel_spectrogram = tts_model.inference(text)
    
    # Vocoder (WaveGlow)
    audio_waveform = vocoder.inference(mel_spectrogram)
    
    return audio_waveform
  `;

    const audioExportCode = `
def export_audio(waveform):
    # Normalize volume
    normalized = audio.normalize(waveform)
    
    # Encode to MP3
    output_file = "output.mp3"
    audio.save(output_file, normalized, bitrate="320k")
    
    return output_file
  `;

    return (
        <Section id="audio" className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl items-center">
                {/* Left: Code */}
                <div className="space-y-6">
                    <h3 className="text-3xl font-bold">Text-to-Speech</h3>
                    <p className="text-gray-400">
                        Finally, we convert the translated text into natural-sounding speech using our advanced TTS pipeline.
                    </p>

                    <CodeBlock
                        title="synthesis.py"
                        code={synthesisCode}
                        autoStart={isActive}
                        onComplete={() => setTts1Complete(true)}
                    />

                    <CodeBlock
                        title="audio_export.py"
                        code={audioExportCode}
                        autoStart={tts1Complete}
                        onComplete={() => setTts2Complete(true)}
                    />
                </div>

                {/* Right: Player */}
                <div className="space-y-8 flex flex-col items-center">
                    <div className={`
            w-64 h-64 rounded-full flex items-center justify-center
            border-4 transition-all duration-500
            ${tts2Complete ? 'border-green-500 shadow-[0_0_50px_rgba(34,197,94,0.3)]' : 'border-gray-700'}
          `}>
                        {tts2Complete ? (
                            <button
                                onClick={handlePlay}
                                className="w-full h-full rounded-full flex items-center justify-center hover:bg-white/10 transition-colors group"
                            >
                                {isPlaying ? (
                                    <Volume2 size={80} className="text-green-500 animate-pulse" />
                                ) : (
                                    <Play size={80} className="text-white ml-4 group-hover:scale-110 transition-transform" />
                                )}
                            </button>
                        ) : (
                            <div className="animate-pulse">
                                <Volume2 size={64} className="text-gray-600" />
                            </div>
                        )}
                    </div>

                    {tts2Complete && (
                        <div className="text-center animate-fade-in">
                            <p className="text-lg font-medium mb-4">Processing Complete</p>
                            <button
                                onClick={onReset}
                                className="btn btn-outline border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white gap-2"
                            >
                                <RefreshCw size={16} />
                                Start Over
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </Section>
    );
}
