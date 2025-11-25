"use client";
import {
  AnchorIcon,
  CityIcon,
  CodeIcon,
  DesktopIcon,
  FastForwardIcon,
  PauseIcon,
  PlayIcon,
  RewindIcon,
  SpeakerSimpleHighIcon,
  SpeakerSimpleLowIcon,
  type Icon,
} from "@phosphor-icons/react";
import { useWindowSize } from "hooks/useWindowSize";
import Link from "next/link";
import React, { Dispatch, SetStateAction, useMemo, useState } from "react";
import { WidthType } from "types/globals";
import { TimeSinceEventCode } from "./CodeSnippets";
import HighlightBox from "./components/HighlightBox";
import TimeSinceEvent from "./components/TimeSinceEvent";

const transitionConfig = `transition-all duration-500`;

type YearT = {
  year: number;
  icon: Icon;
  description: string;
};

const YEARS: YearT[] = [
  { year: 2022, icon: CityIcon, description: "Big city" },
  { year: 2023, icon: AnchorIcon, description: "Anchor down!" },
  { year: 2024, icon: CodeIcon, description: "console.log('Hello World')" },
  { year: 2025, icon: DesktopIcon, description: "Created this blog :)" },
];

export default function Home() {
  const [isPlaying, setIsPlaying] = useState(false);
  const { width } = useWindowSize();
  const widthClass = useMemo((): WidthType => {
    if (width === null) return "xl";

    // using tailwind breakpoints
    // docs: https://tailwindcss.com/docs/responsive-design
    // if (width >= 1536) return "2xl";
    if (width >= 1280) return "xl";
    if (width >= 1024) return "lg";
    if (width >= 768) return "md";
    if (width >= 640) return "sm";
    return "xs";
  }, [width]);

  const [activeYear, setActiveYear] = useState<number>(YEARS[0].year);

  const YearIcon = YEARS.find(({ year }) => year === activeYear)?.icon;

  return (
    <div className="h-max w-full flex flex-col">
      {/* First panel */}
      <div className="h-screen flex">
        {/* L: About me */}
        <div className="flex flex-col items-center justify-center w-full xl:pl-24 xl:pr-6">
          {widthClass !== "xl" && (
            <div className="w-60 px-5 pb-6">
              <div className="rounded-[3rem]">
                <div
                  className={`overflow-hidden relative rounded-[3rem] outline-[6px] outline-primary outline-dotted outline-offset-8 hover:outline-tertiary hover:outline-8 ${transitionConfig}`}
                >
                  <img
                    src="/assets/hello_square.jpg"
                    alt="hello"
                    className={`rounded-[3rem] w-96 min-h-content hover:outline-stone-100 ${transitionConfig} hover:scale-105`}
                  />
                </div>
              </div>
            </div>
          )}
          <div className="flex flex-col items-center justify-center gap-4 mb-3">
            <p className="text-stone-900 font-serif font-bold text-7xl xl:text-9xl italic">
              Rachel Koh
            </p>
            <p className="text-stone-900 text-base xl:text-xl">
              coding stories with matcha stained fingers
            </p>
          </div>

          {/* Pinned Projects */}
          <p className="text-stone-900 text-xl font-serif font-semibold italic xl:mt-10 mb-3">
            {/* TODO: add github activity-like graph here */}
            {/* painting the town green (the town is my github activity) */}
          </p>
          <Projects xl={widthClass === "xl"} />

          {/* Socials */}
          <p className="text-stone-900 text-xl font-serif font-semibold italic mt-4 mb-1">
            socials:
          </p>
          <Socials />
        </div>

        {/* R: Image */}
        {widthClass === "xl" && (
          <div className="w-2/3 flex flex-col items-start justify-center w-max-content px-5">
            <div className="rounded-3xl">
              <div
                className={`overflow-hidden relative rounded-3xl outline-[6px] outline-primary outline-dotted outline-offset-8 hover:outline-tertiary hover:outline-offset-[16px] hover:outline-8 ${transitionConfig}`}
              >
                <img
                  src="/assets/hello.jpg"
                  alt="hello"
                  className={`rounded-3xl w-96 min-h-content hover:outline-stone-100 ${transitionConfig} hover:scale-105`}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Second panel */}
      <div className="h-screen flex bg-secondary">
        <div className="w-1/3 flex flex-col p-6">
          <HighlightBox title="TimeSinceEvent" code={TimeSinceEventCode}>
            <TimeSinceEvent initialEventDate={new Date("2024-07-24")} />
          </HighlightBox>
        </div>
        <div className="w-2/3 flex flex-col items-center justify-center p-10 rounded-l-[3rem] bg-primary my-4 shadow-md shadow-tertiary">
          <p className="text-stone-900 text-8xl font-serif font-semibold italic">
            I&apos;m a junior at Vanderbilt University in Nashville, TN.
          </p>
          <p className="text-stone-900 text-xl">(that&apos;s music city!)</p>
        </div>
      </div>

      {/* Third panel */}
      <div className="h-screen w-full flex flex-col bg-secondary">
        <div className="w-full h-1/3 p-6 flex items-center justify-center">
          <p className="text-stone-900 text-8xl font-serif font-semibold italic text-center">
            We&apos;ve come a long way...
          </p>
        </div>
        <div className="w-full h-full px-24">
          <div className="w-full h-full bg-primary rounded-t-[3rem] flex flex-col gap-4 items-center justify-end pb-2 shadow-md shadow-tertiary">
            <div className="w-3/5 px-7 pt-14 rounded-xl bg-violet-500">
              <div className="relative">
                <img
                  src="/assets/world-map-2.png"
                  alt="world map"
                  className="object-contain rounded-sm border border-secondary w-full"
                />
                {/* Line overlay using relative coordinates (0-1 range) */}
                {/* Coordinates: (0,0) = top-left, (1,1) = bottom-right */}
                {(() => {
                  // Start: Malaysia
                  const [startX, startY] = [0.916, 0.605];
                  // End: Nashville, TN
                  const [endX, endY] = [0.18, 0.37];

                  // World map is 16:9 aspect ratio, so use viewBox that matches
                  const viewBoxWidth = 160;
                  const viewBoxHeight = 90;

                  // Create path for animation using viewBox coordinates
                  const path = `M ${startX * viewBoxWidth} ${
                    startY * viewBoxHeight
                  } L ${endX * viewBoxWidth} ${endY * viewBoxHeight}`;

                  const planeDimensionMultiplier = 2;

                  return (
                    <svg
                      className="absolute top-0 left-0 w-full h-full pointer-events-none"
                      style={{ zIndex: 10 }}
                      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
                      preserveAspectRatio="none"
                    >
                      {/* Dashed line */}
                      <line
                        x1={startX * viewBoxWidth}
                        y1={startY * viewBoxHeight}
                        x2={endX * viewBoxWidth}
                        y2={endY * viewBoxHeight}
                        stroke="currentColor"
                        strokeWidth="0.3"
                        strokeDasharray="0.8,0.8"
                        strokeLinecap="round"
                        className="text-[#daad85]"
                      />
                      {/* Path for plane animation */}
                      <path
                        id="plane-path"
                        d={path}
                        fill="none"
                        stroke="none"
                      />
                      {/* Animated plane */}
                      <g>
                        <animateMotion
                          dur="10s"
                          repeatCount="indefinite"
                          rotate="auto"
                        >
                          <mpath href="#plane-path" />
                        </animateMotion>
                        <g transform="rotate(180)">
                          <animateTransform
                            attributeName="transform"
                            type="scale"
                            values="0;1;1;0"
                            keyTimes="0;0.25;0.75;1"
                            dur="10s"
                            repeatCount="indefinite"
                            additive="sum"
                          />
                          <image
                            href="/assets/plane.png"
                            x={`-${planeDimensionMultiplier * 7.68}`}
                            y={`-${planeDimensionMultiplier * 5.12}`}
                            width={`${planeDimensionMultiplier * 15.36}`}
                            preserveAspectRatio="xMidYMid meet"
                          />
                        </g>
                      </g>
                    </svg>
                  );
                })()}
              </div>

              <div className="flex justify-between items-end text-end font-mono py-6">
                <p className="text-primary text-2xl">MYS -&gt; USA</p>
                <p className="text-secondary text-xs">(🗺️: mapchart.net)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fourth panel */}
      <div className="h-screen w-full flex flex-col bg-secondary">
        <div className="w-full h-1/2 px-24">
          <div className="w-full h-full bg-primary rounded-b-[3rem] flex flex-col gap-4 items-center pt-2 justify-start shadow-md shadow-tertiary">
            <div className="w-3/5 p-5 rounded-xl bg-accent flex flex-col gap-3">
              <div className="w-full h-full font-mono bg-violet-800 rounded-sm text-white p-2 flex justify-between">
                <p className="w-full flex items-center gap-2">
                  <span className="w-12">{activeYear}</span>
                  {YearIcon && <YearIcon size={24} color="#fff" />}
                  <span className="w-full">
                    {YEARS.find(({ year }) => year === activeYear)?.description}
                  </span>
                </p>

                <p>
                  {YEARS.findIndex(({ year }) => year === activeYear) + 1}/
                  {YEARS.length}
                </p>
              </div>
              <div className="flex items-center gap-2 justify-between py-2">
                <PlaybackControls
                  iconDimensions={24}
                  fillColor="#fff"
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                  setActiveYear={setActiveYear}
                />
                <VolumeControls iconDimensions={24} fillColor="#5b21b6" />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-full flex items-start justify-center">
          <p className="text-stone-900 text-6xl font-serif font-semibold italic pt-10">
            ...but the journey has just started
          </p>
        </div>
      </div>

      {/* Last panel */}
      <div className="h-screen w-full flex flex-col bg-secondary items-center justify-center">
        <p className="text-stone-900 text-9xl font-serif font-semibold italic pt-10 text-center">
          Thanks for visiting!
        </p>
      </div>
    </div>
  );
}

