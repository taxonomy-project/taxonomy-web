import { ContentScreen } from '@/features/content/screen';

export const metadata = { title: 'Bài viết' };
export default function Page() {
  return <ContentScreen kind="article" />;
}
