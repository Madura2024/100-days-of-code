import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock } from 'lucide-react';

interface DayCardProps {
    day: number;
    status: 'locked' | 'available' | 'completed';
    title?: string;
    onClick: (day: number) => void;
}

const DayCard: React.FC<DayCardProps> = ({ day, status, title, onClick }) => {
    const isLocked = status === 'locked';

    return (
        <motion.div
            whileHover={!isLocked ? { scale: 1.05, translateY: -5 } : {}}
            whileTap={!isLocked ? { scale: 0.95 } : {}}
            onClick={() => !isLocked && onClick(day)}
            className={`grid-item glass-card ${status}`}
            style={{ opacity: isLocked ? 0.5 : 1, cursor: isLocked ? 'not-allowed' : 'pointer' }}
        >
            <div className="day-header">
                <span className="day-number">Day {day}</span>
                {status === 'completed' && <CheckCircle2 size={16} className="status-icon completed" />}
                {status === 'locked' && <Lock size={16} className="status-icon" />}
            </div>
            <div className="day-content">
                <h3 className="day-title">{title || (isLocked ? '???' : 'Ready')}</h3>
            </div>
            <div className="day-footer">
                <span className="status-text">{status}</span>
            </div>
        </motion.div>
    );
};

export default DayCard;