type IconRowProps = {
  iconsConfig: {
    IconComponent: Icon;
    onClick?: () => void;
  }[];
  fillColor: string;
  iconDimensions: number;
};

function IconRow({ iconsConfig, fillColor, iconDimensions }: IconRowProps) {
  return (
    <div className="flex items-center gap-2 text-stone-900">
      {iconsConfig.map(({ IconComponent, onClick = () => {} }, index) => (
        <button key={index} onClick={onClick}>
          <IconComponent
            weight="fill"
            size={iconDimensions}
            color={fillColor}
          />
        </button>
      ))}
    </div>
  );
}

function PlaybackControls({
  iconDimensions,
  fillColor,
  isPlaying = false,
  setIsPlaying,
  setActiveYear,
}: {
  iconDimensions: number;
  fillColor: string;
  isPlaying: boolean;
  setIsPlaying: Dispatch<SetStateAction<boolean>>;
  setActiveYear: Dispatch<SetStateAction<number>>;
}) {
  const playbackIconsConfig = useMemo(() => {
    const PauseOrPlayIcon = isPlaying ? PauseIcon : PlayIcon;
    return [
      {
        IconComponent: RewindIcon,
        onClick: () =>
          setActiveYear((prevYear) =>
            prevYear === YEARS[0].year
              ? YEARS[YEARS.length - 1].year
              : prevYear - 1
          ),
      },
      {
        IconComponent: PauseOrPlayIcon,
        onClick: () => setIsPlaying((prevIsPlaying) => !prevIsPlaying),
      },
      {
        IconComponent: FastForwardIcon,
        onClick: () =>
          setActiveYear((prevYear) =>
            prevYear === YEARS[YEARS.length - 1].year
              ? YEARS[0].year
              : prevYear + 1
          ),
      },
    ];
  }, [isPlaying, setIsPlaying, setActiveYear]);

  return (
    <IconRow
      iconsConfig={playbackIconsConfig}
      fillColor={fillColor}
      iconDimensions={iconDimensions}
    />
  );
}

