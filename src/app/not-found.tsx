import { ButtonLink } from "@/components/ui";
import { getDict } from "@/i18n/server";

export default async function NotFound() {
  const t = await getDict();
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="dm-sans text-outline text-7xl font-bold" dir="ltr">
        404
      </p>
      <h1 className="dm-sans mt-4 text-2xl font-bold text-white">{t.pages.notFound.title}</h1>
      <p className="mt-2 text-gray-400">{t.pages.notFound.desc}</p>
      <div className="mt-8 flex gap-4">
        <ButtonLink href="/">{t.common.backHome}</ButtonLink>
        <ButtonLink href="/projects" variant="outline">
          {t.common.viewProjects}
        </ButtonLink>
      </div>
    </div>
  );
}
