import { useEffect, useRef, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import Link from "next/link";
import cx from "classnames";

import usePodcastPlayer from "/hooks/usePodcastPlayer";

import ContainerUI from "./ContainerUI";

import PlayIcon from "./icons/player_play.svg";
import PauseIcon from "./icons/player_pause.svg";
import PrevIcon from "./icons/player_prev.svg";
import Prev30Icon from "./icons/player_prev_30.svg";
import NextIcon from "./icons/player_next.svg";
import Next30Icon from "./icons/player_next_30.svg";

const convertToTime = require("convert-seconds");

const PodcastPlayer = () => {
  const playerRef = useRef(null);

  const [inOptions, setInOptions] = useState({
    progress: { label: "00:00", value: 0 },
    duration: { label: "00:00", value: 0 },
  });

  const {
    podcastPlayer: { podcast, options },
    setPodcastPlayerRef,
    setPodcastPlayerPodcast,
    setPodcastPlayerOptions,
  } = usePodcastPlayer();
  const podcastTitle = podcast?.title;
  const podcastTracks = podcast?.tracks || [];
  const currTrack = podcastTracks?.[podcast?.currTrackIdx];

  //# Actions
  const isPlayDisabled = !currTrack?.url;
  const isBackDisabled = !podcastTracks?.[podcast?.currTrackIdx - 1]?.url;
  const isNextDisabled = !podcastTracks?.[podcast?.currTrackIdx + 1]?.url;
  const isMuteDisabled = !playerRef.current;

  //# PodcastPlayer Area
  const isPodcastArea = podcast.tracks?.length > 0;

  const handleVolume = (v) => {
    if (!playerRef.current) return;

    const volume = playerRef.current.volume;
    playerRef.current.volume = volume === 1 ? 0 : 1;

    setPodcastPlayerOptions({ muted: volume === 1 });
  };

  const handlePlayPause = () => {
    if (!currTrack?.url) return;

    const paused = playerRef.current.paused;
    if (paused) playerRef.current.play();
    else playerRef.current.pause();

    setPodcastPlayerOptions({ playing: paused });
  };

  const onProgressChange = (e) => {
    if (!currTrack?.url) return;

    const ne = e.nativeEvent;
    const { pageX } = ne;
    const { x, width } = e.target.getBoundingClientRect();

    const duration = inOptions.duration.value;
    const progress = Math.round(((pageX - x) / width) * 100);
    const progressTime = (duration * progress) / 100;

    playerRef.current.currentTime = progressTime;
    setInOptions((o) => ({
      ...o,
      progress: { ...o.progress, value: progress },
    }));
  };

  const handleNextBack = (x) => {
    if (!currTrack?.url) return;

    let idx = podcast?.currTrackIdx + x;
    if (idx < 0) idx = 0;
    if (idx > podcastTracks.length - 1) idx = podcastTracks.length - 1;

    if (idx === podcast?.currTrackIdx)
      setPodcastPlayerOptions({ playing: false });
    else setPodcastPlayerPodcast({ currTrackIdx: idx });
  };

  const handleNextBack30 = (x) => {
    if (!currTrack?.url) return;

    const currentTime = playerRef.current.currentTime + x;
    playerRef.current.currentTime = currentTime;
    const duration = inOptions.duration.value;

    const progress = (currentTime / duration) * 100;
    setInOptions((o) => ({
      ...o,
      progress: { ...o.progress, value: progress },
    }));
  };

  const onClosePodcastPlayer = () => {
    setPodcastPlayerOptions({ playing: false, muted: false });
    setPodcastPlayerPodcast({
      id: null,
      title: "",
      tracks: [],
      currTrackIdx: 0,
    });
  };

  useEffect(() => {
    if (!currTrack?.url) return;
    if (playerRef?.current) playerRef.current.play();
    setPodcastPlayerOptions({ playing: true });
  }, [currTrack]);

  useEffect(() => {
    if (!isPodcastArea || !playerRef.current) return;

    playerRef.current.ontimeupdate = function (track) {
      const currentTime = track.target.currentTime;
      const duration = track.target.duration;
      const progress = Math.round((currentTime / duration) * 100);

      const parsedCurrent = convertToTime(currentTime);
      let progressLabel = [
        `${`0${parsedCurrent.hours}`.slice(-2)}`,
        `${`0${parsedCurrent.minutes}`.slice(-2)}`,
        `${`0${parsedCurrent.seconds}`.slice(-2)}`,
      ];

      const parsedDuration = convertToTime(duration || 0);
      let durationLabel = [
        `${`0${parsedDuration.hours}`.slice(-2)}`,
        `${`0${parsedDuration.minutes}`.slice(-2)}`,
        `${`0${parsedDuration.seconds}`.slice(-2)}`,
      ];

      setInOptions((o) => ({
        ...o,
        progress: { label: progressLabel.join(":"), value: progress },
        duration: { label: durationLabel.join(":"), value: duration },
      }));
    };

    playerRef.current.onended = function () {
      handleNextBack(+1);
    };

    setPodcastPlayerRef({ ref: playerRef });
  }, [playerRef.current, currTrack]);

  if (!isPodcastArea) return null;
  return (
    <div key={currTrack?.url || "podcast-player"} className="PodcastPlayer">
      <audio ref={playerRef} preload="auto" controls>
        {currTrack?.url && <source src={currTrack.url} />}
        Your browser does not support the audio element.
      </audio>

      <div className="PodcastPlayer__controls">
        <ContainerUI>
          <div className="PodcastPlayer__controls__inner">
            <div className="__actions">
              <div
                className={cx("__icon", { __disabled: isBackDisabled })}
                onClick={() => {
                  if (isBackDisabled) return;
                  handleNextBack(-1);
                }}
              >
                <PrevIcon />
              </div>
              <div
                className={cx("__icon", { __disabled: isPlayDisabled })}
                onClick={() => handleNextBack30(-30)}
              >
                <Prev30Icon />
              </div>
              <div
                className={cx("__icon __play", { __disabled: isPlayDisabled })}
                onClick={() => handlePlayPause()}
              >
                {!options.playing && <PlayIcon />}
                {options.playing && <PauseIcon />}
              </div>
              <div
                className={cx("__icon", { __disabled: isPlayDisabled })}
                onClick={() => handleNextBack30(30)}
              >
                <Next30Icon />
              </div>
              <div
                className={cx("__icon", { __disabled: isNextDisabled })}
                onClick={() => {
                  if (isNextDisabled) return;
                  handleNextBack(1);
                }}
              >
                <NextIcon />
              </div>
            </div>
            <div className="__progress">
              <div className="__progress__title">
                <div className="__progress__title__current">
                  {currTrack?.title || "No track loaded"}
                </div>
                {podcastTitle && (
                  <div className="__progress__title__total">
                    <Link href={`/podcasts/${podcast.id}`}>
                      <a>
                        <span className="__title">
                          {podcastTitle && `${podcastTitle} `}
                        </span>
                      </a>
                    </Link>

                    {podcastTracks.length === 1 && (
                      <span className="__tracks">(1 track)</span>
                    )}
                    {podcastTracks.length > 1 && (
                      <span className="__tracks">
                        {`(${podcast?.currTrackIdx + 1} / ${
                          podcastTracks.length
                        } tracks)`}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <div className="__progress__bar" onClick={onProgressChange}>
                <div className="__progress__bar__bg" />
                <div
                  className="__progress__bar__inner"
                  style={{ width: `${inOptions.progress.value}%` }}
                />
              </div>
              <div className="__progress__time">
                <div>{inOptions.progress.label}</div>
                <div>{inOptions.duration.label}</div>
              </div>
            </div>
            <div className="__close">
              <div className="__icon" onClick={() => onClosePodcastPlayer()}>
                <CloseIcon />
              </div>
            </div>
          </div>
        </ContainerUI>
      </div>
    </div>
  );
};

export default PodcastPlayer;
