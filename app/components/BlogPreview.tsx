import Link from "next/link";
import { posts } from "../blog/data";
import { first } from "../utils";

export default function BlogPreview() {
  return (
    <div className="h-screen flex p-3 xl:p-6">
      <div className="w-full h-[99%] xl:h-max xl:h-stretch flex flex-col xl:flex-row rounded-xl bg-purple-100 outline outline-purple-200 shadow-xl shadow-black/30">
        <div className="w-full h-1/4 xl:w-1/3 xl:h-full flex flex-col justify-between px-8 pt-8 xl:py-16">
          <div className="flex flex-col gap-2 xl:gap-8">
            <p className="text-stone-900 text-3xl xl:text-5xl font-serif font-bold italic">
              this blog is a(n) (unordered) collection of my shower thoughts
            </p>
            <div className="flex gap-2 justify-between">
              <p className="text-stone-900 text-md xl:text-xl">
                here&apos;s some highlights:
              </p>
              <p className="opacity-0 xl:opacity-100 text-stone-900 text-xl font-mono">
                {">>>>"}
              </p>
            </div>
          </div>
        </div>

        <div className="w-full xl:w-2/3 p-2 h-3/4">
          <div className="flex flex-col justify-between h-full p-5 xl:p-9 rounded-lg gap-11 outline outline-purple-200 bg-white overflow-y-scroll">
            <div className="p-1">
              <BlogPosts />
            </div>
            <div className="flex justify-center text-center">
              <Link
                href="/blog"
                className="text-stone-800 text-xl flex justify-center gap-2 w-72 rounded-full p-4 font-serif font-bold italic bg-purple-100 border border-dashed border-violet-300 hover:bg-purple-200 hover:scale-105 transition-all duration-500"
              >
                <svg
                  role="img"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  height="24px"
                  focusable="false"
                >
                  <path
                    fill="#292524"
                    d="M9 3v15h3V3zm3 2l4 13l3-1l-4-13zM5 5v13h3V5zM3 19v2h18v-2z"
                  />
                </svg>
                view all posts
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const BlogPosts = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-7">
      {first(posts, 4).map((post, index) => (
        <Link href={`/blog?index=${index}`} key={index} className="rounded-xl">
          <div className="flex flex-col justify-between items-start group rounded-xl p-4 h-max xl:h-[18rem] outline-2 outline-dashed outline-purple-300 hover:outline-purple-700 transition-all duration-500">
            <div className="text-xs uppercase text-stone-500">{post.date}</div>
            <div className="flex flex-col gap-4 items-start">
              <p className="text-stone-900 text-3xl group-hover:text-stone-500 font-serif font-bold italic transition-all duration-300">
                {post.title}
              </p>
              <p className="text-stone-900 text-sm group-hover:text-md transition-all duration-300">
                {post.description}
              </p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};
