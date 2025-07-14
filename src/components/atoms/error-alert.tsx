export default function ErrorAlert({ text }: { text: string }) {
  return (
    <div className="mt-4 p-4 bg-red-100 text-red-700 rounded-md">
      <p className="text-sm">{text}</p>
    </div>
  );
}
