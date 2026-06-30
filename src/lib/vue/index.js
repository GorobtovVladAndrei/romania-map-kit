// @ts-nocheck
import { defineComponent, h } from "vue";
import { ROMANIA_VIEW_BOX, resolveRomaniaCounties } from "../core/index.js";

export const RomaniaMap = defineComponent({
	name: "RomaniaMap",
	props: {
		data: { type: Object, default: () => ({}) },
		selectedCounty: { type: String, default: null },
		hoveredCounty: { type: String, default: null },
		width: { type: [String, Number], default: "100%" },
		height: { type: [String, Number], default: "100%" },
		interactive: { type: Boolean, default: true },
		ariaLabel: { type: String, default: "Romania counties map" },
		defaultFill: { type: String, default: "#d1d5db" },
		defaultStroke: { type: String, default: "#6b7280" },
		hoverFill: { type: String, default: "#9ca3af" },
		selectedFill: { type: String, default: "#9ca3af" },
		selectedStroke: { type: String, default: "#111827" },
		disabledFill: { type: String, default: "#f3f4f6" },
		strokeWidth: { type: Number, default: 1 },
		selectedStrokeWidth: { type: Number, default: 1.75 },
		colorScale: { type: Function, default: undefined },
	},
	emits: ["county-click", "county-hover"],
	setup(props, { emit, attrs }) {
		function getCountyFill(county) {
			if (county.disabled) return props.disabledFill;
			if (county.fill) return county.fill;
			if (county.value !== undefined && props.colorScale) {
				return props.colorScale(county.value, county);
			}
			return props.defaultFill;
		}

		function getCountyStroke(county) {
			return county.stroke ?? props.defaultStroke;
		}

		return () => {
			const counties = resolveRomaniaCounties(props.data);

			return h(
				"svg",
				{
					viewBox: ROMANIA_VIEW_BOX,
					preserveAspectRatio: "xMidYMid meet",
					role: "img",
					"aria-label": props.ariaLabel,
					width: props.width,
					height: props.height,
					...attrs,
				},
				counties.map((county) => {
					const isActive =
						props.selectedCounty === county.id ||
						props.hoveredCounty === county.id;

					return h("path", {
						key: county.id,
						d: county.path,
						fill: isActive
							? props.selectedCounty === county.id
								? props.selectedFill
								: props.hoverFill
							: getCountyFill(county),
						stroke: isActive ? props.selectedStroke : getCountyStroke(county),
						"stroke-width": isActive
							? props.selectedStrokeWidth
							: props.strokeWidth,
						"stroke-linejoin": "round",
						"stroke-linecap": "round",
						"vector-effect": "non-scaling-stroke",
						"data-county": county.id,
						"data-county-name": county.name,
						"aria-label": county.label,
						style: {
							cursor:
								props.interactive && !county.disabled ? "pointer" : undefined,
							opacity: county.disabled ? 0.55 : undefined,
						},
						onPointermove: (event) => {
							if (!props.interactive || county.disabled) return;
							emit("county-hover", county, event);
						},
						onPointerleave: (event) => {
							if (!props.interactive) return;
							emit("county-hover", null, event);
						},
						onClick: (event) => {
							if (!props.interactive || county.disabled) return;
							emit("county-click", county, event);
						},
					});
				}),
			);
		};
	},
});

export * from "../core/index.js";
