import PostListItem from "./PostListItem";
import { fetchPosts } from '../../lib/api';

export default async  function PostList() {
  const posts = await fetchPosts();
  return (
    <PostListItem initialPosts={posts} />
  );
}
