export default function CodePanel({ code }: { code: string }) {
  return (
    <pre className="p-4 overflow-auto text-sm border-r bg-gray-100">
      {code}
    </pre>
  );
}
