import { createFileRoute } from '@tanstack/react-router'
import TagesPage from '../pages/TagesPage'

export const Route = createFileRoute('/tags')({
  component: TagesPage,
  context: () => ({
    title: 'Tags'
  })
})

