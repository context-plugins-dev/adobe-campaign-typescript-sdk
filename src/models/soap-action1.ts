import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction1 = {
  XtkSessionWriteCollection: "xtk:session#WriteCollection",
} as const;
export type SoapAction1 = (typeof SoapAction1)[keyof typeof SoapAction1] | (string & {});

export const soapAction1Schema: EnumSchema<SoapAction1> = s.enumOf<SoapAction1>(SoapAction1);
