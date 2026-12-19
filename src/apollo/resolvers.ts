import { Arg, Query, Resolver } from "type-graphql";
import { getResumeData } from "../data/resume-data";
import { resumeDataToGraphQL } from "../lib/types";
import { Me, ResumeLocale } from "./type-defs";

@Resolver(() => Me)
export class MeResolver {
  @Query(() => Me)
  me(@Arg("locale", () => ResumeLocale, { defaultValue: ResumeLocale.EN }) locale: ResumeLocale): Me {
    return resumeDataToGraphQL(getResumeData(locale === ResumeLocale.VI ? "vi" : "en"));
  }
}
