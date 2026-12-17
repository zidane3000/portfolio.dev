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
      <div className="min-w-0 flex-1 overflow-hidden motion-reduce:overflow-x-auto">
        <div
          aria-hidden="true"
          className="skills-track flex w-max motion-safe:animate-marquee"
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className={cn(
                "flex shrink-0 items-center gap-14 py-6 pr-14",
                copy === 1 && "motion-reduce:hidden",
              )}
            >
              {STRIP.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 whitespace-nowrap"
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
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <label
        className={cn(
          overrides["tool-toggle"],
          "grid size-12 shrink-0 cursor-pointer place-items-center motion-reduce:hidden",
        )}
      >
        <input
          className="peer sr-only"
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
