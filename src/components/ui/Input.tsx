export function Input({ placeholder }: { placeholder: string }) {
  return (
    <input
      placeholder={placeholder}
      className="border rounded px-3 py-2 w-full"
    />
  );
}
