import VideoPlayer from '#/components/VideoPlayer'
import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/about')({
  component: About,
})

function About() {
  const [vid, setVid] = useState(null)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        // nếu API trả thẳng file m3u8 thì không cần fetch
        setVid('https://bar-waters-integral-button.trycloudflare.com/videos/output.m3u8')
      } catch (err) {
        console.error(err)
      }
    }

    fetchVideo()
  }, [])

  return (
    <main className="page-wrap px-4 py-12">
      <section className="island-shell rounded-2xl p-6 sm:p-8">
        <h1>About</h1>
      </section>
      {vid && <VideoPlayer src={vid} />}
    </main>
  )
}