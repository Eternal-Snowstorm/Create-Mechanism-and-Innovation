ServerEvents.recipes((event) => {
	let { thermal } = event.getRecipes()

	thermal.pulverizer_catalyst("create:crushing_wheel")
		.primaryMod(2.42)
		.secondaryMod(2.37)
		.energyMod(1.21)
		.useChance(0.05)
		.minChance(0.31)
})