const NEXT_PUBLIC_API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const apiFetch = (url: string, options?: RequestInit) => {
// get일 경우 options?.body가 언디파인으로 전달 된다.
  if (options?.body) {
    console.log("passs???");
    console.log(options.headers)

    options.headers = {
      ...options.headers,
      "Content-Type": "application/json; charset=utf-8",
    };
    console.log(options.headers)
  }
  return fetch(`${NEXT_PUBLIC_API_BASE_URL}${url}`, options)
    .then((res) => res.json());
};