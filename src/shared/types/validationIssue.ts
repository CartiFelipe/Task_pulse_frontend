import type { z } from "zod";
import type { $ZodIssue } from "zod/v4/core";

type validationIssue =  {
  origin: string;
  code: string;
  minimum: number;
  inclusive: boolean;
  path: string[];
  message: string;
};
export type { validationIssue };
