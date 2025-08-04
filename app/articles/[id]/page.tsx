import ArticleDetail from './ArticleDetail';

export async function generateStaticParams() {
  return [
    { id: '1' },
    { id: '2' },
    { id: '3' },
  ];
}

export default function ArticlePage({ params }: { params: { id: string } }) {
  return <ArticleDetail articleId={params.id} />;
}