import type { SVGProps } from "react";

/**
 * The GoMobi wordmark, redrawn as clean vector from the original logo.
 */
export function Wordmark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="138 230 706 334" fill="currentColor" role="img" aria-label="GoMobi" {...props}>
      <path
        d="M258 337V302A48 48 0 0 0 162 302V492A48 48 0 0 0 258 492V406H212"
        fill="none"
        stroke="currentColor"
        strokeWidth="47"
      />
      <rect x="320" y="251" width="93" height="126" rx="45" fill="none" stroke="currentColor" strokeWidth="42" />
      <path d="M299 400L330 408L366.5 470L403 408L434 400V564H400L405 466L366.5 528L328 466L333 564H299Z" />
      <rect x="474.5" y="253.5" width="96" height="287" rx="48" fill="none" stroke="currentColor" strokeWidth="47" />
      <path
        fillRule="evenodd"
        d="M618 230H698A72 72 0 0 1 770 302V326Q770 374 728 395Q770 416 770 464V492A72 72 0 0 1 698 564H618ZM665 275V375H697A25 25 0 0 0 722 350V300A25 25 0 0 0 697 275ZM665 419V519H699A25 25 0 0 0 724 494V444A25 25 0 0 0 699 419Z"
      />
      <rect x="795" y="230" width="49" height="334" />
    </svg>
  );
}
