import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { STRIP } from "@/content/tech";
import { overrides } from "@/design/tokens";
import { cn } from "@/lib/cn";

export function SkillsBar() {
  return (
    <div
      className={cn(overrides["tool-strip"], "skills-strip flex items-center")}
    >
      <div className="min-w-0 flex-1 motion-safe:overflow-hidden">
        <div className="skills-track flex motion-safe:w-max motion-safe:animate-marquee">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              role="list"
              aria-hidden={copy === 1}
              aria-label={STRIP.label}
              className={cn(
                "flex items-center gap-8 py-5 motion-safe:shrink-0 motion-safe:pr-8 md:gap-14 md:motion-safe:pr-14",
                "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-5 motion-reduce:gap-y-4 motion-reduce:px-4",
                copy === 1 && "motion-reduce:hidden",
              )}
            >
              {STRIP.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center gap-2 whitespace-nowrap"
                >
                  <Image
                    src={item.logo}
                    alt=""
                    width={36}
                    height={36}
                    loading="eager"
                    className="size-9 object-contain"
                  />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <label
        className={cn(
          overrides["tool-toggle"],
          "relative grid size-12 shrink-0 cursor-pointer place-items-center motion-reduce:hidden",
        )}
      >
        <input
          className="peer absolute inset-0 size-full cursor-pointer opacity-0"
          type="checkbox"
          aria-label={STRIP.pause}
        />
        <Pause aria-hidden="true" size={18} className="peer-checked:hidden" />
        <Play
          aria-hidden="true"
          size={18}
          className="hidden peer-checked:block"
        />
      </label>
    </div>
  );
}
