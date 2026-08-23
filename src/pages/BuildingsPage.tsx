import { BuildingsGallery } from '../components/BuildingsGallery';

export function BuildingsPage({ content }: { content: any }) {
  return (
    <>
      <BuildingsGallery buildingsGallery={content.buildingsGallery} full />
    </>
  );
}
