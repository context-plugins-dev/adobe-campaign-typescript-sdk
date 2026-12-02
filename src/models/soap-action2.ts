import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction2 = {
  XtkWorkflowPostEvent: "xtk:workflow#PostEvent",
} as const;
export type SoapAction2 = (typeof SoapAction2)[keyof typeof SoapAction2] | (string & {});

export const soapAction2Schema: EnumSchema<SoapAction2> = s.enumOf<SoapAction2>(SoapAction2);
