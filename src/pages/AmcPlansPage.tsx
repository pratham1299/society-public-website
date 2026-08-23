import { Solutions } from '../components/Solutions';

export function AmcPlansPage({ content }: { content: any }) {
  return (
    <>
      <Solutions solutions={content.solutions} />
    </>
  );
}
