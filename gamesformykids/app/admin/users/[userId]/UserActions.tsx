'use client';

import { useRouter } from 'next/navigation';
import { setUserRole, suspendUser, deleteUser, type ActionResult } from '@/lib/supabase/adminService';
import { useAdminAction } from '../../hooks/useAdminAction';
import { AdminError } from '../../components/AdminError';

export function UserActions({
  userId,
  role,
  banned,
  isSelf,
}: {
  userId: string;
  role: 'user' | 'admin';
  banned: boolean;
  isSelf: boolean;
}) {
  const router = useRouter();
  const { run: runAction, error, isPending } = useAdminAction();

  const run = (action: () => Promise<ActionResult>, onSuccess?: () => void) =>
    runAction(action, {
      onSuccess: () => {
        router.refresh();
        onSuccess?.();
      },
    });

  function handleDelete() {
    if (!confirm('למחוק את המשתמש הזה? פעולה זו בלתי הפיכה.')) return;
    run(() => deleteUser(userId), () => router.push('/admin/users'));
  }

  if (isSelf) return null;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">⚙️ פעולות</h3>
      <AdminError message={error} />
      <div className="flex flex-wrap gap-2">
        <button
          disabled={isPending}
          onClick={() => run(() => setUserRole(userId, role === 'admin' ? 'user' : 'admin'))}
          className="text-sm bg-purple-100 text-purple-700 px-4 py-2 rounded-xl disabled:opacity-40 hover:bg-purple-200 transition-colors"
        >
          {role === 'admin' ? 'הסר הרשאת אדמין' : 'הפוך לאדמין'}
        </button>
        <button
          disabled={isPending}
          onClick={() => run(() => suspendUser(userId, banned ? 'unsuspend' : 'suspend'))}
          className="text-sm bg-orange-100 text-orange-700 px-4 py-2 rounded-xl disabled:opacity-40 hover:bg-orange-200 transition-colors"
        >
          {banned ? 'ביטול השעיה' : 'השעיית משתמש'}
        </button>
        <button
          disabled={isPending}
          onClick={handleDelete}
          className="text-sm bg-red-100 text-red-700 px-4 py-2 rounded-xl disabled:opacity-40 hover:bg-red-200 transition-colors"
        >
          מחיקת משתמש
        </button>
      </div>
    </div>
  );
}
