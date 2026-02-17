import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: ReactNode;
    className?: string;
    title?: string;
    description?: string;
    footer?: ReactNode;
}

export function Card({
    className,
    title,
    description,
    footer,
    children
}: CardProps) {
    return (
        <div
            className={cn(
                'rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md',
                className
            )}
        >
            {(title || description) && (
                <div className="mb-4 space-y-1">
                    {title && <h3 className="text-lg font-semibold text-slate-900">{title}</h3>}
                    {description && <p className="text-sm text-slate-500">{description}</p>}
                </div>
            )}
            <div className="text-slate-700">{children}</div>
            {footer && (
                <div className="mt-6 flex items-center pt-4 border-t border-slate-100">
                    {footer}
                </div>
            )}
        </div>
    );
}
