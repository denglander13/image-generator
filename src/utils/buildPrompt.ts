import { STYLE_DIRECTIVES } from "../constants";
import type { StyleName } from "../types";

export function buildPrompt(
  who: string,
  where: string,
  whatDoing: string,
  style: StyleName
): string {
  const styleDirective = STYLE_DIRECTIVES[style];

  return [
    `Create an image of ${who} ${whatDoing} in ${where}.`,
    styleDirective,
    "The image should be vibrant, well-composed, and visually appealing.",
    "Do not include any text or watermarks in the image.",
  ].join(" ");
}
