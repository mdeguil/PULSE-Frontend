import Logo from '../../components/layout/Logo'
import LoginForm from './components/LoginForm'
import WelcomePanel from './components/WelcomePanel'
import './auth.css'

export default function LoginPage() {
  return (
    <div className="min-h-svh bg-page font-sans text-ink">
      <div className="mx-auto w-full max-w-[988px] px-5 pb-16">
        <header className="pt-4">
          <Logo />
        </header>
        <main className="mt-5 grid grid-cols-1 items-center gap-12 md:grid-cols-[532fr_352fr] md:gap-[82px]">
          <WelcomePanel />
          <LoginForm />
        </main>
      </div>
    </div>
  )
}
