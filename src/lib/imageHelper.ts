import type {ImageSrc} from "#lib/model/types.d.ts";

export const imgMaxWidth = 3500

export const validSources = (sources: ImageSrc[]) => sources.filter(src => src.width <= imgMaxWidth)