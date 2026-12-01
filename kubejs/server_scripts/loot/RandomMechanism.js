ServerEvents.genericLootTables((event) => {
	/**
	 * 
	 * @param {string} material 
	 * @param {Internal.ItemStack} items 
	 */
	function addRandomMechanismLoot(material, items) {
		event.addGeneric(`${Cmi.MODID}:gameplay/random_mechanisms/${material}`, (builder) => {
			builder.addPool((pool) => {
				items.forEach((item) => {
					pool.addItem(item)
				})
				pool.setUniformRolls(2, 8)
			})
		})
	}

	let randomMechanismGroup = [
		["basic", [
			"4x cmi:stone_plate",
			"8x minecraft:oak_planks",
			"8x minecraft:stick",
			"4x minecraft:stripped_oak_log",
			"8x minecraft:oak_log",
			"8x minecraft:clay_ball",
			"8x minecraft:stone",
			"4x tconstruct:seared_brick",
			"8x minecraft:redstone",
			"4x minecraft:redstone_torch",
			"4x create_rns:redstone_small_dust",
			"8x minecraft:iron_nugget",
			"4x createaddition:iron_wire",
			"4x vintageimprovements:iron_spring",
			"4x cmi:andesite_dust",
			"2x cmi:dreamcore_crystal"
		]],
		["mechanical", [
			"8x minecraft:andesite",
			"4x create:cogwheel",
			"4x create:large_cogwheel",
			"4x create:shaft",
			"4x thermal:cured_rubber",
			"8x minecraft:glass",
			"4x cmi:bronze_plate",
			"4x create:brass_sheet",
			"4x create:copper_sheet",
			"4x create:electron_tube",
			"4x cmi:steel_plate",
			"4x cmi:glass_rod",
			"8x cmi:andesite_alloy_nugget",
			"2x cmi:dreamcore_crystal"
		]],
		["engineering", [
			"2x cmi:motor_rotor",
			"4x cmi:steel_plate",
			"4x cmi:chromeplated_steel_gear",
			"4x immersiveengineering:ingot_cobalt",
			"2x cmi:glowstone_lumen_tube",
			"4x ae2:fluix_crystal",
			"4x thermal:redstone_servo",
			"4x cmi:silicon_rubber_plate",
			"4x cmi:optical_fiber",
			"4x create:electron_tube",
			"4x cmi:steel_gear",
			"2x cmi:dreamcore_crystal"
		]],
		["flux", [
			"2x thermal:rf_coil",
			"4x thermal:redstone_servo",
			"8x minecraft:gold_nugget",
			"4x thermal:cinnabar",
			"2x cmi:resonant_tube",
			"8x minecraft:quartz",
			"4x vintageimprovements:invar_sheet",
			"4x vintageimprovements:signalum_sheet",
			"4x thermal:electrum_plate",
			"4x vintageimprovements:constantan_sheet",
			"2x cmi:dreamcore_crystal"
		]],
		["magical", [
			"8x minecraft:lapis_lazuli",
			"8x minecraft:amethyst_shard",
			"4x cmi:charged_amethyst",
			"2x minecraft:golden_apple",
			"4x minecraft:golden_carrot",
			"4x minecraft:glistering_melon_slice",
			"4x minecraft:magma_cream",
			"4x minecraft:echo_shard",
			"4x minecraft:ender_pearl",
			"8x create:experience_nugget",
			"4x minecraft:grass_block",
			"4x minecraft:red_dye",
			"4x minecraft:green_dye",
			"4x minecraft:blue_dye",
			"2x cmi:dreamcore_crystal"
		]],
		["quantum", [
			"1x extendedae_plus:oblivion_singularity",
			"2x cmi:entro_alloy",
			"4x cmi:titanium_alloy_plate",
			"4x cmi:composite_tungsten_steel_plate",
			"4x cmi:black_tungsten_alloy_plate",
			"2x alexscaves:fissile_core",
			"2x mekanism:pellet_plutonium",
			"2x mekanism:pellet_polonium",
			"2x cmi:titanium_alloy_coil",
			"2x cmi:nuke_cooler",
			"2x cmi:dreamcore_crystal"
		]],
		["mekanism", [
			"4x cmi:stainless_steel_plate",
			"4x cmi:enriched_alloy",
			"4x cmi:basic_electronic_components",
			"4x cmi:advanced_electronic_components",
			"4x cmi:elite_electronic_components",
			"4x cmi:ultimate_electronic_components",
			"8x cmi:optical_fiber",
			"4x cmi:silicon_rubber_plate",
			"4x cmi:chromeplated_steel_gear",
			"4x cmi:graphene",
			"4x cmi:silicon_carbide_plate",
			"2x mekanism:alloy_infused",
			"2x mekanism:alloy_reinforced",
			"2x mekanism:alloy_atomic",
			"2x cmi:dreamcore_crystal"
		]],
		["space", [
			"4x cmi:titanium_plate",
			"4x cmi:aluminum_alloy_plate",
			"2x cmi:carbon_nanotube",
			"2x ad_astra:etrionic_capacitor",
			"2x ad_astra:oxygen_gear",
			"2x cmi:nuke_cooler",
			"1x ae2:singularity",
			"8x ae2:sky_dust",
			"4x cmi:optical_fiber",
			"4x cmi:graphene",
			"2x cmi:dreamcore_crystal"
		]],
		["random", [
			"4x cmi:innovation_crystal_wafer",
			"4x cmi:mechanium_ingot",
			"2x cmi:mechanium_casing",
			"4x cmi:dreamcore_wire",
			"2x cmi:cmi_icon",
			"1x cmi:dtma_dreamcore_energy_core",
			"2x cmi:dreamcore_coil",
			"1x fluxnetworks:gargantuan_flux_storage",
			"4x cmi:dreamcore_crystal"
		]]
	]

	randomMechanismGroup.forEach(([material, items]) => {
		addRandomMechanismLoot(material, items)
	})
})