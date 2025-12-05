export default function Section({ children, id, className = "" }) {
    return (
        <section
            id={id}
            className={`snap-section relative min-h-screen flex flex-col items-center justify-center p-8 transition-opacity duration-1000 ${className}`}
        >
            <div className="container max-w-4xl w-full flex flex-col items-center gap-8">
                {children}
            </div>
        </section>
    );
}
