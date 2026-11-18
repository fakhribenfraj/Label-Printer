declare module "bwip-js" {
  export function toSVG(opts: Record<string, unknown>): string;
}

declare module "*.css" {
  const _: string;
  export default _;
}
