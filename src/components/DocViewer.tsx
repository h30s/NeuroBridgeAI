import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { DocsLayout } from './DocsLayout';
import { useParams, Navigate } from 'react-router-dom';

// Import markdown files (Note: requires configured bundler to handle ?raw)
import architectureMd from '../../docs/ARCHITECTURE.md?raw';
import deploymentMd from '../../docs/DEPLOYMENT.md?raw';
import userGuideMd from '../../docs/USER_GUIDE.md?raw';

const docsContent: Record<string, string> = {
    'architecture': architectureMd,
    'deployment': deploymentMd,
    'user-guide': userGuideMd
};

export function DocViewer() {
    const { slug } = useParams();
    const [content, setContent] = useState('');

    useEffect(() => {
        if (slug && docsContent[slug]) {
            setContent(docsContent[slug]);
        }
    }, [slug]);

    if (!slug || !docsContent[slug]) {
        return <Navigate to="/docs/architecture" replace />;
    }

    return (
        <DocsLayout>
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ node, ...props }) => <h1 className="text-3xl font-bold mb-8 pb-4 border-b border-white/10 text-gradient" {...props} />,
                    h2: ({ node, ...props }) => <h2 className="text-2xl font-semibold mt-12 mb-6 text-white" {...props} />,
                    h3: ({ node, ...props }) => <h3 className="text-xl font-medium mt-8 mb-4 text-purple-200" {...props} />,
                    p: ({ node, ...props }) => <p className="mb-6 text-gray-300 leading-relaxed" {...props} />,
                    ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-6 text-gray-300 space-y-2" {...props} />,
                    ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-6 text-gray-300 space-y-2" {...props} />,
                    li: ({ node, ...props }) => <li className="pl-2" {...props} />,
                    a: ({ node, ...props }) => <a className="text-blue-400 hover:text-blue-300 underline underline-offset-4" {...props} />,
                    blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-purple-500/50 pl-4 py-1 my-6 bg-white/5 rounded-r-lg" {...props} />,
                    code: ({ node, inline, className, children, ...props }: any) => {
                        return inline ? (
                            <code className="bg-white/10 text-purple-300 px-1.5 py-0.5 rounded text-sm font-mono" {...props}>{children}</code>
                        ) : (
                            <div className="bg-[#1e1e1e] p-4 rounded-lg overflow-x-auto my-6 border border-white/10 shadow-inner">
                                <code className="text-sm font-mono text-gray-300" {...props}>{children}</code>
                            </div>
                        );
                    }
                }}
            >
                {content}
            </ReactMarkdown>
        </DocsLayout>
    );
}
