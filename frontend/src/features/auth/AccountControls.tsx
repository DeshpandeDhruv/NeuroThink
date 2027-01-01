import { Link } from 'react-router'
import { useAuth } from './authContext'
import { logInPath } from './authMode'

const accountControlClassName =
  'flex min-h-11 items-center rounded-2xl bg-surface px-5 text-sm font-bold transition-colors hover:bg-line'

export function AccountControls() {
  const { currentUser, logOut } = useAuth()

  return currentUser ? (
    <button type="button" onClick={() => void logOut()} className={accountControlClassName}>
      Log out
    </button>
  ) : (
    <Link to={logInPath} className={accountControlClassName}>
      Log in
    </Link>
  )
}
