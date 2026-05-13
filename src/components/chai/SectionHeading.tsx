type Props = { children: React.ReactNode };

export function SectionHeading({ children }: Props) {
  return <h2 className="text-base font-bold text-zinc-900">{children}</h2>;
}
