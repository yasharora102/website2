'use strict';
import { useState, useEffect } from 'react';
import { Terminal, Check, Loader2 } from 'lucide-react';

export default function CodeBlock({ title, code, onComplete, autoStart = false, isSequential = false }) {
    const [status, setStatus] = useState(autoStart ? 'running' : 'idle'); // idle, running, completed
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (autoStart && status === 'idle') {
            setStatus('running');
        }
    }, [autoStart]);

    useEffect(() => {
        if (status === 'running') {
            // Simulate execution time (randomized between 1.5s and 3s)
            const duration = 1500 + Math.random() * 1500;
            const intervalTime = 50;
            const steps = duration / intervalTime;
            let currentStep = 0;

            const timer = setInterval(() => {
                currentStep++;
                const newProgress = Math.min((currentStep / steps) * 100, 100);
                setProgress(newProgress);

                if (currentStep >= steps) {
                    clearInterval(timer);
                    setStatus('completed');
                    if (onComplete) onComplete();
                }
            }, intervalTime);

            return () => clearInterval(timer);
        }
    }, [status]);

    return (
        <div className="w-full bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-800 font-mono text-sm my-4 transition-all duration-500">
            {/* Header */}
            <div className="bg-gray-800 px-4 py-2 flex items-center justify-between border-b border-gray-700">
                <div className="flex items-center gap-2 text-gray-400">
                    <Terminal size={16} />
                    <span>{title}</span>
                </div>
                <div className="flex items-center gap-2">
                    {status === 'running' && <Loader2 size={16} className="animate-spin text-blue-400" />}
                    {status === 'completed' && <Check size={16} className="text-green-400" />}
                    <span className={`text-xs ${status === 'running' ? 'text-blue-400' :
                            status === 'completed' ? 'text-green-400' : 'text-gray-500'
                        }`}>
                        {status === 'idle' ? 'WAITING' : status.toUpperCase()}
                    </span>
                </div>
            </div>

            {/* Code Area */}
            <div className="p-4 text-gray-300 overflow-x-auto">
                <pre><code>{code}</code></pre>
            </div>

            {/* Progress Bar (only if running or completed) */}
            {(status === 'running' || status === 'completed') && (
                <div className="h-1 bg-gray-800 w-full">
                    <div
                        className="h-full bg-blue-500 transition-all duration-100 ease-linear"
                        style={{ width: `${progress}%`, backgroundColor: status === 'completed' ? '#22c55e' : '#3b82f6' }}
                    />
                </div>
            )}
        </div>
    );
}
