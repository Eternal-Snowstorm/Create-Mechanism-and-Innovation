ServerEvents.recipes((event) => {
	let { thermal, mekanism } = event.getRecipes()

	// 半熔融锇
	event.custom({
		"type": "immersiveindustry:car_kiln",
		"inputs": [
			{
				"base_ingredient": {
					"tag": "forge:ingots/osmium"
				},
				"count": 1
			}
		],
		"results": [
			{
				"item": "cmi:pure_semi_molten_osmium",
				"count": 1
			}
		],
		"time": 100,
		"tickEnergy": 10
	})

	// 富集锇结晶
	thermal.crystallizer("cmi:enriched_osmium_crystal", [
		"cmi:pure_semi_molten_osmium",
		Fluid.of("minecraft:water", 1000)
	])

	// 灌注锇
	mekanism.infusion_conversion(
		"cmi:infuse_osmium",
		"cmi:infuse_osmium"
	)
})
