import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction1AdobeCampaignClassicSubscriptionApi = {
  NmsSubscriptionUnsubscribe: "nms:subscription#Unsubscribe",
} as const;
export type SoapAction1AdobeCampaignClassicSubscriptionApi =
  | (typeof SoapAction1AdobeCampaignClassicSubscriptionApi)[keyof typeof SoapAction1AdobeCampaignClassicSubscriptionApi]
  | (string & {});

export const soapAction1AdobeCampaignClassicSubscriptionApiSchema: EnumSchema<SoapAction1AdobeCampaignClassicSubscriptionApi> =
  s.enumOf<SoapAction1AdobeCampaignClassicSubscriptionApi>(SoapAction1AdobeCampaignClassicSubscriptionApi);
