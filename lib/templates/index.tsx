import type { LabelData } from "../label.ts";
import type { JSX } from "react";
import * as vertical from "./vertical.tsx";

export interface Template {
  name: string;
  Component: (props: LabelData) => JSX.Element;
}

// Add a layout = add a file exporting { Component } (+ import its CSS in app/print/page.tsx) and register it here.
export const templates: Record<string, Template> = {
  vertical: { name: "Vertical 100×150 mm", ...vertical },
};
export const defaultTemplate = "vertical";
