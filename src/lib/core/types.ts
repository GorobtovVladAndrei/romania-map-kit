export type RomaniaCounty = {
	id: string;
	name: string;
	path: string;
};

export type RomaniaCountyDatum = {
	value?: number;
	fill?: string;
	stroke?: string;
	label?: string;
	disabled?: boolean;
	meta?: Record<string, unknown>;
};

export type RomaniaMapData<CountyId extends string = string> = Partial<
	Record<CountyId, RomaniaCountyDatum | number>
>;

export type RomaniaResolvedCounty<CountyId extends string = string> =
	RomaniaCounty & {
		id: CountyId;
		value?: number;
		fill?: string;
		stroke?: string;
		label: string;
		disabled: boolean;
		meta?: Record<string, unknown>;
	};

export type RomaniaColorScale<CountyId extends string = string> = (
	value: number,
	county: RomaniaResolvedCounty<CountyId>,
) => string;

export type LinearColorScaleOptions = {
	min: number;
	max: number;
	from: string;
	to: string;
	fallback?: string;
};