function VolumeControls({
  iconDimensions,
  fillColor,
}: {
  iconDimensions: number;
  fillColor: string;
}) {
  const iconsConfig = [
    { IconComponent: SpeakerSimpleLowIcon, onClick: () => {} },
    { IconComponent: SpeakerSimpleHighIcon, onClick: () => {} },
  ];
  return (
    <IconRow
      iconsConfig={iconsConfig}
      fillColor={fillColor}
      iconDimensions={iconDimensions}
    />
  );
}
function Projects({ xl }: { xl: boolean }) {
  return (
    <div className="grid xl:grid-cols-2 gap-2 w-max-content max-w-3xl xl:w-4/5">
      {pins.map((project) => (
        <Link
          href={project.href}
          key={project.key}
          className={`flex flex-col border border-dashed w-stretch rounded-2xl p-4 border-violet-300 hover:bg-purple-100 ${transitionConfig}`}
          target="_blank"
        >
          <div className="mb-1 flex flex-row gap-2">
            <span>{project.icon}</span>
            <p className="text-stone-900 font-bold">{project.name}</p>
          </div>
          {xl && (
            <div className="flex flex-col gap-1">
              <p className="text-stone-850 text-sm">{project.description}</p>
            </div>
          )}
        </Link>
      ))}

      {/* TODO: make projects page (maybe put in about? or create separate portfolio page) */}
      <Link
        href="https://github.com/kohrachel"
        className={`group text-stone-900 text-sm flex justify-center items-center gap-2 border border-dashed w-stretch rounded-2xl p-4 bg-purple-100 border-violet-300 hover:bg-purple-200 ${transitionConfig}`}
        target="_blank"
      >
        <p className="text-stone-900 font-bold font-serif text-center text-xl">
          full portfolio on github
        </p>
        <svg
          height="12"
          strokeLinejoin="round"
          className={`group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${transitionConfig} text-purple-600`}
          viewBox="0 0 16 16"
          width="12"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.5 10.25V13.25C13.5 13.3881 13.3881 13.5 13.25 13.5H2.75C2.61193 13.5 2.5 13.3881 2.5 13.25L2.5 2.75C2.5 2.61193 2.61193 2.5 2.75 2.5H5.75H6.5V1H5.75H2.75C1.7835 1 1 1.7835 1 2.75V13.25C1 14.2165 1.7835 15 2.75 15H13.25C14.2165 15 15 14.2165 15 13.25V10.25V9.5H13.5V10.25ZM9 1H9.75H14.2495C14.6637 1 14.9995 1.33579 14.9995 1.75V6.25V7H13.4995V6.25V3.56066L8.53033 8.52978L8 9.06011L6.93934 7.99945L7.46967 7.46912L12.4388 2.5H9.75H9V1Z"
            fill="currentColor"
          ></path>
        </svg>
      </Link>
    </div>
  );
}

