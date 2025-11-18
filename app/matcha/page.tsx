const COLORS = {
  text: "#0e100a",
  background: "#fafbf9",
  primary: "#3f6506",
  secondary: "#c0d2a3",
  accent: "#a6c478",
};

export default function Matcha() {
  const { background, text, primary, secondary, accent } = COLORS;
  return (
    <div
      className={`h-screen w-screen bg-[${background}] flex justify-center items-center p-4 pt-24`}
    >
      <div
        className={`absolute top-5 h-min w-[30%] flex items-center justify-center rounded-full bg-[hsla(0,0%,93%,1)] backdrop-blur-xl left-1/2 z-10 -translate-x-1/2 gap-x-5 px-24 py-3`}
      >
        <div className={`text-[#0e100a] text-center text-2xl font-semibold`}>
          matcha × react
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 items-center justify-center bg-yellow-300 h-full w-full">
        <div className="flex flex-col items-center justify-center gap-4"></div>
      </div>
    </div>
  );
}
