import { useTheme } from "@/contexts/ThemeContext";
import {
  SandpackCodeEditor,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import {
  JoshComeauDark,
  JoshComeauLight,
} from "../internal/code/sandbox-theme";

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
  const { theme } = useTheme();
  const [showCode, setShowCode] = useState(false);

  return (
    <>
      <hr className="border-purple-300 my-4" />
      <SandpackProvider
        theme={theme === "dark" ? JoshComeauDark : JoshComeauLight}
        files={{
          "/code.js": {
            code: code,
            active: true,
          },
        }}
        template="vanilla"
      >
        <div className="w-full h-full rounded-xl overflow-hidden border border-purple-200">
          <span
            className={`text-sm text-purple-500 bg-purple-50 p-2 flex items-center gap-2 cursor-pointer transition-all duration-500 ${
              showCode
                ? "rounded-t-xl border-b border-purple-200"
                : "rounded-xl"
            }`}
            onClick={() => setShowCode(!showCode)}
          >
            <span
              className={`transition-transform duration-500 ${
                showCode ? "rotate-0" : "rotate-0"
              }`}
            >
              {showCode ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </span>
            {showCode ? "Hide code" : "Show code"}
          </span>
          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              showCode ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <SandpackCodeEditor wrapContent={true} readOnly={true} />
          </div>
        </div>
      </SandpackProvider>
    </>
  );
};
