import { Outlet } from 'react-router'
import { Header } from './Header.jsx'
import Footer from './Footer.jsx'   
import {Loading} from './Status.jsx'
import {Suspense} from 'react'

export function Layout() {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<Loading />}> 
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}