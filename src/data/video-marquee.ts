export type VideoFrameItem = {
  id: string;
  src: string;
  alt: string;
  label: string;
  tone: string;
};

export const VIDEO_ROW_IMAGES: VideoFrameItem[][] = [
  [
    { id: 'r1-1', src: '/images/video/strips/strip-01.webp', alt: 'Color grading scopes', label: 'SCENE 01', tone: 'from-[#3b1c2a] via-[#1a141a] to-[#e94f86]/30' },
    { id: 'r1-2', src: '/images/video/strips/strip-07.webp', alt: 'Studio color grading artist', label: 'SCENE 02', tone: 'from-[#2a1f14] via-[#141418] to-[#ebcb63]/30' },
    { id: 'r1-3', src: '/images/video/strips/strip-10.webp', alt: 'Post-production montage', label: 'SCENE 03', tone: 'from-[#351828] via-[#17121a] to-[#f3a7c4]/35' },
    { id: 'r1-4', src: '/images/video/strips/strip-13.webp', alt: 'Warm cinematic flame effect', label: 'SCENE 04', tone: 'from-[#231c15] via-[#111116] to-[#ebcb63]/25' },
    { id: 'r1-5', src: '/images/video/strips/strip-16.webp', alt: 'Astronaut sequence editing', label: 'SCENE 05', tone: 'from-[#2e1624] via-[#141118] to-[#e94f86]/25' },
    { id: 'r1-6', src: '/images/video/strips/strip-19.webp', alt: 'Video editing timeline', label: 'SCENE 06', tone: 'from-[#2a1e14] via-[#141418] to-[#ebcb63]/30' },
    { id: 'r1-7', src: '/images/video/strips/strip-04.webp', alt: 'RGB color correction graph', label: 'SCENE 07', tone: 'from-[#351828] via-[#161218] to-[#f3a7c4]/30' },
  ],
  [
    { id: 'r2-1', src: '/images/video/strips/strip-08.webp', alt: 'Grading control panel session', label: 'EDIT 01', tone: 'from-[#292014] via-[#141418] to-[#ebcb63]/35' },
    { id: 'r2-2', src: '/images/video/strips/strip-12.webp', alt: 'Vintage film camera studio', label: 'EDIT 02', tone: 'from-[#331a26] via-[#161218] to-[#f3a7c4]/30' },
    { id: 'r2-3', src: '/images/video/strips/strip-14.webp', alt: 'Television studio broadcast', label: 'EDIT 03', tone: 'from-[#241b14] via-[#111116] to-[#ebcb63]/30' },
    { id: 'r2-4', src: '/images/video/strips/strip-17.webp', alt: 'Video and audio mixing desk', label: 'EDIT 04', tone: 'from-[#381929] via-[#16121a] to-[#e94f86]/30' },
    { id: 'r2-5', src: '/images/video/strips/strip-20.webp', alt: 'Editing suite darkroom', label: 'EDIT 05', tone: 'from-[#281e15] via-[#121216] to-[#ebcb63]/25' },
    { id: 'r2-6', src: '/images/video/strips/strip-02.webp', alt: 'Color calibration monitor', label: 'EDIT 06', tone: 'from-[#331a26] via-[#151218] to-[#f3a7c4]/30' },
    { id: 'r2-7', src: '/images/video/strips/strip-05.webp', alt: 'Color correction display', label: 'EDIT 07', tone: 'from-[#2a1f14] via-[#141418] to-[#ebcb63]/30' },
  ],
  [
    { id: 'r3-1', src: '/images/video/strips/strip-09.webp', alt: 'Dual-monitor editor desk', label: 'REEL 01', tone: 'from-[#341826] via-[#141116] to-[#f3a7c4]/30' },
    { id: 'r3-2', src: '/images/video/strips/strip-11.webp', alt: 'Nonlinear edit suite', label: 'REEL 02', tone: 'from-[#2b2114] via-[#141418] to-[#ebcb63]/30' },
    { id: 'r3-3', src: '/images/video/strips/strip-15.webp', alt: 'Retro film production gear', label: 'REEL 03', tone: 'from-[#2e1624] via-[#151218] to-[#e94f86]/35' },
    { id: 'r3-4', src: '/images/video/strips/strip-18.webp', alt: 'Color grading hardware deck', label: 'REEL 04', tone: 'from-[#241d15] via-[#111116] to-[#ebcb63]/25' },
    { id: 'r3-5', src: '/images/video/strips/strip-21.webp', alt: 'Post-production team room', label: 'REEL 05', tone: 'from-[#321928] via-[#141116] to-[#f3a7c4]/30' },
    { id: 'r3-6', src: '/images/video/strips/strip-03.webp', alt: 'Broadcast color waveform', label: 'REEL 06', tone: 'from-[#2a1e14] via-[#141418] to-[#ebcb63]/30' },
    { id: 'r3-7', src: '/images/video/strips/strip-06.webp', alt: 'Studio color correction screen', label: 'REEL 07', tone: 'from-[#321928] via-[#141116] to-[#f3a7c4]/30' },
  ],
];
