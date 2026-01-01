import React from 'react';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'blue' | 'purple' | 'green';
    className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'blue', className }) => {
    const variants = {
        blue: 'bg-primary/20 text-primary-light border-primary/30',
        purple: 'bg-secondary/20 text-secondary-light border-secondary/30',
        green: 'bg-green-500/20 text-green-300 border-green-500/30',
    };

    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border backdrop-blur-sm ${variants[variant]} ${className || ''}`}>
            {children}
        </span>
    );
};
