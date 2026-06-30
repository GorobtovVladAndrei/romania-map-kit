import type {
	RomaniaColorScale,
	RomaniaMapData,
	RomaniaResolvedCounty,
} from "../core";

export type RomaniaMapVueProps = {
	data?: RomaniaMapData;
	selectedCounty?: string | null;
	hoveredCounty?: string | null;
	width?: string | number;
	height?: string | number;
	interactive?: boolean;
	ariaLabel?: string;
	defaultFill?: string;
	defaultStroke?: string;
	hoverFill?: string;
	selectedFill?: string;
	selectedStroke?: string;
	disabledFill?: string;
	strokeWidth?: number;
	selectedStrokeWidth?: number;
	colorScale?: RomaniaColorScale;
};

export declare const RomaniaMap: unknown;

export type RomaniaMapVueEvents = {
	"county-click": [county: RomaniaResolvedCounty, event: unknown];
	"county-hover": [county: RomaniaResolvedCounty | null, event: unknown];
};

export * from "../core";
