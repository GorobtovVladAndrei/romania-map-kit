<script lang="ts">
	import { Button } from "./_components/components/ui/button";
	import * as Card from "./_components/components/ui/card";
	import {
		RomaniaMap,
		createLinearColorScale,
		type RomaniaMapData,
		type RomaniaResolvedCounty,
	} from "$lib";

	let selectedCounty = $state<string | null>("CJ");
	let hoveredCounty = $state<RomaniaResolvedCounty | null>(null);
	let mode = $state<"plain" | "statistics">("statistics");

	const countyStats: RomaniaMapData = {
		B: { value: 96, meta: { note: "Highest demo value" } },
		CJ: { value: 82 },
		TM: { value: 78 },
		IS: { value: 71 },
		CT: { value: 68 },
		BV: { value: 63 },
		PH: { value: 59 },
		DJ: { value: 51 },
		BC: { value: 43 },
		VS: { value: 22 },
		TR: { value: 18 },
	};

	const heatScale = createLinearColorScale({
		min: 0,
		max: 100,
		from: "#ef4444",
		to: "#22c55e",
	});

	let activeData = $derived(mode === "statistics" ? countyStats : {});
</script>

<svelte:head>
	<title>Romania Map Package Demo</title>
	<meta
		name="description"
		content="Demo for a reusable Romania counties map package."
	/>
</svelte:head>

<main class="min-h-svh bg-background text-foreground">
	<div
		class="mx-auto flex min-h-svh w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8"
	>
		<header
			class="flex flex-col gap-4 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between"
		>
			<div class="space-y-1">
				<p class="text-sm font-medium text-muted-foreground">
					Reusable Svelte component + framework-neutral core
				</p>
				<h1 class="text-2xl font-semibold tracking-normal sm:text-3xl">
					Romania Map Package Demo
				</h1>
			</div>

			<div class="flex gap-2">
				<Button
					variant={mode === "statistics" ? "default" : "outline"}
					onclick={() => (mode = "statistics")}
				>
					Statistics
				</Button>
				<Button
					variant={mode === "plain" ? "default" : "outline"}
					onclick={() => (mode = "plain")}
				>
					Plain
				</Button>
			</div>
		</header>

		<section class="grid flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
			<div
				class="flex aspect-500/330 w-full max-w-4xl items-center justify-center rounded-md border border-dashed border-border bg-background"
			>
				<RomaniaMap
					data={activeData}
					colorScale={mode === "statistics" ? heatScale : undefined}
					selectedCounty={selectedCounty}
					onCountyClick={(county) => (selectedCounty = county.id)}
					onCountyHover={(county) => (hoveredCounty = county)}
					formatTooltip={(county) =>
						county.value === undefined
							? county.name
							: `${county.name}: ${county.value}/100`}
				/>
			</div>

			<aside class="space-y-4">
				<Card.Root class="rounded-lg">
					<Card.Header>
						<Card.Title>County Details</Card.Title>
						<Card.Description>
							Selection, hover state, and user-provided data.
						</Card.Description>
					</Card.Header>
					<Card.Content class="space-y-4 text-sm">
						<div class="grid gap-2">
							<div class="flex items-center justify-between gap-4">
								<span class="text-muted-foreground">Selected</span>
								<span class="font-medium text-foreground">
									{selectedCounty ?? "None"}
								</span>
							</div>
							<div class="flex items-center justify-between gap-4">
								<span class="text-muted-foreground">Hovered</span>
								<span class="font-medium text-foreground">
									{hoveredCounty?.name ?? "None"}
								</span>
							</div>
							<div class="flex items-center justify-between gap-4">
								<span class="text-muted-foreground">Mode</span>
								<span class="font-medium capitalize text-foreground">
									{mode}
								</span>
							</div>
						</div>

						{#if mode === "statistics"}
							<div class="space-y-2 border-t border-border pt-4">
								<p class="font-medium">Demo scale</p>
								<div
									class="h-2 rounded-full bg-gradient-to-r from-red-500 to-green-500"
								></div>
								<div
									class="flex justify-between text-xs text-muted-foreground"
								>
									<span>0</span>
									<span>100</span>
								</div>
							</div>
						{/if}
					</Card.Content>
				</Card.Root>
			</aside>
		</section>
	</div>
</main>
