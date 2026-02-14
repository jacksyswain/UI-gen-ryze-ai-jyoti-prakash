export function Modal({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border rounded p-4 bg-gray-100">
      <h3 className="font-semibold mb-2">{title}</h3>
      {children}
    </div>
  );
}
