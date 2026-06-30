import { ROMANIA_VIEW_BOX } from "./counties";
import { resolveRomaniaCounties } from "./map-data";
import type { RomaniaColorScale, RomaniaMapData, RomaniaResolvedCounty } from "./types";

export type CreateRomaniaMapSvgOptions = {
	data?: RomaniaMapData;
	selectedCounty?: string | null;
	defaultFill?: string;
	defaultStroke?: string;
	selectedFill?: string;
	selectedStroke?: string;
	strokeWidth?: number;
	selectedStrokeWidth?: number;
	colorScale?: RomaniaColorScale;
	className?: string;
	ariaLabel?: string;
	getCountyAttributes?: (county: RomaniaResolvedCounty) => Record<string, string | number | boolean | null | undefined>;
};

function escapeHtml(value: string) {
	return value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

const VALID_ATTRIBUTE_NAME = /^[A-Za-z_:][A-Za-z0-9:_.-]*$/;

function attributesToString(attributes: Record<string, string | number | boolean | null | undefined>) {
	return Object.entries(attributes)
		.filter(([key, value]) =>
			VALID_ATTRIBUTE_NAME.test(key) &&
			value !== null &&
			value !== undefined &&
			value !== false,
		)
		.map(([key, value]) => `${key}="${escapeHtml(String(value === true ? "" : value))}"`)
		.join(" ");
}

export function createRomaniaMapSvg({
	data = {},
	selectedCounty = null,
	defaultFill = "#d1d5db",
	defaultStroke = "#6b7280",
	selectedFill = "#9ca3af",
	selectedStroke = "#111827",
	strokeWidth = 1.15,
	selectedStrokeWidth = 1.75,
	colorScale,
	className = "romania-map",
	ariaLabel = "Romania counties map",
	getCountyAttributes,
}: CreateRomaniaMapSvgOptions = {}) {
	const paths = resolveRomaniaCounties(data)
		.map((county) => {
			const isSelected = selectedCounty === county.id;
			const fill =
				isSelected
					? selectedFill
					: county.fill ??
						(county.value !== undefined && colorScale
							? colorScale(county.value, county)
							: defaultFill);
			const stroke = isSelected ? selectedStroke : county.stroke ?? defaultStroke;

			return `<path ${attributesToString({
				d: county.path,
				fill,
				stroke,
				"stroke-width": isSelected ? selectedStrokeWidth : strokeWidth,
				"stroke-linejoin": "round",
				"stroke-linecap": "round",
				"vector-effect": "non-scaling-stroke",
				"data-county": county.id,
				"data-county-name": county.name,
				"aria-label": county.label,
				...getCountyAttributes?.(county),
			})}></path>`;
		})
		.join("");

	return `<svg ${attributesToString({
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: ROMANIA_VIEW_BOX,
		"class": className,
		role: "img",
		"aria-label": ariaLabel,
	})}>${paths}</svg>`;
}
