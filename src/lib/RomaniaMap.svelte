<script lang="ts">
	import {
		ROMANIA_VIEW_BOX,
		resolveRomaniaCounties,
		type RomaniaColorScale,
		type RomaniaMapData,
		type RomaniaResolvedCounty,
	} from "./core";

	type Props = {
		data?: RomaniaMapData;
		selectedCounty?: string | null;
		hoveredCounty?: string | null;
		class?: string;
		style?: string;
		width?: string | number;
		height?: string | number;
		interactive?: boolean;
		showTooltip?: boolean;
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
		formatTooltip?: (county: RomaniaResolvedCounty) => string;
		onCountyClick?: (county: RomaniaResolvedCounty, event: MouseEvent) => void;
		onCountyHover?: (
			county: RomaniaResolvedCounty | null,
			event: PointerEvent,
		) => void;
	};

	let {
		data = {},
		selectedCounty = null,
		hoveredCounty = null,
		class: className = "",
		style = "",
		width = "100%",
		height = "100%",
		interactive = true,
		showTooltip = true,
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
		formatTooltip = (county) =>
			county.value === undefined
				? county.label
				: `${county.label}: ${county.value}`,
		onCountyClick,
		onCountyHover,
	}: Props = $props();

	let internalHoveredCounty = $state<string | null>(null);
	let tooltipX = $state(0);
	let tooltipY = $state(0);

	let counties = $derived(resolveRomaniaCounties(data));
	let activeHoveredCounty = $derived(hoveredCounty ?? internalHoveredCounty);
	let currentTooltipCounty = $derived(
		counties.find((county) => county.id === activeHoveredCounty) ?? null,
	);
	let mapStyle = $derived(
		[
			`--romania-map-default-fill: ${defaultFill}`,
			`--romania-map-default-stroke: ${defaultStroke}`,
			`--romania-map-hover-fill: ${hoverFill}`,
			`--romania-map-selected-fill: ${selectedFill}`,
			`--romania-map-selected-stroke: ${selectedStroke}`,
			`--romania-map-disabled-fill: ${disabledFill}`,
			`--romania-map-stroke-width: ${strokeWidth}`,
			`--romania-map-selected-stroke-width: ${selectedStrokeWidth}`,
			style,
		]
			.filter(Boolean)
			.join("; "),
	);

	function getCountyFill(county: RomaniaResolvedCounty) {
		if (county.disabled) return disabledFill;
		if (county.fill) return county.fill;
		if (county.value !== undefined && colorScale) return colorScale(county.value, county);
		return defaultFill;
	}

	function getCountyStroke(county: RomaniaResolvedCounty) {
		return county.stroke ?? defaultStroke;
	}

	function handlePointerMove(
		county: RomaniaResolvedCounty,
		event: PointerEvent,
	) {
		if (!interactive || county.disabled) return;

		internalHoveredCounty = county.id;
		tooltipX = event.clientX;
		tooltipY = event.clientY;
		onCountyHover?.(county, event);
	}

	function handlePointerLeave(event: PointerEvent) {
		internalHoveredCounty = null;
		onCountyHover?.(null, event);
	}

	function handleClick(county: RomaniaResolvedCounty, event: MouseEvent) {
		if (!interactive || county.disabled) return;
		onCountyClick?.(county, event);
	}

</script>

<div class={`romania-map-root ${className}`} style={mapStyle}>
	<svg
		class="romania-map"
		viewBox={ROMANIA_VIEW_BOX}
		preserveAspectRatio="xMidYMid meet"
		role="img"
		aria-label={ariaLabel}
		{width}
		{height}
	>
		{#each counties as county (county.id)}
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
			<path
				class:interactive
				class:is-hovered={activeHoveredCounty === county.id}
				class:is-selected={selectedCounty === county.id}
				class:is-disabled={county.disabled}
				d={county.path}
				fill={getCountyFill(county)}
				stroke={getCountyStroke(county)}
				stroke-width={strokeWidth}
				data-county={county.id}
				data-county-name={county.name}
				aria-label={county.label}
				onpointermove={(event) => handlePointerMove(county, event)}
				onpointerleave={handlePointerLeave}
				onclick={(event) => handleClick(county, event)}
			/>
		{/each}
	</svg>

	{#if showTooltip && currentTooltipCounty}
		<div
			class="romania-map-tooltip"
			style:left={`${tooltipX + 12}px`}
			style:top={`${tooltipY + 12}px`}
		>
			{formatTooltip(currentTooltipCounty)}
		</div>
	{/if}
</div>

<style>
	.romania-map-root {
		display: contents;
	}

	.romania-map {
		display: block;
		max-width: 100%;
		height: auto;
		overflow: visible;
	}

	path {
		stroke-linejoin: round;
		stroke-linecap: round;
		transition:
			fill 120ms ease,
			stroke 120ms ease,
			stroke-width 120ms ease,
			opacity 120ms ease;
		vector-effect: non-scaling-stroke;
	}

	path.interactive {
		cursor: pointer;
	}

	path.is-disabled {
		cursor: not-allowed;
		opacity: 0.55;
	}

	path.is-hovered,
	path.is-selected {
		fill: var(--romania-map-hover-fill);
		stroke: var(--romania-map-selected-stroke);
		stroke-width: var(--romania-map-selected-stroke-width);
	}

	path.is-selected {
		fill: var(--romania-map-selected-fill);
	}

	.romania-map:focus,
	.romania-map:focus-visible,
	path:focus,
	path:focus-visible {
		outline: none;
	}

	.romania-map-tooltip {
		position: fixed;
		z-index: 50;
		border: 1px solid rgb(0 0 0 / 0.12);
		border-radius: 6px;
		background: white;
		padding: 0.375rem 0.625rem;
		color: #111827;
		font-size: 0.875rem;
		font-weight: 600;
		line-height: 1.25rem;
		pointer-events: none;
		box-shadow: 0 8px 24px rgb(15 23 42 / 0.16);
	}
</style>
