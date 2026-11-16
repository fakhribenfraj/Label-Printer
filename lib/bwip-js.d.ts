declare module "bwip-js" {
  export default function toSVG(opts: Record<string, unknown>): string;
}

declare module "*.css" {
  const _: string;
  export default _;
}
