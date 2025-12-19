import { PostRespone } from "../libs/posts";

export default function PostCard({
  userId = 0,
  id = 0,
  title = "Defaule Tittle",
  body = "Default Body",
}: PostRespone) {
    return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md">
      <div className="flex h-32 items-center justify-center bg-yellow-300">
        <span className="text-sm font-semibold text-gray-800 text-center px-2 line-clamp-2">
          {title}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 text-sm font-semibold text-gray-900 line-clamp-1">
          {title}
        </h3>

        <p className="mb-4 text-xs text-gray-600 line-clamp-2">
          {body}
        </p>
        <div className="mt-auto flex justify-between text-xs text-gray-500">
          <span>User {userId}</span>
          <span>ID {id}</span>
        </div>
      </div>
    </article>
  );
}
