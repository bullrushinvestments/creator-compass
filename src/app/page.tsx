import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Creator Compass',
  description: 'AI-powered content intelligence platform that analyzes your competitors' content performance across all platforms and generates personalized content calendars with viral prediction scores. It's like having a team of data analysts and content strategists working 24/7 to keep you ahead of trends.',
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Creator Compass</h1>
      <p className="mt-4 text-lg">AI-powered content intelligence platform that analyzes your competitors' content performance across all platforms and generates personalized content calendars with viral prediction scores. It's like having a team of data analysts and content strategists working 24/7 to keep you ahead of trends.</p>
    </main>
  )
}
