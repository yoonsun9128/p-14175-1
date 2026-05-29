// export type PostDto = {
//     id: number;
//     title: string;
// }

export type PostDto = Omit<PostWithContentDto, "content">;

export type PostWithContentDto = {
    id: number;
    title: string;
    content: string;
}