"use client";

import { apiFetch } from "@/lib/backend/client";
import { PostDto } from "@/type/post";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [posts, setPosts] = useState<PostDto[] | null>(null);
  //조금 더 너 그럽게 사용한거지만 데이터 형식이 만일 잘못되면 알려주지는 않는다(비선호)
  // const [posts, setPosts] = useState<{ [key: string]: any }[]>([]);

  useEffect(() => {
    apiFetch(`/api/v1/posts`).then(setPosts);
  }, []);

  if (posts == null) return <div>로딩중...</div>;
  return (
    <>
      <h1>글 목록</h1>
      {posts.length == 0 && <div>글이 없습니다.</div>}
      {posts.length > 0 && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link href={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      )}
      <div>
        <Link href="/posts/write">글쓰기</Link>
      </div>
    </>
  );
}
