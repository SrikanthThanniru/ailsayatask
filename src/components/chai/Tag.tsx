type Props = { children: React.ReactNode };

export function Tag({ children }: Props) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-medium text-[#0369A1]">
      {children}
    </span>
  );
}
