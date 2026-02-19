import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Database, Play, Code, CheckCircle2, XCircle } from 'lucide-react';

interface LabWorkspaceProps {
    algorithm: {
        id: number;
        title: string;
        description: string;
        complexity: { time: string; space: string };
        code: string;
        testCases?: { input: any[]; expected: any }[];
    } | null;
    onClose: () => void;
    onComplete?: (dayId: number, code: string) => void;
}

const LabWorkspace: React.FC<LabWorkspaceProps> = ({ algorithm, onClose, onComplete }) => {
    const [testResults, setTestResults] = useState<{ passed: boolean; input: string; expected: string; actual: string }[] | null>(null);
    const [isRunning, setIsRunning] = useState(false);

    if (!algorithm) return null;

    const runTests = () => {
        setIsRunning(true);
        setTestResults(null);

        setTimeout(() => {
            try {
                // Create a function from the algorithm code string
                // We'll extract the function body if it's wrapped in a named function or use it directly
                // For simplicity, we assume the code defines a function we can call
                // We'll wrap it in a function that returns the result
                const functionName = algorithm.title.split(' ')
                    .map((word, index) => index === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                    .join('');

                const algoFunction = new Function(`
          ${algorithm.code}
          return ${functionName};
        `)();

                const results = (algorithm.testCases || []).map((test) => {
                    const actual = algoFunction(...test.input);
                    const passed = JSON.stringify(actual) === JSON.stringify(test.expected);
                    return {
                        passed,
                        input: JSON.stringify(test.input),
                        expected: JSON.stringify(test.expected),
                        actual: JSON.stringify(actual)
                    };
                });

                setTestResults(results);

                const allPassed = results.every(r => r.passed);
                if (allPassed && onComplete) {
                    onComplete(algorithm.id, algorithm.code);
                }
            } catch (error) {
                console.error("Execution error:", error);
                setTestResults([{ passed: false, input: "Error", expected: "N/A", actual: String(error) }]);
            } finally {
                setIsRunning(false);
            }
        }, 800); // Add a slight delay for "premium" feel
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="lab-workspace glass"
        >
            <div className="workspace-header">
                <div className="title-group">
                    <h2>{algorithm.title}</h2>
                    <p>{algorithm.description}</p>
                </div>
                <button onClick={onClose} className="close-btn glass">
                    <X size={20} />
                </button>
            </div>

            <div className="workspace-body">
                <div className="stats-container">
                    <div className="stat-card glass">
                        <Clock size={16} />
                        <div className="stat-info">
                            <span className="stat-label">Time Complexity</span>
                            <span className="stat-value">{algorithm.complexity.time}</span>
                        </div>
                    </div>
                    <div className="stat-card glass">
                        <Database size={16} />
                        <div className="stat-info">
                            <span className="stat-label">Space Complexity</span>
                            <span className="stat-value">{algorithm.complexity.space}</span>
                        </div>
                    </div>
                </div>

                <div className="code-viewer glass">
                    <div className="viewer-header">
                        <div className="viewer-tabs">
                            <div className="tab active">
                                <Code size={14} />
                                <span>Implementation</span>
                            </div>
                        </div>
                        <button
                            className={`run-btn ${isRunning ? 'running' : ''}`}
                            onClick={runTests}
                            disabled={isRunning}
                        >
                            {isRunning ? (
                                <div className="spinner"></div>
                            ) : (
                                <>
                                    <Play size={14} />
                                    <span>Run Tests</span>
                                </>
                            )}
                        </button>
                    </div>
                    <pre className="code-block">
                        <code>{algorithm.code}</code>
                    </pre>
                </div>

                <AnimatePresence>
                    {testResults && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="test-results glass"
                        >
                            <h3 className="results-title">Test Results</h3>
                            <div className="results-list">
                                {testResults.map((res, idx) => (
                                    <div key={idx} className={`result-item ${res.passed ? 'pass' : 'fail'}`}>
                                        <div className="result-main">
                                            {res.passed ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                                            <span>Test Case {idx + 1}</span>
                                        </div>
                                        <div className="result-details">
                                            <div>Input: <code>{res.input}</code></div>
                                            <div>Expected: <code>{res.expected}</code></div>
                                            <div>Actual: <code>{res.actual}</code></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
};

export default LabWorkspace;
