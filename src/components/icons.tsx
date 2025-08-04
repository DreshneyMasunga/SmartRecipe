import type { SVGProps } from "react";

export function ChefHatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 22a2 2 0 0 0 2 0l1.35-1.69a1 1 0 0 1 .8-.4h7.7a1 1 0 0 1 .8.4L18 22a2 2 0 0 0 2 0" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-2" />
      <path d="M6 13V5a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v8" />
      <path d="M12 2v3" />
    </svg>
  );
}
