
'use client'

import { useCallback, useRef, useState } from 'react'

const videos = [
  {
    id: 'medical-education',
    title: 'Medical Education – Client Experience',
    tagline: 'Real feedback. Real impact. Real innovation. ❤️',
    description:
      "We helped bring technology and traditional Medical Education closer together through meaningful digital solutions.\n\nUnderstanding our client's needs and turning their vision into practical technology solutions is what drives our work.\n\nTheir appreciation inspires us to keep innovating, solving real-world challenges, and creating solutions that make a meaningful difference. 🚀\n\nThank you for trusting TechGajana!",
    src: 'https://videos.techgajana.org/Medical%20Education.mp4',
    position: 'left',
  },
  {
    id: 'adn',
    title: 'ADN – Client Experience',
    tagline: 'Real feedback. Real trust. Real results. 💬',
    description:
      "Nothing speaks louder than our clients' feedback. ❤️ We had the opportunity to work with ADN and turn their ideas into meaningful digital solutions.\n\nUnderstanding their vision and delivering solutions that support their business needs is at the heart of what we do.\n\nTheir trust motivates us to keep building, innovating, and delivering better solutions every day. 🚀\n\nThank you, ADN, for being part of our journey!",
    src: 'https://videos.techgajana.org/ADN.mp4',
    position: 'right',
  },
] as const

type VideoEntry = (typeof videos)[number]

function VideoTimelineCard({
  video,
  index,
  registerVideo,
  onVideoPlay,
}: {
  video: VideoEntry
  index: number
  registerVideo: (videoId: string, player: HTMLVideoElement | null) => void
  onVideoPlay: (videoId: string) => void
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const setVideoRef = useCallback(
    (player: HTMLVideoElement | null) => {
      videoRef.current = player
      registerVideo(video.id, player)
    },
    [registerVideo, video.id],
  )

  return (
    <li className="relative grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4 lg:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1fr)] lg:gap-x-12">
      {/* Timeline Number */}
      <div className="z-10 col-start-1 row-start-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-primary text-xs font-bold text-primary-foreground shadow-sm lg:col-start-2 lg:justify-self-center">
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Video Section */}
      <article
        className={[
          'col-start-2 row-start-1 w-full min-w-0 max-w-[315px] overflow-hidden rounded-2xl border border-border bg-slate-950 shadow-lg shadow-black/5',
          video.position === 'left'
            ? 'lg:col-start-1 lg:justify-self-end'
            : 'lg:col-start-3 lg:justify-self-start',
        ].join(' ')}
      >
        <div className="relative mx-auto aspect-[9/16] w-full overflow-hidden bg-slate-950">
          <video
            ref={setVideoRef}
            controls
            playsInline
            preload="metadata"
            onPlay={() => {
              setIsPlaying(true)
              onVideoPlay(video.id)
            }}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="h-full w-full object-contain"
          >
            <source src={video.src} type="video/mp4" />
            Your browser does not support video playback.
          </video>

          {/* Custom Play Button */}
          <button
            type="button"
            onClick={() => {
              const player = videoRef.current

              if (player) {
                if (player.paused) {
                  void player.play()
                } else {
                  player.pause()
                }
              }
            }}
            aria-label={`Play ${video.title} video`}
            className={[
              'absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-black/55 text-white shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white',
              isPlaying
                ? 'pointer-events-none opacity-0'
                : 'opacity-100',
            ].join(' ')}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="ml-1 h-7 w-7 fill-current"
            >
              <path d="M7 4.8v14.4a.8.8 0 0 0 1.2.69l11.2-7.2a.8.8 0 0 0 0-1.38L8.2 4.11A.8.8 0 0 0 7 4.8Z" />
            </svg>
          </button>
        </div>
      </article>

      {/* Related Content - Opposite Side */}
      <div
        className={[
          'col-start-2 row-start-2 mt-5 w-full min-w-0 lg:row-start-1 lg:mt-0 lg:max-w-[420px] lg:self-center',
          video.position === 'left'
            ? 'lg:col-start-3 lg:justify-self-start lg:pl-6'
            : 'lg:col-start-1 lg:justify-self-end lg:pr-6',
        ].join(' ')}
      >
        <h3 className="text-lg font-bold text-foreground sm:text-xl">
          {video.title}
        </h3>

        <p className="mt-1.5 text-sm font-semibold text-primary sm:text-base">
          {video.tagline}
        </p>

        <p className="mt-3 whitespace-pre-line text-sm leading-6 text-muted-foreground sm:text-base">
          {video.description}
        </p>
      </div>
    </li>
  )
}

export default function Testimonials() {
  const videoPlayers = useRef(new Map<string, HTMLVideoElement>())
  const registerVideo = useCallback(
    (videoId: string, player: HTMLVideoElement | null) => {
      if (player) {
        videoPlayers.current.set(videoId, player)
      } else {
        videoPlayers.current.delete(videoId)
      }
    },
    [],
  )
  const handleVideoPlay = useCallback((playingVideoId: string) => {
    for (const [videoId, player] of videoPlayers.current) {
      if (videoId !== playingVideoId && !player.paused) {
        player.pause()
      }
    }
  }, [])

  return (
    <section className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-8 grid grid-cols-5 gap-3 opacity-80 sm:left-6">
          {Array.from({ length: 20 }).map((_, index) => (
            <span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-[#89aef8]"
              style={{ opacity: index % 3 === 0 ? 0.9 : 0.55 }}
            />
          ))}
        </div>

        <div className="absolute -right-16 -top-28 h-48 w-72 rounded-full border-[32px] border-[#c7dcff] sm:-right-10" />

        <div className="absolute -bottom-28 -left-24 h-56 w-[420px] rounded-[50%] border-[34px] border-[#d8e6ff]" />

        <div className="absolute -bottom-20 -right-36 h-64 w-80 rounded-[50%] border-[32px] border-[#c3d8fb]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-8 text-center sm:mb-10 lg:mb-12">
          <h2 className="text-3xl font-black tracking-tight text-[#17266e] sm:text-5xl">
            What People Say
          </h2>

          <p className="mt-4 text-base font-medium text-slate-600 sm:text-xl">
            Real client stories from the projects we build together.
          </p>
        </div>

        {/* Alternating Video Timeline */}
        <div className="relative mx-auto max-w-6xl">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-px bg-primary/40 lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="relative space-y-8 sm:space-y-10 lg:space-y-10">
            {videos.map((video, index) => (
              <VideoTimelineCard
                key={video.id}
                video={video}
                index={index}
                registerVideo={registerVideo}
                onVideoPlay={handleVideoPlay}
              />
            ))}
          </ol>
        </div>

        {/* Closing Message */}
        <p className="mx-auto mt-10 max-w-3xl text-center text-xl font-bold leading-relaxed text-foreground sm:mt-14 sm:text-2xl">
          We don&apos;t just build software. We build solutions that move ideas
          forward.
        </p>
      </div>
    </section>
  )
}
