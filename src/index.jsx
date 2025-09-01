import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './component/App.jsx'
import Main from './component/Main.jsx'
import Details from './component/Details.jsx'

const router = createBrowserRouter([
  {path: '/', element: <App />, children: [
    {path: '/', element: <Main />},
    {path: '/details/:id', element: <Details />},
  ]}
])

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
