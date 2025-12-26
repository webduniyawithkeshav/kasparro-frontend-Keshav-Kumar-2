"use client";
import React from 'react';

// Reusable Arrow Component
const FlowArrow = () => (
    <div className="flex-shrink-0 text-gray-300 transform rotate-90 md:rotate-0 self-center">
        <svg
            className="w-8 h-8 md:w-12 md:h-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
        </svg>
    </div>
);

// Reusable Pipeline Card Component
type PipelineCardProps = {
    title: string;
    description: string;
    icon?: React.ReactNode;
    color?: string;
};

const PipelineCard = ({ title, description, color = "bg-white" }: PipelineCardProps) => (
    <div className={`
    flex flex-col p-6 rounded-xl border border-gray-200 shadow-sm 
    w-full md:w-64 min-h-[160px] 
    ${color} 
    transition-transform hover:-translate-y-1 hover:shadow-md duration-300
  `}>
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
);

export default function ArchitecturePage() {
    return (
        <div className="min-h-screen bg-gray-50/50 p-8 flex flex-col items-center">
            <div className="max-w-7xl w-full space-y-12">

                {/* Header */}
                <div className="text-center md:text-left space-y-2">
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">System Architecture</h1>
                    <p className="text-gray-500 max-w-2xl">
                        High-level overview of the AI audit pipeline data flow.
                    </p>
                </div>

                {/* Visualization Area */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-4 justify-center items-center py-12">

                    <PipelineCard
                        title="Input Assembler"
                        description="Ingests raw data from multiple sources including SERP results and brand assets."
                        color="bg-blue-50/50 border-blue-100"
                    />

                    <FlowArrow />

                    <PipelineCard
                        title="Context Pack"
                        description="Aggregates and normalizes data into a unified context for analysis."
                        color="bg-indigo-50/50 border-indigo-100"
                    />

                    <FlowArrow />

                    <PipelineCard
                        title="Audit Modules"
                        description="Runs core analysis logic to evaluate visibility, sentiment, and compliance."
                        color="bg-purple-50/50 border-purple-100"
                    />

                    <FlowArrow />

                    <PipelineCard
                        title="Output Surfaces"
                        description="Delivers actionable insights via Dashboards, CSV exports, and API endpoints."
                        color="bg-emerald-50/50 border-emerald-100"
                    />

                </div>

                {/* Legend / Key (Optional decoration) */}
                <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                    <div>
                        <h4 className="text-xs font-semibold uppercase text-gray-400 tracking-wider mb-2">Data Flow</h4>
                        <p className="text-sm text-gray-500">Unidirectional flow ensures data integrity and traceability.</p>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold uppercase text-gray-400 tracking-wider mb-2">Modularity</h4>
                        <p className="text-sm text-gray-500">Independent modules allow for scalable audit capabilities.</p>
                    </div>
                    <div>
                        <h4 className="text-xs font-semibold uppercase text-gray-400 tracking-wider mb-2">Latency</h4>
                        <p className="text-sm text-gray-500">Optimized for near real-time processing of extensive datasets.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
