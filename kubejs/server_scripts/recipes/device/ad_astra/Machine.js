ServerEvents.recipes((event) => {
	let { neoecoae } = event.getRecipes()

	// NASA工作台
	neoecoae.integrated_working_station()
		.itemOutput("ad_astra:nasa_workbench")
		.inputItems([
			Casing.STAINLESS_STEEL,
			"2x create:mechanical_arm",
			Mechanisms.AERO.COM,
			"#ae2:illuminated_panel",
			"4x #forge:plates/tungsten_steel",
			"4x #forge:plates/stainless_steel",
			"4x #forge:circuits/basic"
		])
		.energy(4000)
		.processingTicks(20 * 10)
		.id("ad_astra:nasa_workbench")

	// 自动NASA工作台
	neoecoae.integrated_working_station()
		.itemOutput("ad_astra_giselle_addon:automation_nasa_workbench")
		.inputItems([
			"ad_astra:nasa_workbench",
			Mechanisms.BASIC.COM,
			"4x #forge:plates/steel"
		])
		.energy(4000)
		.processingTicks(20 * 10)
		.id("ad_astra_giselle_addon:crafting/automation_nasa_workbench")
})