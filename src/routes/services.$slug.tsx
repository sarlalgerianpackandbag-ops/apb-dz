import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageStub } from "@/components/PageStub";
import { services } from "@/lib/site";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const item = services.find((x) => x.slug === params.slug);
    if (!item) throw notFound();
    return { title: item.title, text: item.text };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Page introuvable" }, { name: "robots", content: "noindex" }] };
    const t = loaderData.title + " — Algerian Pack & Bag";
    return { meta: [{ title: t }, { name: "description", content: loaderData.text.slice(0, 155) }, { property: "og:title", content: t }, { property: "og:description", content: loaderData.text.slice(0, 155) }] };
  },
  component: Detail,
});

function Detail() {
  const d = Route.useLoaderData();
  return <PageStub title={d.title}><p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{d.text}</p></PageStub>;
}
