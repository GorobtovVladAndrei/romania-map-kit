import type {
	RomaniaColorScale,
	RomaniaMapData,
	RomaniaResolvedCounty,
} from "../core";

export type RomaniaMapReactProps = {
	data?: RomaniaMapData;
	selectedCounty?: string | null;
	hoveredCounty?: string | null;
	className?: string;
	style?: Record<string, string | number>;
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
	onCountyClick?: (county: RomaniaResolvedCounty, event: unknown) => void;
	onCountyHover?: (
		county: RomaniaResolvedCounty | null,
		event: unknown,
	) => void;
	[key: string]: unknown;
};

export declare function RomaniaMap(props: RomaniaMapReactProps): unknown;

export * from "../core";
