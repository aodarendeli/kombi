export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      // İçerik geliştirici tarafından üretiliyor, kullanıcı girdisi değil.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
