'use client'

/**
 * AuthProvider — Supabase subscription runner
 * Sets auth state in useAuthStore on mount and subscribes to auth changes.
 *
 * The Supabase client (~60 KB) is loaded here on demand instead of being part of
 * every page's first-load JavaScript. A visitor with no session cookie can't be
 * signed in, so their state is settled at once and the client loads when the
 * browser is idle (to catch a sign-in later); with a session cookie it loads
 * straight away.
 */

import { useEffect, ReactNode } from 'react'
import type { AuthChangeEvent, Session } from '@supabase/supabase-js'
import { isSupabaseConfigured, loadSupabase, hasSupabaseSessionCookie } from '@/lib/supabase/config'
import { useAuthStore, isIntentionalSignOut } from '@/lib/stores/authStore'
import { useUIStore } from '@/lib/stores/uiStore'

const isGuestMode = () => localStorage.getItem('guestMode') === 'true'

export function AuthProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const { setAuthState } = useAuthStore.getState()
    const signedOutState = () => ({ user: null, session: null, isGuest: isGuestMode(), loading: false })

    if (!isSupabaseConfigured) {
      setAuthState({ user: null, session: null, isGuest: true, loading: false })
      return
    }

    let cancelled = false
    let unsubscribe = () => {}
    const hasSession = hasSupabaseSessionCookie()

    // No cookie → no signed-in user: don't keep the page waiting on the client.
    if (!hasSession) setAuthState(signedOutState())

    const sessionTimeout = hasSession
      ? setTimeout(() => setAuthState(signedOutState()), 5000)
      : undefined

    const start = async () => {
      const supabase = await loadSupabase().catch(() => null)
      if (cancelled) return
      if (!supabase) {
        clearTimeout(sessionTimeout)
        setAuthState(signedOutState())
        return
      }

      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        (event: AuthChangeEvent, session: Session | null) => {
          if (session) localStorage.removeItem('guestMode')
          const isGuest = !session && isGuestMode()
          useAuthStore.getState().setAuthState({
            user: session?.user ?? null,
            session,
            isGuest,
            loading: false,
          })

          if (event === 'SIGNED_OUT' && !isGuest && !isIntentionalSignOut()) {
            useUIStore.getState().addNotification(
              'פג תוקף ההתחברות — אנא התחבר שוב כדי לשמור את ההתקדמות',
              'warning',
            )
          }
        },
      )
      unsubscribe = () => subscription.unsubscribe()

      supabase.auth.getSession().then(({ data: { session } }) => {
        clearTimeout(sessionTimeout)
        if (cancelled) return
        if (session) localStorage.removeItem('guestMode')
        const isGuest = !session && isGuestMode()
        setAuthState({ user: session?.user ?? null, session, isGuest, loading: false })
      }).catch(() => {
        clearTimeout(sessionTimeout)
        if (!cancelled) setAuthState(signedOutState())
      })
    }

    let idleId: number | undefined
    let idleTimer: ReturnType<typeof setTimeout> | undefined
    if (hasSession) {
      void start()
    } else if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => { void start() }, { timeout: 4000 })
    } else {
      idleTimer = setTimeout(() => { void start() }, 2000)
    }

    return () => {
      cancelled = true
      clearTimeout(sessionTimeout)
      clearTimeout(idleTimer)
      if (idleId !== undefined) window.cancelIdleCallback(idleId)
      unsubscribe()
    }
  }, [])

  return <>{children}</>
}
