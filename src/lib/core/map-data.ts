import { ROMANIA_COUNTIES } from "./counties";
import type {
	RomaniaCountyDatum,
	RomaniaMapData,
	RomaniaResolvedCounty,
} from "./types";

function normalizeDatum(datum: RomaniaCountyDatum | number | undefined) {
	if (typeof datum === "number") return { value: datum };
	return datum ?? {};
}

export function resolveRomaniaCounties<CountyId extends string = string>(
	data: RomaniaMapData<CountyId> = {},
) {
	return ROMANIA_COUNTIES.map((county) => {
		const datum = normalizeDatum(data[county.id as CountyId]);

		return {
			...county,
			id: county.id as CountyId,
			value: datum.value,
			fill: datum.fill,
			stroke: datum.stroke,
			label: datum.label ?? county.name,
			disabled: datum.disabled ?? false,
			meta: datum.meta,
		} satisfies RomaniaResolvedCounty<CountyId>;
	});
}
