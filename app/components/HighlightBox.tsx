import { useTheme } from "@/contexts/ThemeContext";
import {
  SandpackCodeEditor,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
import { CaretDownIcon, CaretRightIcon } from "@phosphor-icons/react";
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
    <div className="group">
      {title && (
        <p className="text-sm font-mono py-1 text-purple-500 group-hover:text-purple-800 transition-colors duration-500">
          {`<${title} />`}
        </p>
      )}
      <div className="p-2 rounded-md border-2 border-dashed border-tertiary hover:border-accent transition-all duration-500">
        {children}
        {code && <CodeSnippet code={code} />}
      </div>
    </div>
  );
}

const CodeSnippet = ({ code }: { code: string }) => {
  const { theme } = useTheme();
  const [showCode, setShowCode] = useState(false);
  const transitionConfig = `transition-all duration-500 ease-in-out`;

  return (
    <>
      <hr className="border-tertiary my-4" />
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
        <div className="w-full h-full rounded-2xl overflow-hidden border border-secondary">
          <span
            className={`text-sm text-purple-500 bg-purple-100 p-2 flex items-center gap-2 cursor-pointer ${transitionConfig} ${
              showCode ? "rounded-t-xl border-b border-secondary" : "rounded-xl"
            }`}
            onClick={() => setShowCode(!showCode)}
          >
            <span
              className={`pl-1 ${transitionConfig} ${
                showCode ? "rotate-0" : "rotate-0"
              }`}
            >
              {showCode ? (
                <CaretDownIcon size={12} />
              ) : (
                <CaretRightIcon size={12} />
              )}
            </span>
            {showCode ? "Hide code" : "Show code"}
          </span>
          <div
            className={`${transitionConfig} overflow-hidden ${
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
