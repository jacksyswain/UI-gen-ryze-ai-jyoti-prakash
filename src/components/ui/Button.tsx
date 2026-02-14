export function Button({
  label,
  variant = "primary",
}: {
  label: string;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "px-4 py-2 bg-black text-white rounded"
      : "px-4 py-2 border rounded";

  return <button className={styles}>{label}</button>;
}