const Socials = () => {
  const height = "2rem";
  const focusable = "false";
  const fill = "#7c3aed";

  const socials = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/kohrh/",
      svg: (
        <svg
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 128 128"
          height={height}
          focusable={focusable}
        >
          <path
            fill={fill}
            d="M116 3H12a8.91 8.91 0 0 0-9 8.8v104.42a8.91 8.91 0 0 0 9 8.78h104a8.93 8.93 0 0 0 9-8.81V11.77A8.93 8.93 0 0 0 116 3M39.17 107H21.06V48.73h18.11zm-9-66.21a10.5 10.5 0 1 1 10.49-10.5a10.5 10.5 0 0 1-10.54 10.48zM107 107H88.89V78.65c0-6.75-.12-15.44-9.41-15.44s-10.87 7.36-10.87 15V107H50.53V48.73h17.36v8h.24c2.42-4.58 8.32-9.41 17.13-9.41C103.6 47.28 107 59.35 107 75z"
          />
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com/kohrachel",
      svg: (
        <svg
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          height={height}
          focusable={focusable}
        >
          <path
            fill={fill}
            fillRule="evenodd"
            d="M20.375 8.174c.163-.4.688-1.987-.163-4.137c0 0-1.312-.413-4.3 1.625c-1.25-.35-2.587-.4-3.912-.4c-1.325 0-2.662.05-3.912.4c-2.988-2.05-4.3-1.625-4.3-1.625c-.85 2.15-.325 3.737-.163 4.137C2.612 9.262 2 10.662 2 12.362c0 6.437 4.163 7.887 9.975 7.887c5.813 0 10.025-1.45 10.025-7.887c0-1.7-.613-3.1-1.625-4.188M12 19.024c-4.125 0-7.475-.187-7.475-4.187c0-.95.475-1.85 1.275-2.588c1.338-1.225 3.625-.575 6.2-.575c2.588 0 4.85-.65 6.2.575c.813.738 1.275 1.625 1.275 2.588c0 3.987-3.35 4.187-7.475 4.187m-3.137-6.262c-.825 0-1.5 1-1.5 2.225s.674 2.237 1.5 2.237c.825 0 1.5-1 1.5-2.237c0-1.238-.675-2.225-1.5-2.225m6.275 0c-.825 0-1.5.987-1.5 2.225c0 1.237.675 2.237 1.5 2.237s1.5-1 1.5-2.237c0-1.238-.663-2.225-1.5-2.225"
          />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/rkchell/",
      svg: (
        <svg
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1024 1024"
          height={height}
          focusable={focusable}
        >
          <path
            fill={fill}
            d="M512 378.7c-73.4 0-133.3 59.9-133.3 133.3S438.6 645.3 512 645.3S645.3 585.4 645.3 512S585.4 378.7 512 378.7M911.8 512c0-55.2.5-109.9-2.6-165c-3.1-64-17.7-120.8-64.5-167.6c-46.9-46.9-103.6-61.4-167.6-64.5c-55.2-3.1-109.9-2.6-165-2.6c-55.2 0-109.9-.5-165 2.6c-64 3.1-120.8 17.7-167.6 64.5C132.6 226.3 118.1 283 115 347c-3.1 55.2-2.6 109.9-2.6 165s-.5 109.9 2.6 165c3.1 64 17.7 120.8 64.5 167.6c46.9 46.9 103.6 61.4 167.6 64.5c55.2 3.1 109.9 2.6 165 2.6c55.2 0 109.9.5 165-2.6c64-3.1 120.8-17.7 167.6-64.5c46.9-46.9 61.4-103.6 64.5-167.6c3.2-55.1 2.6-109.8 2.6-165M512 717.1c-113.5 0-205.1-91.6-205.1-205.1S398.5 306.9 512 306.9S717.1 398.5 717.1 512S625.5 717.1 512 717.1m213.5-370.7c-26.5 0-47.9-21.4-47.9-47.9s21.4-47.9 47.9-47.9s47.9 21.4 47.9 47.9a47.84 47.84 0 0 1-47.9 47.9"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-row gap-4">
      {socials.map((social) => (
        <Link
          href={social.href}
          target="_blank"
          key={social.name}
          className={`hover:scale-110 ${transitionConfig}`}
          aria-label={social.name}
        >
          {social.svg}
        </Link>
      ))}
    </div>
  );
};

const pins: {
  key: string;
  name: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}[] = [
  {
    key: "this-website",
    name: "kohrachel.com",
    description: "This website!",
    href: "https://github.com/kohrachel/kohrachel.com",
    icon: (
      <svg
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 512"
        width="24px"
        height="24px"
        focusable="false"
      >
        <path
          fill="#c084fc"
          d="M155.6 17.3C163 3 179.9-3.6 195 1.9L320 47.5l125-45.6c15.1-5.5 32 1.1 39.4 15.4l78.8 152.9c28.8 55.8 10.3 122.3-38.5 156.6L556.1 413l41-15c16.6-6 35 2.5 41 19.1s-2.5 35-19.1 41l-71.1 25.9L476.8 510c-16.6 6.1-35-2.5-41-19.1s2.5-35 19.1-41l41-15-31.3-86.2c-59.4 5.2-116.2-34-130-95.2L320 188.8l-14.6 64.7c-13.8 61.3-70.6 100.4-130 95.2l-31.3 86.2 41 15c16.6 6 25.2 24.4 19.1 41s-24.4 25.2-41 19.1L92.2 484.1 21.1 458.2c-16.6-6.1-25.2-24.4-19.1-41s24.4-25.2 41-19.1l41 15 31.3-86.2C66.5 292.5 48.1 226 76.9 170.2L155.6 17.3zm44 54.4l-27.2 52.8L261.6 157l13.1-57.9L199.6 71.7zm240.9 0L365.4 99.1 378.5 157l89.2-32.5L440.5 71.7z"
        />
      </svg>
    ),
  },
  {
    key: "pet-the-rock",
    name: "Pet the Rock",
    description: "Pet the rock. Big Brother is watching.",
    href: "https://github.com/kohrachel/w1-pet-rock",
    icon: (
      <svg
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        height="24px"
        focusable="false"
      >
        <path
          fill="#c084fc"
          d="M18.618 7.462L6.403 2.085a1.007 1.007 0 0 0-.77-.016a1.002 1.002 0 0 0-.552.537l-3 7a1 1 0 0 0 .525 1.313L9.563 13.9L8.323 17H4v-3H2v8h2v-3h4.323c.823 0 1.552-.494 1.856-1.258l1.222-3.054l3.419 1.465a1 1 0 0 0 1.311-.518l3-6.857a1 1 0 0 0-.513-1.316m1.312 8.91l-1.858-.742l1.998-5l1.858.741z"
        />
      </svg>
    ),
  },
  {
    key: "spin-to-learn",
    name: "Spin-To-Learn",
    description: "Gambling, learning -- what's the difference?",
    href: "https://github.com/zineanteoh/spin-to-learn",
    icon: (
      <svg
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 512"
        width="24px"
        height="24px"
        focusable="false"
      >
        <path
          fill="#c084fc"
          d="M274.9 34.3c-28.1-28.1-73.7-28.1-101.8 0L34.3 173.1c-28.1 28.1-28.1 73.7 0 101.8L173.1 413.7c28.1 28.1 73.7 28.1 101.8 0L413.7 274.9c28.1-28.1 28.1-73.7 0-101.8L274.9 34.3zM200 224a24 24 0 1 1 48 0 24 24 0 1 1 -48 0zM96 200a24 24 0 1 1 0 48 24 24 0 1 1 0-48zM224 376a24 24 0 1 1 0-48 24 24 0 1 1 0 48zM352 200a24 24 0 1 1 0 48 24 24 0 1 1 0-48zM224 120a24 24 0 1 1 0-48 24 24 0 1 1 0 48zm96 328c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-192c0-35.3-28.7-64-64-64l-114.3 0c11.6 36 3.1 77-25.4 105.5L320 413.8l0 34.2zM480 328a24 24 0 1 1 0 48 24 24 0 1 1 0-48z"
        />
      </svg>
    ),
  },
];
