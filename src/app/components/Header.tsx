import { GlobeIcon, MailIcon, PhoneIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import React from "react";
import { Avatar } from "@/components/avatar";
import { Button } from "@/components/ui/button";
import ICON_COMPONENTS from "@/components/icons"; // import the mapping
import { XIcon } from "@/components/icons/x-icon";
import type { IconType, ResumeData } from "@/lib/types";

const ICON_MAP_SAFE: Record<
  IconType,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  github: ICON_COMPONENTS.github,
  linkedin: ICON_COMPONENTS.linkedin,
  facebook: ICON_COMPONENTS.facebook,
  x: XIcon,
  globe: GlobeIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>,
  mail: MailIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>,
  phone: PhoneIcon as unknown as React.ComponentType<React.SVGProps<SVGSVGElement>>,
} as const;


interface LocationLinkProps {
  location: ResumeData["location"];
  locationLink: ResumeData["locationLink"];
  label: string;
}

function LocationLink({ location, locationLink, label }: LocationLinkProps) {
  return (
    <p className="max-w-md items-center text-pretty font-mono text-xs text-foreground">
      <a
        className="inline-flex gap-x-1.5 align-baseline leading-none hover:underline"
        href={locationLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label}: ${location}`}
      >
        <GlobeIcon className="size-3" aria-hidden="true" />
        {location}
      </a>
    </p>
  );
}

interface SocialButtonProps {
  href: string;
  iconType: IconType;
  label: string;
}

function SocialButton({ href, iconType, label }: SocialButtonProps) {
  const IconComponent = ICON_MAP_SAFE[iconType];

  // Fallback: if no icon component is found, render plain text link
  if (!IconComponent) {
    return (
      <Button className="size-8" variant="outline" size="icon" asChild={true}>
        <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      </Button>
    );
  }

  return (
    <Button className="size-8" variant="outline" size="icon" asChild={true}>
      <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
        <IconComponent className="size-4" aria-hidden="true" />
      </a>
    </Button>
  );
}

interface ContactButtonsProps {
  contact: ResumeData["contact"];
  personalWebsiteUrl?: string;
}

function ContactButtons({ contact, personalWebsiteUrl }: ContactButtonsProps) {
  return (
    <ul
      className="flex list-none gap-x-1 pt-1 font-mono text-sm text-foreground/80 print:hidden"
      aria-label="Contact links"
    >
      {personalWebsiteUrl && (
        <li>
          <SocialButton href={personalWebsiteUrl} iconType="globe" label="Personal website" />
        </li>
      )}
      {contact.email && (
        <li>
          <SocialButton href={`mailto:${contact.email}`} iconType="mail" label="Email" />
        </li>
      )}
      {contact.tel && (
        <li>
          <SocialButton href={`tel:${contact.tel}`} iconType="phone" label="Phone" />
        </li>
      )}
      {contact.social.map((social) => (
        <li key={social.name}>
          <SocialButton href={social.url} iconType={social.icon} label={social.name} />
        </li>
      ))}
    </ul>
  );
}

interface PrintContactProps {
  contact: ResumeData["contact"];
  personalWebsiteUrl?: string;
}

function PrintContact({ contact, personalWebsiteUrl }: PrintContactProps) {
  return (
    <div className="hidden gap-x-2 font-mono text-sm text-foreground/80 print:flex print:text-[12px]">
      {personalWebsiteUrl && (
        <>
          <a className="underline hover:text-foreground/70" href={personalWebsiteUrl}>
            {new URL(personalWebsiteUrl).hostname}
          </a>
          <span aria-hidden="true">/</span>
        </>
      )}
      {contact.email && (
        <>
          <a className="underline hover:text-foreground/70" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <span aria-hidden="true">/</span>
        </>
      )}
      {contact.tel && (
        <a className="underline hover:text-foreground/70" href={`tel:${contact.tel}`}>
          {contact.tel}
        </a>
      )}
    </div>
  );
}

interface HeaderProps {
  data: ResumeData;
}

export function Header({ data }: HeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex-1 space-y-1.5">
        <h1 className="text-2xl font-bold" id="resume-name">
          {data.name}
        </h1>
        <p className="max-w-md text-pretty font-mono text-sm text-foreground/80 print:text-[12px]">
          {data.about}
        </p>

        <LocationLink location={data.location} locationLink={data.locationLink} label={data.labels.location} />

        <ContactButtons contact={data.contact} personalWebsiteUrl={data.personalWebsiteUrl} />

        <PrintContact contact={data.contact} personalWebsiteUrl={data.personalWebsiteUrl} />

      </div>

      <Avatar className="size-28" src={data.avatarUrl} alt={`${data.name}'s profile picture`} fallback={data.initials} />
    </header>
  );
}
