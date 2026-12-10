import Navbar from '../components/layout/Navbar'
import DrawerLayout from '../components/layout/DrawerLayout'

function MainLayout({ children, sidebar = null, title = '' }) {
  return (
    <div className="min-h-screen flex flex-col bg-base-100">
      <Navbar />
      {sidebar ? (
        <DrawerLayout sidebar={sidebar} title={title}>
          <main className="flex-1 p-4 lg:p-6">
            {children}
          </main>
        </DrawerLayout>
      ) : (
        <main className="flex-1 container mx-auto px-4 py-6">
          {children}
        </main>
      )}
    </div>
  )
}

export default MainLayout