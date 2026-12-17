import { Link } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'

function NotFoundPage({
  title = 'Page not found',
  message = "Sorry, we couldn't find the page you were looking for. It may have been moved or no longer exists.",
}) {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 gap-4">
        <p className="text-6xl font-bold text-green-600">404</p>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-base-content/70 max-w-md">{message}</p>
        <Link to="/" className="btn bg-green-600 hover:bg-green-700 text-white border-none">
          Back to home
        </Link>
      </div>
    </MainLayout>
  )
}

export default NotFoundPage
