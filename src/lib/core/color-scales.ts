import type { LinearColorScaleOptions, RomaniaColorScale } from "./types";

function clamp(value: number, min: number, max: number) {
	return Math.min(Math.max(value, min), max);
}

function parseHexColor(color: string) {
	const normalized = color.replace("#", "");
	const full =
		normalized.length === 3
			? normalized
					.split("")
					.map((character) => character + character)
					.join("")
			: normalized;

	if (!/^[\da-f]{6}$/i.test(full)) {
		throw new Error(`Expected a 3 or 6 digit hex color, received "${color}".`);
	}

	return {
		r: Number.parseInt(full.slice(0, 2), 16),
		g: Number.parseInt(full.slice(2, 4), 16),
		b: Number.parseInt(full.slice(4, 6), 16),
	};
}

function toHexChannel(value: number) {
	return Math.round(value).toString(16).padStart(2, "0");
}

function mixHex(from: string, to: string, amount: number) {
	const start = parseHexColor(from);
	const end = parseHexColor(to);
	const position = clamp(amount, 0, 1);

	return `#${toHexChannel(start.r + (end.r - start.r) * position)}${toHexChannel(
		start.g + (end.g - start.g) * position,
	)}${toHexChannel(start.b + (end.b - start.b) * position)}`;
}

export function createLinearColorScale<CountyId extends string = string>({
	min,
	max,
	from,
	to,
	fallback = "#d1d5db",
}: LinearColorScaleOptions): RomaniaColorScale<CountyId> {
	return (value) => {
		if (!Number.isFinite(value)) return fallback;
		if (max === min) return mixHex(from, to, 1);

		return mixHex(from, to, (value - min) / (max - min));
	};
}

export function createThresholdColorScale<CountyId extends string = string>(
	thresholds: Array<{ max: number; color: string }>,
	fallback = "#d1d5db",
): RomaniaColorScale<CountyId> {
	const sortedThresholds = [...thresholds].sort((a, b) => a.max - b.max);

	return (value) =>
		sortedThresholds.find((threshold) => value <= threshold.max)?.color ??
		fallback;
}
