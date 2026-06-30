// @ts-nocheck
import * as React from "react";
import { ROMANIA_VIEW_BOX, resolveRomaniaCounties } from "../core/index.js";

export function RomaniaMap({
	data = {},
	selectedCounty = null,
	hoveredCounty = null,
	className,
	style,
	width = "100%",
	height = "100%",
	interactive = true,
	ariaLabel = "Romania counties map",
	defaultFill = "#d1d5db",
	defaultStroke = "#6b7280",
	hoverFill = "#9ca3af",
	selectedFill = "#9ca3af",
	selectedStroke = "#111827",
	disabledFill = "#f3f4f6",
	strokeWidth = 1,
	selectedStrokeWidth = 1.75,
	colorScale,
	onCountyClick,
	onCountyHover,
	...svgProps
}) {
	const counties = resolveRomaniaCounties(data);

	function getCountyFill(county) {
		if (county.disabled) return disabledFill;
		if (county.fill) return county.fill;
		if (county.value !== undefined && colorScale) {
			return colorScale(county.value, county);
		}
		return defaultFill;
	}

	function getCountyStroke(county) {
		return county.stroke ?? defaultStroke;
	}

	return React.createElement(
		"svg",
		{
			viewBox: ROMANIA_VIEW_BOX,
			preserveAspectRatio: "xMidYMid meet",
			role: "img",
			"aria-label": ariaLabel,
			className,
			style,
			width,
			height,
			...svgProps,
		},
		counties.map((county) => {
			const isActive =
				selectedCounty === county.id || hoveredCounty === county.id;

			return React.createElement("path", {
				key: county.id,
				d: county.path,
				fill: isActive
					? selectedCounty === county.id
						? selectedFill
						: hoverFill
					: getCountyFill(county),
				stroke: isActive ? selectedStroke : getCountyStroke(county),
				strokeWidth: isActive ? selectedStrokeWidth : strokeWidth,
				strokeLinejoin: "round",
				strokeLinecap: "round",
				vectorEffect: "non-scaling-stroke",
				"data-county": county.id,
				"data-county-name": county.name,
				"aria-label": county.label,
				style: {
					cursor: interactive && !county.disabled ? "pointer" : undefined,
					opacity: county.disabled ? 0.55 : undefined,
				},
				onPointerMove: (event) => {
					if (!interactive || county.disabled) return;
					onCountyHover?.(county, event);
				},
				onPointerLeave: (event) => {
					if (!interactive) return;
					onCountyHover?.(null, event);
				},
				onClick: (event) => {
					if (!interactive || county.disabled) return;
					onCountyClick?.(county, event);
				},
			});
		}),
	);
}

export * from "../core/index.js";
