'use client'

/**
 * ================================================
 * NotificationToast — Global Toast Notifications
 * ================================================
 * מרנדר הודעות Toast מה-uiStore הגלובלי.
 * הוסף פעם אחת בתוך layout.tsx, ספוג את כל האפליקציה.
 *
 * שימוש ב-layout.tsx:
 *   import NotificationToast from '@/components/ui/NotificationToast';
 *   ...
 *   <NotificationToast />
 *
 * הוספת הודעה מכל מקום:
 *   import { useUIStore } from '@/lib/stores';
 *   useUIStore.getState().addNotification('שמרת!', 'success');
 */

// Straight from uiStore: the '@/lib/stores' barrel would pull every store into every page.
import { useNotifications, useUIStore } from '@/lib/stores/uiStore'
import type { Notification, NotificationType } from '@/lib/stores'
import { useToastTimer } from './useToastTimer'

// ── Style helpers ──────────────────────────────────────────
const typeStyles: Record<NotificationType, { bg: string; icon: string }> = {
  // 600–700 shades: white text on the 500s (yellow especially) was hard to read.
  success: { bg: 'bg-green-700',  icon: '✓' },
  error:   { bg: 'bg-red-600',    icon: '✕' },
  warning: { bg: 'bg-amber-700',  icon: '⚠' },
  info:    { bg: 'bg-blue-600',   icon: 'ℹ' },
}

function Toast({ notif }: { notif: Notification }) {
  const remove = useUIStore((s) => s.removeNotification)
  const { barRef } = useToastTimer(
    notif.duration,
    notif.duration > 0 ? () => remove(notif.id) : undefined,
  )
  const { bg, icon } = typeStyles[notif.type]

  return (
    <div
      role="alert"
      className={`relative flex items-start gap-3 w-80 max-w-[calc(100vw-2rem)] rounded-xl shadow-lg px-4 py-3 text-white overflow-hidden ${bg}`}
      style={{ direction: 'rtl' }}
    >
      {/* Icon */}
      <span className="text-lg font-bold leading-none mt-0.5 shrink-0">{icon}</span>

      {/* Message */}
      <p className="flex-1 text-sm leading-snug font-medium">{notif.message}</p>

      {/* Close button */}
      <button
        onClick={() => remove(notif.id)}
        aria-label="סגור"
        className="shrink-0 -m-2 flex min-h-11 min-w-11 items-center justify-center text-white/90 hover:text-white text-xl leading-none transition-colors"
      >
        ×
      </button>

      {/* Progress bar */}
      {notif.duration > 0 && (
        <div
          ref={barRef}
          className="absolute bottom-0 start-0 h-0.5 bg-white/40 rounded-full"
          style={{ width: '100%' }}
        />
      )}
    </div>
  )
}

export default function NotificationToast() {
  const notifications = useNotifications()
  if (notifications.length === 0) return null

  return (
    <div
      aria-live="assertive"
      // Bottom centre, above the floating QR / sound buttons in the corners and any bottom bars.
      className="fixed inset-x-0 bottom-[calc(4.5rem_+_var(--gfk-offline-bar-h,0px)_+_var(--gfk-champ-bar-h,0px))] z-[9999] flex flex-col items-center gap-2 pointer-events-none"
    >
      {notifications.map((n) => (
        <div key={n.id} className="pointer-events-auto animate-slide-in-up">
          <Toast notif={n} />
        </div>
      ))}
    </div>
  )
}
