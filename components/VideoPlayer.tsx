import React, { useState } from 'react';
import Image from 'next/image';

type VideoPlayerProps = {
    videoId: string;
    title: string;
    thumbnail: string;
};

// The play button disappears on click, so hand its focus over to the player.
const focusPlayer = (player: HTMLIFrameElement | null) => {
    player?.focus({ preventScroll: true });
};

const VideoPlayer = ({ videoId, title, thumbnail }: VideoPlayerProps) => {
    // YouTube is only contacted once a visitor presses play.
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <div className="relative aspect-video rounded-2xl bg-slate-900 shadow-xl ring-1 ring-gray-900/5 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-primary dark:shadow-black/30 dark:ring-white/10 dark:has-[:focus-visible]:outline-sky-300">
            {isPlaying ? (
                <iframe
                    ref={focusPlayer}
                    src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&hl=en&cc_lang_pref=en&cc_load_policy=1&rel=0`}
                    title={title}
                    className="absolute inset-0 h-full w-full rounded-2xl outline-none"
                    allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                />
            ) : (
                <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="group absolute inset-0 h-full w-full overflow-hidden rounded-2xl outline-none"
                    aria-label={`Play ${title}`}
                >
                    <Image
                        src={thumbnail}
                        alt=""
                        fill
                        sizes="(max-width: 960px) 100vw, 896px"
                        className="object-cover"
                    />
                    <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-950 shadow-xl shadow-black/30 transition-transform duration-200 group-hover:scale-110 md:h-20 md:w-20">
                            <svg
                                className="ml-1 h-7 w-7 md:h-8 md:w-8"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" />
                            </svg>
                        </span>
                    </span>
                </button>
            )}
        </div>
    );
};

export default VideoPlayer;
