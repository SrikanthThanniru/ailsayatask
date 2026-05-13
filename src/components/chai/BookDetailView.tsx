import Image from "next/image";
import { ChevronDown, Heart } from "lucide-react";
import { fontDisplay } from "@/lib/fonts";
import { BookCard, type BookCardProps } from "./BookCard";
import { Button } from "./Button";
import { SectionHeading } from "./SectionHeading";
import { Tag } from "./Tag";

const tags = ["Classic", "Books to read", "Historical Fiction", "Historical Fiction", "Historical Fiction"];

const productDetails: { label: string; value: string }[] = [
  { label: "Publisher", value: "Ailaysa" },
  { label: "Publication date", value: "21 December 2025" },
  { label: "Language", value: "English" },
  { label: "Print length", value: "160 pages" },
];

const placeholderCard = {
  title: "The Psychology of Money",
  author: "Morgan Housel",
} as const;

const recommendations: BookCardProps[] = [
  { ...placeholderCard, coverSrc: "/covers/past-is-rising.png" },
  { ...placeholderCard, coverSrc: "/covers/girl-of-ink-stars.png" },
  { ...placeholderCard, coverSrc: "/covers/beyond-ocean-door.png" },
  { ...placeholderCard, coverSrc: "/covers/educated.png" },
];

const aboutBookLead = "A clash of armies, a battle of gods.";
const aboutBookRest =
  " In this gripping historical mystery, Paris awakens to intrigue long before the cafés open. A sharp inspector untangles secrets beneath the silhouette of the tower, where every cobblestone might hide a clue. The prose is rich, the pacing deliberate, and the atmosphere unmistakably noir.";

const authorBio =
  "J.K. Rowling is the author of the seven Harry Potter novels, first published between 1997 and 2007. The adventurous, funny and moving stories have sold over 500 million copies worldwide, been translated into at least eighty languages and adapted into eight blockbuster films.";

const reviewText =
  "I could not put this down—the atmosphere is immersive and the mystery unfolds at just the right pace. Perfect for late-night reading with a cup of tea. Highly recommended if you enjoy clever twists and a strong sense of place.";

function ReadMoreLink() {
  return (
    <button
      type="button"
      className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#2563eb] hover:underline"
    >
      Read more
      <ChevronDown className="size-4" aria-hidden />
    </button>
  );
}

export function BookDetailView() {
  return (
    <div className="flex-1 bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="flex flex-col items-stretch gap-10 lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
          {/* Left: cover + actions only — anchors the visual column */}
          <div className="mx-auto flex w-full max-w-[260px] shrink-0 flex-col gap-4 lg:mx-0 lg:w-[min(100%,280px)]">
            <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-zinc-100 shadow-sm ring-1 ring-black/5">
              <Image
                src="/covers/death-before-breakfast.png"
                alt="Death before breakfast book cover"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 260px, 280px"
              />
            </div>
            <div className="flex w-full gap-3">
              <Button variant="outline">Read</Button>
              <Button variant="primary">Chat Now</Button>
            </div>
          </div>

          {/* Right: title + all sections in one left-aligned column (matches design) */}
          <div className="min-w-0 flex-1 space-y-10 lg:space-y-11">
            <header className="space-y-3">
              <div className="flex flex-wrap items-start gap-x-3 gap-y-1">
                <h1
                  className={`${fontDisplay.className} text-pretty text-3xl font-bold leading-[1.15] tracking-tight text-zinc-900 sm:text-[2.125rem]`}
                >
                  Death before Breakfast
                </h1>
                <button
                  type="button"
                  className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 transition hover:bg-zinc-50"
                  aria-label="Add to wishlist"
                >
                  <Heart className="size-[1.125rem]" strokeWidth={2} />
                </button>
              </div>
              <p className="text-sm text-zinc-500">
                Written by : <span className="font-normal text-zinc-800">ZeeverseVault</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {tags.map((t, i) => (
                  <Tag key={`${t}-${i}`}>{t}</Tag>
                ))}
              </div>
            </header>

            <section>
              <SectionHeading>About the Book</SectionHeading>
              <p className="mt-3 max-w-2xl text-left text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                <span className="font-medium text-emerald-700">{aboutBookLead}</span>
                {aboutBookRest}
              </p>
              <ReadMoreLink />
            </section>

            <section>
              <SectionHeading>Product Details</SectionHeading>
              <dl className="mt-4 max-w-lg space-y-2.5">
                {productDetails.map(({ label, value }) => (
                  <div key={label} className="flex gap-3 text-sm sm:gap-4">
                    <dt className="w-[10.25rem] shrink-0 font-semibold text-zinc-900 sm:w-[11rem]">
                      {label}
                      <span aria-hidden>:</span>
                    </dt>
                    <dd className="min-w-0 flex-1 text-left font-normal text-zinc-600">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <SectionHeading>About the Author</SectionHeading>
              <div className="mt-4 flex gap-4">
                <div className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl bg-zinc-200 ring-1 ring-black/5 sm:size-24">
                  <Image src="/covers/author.png" alt="J.K Rowling" fill className="object-cover" sizes="96px" />
                </div>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-base font-semibold text-[#5b21b6]">J.K Rowling</p>
                  <p className="mt-2 text-left text-sm leading-relaxed text-zinc-600 sm:text-[15px]">{authorBio}</p>
                  <ReadMoreLink />
                </div>
              </div>
            </section>

            <section>
              <SectionHeading>Reviews</SectionHeading>
              <ul className="mt-5 space-y-8">
                {["Vinuja", "Vinuja"].map((name, i) => (
                  <li key={`${name}-${i}`} className="flex gap-4">
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-full bg-zinc-200 ring-2 ring-white">
                      <Image src="/covers/author.png" alt={`${name} profile`} fill className="object-cover" sizes="44px" />
                    </div>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <p className="text-sm font-semibold text-zinc-900">{name}</p>
                      <p className="mt-2 text-left text-sm leading-relaxed text-zinc-600">{reviewText}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <SectionHeading>You might also like</SectionHeading>
              <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6">
                {recommendations.map((book) => (
                  <BookCard key={book.coverSrc} {...book} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
