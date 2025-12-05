import Section from './Section';
import { ArrowDown } from 'lucide-react';

export default function LandingSection({ onStart }) {
    return (
        <Section id="landing" className="bg-white">
            <div className="text-center space-y-6 animate-fadeIn">
                <h1 className="text-6xl font-bold tracking-tighter text-gray-900 mb-4">
                    Bhashini
                </h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto">
                    Breaking language barriers with AI. <br />
                    Empowering voice and text translation for a connected India.
                </p>

                <div className="mt-12">
                    <button
                        onClick={onStart}
                        className="btn btn-primary text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2 mx-auto"
                    >
                        Get Started
                        <ArrowDown size={20} />
                    </button>
                </div>
            </div>
        </Section>
    );
}
