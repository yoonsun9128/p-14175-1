"use client";

import { PostDto } from "@/type/post";
import Link from "next/link";
import { useEffect, useState } from "react";

const NEXT_PUBLIC_API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function Page() {
  const [posts, setPosts] = useState<PostDto []>([]);
  //조금 더 너 그럽게 사용한거지만 데이터 형식이 만일 잘못되면 알려주지는 않는다(비선호)
  // const [posts, setPosts] = useState<{ [key: string]: any }[]>([]);

  useEffect(() => {
    fetch(`${NEXT_PUBLIC_API_BASE_URL}/api/v1/posts`)
    .then((res) => res.json())
    .then(setPosts);
  }, []);

  return (
    <>
        <h1>글 목록</h1>
        {posts.length == 0 && <div>로딩중...</div>}
        <ul>
            {posts.map((post) => (
                <li key={post.id}>
                  <Link href={`/posts/${post.id}`}>{post.title}</Link>
                </li>
            ))}
        </ul>
    </>
  )
}