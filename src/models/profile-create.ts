import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { gender1Schema, type Gender1 } from "./gender1.js";

export type ProfileCreate = {
  /** Email address for the new profile. */
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  mobilePhone?: string;
  birthDate?: string;
  gender?: Gender1;
  preferredLanguage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profileCreateProperties: s.Shape<ProfileCreate> = {
  email: s.string(),
  firstName: s.optional(s.string()),
  lastName: s.optional(s.string()),
  phone: s.optional(s.string()),
  mobilePhone: s.optional(s.string()),
  birthDate: s.optional(s.dateOnly()),
  gender: s.optional(s.lazy(() => gender1Schema)),
  preferredLanguage: s.optional(s.string()),
};

export const profileCreateInternalSchema: Schema<ProfileCreate> = s.object<ProfileCreate>(
  profileCreateProperties,
  { additionalProperties: s.json() },
);

export const profileCreateSchema: Schema<ProfileCreate> = s.lazySchema(() =>
  s.object<ProfileCreate>(
    {
      ...profileCreateProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
