import type { ReactNode } from "react";

import { default as Link } from "next/link";

import { FlexBox } from "@/components/ui/flexbox";

type TSystemPageProps = { icon: ReactNode } & (
  | {
      type: "error" | "not_found";
      content: {
        title: string;
        description: string;
      };
    }
  | {
      type: "loading";
    }
);

export function SystemPage(props: TSystemPageProps) {
  if (props.type === "loading") {
    return (
      <FlexBox direction="column" align="middle_center" className="p-lg h-80 max-w-192.5 gap-3 p-3.75 [&_svg]:size-6!">
        {props.icon}
      </FlexBox>
    );
  }

  return (
    <FlexBox
      direction="column"
      align="middle_center"
      className="p-lg [&_svg]:text-foreground h-80 max-w-192.5 gap-6 p-3.75 [&_svg]:size-8!">
      {props.icon}

      <FlexBox direction="column" align="top_center" className="gap-0">
        <h3 className="text-foreground text-xl font-semibold">{props.content.title}</h3>
        <span className="text-foreground-muted">{props.content.description}</span>
      </FlexBox>

      <Link href="/" target="_blank" rel="noopener noreferrer nofollow">
        Ana sayfaya dön
      </Link>
    </FlexBox>
  );
}
