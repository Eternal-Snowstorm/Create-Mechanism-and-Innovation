ServerEvents.recipes(event => {
	/**
	 * 
	 * @param {string} name "mekanism:basic_smelting_factory"中的"smelting_factory"(工厂级起步)
	 * @param {Internal.Block_} lowestid 最低级的机器id(如"mekanism:energized_smelter", /kjs hand之后直接原封不动扔里面就行)
	 */
	function removeMekanismUpgrade(name, lowestid) {
		event.remove({
			output: [
				`mekanism:basic_${name}`,
				`mekmm:basic_${name}`,
				`mekanism:advanced_${name}`,
				`mekmm:advanced_${name}`,
				`mekanism:elite_${name}`,
				`mekmm:elite_${name}`,
				`mekanism:ultimate_${name}`,
				`mekmm:ultimate_${name}`
			]
		})
	}

	removeMekanismUpgrade("smelting_factory", "mekanism:energized_smelter")
	removeMekanismUpgrade("enriching_factory", "mekanism:enrichment_chamber")
	removeMekanismUpgrade("crushing_factory", "mekanism:crusher")
	removeMekanismUpgrade("compressing_factory", "mekanism:osmium_compressor")
	removeMekanismUpgrade("combining_factory", "mekanism:combiner")
	removeMekanismUpgrade("purifying_factory", "mekanism:purification_chamber")
	removeMekanismUpgrade("injecting_factory", "mekanism:chemical_injection_chamber")
	removeMekanismUpgrade("infusing_factory", "mekanism:metallurgic_infuser")
	removeMekanismUpgrade("sawing_factory", "mekanism:precision_sawmill")
	removeMekanismUpgrade("oxidizing_factory", "mekanism:chemical_oxidizer")
	removeMekanismUpgrade("dissolving_factory", "mekanism:chemical_dissolution_chamber")
	removeMekanismUpgrade("washing_factory", "mekanism:chemical_washer")
	removeMekanismUpgrade("crystallizing_factory", "mekanism:chemical_crystallizer")
	removeMekanismUpgrade("pressurised_reacting_factory", "mekanism:pressurized_reaction_chamber")
	removeMekanismUpgrade("centrifuging_factory", "mekanism:isotopic_centrifuge")
	removeMekanismUpgrade("liquifying_factory", "mekanism:nutritional_liquifier")
	removeMekanismUpgrade("pigment_extracting_factory", "mekanism:pigment_extractor")
	removeMekanismUpgrade("painting_factory", "mekanism:painting_machine")
	removeMekanismUpgrade("recycling_factory", "mekmm:recycler")
	removeMekanismUpgrade("planting_factory", "mekmm:planting_station")
	removeMekanismUpgrade("stamping_factory", "mekmm:cnc_stamper")
	removeMekanismUpgrade("lathing_factory", "mekmm:cnc_lathe")
	removeMekanismUpgrade("rolling_mill_factory", "mekmm:cnc_rolling_mill")
	removeMekanismUpgrade("replicating_factory", "mekmm:replicator")
})