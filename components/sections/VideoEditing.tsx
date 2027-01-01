"use client";

import { useContent } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectVideo } from "@/components/ui/ProjectVideo";

export function VideoEditing() {
  const { ui } = useContent();

  return (
    <section id="video" className="pb-32">
      <div className="mx-auto w-full max-w-4xl px-6">
        <FadeIn>
          <SectionHeading eyebrow={ui.video.eyebrow} title={ui.video.title} />
        </FadeIn>
        <article className="overflow-hidden rounded-3xl bg-neutral-50 p-8">
          <div className="overflow-hidden rounded-3xl shadow-lg ring-1 ring-black/5">
            <ProjectVideo
              video={{ src: "/proyectos/vapor-edit.mp4", poster: "/proyectos/vapor-edit.jpg" }}
              label={ui.video.name}
            />
          </div>
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">{ui.video.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500">{ui.video.description}</p>
        </article>
        <article className="mt-8 overflow-hidden rounded-3xl bg-neutral-50 p-8">
          <div className="overflow-hidden rounded-3xl shadow-lg ring-1 ring-black/5">
            <ProjectVideo
              video={{ src: "/proyectos/reze-edit.mp4", poster: "/proyectos/reze-edit.jpg" }}
              label={ui.video.reze.name}
            />
          </div>
          <h3 className="mt-6 text-2xl font-semibold tracking-tight">{ui.video.reze.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500">{ui.video.reze.description}</p>
        </article>
      </div>
    </section>
  );
}
