import Image from "next/image";
import { Heart } from "lucide-react";

export type BookCardProps = {
  title: string;
  author: string;
  coverSrc: string;
};

export function BookCard({ title, author, coverSrc }: BookCardProps) {
  return (
    <article className="group w-full">
      <div className="relative mb-3 aspect-[2/3] overflow-hidden rounded-lg bg-zinc-100 shadow-sm ring-1 ring-black/5">
        <Image src={coverSrc} alt={title} fill className="object-cover" sizes="180px" />
        <button
          type="button"
          className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-md bg-white/90 text-zinc-700 shadow-sm backdrop-blur transition hover:bg-white"
          aria-label={`Save ${title}`}
        >
          <Heart className="size-4" strokeWidth={1.75} />
        </button>
      </div>
      <h3 className="line-clamp-2 text-left text-sm font-normal leading-snug text-zinc-900">{title}</h3>
      <p className="mt-1 text-xs font-medium text-[#3B82F6]">{author}</p>
    </article>
  );
}
