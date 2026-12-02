import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SoapAction1AdobeCampaignClassicSessionManagementApi = {
  XtkSessionLogout: "xtk:session#Logout",
} as const;
export type SoapAction1AdobeCampaignClassicSessionManagementApi =
  | (typeof SoapAction1AdobeCampaignClassicSessionManagementApi)[keyof typeof SoapAction1AdobeCampaignClassicSessionManagementApi]
  | (string & {});

export const soapAction1AdobeCampaignClassicSessionManagementApiSchema: EnumSchema<SoapAction1AdobeCampaignClassicSessionManagementApi> =
  s.enumOf<SoapAction1AdobeCampaignClassicSessionManagementApi>(
    SoapAction1AdobeCampaignClassicSessionManagementApi,
  );
