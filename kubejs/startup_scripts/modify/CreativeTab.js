(() => {
	StartupEvents.modifyCreativeTab("kubejs:tab", (event) => {
		// 半成品和流体桶必须放在CreativeTab内, 不然FTB任务的过滤器会无法识别它们(妈的什么狗屎特性)
		removeItemFromCreativeTab(event, [
			"#forge:chem_salts",
			"#create:mechanisms",
			"#create:incomplete_mechanisms",
			"#tconstruct:casts/multi_use/mechanism",
			"#tconstruct:casts/single_use/mechanism",
			"#tconstruct:casts/multi_use/nugget",
			`${Cmi.MODID}:bucket`,
			`${Cmi.MODID}:dummy_hive_hopper`,
			`#${Cmi.MODID}:io_debug_block`,
			`#${Cmi.MODID}:mechanism_parts`,
			`#${Cmi.MODID}:metals`,
			`#${Cmi.MODID}:ores`,
			`#${Cmi.MODID}:raw_metals`,
			`#${Cmi.MODID}:ore_nodes`,
			`#${Cmi.MODID}:dev_doll`,
			`#${Cmi.MODID}:block/machine_block`,
			// `#${Cmi.MODID}:incomplete_items`,
			`#${Cmi.MODID}:buckets`
		]).setDisplayName(Component.translatable(`itemGroup.${Cmi.MODID}.all`))
	})

	StartupEvents.modifyCreativeTab("create:base", (event) => {
		event.add([
			"create:chromatic_compound",
			"create:shadow_steel",
			"create:refined_radiance",
			"create:shadow_steel_casing",
			"create:refined_radiance_casing",
			"createsimpleschematic:simple_schematic",
			"createsimpleschematic:simple_packer"
		])
	})

	StartupEvents.modifyCreativeTab("thermal_extra:resources", (event) => {
		event.add([
			"thermal_extra:polyolefin_plate"
		])
	})

	StartupEvents.modifyCreativeTab("tconstruct:smeltery", (event) => {
		event.add([
			"cmi:mechanism_cast",
			"cmi:mechanism_sand_cast",
			"cmi:mechanism_red_sand_cast"
		])
	})

	StartupEvents.modifyCreativeTab("thermalconstruct:thermal_construct_tab", (event) => {
		event.add([
			"cmi:bronze_mechanism_cast",
			"cmi:bronze_nugget_cast"
		])
	})

	StartupEvents.modifyCreativeTab("functionalstorage:main", (event) => {
		event.setIcon("functionalstorage:cherry_1")
	})

	StartupEvents.modifyCreativeTab("minecraft:tools_and_utilities", (event) => {
		removeItemFromCreativeTab(event, [
			"@mekanism"
		]).add([
			"mbd2:mbd_gadgets"
		])
	})

	StartupEvents.modifyCreativeTab("minecraft:redstone_blocks", (event) => {
		removeItemFromCreativeTab(event, [
			"@mekanism",
			"@mekanismgenerators",
			"mbd2:mbd_gadgets"
		])
	})

	StartupEvents.modifyCreativeTab("minecraft:functional_blocks", (event) => {
		event.remove("@mekanism")
	})

	StartupEvents.modifyCreativeTab("minecraft:ingredients", (event) => {
		removeItemFromCreativeTab(event, [
			"@mekanism",
			"@thermal",
			"@cmi",
			"@immersiveengineering",
			"@create"
		])
	})


	StartupEvents.modifyCreativeTab("thermal:thermal.items", (event) => {
		removeItemFromCreativeTab(event, [
			"@cmi"
		]).addBefore("thermal:rf_coil", [
			"thermal:laser_diode"
		])
	})

	StartupEvents.modifyCreativeTab("thermal:thermal.devices", (event) => {
		event.addBefore("thermal:device_tree_extractor", [
			"thermal:device_hive_extractor"
		])
	})

	StartupEvents.modifyCreativeTab("cmi:mechanisms", (event) => {
		addIngredientToCreativeTab(event, Ingredient.of("#cmi:block/machine_block"))
		addIngredientToCreativeTab(event, Ingredient.of("#cmi:mechanism_parts"))
	})

	StartupEvents.modifyCreativeTab("cmi:ponder_io_block", (event) => {
		event.addAfter("cmi:gui_block", [
			"cmi:green_screen"
		])
	})

	StartupEvents.modifyCreativeTab("steam_letters:basic", (event) => {
		event.addAfter("steam_letters:bronze_whisk", [
			"cmi:steam_steel_upgrade",
			"cmi:steam_cast_iron_upgrade"
		])
	})

	/**
	 * @param {Internal.CreativeTabEvent_} event 
	 * @param {Internal.Ingredient_[] | Special.Ingredient[]} removeItems 
	 * @returns {Internal.CreativeTabEvent_}
	 */
	function removeItemFromCreativeTab(event, removeItems) {
		removeItems.forEach((item) => {
			event.remove(item)
		})

		return event
	}

	/**
	 * @param {Internal.CreativeTabEvent_} event
	 * @param {Internal.Ingredient | Special.Ingredient} ingredient
	 * @returns {Internal.CreativeTabEvent_}
	 */
	function addIngredientToCreativeTab(event, ingredient) {
		if (typeof ingredient === "string") {
			ingredient = Ingredient.of(ingredient)
		}

		if (!ingredient || !ingredient.checkInvalidation()) {
			console.warn("Invalid Ingredient!")
			return event
		}

		ingredient.getItemIds().forEach((item) => {
			event.add(item)
		})

		return event
	}
})()