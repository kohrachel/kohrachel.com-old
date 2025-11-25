import {
  SandpackCodeEditor,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { JoshTheme } from "../internal/code/sandbox-theme";

type HighlightBoxProps = {
  children: React.ReactNode;
  title?: string;
  code?: string;
};

export default function HighlightBox({
  children,
  title,
  code,
}: HighlightBoxProps) {
  return (
    <div className="p-2 rounded-md border-2 border-dashed border-purple-300">
      {title && (
        <p className="text-sm font-mono py-1 text-purple-500">
          {`<${title} />`}
        </p>
      )}
      {children}
      {code && <CodeSnippet code={code} />}
    </div>
  );
}

const CodeSnippet = ({ code }: { code: string }) => {
  const [showCode, setShowCode] = useState(false);

  return (
    <>
      <hr className="border-purple-300 my-4" />
      <SandpackProvider
        theme={JoshTheme}
        files={{
          "/code.js": {
            code: code,
            active: true,
          },
        }}
        template="vanilla"
      >
        <div className="w-full h-full rounded-xl overflow-hidden">
          <span
            className={`text-sm text-purple-500 bg-purple-50 border border-purple-200 p-2 flex items-center gap-2 cursor-pointer ${
              showCode ? "rounded-t-xl border-b-0" : "rounded-xl"
            }`}
            onClick={() => setShowCode(!showCode)}
          >
            {showCode ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
            {showCode ? "Hide code" : "Show code"}
          </span>
          {showCode && <SandpackCodeEditor wrapContent={true} />}
        </div>
      </SandpackProvider>
    </>
  );
};
