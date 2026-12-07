import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { getEntryMode } from './entryMode'
import './styles.css'

const root = createRoot(document.getElementById('root')!)

async function renderEntry() {
  const Entry = getEntryMode(window.location.pathname) === 'demo'
    ? (await import('./demo/DemoApp')).DemoApp
    : (await import('./AuthenticatedApp')).AuthenticatedApp

  root.render(<StrictMode><Entry /></StrictMode>)
}

void renderEntry()
