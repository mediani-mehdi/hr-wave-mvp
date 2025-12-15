'use client'

import { Authenticated, Unauthenticated, useQuery } from 'convex/react'
import { UserButton } from '@clerk/nextjs'
import { api } from '../convex/_generated/api'
import LandingPage from '@/components/LandingPage'

export default function Home() {
  return (
    <>
      <Authenticated>
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-900 text-gray-900 dark:text-gray-100 p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Dashboard</h2>
            <UserButton />
          </div>
          <Content />
        </div>
      </Authenticated>
      <Unauthenticated>
        <LandingPage />
      </Unauthenticated>
    </>
  )
}

function Content() {
  const messages = useQuery(api.messages.getForCurrentUser)

  if (messages === undefined) {
    return <div className="animate-pulse">Loading...</div>
  }

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-700 p-6">
      <h3 className="text-lg font-semibold mb-4">Your Messages</h3>
      <p className="text-gray-600 dark:text-gray-400">
        Count: <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{messages.length}</span>
      </p>
    </div>
  )
}