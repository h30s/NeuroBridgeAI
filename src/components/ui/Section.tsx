import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean;
}

export const Section: React.FC<SectionProps> = ({ className, children, container = true, ...props }) => {
    return (
        <section className={twMerge(clsx('py-20 relative overflow-hidden', className))} {...props}>
            {container ? (
                <div className="container mx-auto px-4 relative z-10">
                    {children}
                </div>
            ) : (
                children
            )}
        </section>
    );
};
