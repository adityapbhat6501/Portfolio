import React from 'react';

const ReportLine = ({ label, value, colorClass = 'text-green-500' }) => (
    <p className="flex justify-between border-b border-dashed border-black/30 pb-1 mb-1 text-sm md:text-base">
        <span className="font-bold text-black/80">{label}:</span>
        <span className={`${colorClass} font-mono uppercase`}>{value}</span>
    </p>
);

const SystemReport = () => {
    const systemInfo = [
        { label: "OS_KERNEL", value: "Linux-4.19 (Modified)", color: 'text-gray-700' },
        { label: "USER_ID", value: "Adi_Portfolio_V3.1", color: 'text-black' },
        { label: "RUNTIME_ENV", value: "Node.js 18 / React 18", color: 'text-gray-700' },
    ];

    const techStack = [
        { label: "Primary Language", value: "JavaScript (ES6+)", color: 'text-black' },
        { label: "Core Framework", value: "React", color: 'text-black' },
        { label: "Styling Library", value: "Tailwind CSS", color: 'text-green-600' },
        { label: "Database (Backend)", value: "Firebase Firestore (Mock)", color: 'text-gray-700' },
        { label: "3D Graphics", value: "Three.js", color: 'text-gray-700' },
    ];

    const proficiencyMetrics = [
        { label: "Data Structures", value: "Expert/95%", color: 'text-black' },
        { label: "Algorithms", value: "Expert/92%", color: 'text-black' },
        { label: "Frontend State Mgmt", value: "Advanced/85%", color: 'text-green-600' },
        { label: "Build Integrity", value: "Optimal/100%", color: 'text-red-600' },
    ];

    // Helper component for console output aesthetics
    const ConsolePrompt = ({ children }) => (
        <p className="text-sm font-mono text-black/80 mb-2">
            <span className="text-gray-600">ADI@PORTFOLIO:~$</span> {children}
        </p>
    );

    return (
        <section id="system-report" className="retro-box-bw p-6 md:p-10">
            {/* Title */}
            <h2 className="text-4xl border-b-4 border-dashed border-black/40 pb-2 mb-6 uppercase">
                System Report<span className="blinking-cursor">_</span>
            </h2>
            
            <div className="bg-stone-100 p-4 border-2 border-black/60 shadow-inner font-mono text-sm leading-relaxed">
                
                {/* 1. System Info */}
                <ConsolePrompt>cat /proc/system_info</ConsolePrompt>
                <div className="mb-6 ml-4 space-y-1">
                    {systemInfo.map((info, index) => (
                        <ReportLine key={index} label={info.label} value={info.value} colorClass={info.color} />
                    ))}
                </div>

                {/* 2. Tech Stack */}
                <ConsolePrompt>ls -l /tech/stack</ConsolePrompt>
                <div className="mb-6 ml-4 space-y-1">
                    {techStack.map((tech, index) => (
                        <ReportLine key={index} label={tech.label} value={tech.value} colorClass={tech.color} />
                    ))}
                </div>

                {/* 3. Performance Metrics */}
                <ConsolePrompt>diagnose --performance</ConsolePrompt>
                <div className="ml-4 space-y-1">
                    {proficiencyMetrics.map((metric, index) => (
                        <ReportLine key={index} label={metric.label} value={metric.value} colorClass={metric.color} />
                    ))}
                </div>

                {/* Footer Message */}
                <p className="mt-6 text-xs text-gray-500">
                    REPORT GENERATED: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
                </p>
            </div>
            
            <p className="mt-6 text-sm text-black/80 leading-relaxed">
                This diagnostics output provides a structured overview of my core competencies, focusing on technical depth and development environment. The proficiency scores are self-assessed and reflective of current expertise.
            </p>
        </section>
    );
};

export default SystemReport;