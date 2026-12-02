import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction1AdobeCampaignClassicWorkflowApi = {
  XtkWorkflowStop: "xtk:workflow#Stop",
} as const;
export type SoapAction1AdobeCampaignClassicWorkflowApi =
  | (typeof SoapAction1AdobeCampaignClassicWorkflowApi)[keyof typeof SoapAction1AdobeCampaignClassicWorkflowApi]
  | (string & {});

export const soapAction1AdobeCampaignClassicWorkflowApiSchema: EnumSchema<SoapAction1AdobeCampaignClassicWorkflowApi> =
  s.enumOf<SoapAction1AdobeCampaignClassicWorkflowApi>(SoapAction1AdobeCampaignClassicWorkflowApi);
