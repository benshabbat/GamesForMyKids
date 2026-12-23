import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'שגיאת אימות | GamesForMyKids',
  robots: { index: false },
};

export default function AuthCodeError() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
          שגיאה באימות
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          אירעה שגיאה בתהליך האימות. אנא נסה שוב.
        </p>
        <a
          href="/login"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          חזור לעמוד ההתחברות
        </a>
      </div>
    </div>
  )
}
