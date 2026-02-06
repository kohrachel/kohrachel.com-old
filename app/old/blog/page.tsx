import BlogList from "@/app/old/components/BlogList";
import { Suspense } from "react";

export default function Blog() {
  return (
    <Suspense fallback={<div>Loading blog...</div>}>
      <BlogList />
    </Suspense>
  );
}
