// Story videos for observation records. Drop the MP4 into src/assets/videos/ under the
// file name below; the player shows on that record's card only once the file is there.
const FILES = import.meta.glob<string>('../assets/videos/*.mp4', { eager: true, query: '?url', import: 'default' });

const VIDEOS: Record<string, { file: string; title: string }> = {
  'abc-206': { file: 'beyond-food-refusal-story.mp4', title: 'Beyond food refusal' },
};

export function incidentVideo(id: string): { src: string; title: string } | undefined {
  const v = VIDEOS[id];
  const src = v && FILES[`../assets/videos/${v.file}`];
  return src ? { src, title: v.title } : undefined;
}
