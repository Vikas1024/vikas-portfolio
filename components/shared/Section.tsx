type SectionProps = {
  children: React.ReactNode;
  id?: string;
};

export function Section({ children, id }: SectionProps) {
  return (
    <section
      id={id}
      className="relative py-24 lg:py-36"
    >
      {children}
    </section>
  );
}