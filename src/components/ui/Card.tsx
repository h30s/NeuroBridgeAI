import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion, type HTMLMotionProps } from 'framer-motion';


function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends HTMLMotionProps<'div'> {
    className?: string;
    glow?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, children, glow = false, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={cn(
                'glass rounded-2xl p-6 relative overflow-hidden group',
                glow && 'hover:shadow-[0_0_40px_-10px_rgba(0,120,212,0.3)] hover:border-primary/30',
                className
            )}
            {...props}
        >
            {glow && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            )}
            <div className="relative z-10">{children as React.ReactNode}</div>
        </motion.div>
    );
};
