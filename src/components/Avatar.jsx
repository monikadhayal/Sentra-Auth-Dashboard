export default function Avatar({ name }) {
  const initial = name?.charAt(0).toUpperCase();

  return (
    <div className="h-12 w-12 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-medium">
      {initial}
    </div>
  );
}
