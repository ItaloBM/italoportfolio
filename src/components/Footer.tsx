import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="container-page flex flex-col gap-6 text-[0.95rem] text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          {profile.name} · {profile.role} · {profile.location}
        </p>
        <div className="flex items-center gap-2">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (abre em nova aba)"
            className="flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:text-accent"
          >
            <LinkedinIcon size={20} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (abre em nova aba)"
            className="flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:text-accent"
          >
            <GithubIcon size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
