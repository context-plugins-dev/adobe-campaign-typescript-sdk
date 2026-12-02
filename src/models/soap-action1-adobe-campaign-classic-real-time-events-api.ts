import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction1AdobeCampaignClassicRealTimeEventsApi = {
  NmsBatchEventPushEvents: "nms:batchEvent#PushEvents",
} as const;
export type SoapAction1AdobeCampaignClassicRealTimeEventsApi =
  | (typeof SoapAction1AdobeCampaignClassicRealTimeEventsApi)[keyof typeof SoapAction1AdobeCampaignClassicRealTimeEventsApi]
  | (string & {});

export const soapAction1AdobeCampaignClassicRealTimeEventsApiSchema: EnumSchema<SoapAction1AdobeCampaignClassicRealTimeEventsApi> =
  s.enumOf<SoapAction1AdobeCampaignClassicRealTimeEventsApi>(
    SoapAction1AdobeCampaignClassicRealTimeEventsApi,
  );
