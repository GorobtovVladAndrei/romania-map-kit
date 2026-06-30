# Romania Map Kit

Reusable Romania county geometry, color helpers, and framework wrappers.

The package is split into shared core plus framework wrappers:

- `romania-map-kit/core`: framework-neutral TypeScript data and SVG helpers.
- `romania-map-kit/svelte`: Svelte component wrapper.
- `romania-map-kit/react`: React and Next.js component wrapper.
- `romania-map-kit/vue`: Vue 3 component wrapper.
- `romania-map-kit`: backwards-compatible Svelte root export plus core utilities.

Before publishing, rename `romania-map-kit` in `package.json` if you want a scoped package such as `@your-name/romania-map`.

## Install

```sh
npm install romania-map-kit
pnpm add romania-map-kit
bun add romania-map-kit
```

## Svelte

```svelte
<script lang="ts">
	import { RomaniaMap, createLinearColorScale, type RomaniaMapData } from "romania-map-kit/svelte";

	let selectedCounty = $state<string | null>(null);

	const data: RomaniaMapData = {
		B: { value: 96 },
		CJ: { value: 82 },
		TM: { value: 78 },
		VS: { value: 22 }
	};

	const colorScale = createLinearColorScale({
		min: 0,
		max: 100,
		from: "#ef4444",
		to: "#22c55e"
	});
</script>

<RomaniaMap
	{data}
	{colorScale}
	selectedCounty={selectedCounty}
	onCountyClick={(county) => (selectedCounty = county.id)}
	formatTooltip={(county) => `${county.name}: ${county.value ?? "n/a"}`}
/>
```

## React or Next.js

```tsx
import { useState } from "react";
import { RomaniaMap, createLinearColorScale, type RomaniaMapData } from "romania-map-kit/react";

const data: RomaniaMapData = {
	B: { value: 96 },
	CJ: { value: 82 },
	VS: { value: 22 }
};

const colorScale = createLinearColorScale({
	min: 0,
	max: 100,
	from: "#ef4444",
	to: "#22c55e"
});

export function RomaniaMapReact() {
	const [selectedCounty, setSelectedCounty] = useState<string | null>(null);

	return (
		<RomaniaMap
			data={data}
			colorScale={colorScale}
			selectedCounty={selectedCounty}
			onCountyClick={(county) => setSelectedCounty(county.id)}
		/>
	);
}
```

For Next.js, add `"use client"` when using event handlers like `onCountyClick`.

## Vue 3

```vue
<script setup lang="ts">
import { ref } from "vue";
import { RomaniaMap, createLinearColorScale, type RomaniaMapData } from "romania-map-kit/vue";

const selectedCounty = ref<string | null>(null);

const data: RomaniaMapData = {
	B: { value: 96 },
	CJ: { value: 82 },
	VS: { value: 22 }
};

const colorScale = createLinearColorScale({
	min: 0,
	max: 100,
	from: "#ef4444",
	to: "#22c55e"
});
</script>

<template>
	<RomaniaMap
		:data="data"
		:color-scale="colorScale"
		:selected-county="selectedCounty"
		@county-click="(county) => (selectedCounty = county.id)"
	/>
</template>
```

## Vanilla HTML or Server Rendering

```ts
import { createRomaniaMapSvg } from "romania-map-kit/core";

const svg = createRomaniaMapSvg({
	data: {
		B: 96,
		CJ: 82,
		VS: 22
	},
	selectedCounty: "CJ"
});

document.querySelector("#map")!.innerHTML = svg;
```

## Data Format

County data can be a number:

```ts
const data = {
	CJ: 82
};
```

Or a richer object:

```ts
const data = {
	CJ: {
		value: 82,
		fill: "#22c55e",
		stroke: "#111827",
		label: "Cluj county",
		disabled: false,
		meta: {
			population: 691106
		}
	}
};
```

## County IDs

The package uses Romanian county vehicle-style IDs:

`AB`, `AG`, `AR`, `B`, `BC`, `BH`, `BN`, `BR`, `BT`, `BV`, `BZ`, `CJ`, `CL`, `CS`, `CT`, `CV`, `DB`, `DJ`, `GJ`, `GL`, `GR`, `HD`, `HR`, `IF`, `IL`, `IS`, `MH`, `MM`, `MS`, `NT`, `OT`, `PH`, `SB`, `SJ`, `SM`, `SV`, `TL`, `TM`, `TR`, `VL`, `VN`, `VS`.

You can import `ROMANIA_COUNTIES`, `ROMANIA_COUNTY_IDS`, or `ROMANIA_COUNTY_BY_ID` from `romania-map-kit/core`.

## Styling

The Svelte component accepts props for the common styling hooks:

```svelte
<RomaniaMap
	defaultFill="#e5e7eb"
	defaultStroke="#64748b"
	hoverFill="#facc15"
	selectedFill="#38bdf8"
	selectedStroke="#0f172a"
	strokeWidth={1}
	selectedStrokeWidth={2.5}
/>
```

You can also pass direct county colors in `data`. Direct county colors win over the default fill and color scale.

## Public API

```ts
import {
	RomaniaMap,
	ROMANIA_COUNTIES,
	ROMANIA_COUNTY_IDS,
	ROMANIA_COUNTY_BY_ID,
	ROMANIA_VIEW_BOX,
	createLinearColorScale,
	createThresholdColorScale,
	createRomaniaMapSvg,
	resolveRomaniaCounties
} from "romania-map-kit";
```

Preferred framework-specific imports:

```ts
import { RomaniaMap } from "romania-map-kit/svelte";
import { RomaniaMap } from "romania-map-kit/react";
import { RomaniaMap } from "romania-map-kit/vue";
```

## Publishing

```sh
npm install
npm run check
npm run package
npm publish --access public
```

If you use a scoped package name, set the package name in `package.json`, then update the import examples in this file.
