ServerEvents.recipes(event => {
	let { cmi } = event.getRecipes()

	cmi.space_elevator_base()
		.ingredients([
			"64x cmi:carbon_nanotube",
			"32x #forge:plates/industrial_iron",
			"32x #forge:plates/aluminum",
			"32x #forge:plates/polyolefin",
			`8x ${Mechanisms.ASTRO.COM.getId()}`,
			`16x ${Casing.STAINLESS_STEEL}`
		])
		.id("cmi:space_elevator_base/default")

	cmi.space_elevator_construction()
		.ingredients([
			`4x ${Mechanisms.ASTRO.COM.getId()}`,
			"16x cmi:tier_1_rocket_body",
			"16x ad_astra:steel_engine",
			"4x #create:seats",
			"32x #forge:plates/polyolefin",
			"4x ad_astra:etrionic_capacitor",
			"16x mekanism:dynamic_tank",
			"16x create:item_vault"
		])
		.fluidIngredients([
			Fluid.of("cmi:structural_plastic", 16000)
		])
		.id("cmi:space_elevator_construction/default")
})