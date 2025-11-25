import {
  SandpackCodeEditor,
  SandpackProvider,
} from "@codesandbox/sandpack-react";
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
          <p className="text-sm text-purple-500 bg-purple-100 p-2 rounded-t-xl">
            Show code
          </p>
          <SandpackCodeEditor wrapContent={true} />
        </div>
      </SandpackProvider>
    </>
  );
};
