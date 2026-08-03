import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function UserProfile() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  if (!user) return null

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="focus-ring flex items-center gap-2 rounded-full border border-ink/15 bg-card py-1 pl-1 pr-3 transition-colors hover:border-pine"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName ?? 'Profile'}
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pine text-sm font-semibold text-paper">
            {user.displayName?.[0] ?? 'U'}
          </span>
        )}
        <span className="max-w-[7rem] truncate text-sm font-medium text-ink">
          {user.displayName?.split(' ')[0] ?? 'Guest'}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-56 rounded-2xl border border-ink/10 bg-card p-3 shadow-xl">
          <div className="flex items-center gap-3 border-b border-ink/10 pb-3">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName ?? 'Profile'}
                referrerPolicy="no-referrer"
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-pine text-paper">
                {user.displayName?.[0] ?? 'U'}
              </span>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{user.displayName}</p>
              <p className="truncate text-xs text-ink/60">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              logout()
            }}
            className="focus-ring mt-3 w-full rounded-xl bg-paper-warm px-3 py-2 text-left text-sm font-medium text-ribbon-deep transition-colors hover:bg-ribbon hover:text-paper"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  )
}
