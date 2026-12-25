import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import About from './pages/About'
import Workshop from './pages/Workshop'
import Newsletter from './pages/Newsletter'
import NewsletterPost from './pages/NewsletterPost'
import Numbers from './pages/Numbers'
import GetInvolved from './pages/GetInvolved'
import Volunteer from './pages/Volunteer'
import RequestLaptop from './pages/RequestLaptop'
import NotFound from './pages/NotFound'

function SectionRedirect({ to, defaultHash = '' }) {
  const { hash } = useLocation()
  return <Navigate to={`${to}${hash || defaultHash}`} replace />
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/curriculum" element={<SectionRedirect to="/workshop" />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/newsletter/:slug" element={<NewsletterPost />} />
          <Route path="/numbers" element={<Numbers />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route
            path="/donate"
            element={<SectionRedirect to="/get-involved" defaultHash="#give" />}
          />
          <Route path="/request" element={<RequestLaptop />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}
