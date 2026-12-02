import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction1AdobeCampaignClassicDeliveryApi = {
  NmsDeliverySubmitDelivery: "nms:delivery#SubmitDelivery",
} as const;
export type SoapAction1AdobeCampaignClassicDeliveryApi =
  | (typeof SoapAction1AdobeCampaignClassicDeliveryApi)[keyof typeof SoapAction1AdobeCampaignClassicDeliveryApi]
  | (string & {});

export const soapAction1AdobeCampaignClassicDeliveryApiSchema: EnumSchema<SoapAction1AdobeCampaignClassicDeliveryApi> =
  s.enumOf<SoapAction1AdobeCampaignClassicDeliveryApi>(SoapAction1AdobeCampaignClassicDeliveryApi);
