import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Gender1 = {
  Male: "male",
  Female: "female",
  Unknown: "unknown",
} as const;
export type Gender1 = (typeof Gender1)[keyof typeof Gender1] | (string & {});

export const gender1Schema: EnumSchema<Gender1> = s.enumOf<Gender1>(Gender1);
