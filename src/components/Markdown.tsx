import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-kryx text-sm leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="font-display text-2xl mt-4 mb-2">{children}</h1>,
          h2: ({ children }) => <h2 className="font-display text-xl mt-4 mb-2">{children}</h2>,
          h3: ({ children }) => <h3 className="font-semibold text-base mt-3 mb-1.5">{children}</h3>,
          h4: ({ children }) => <h4 className="font-semibold text-sm mt-3 mb-1">{children}</h4>,
          p: ({ children }) => <p className="my-2">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-5 my-2 space-y-1">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-5 my-2 space-y-1">{children}</ol>,
          strong: ({ children }) => <strong className="text-foreground font-semibold">{children}</strong>,
          em: ({ children }) => <em className="italic">{children}</em>,
          code: ({ children, className }) =>
            className ? (
              <code className="block bg-black/50 border border-border rounded-lg p-3 text-xs overflow-x-auto my-2">{children}</code>
            ) : (
              <code className="bg-elev-2 px-1.5 py-0.5 rounded text-xs">{children}</code>
            ),
          table: ({ children }) => (
            <div className="overflow-x-auto my-3">
              <table className="w-full text-xs border border-border rounded-lg overflow-hidden">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="text-left px-3 py-2 bg-elev-2 border-b border-border font-semibold">{children}</th>,
          td: ({ children }) => <td className="px-3 py-2 border-b border-border/60">{children}</td>,
          a: ({ children, href }) => <a href={href} className="text-primary underline underline-offset-2">{children}</a>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
