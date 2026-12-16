export function AdminError({ message }: { message: string | null }) {
  if (!message) return null;
  return <p className="text-red-600 text-sm mb-3">{message}</p>;
}
