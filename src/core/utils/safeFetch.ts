import { parseAPIError } from "./";

export default async function safeFetch<t>(
  url: string,
  options?: RequestInit,
): Promise<t> {
  const res = await fetch(url, options);

  if (res.status > 299) {
    const data = await res.json();
    throw parseAPIError(data);
  }

  return res.json() as Promise<t>;
}
