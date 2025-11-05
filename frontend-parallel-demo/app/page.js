import UserCard from "./Components/UserCard";
import PostList from "./Components/PostList";
import Comments from "./Components/Comments";
import { Suspense } from 'react';
import CommentsSkeleton from "./Components/CommentsSkeleton";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ fontSize: 28, marginBottom: 16 }}>Next.js useEffect Parallel Fetching</h1>
      
      <Suspense fallback={<CommentsSkeleton label="Loading Comments..." />}>
        <UserCard />
      </Suspense>
      <Suspense fallback={<CommentsSkeleton label="Loading Comments..." />}>
        <PostList />
      </Suspense>
      <Suspense fallback={<CommentsSkeleton label="Loading Comments..." />}>
        <Comments />
      </Suspense>
    </main>
  );
}
