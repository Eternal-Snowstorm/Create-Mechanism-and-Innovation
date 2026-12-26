ServerEvents.recipes((event) => {
	let { thermal, cmi } = event.getRecipes()

	// 末影合金
	thermal.smelter("thermal:enderium_ingot", [
		"#forge:dusts/diamond",
		["#forge:dusts/siltsteel", "#forge:ingots/siltsteel"],
		["#forge:dusts/ender_pearl", "minecraft:ender_pearl"]
	])

	// 琥珀金
	thermal.smelter("2x thermal:electrum_ingot", [
		["#forge:dusts/gold", "#forge:ingots/gold"],
		["#forge:dusts/silver", "#forge:ingots/silver"],
	])

	// 康铜
	thermal.smelter("2x thermal:constantan_ingot", [
		["#forge:dusts/copper", "#forge:ingots/copper"],
		["#forge:dusts/nickel", "#forge:ingots/nickel"],
	])

	// 青铜
	thermal.smelter("4x thermal:bronze_ingot", [
		"3x #forge:ingots/copper",
		"#forge:ingots/tin",
	])

	// 黄铜
	thermal.smelter("4x create:brass_ingot", [
		"3x #forge:ingots/copper",
		"#forge:ingots/zinc",
	]).id("thermal:compat/create/smelter_create_alloy_brass")

	// 龙钢
	thermal.smelter("2x thermal_extra:dragonsteel_ingot", [
		["thermal_extra:ancient_dust"],
		["minecraft:netherite_scrap"],
		["#forge:dusts/ender_pearl", "minecraft:ender_pearl"],
	])

	// 深渊
	thermal.smelter("2x thermal_extra:abyssal_ingot", [
		["#forge:dusts/diamond"],
		["minecraft:netherite_scrap"],
		["minecraft:echo_shard"],
	])

	// 殷钢
	thermal.smelter("3x thermal:invar_ingot", [
		"2x #forge:ingots/iron",
		"#forge:ingots/nickel",
	])

	// 信素
	thermal.smelter("4x thermal:signalum_ingot", [
		"3x #forge:ingots/copper",
		"#forge:ingots/lead",
		"4x minecraft:redstone",
	])

	// 流明
	thermal.smelter("4x thermal:lumium_ingot", [
		"3x #forge:ingots/tin",
		"#forge:ingots/gold",
		"2x minecraft:glowstone_dust",
	])

	// 余烬粘液
	thermal.smelter("tconstruct:cinderslime_ingot", [
		["tconstruct:ichor_slime_ball"],
		["#forge:dusts/gold", "#forge:ingots/gold"],
		["tconstruct:scorched_brick"],
	])

	// 福鲁伊克斯珍珠
	thermal.smelter("ae2:fluix_pearl", [
		"minecraft:ender_pearl",
		"#forge:dusts/fluix",
		"#forge:gems/fluix"
	]).id("ae2:misc/fluixpearl")

	// 石英玻璃
	thermal.smelter("4x ae2:quartz_glass", [
		"4x #cmi:quartz_glass_material",
		"4x #forge:glass"
	]).energy(5000).id("ae2:decorative/quartz_glass")

	// 耐火砖泥
	thermal.smelter("8x cmi:refractory_grout", [
		"4x immersiveengineering:dust_hop_graphite",
		"4x minecraft:gravel",
		"cmi:kaolinite"
	]).energy(50000).id("immersiveindustry:crafting/refractory_kiln_brick")

	// 沉积催化合金
	thermal.smelter("2x cmi:polymerization_catalytic_alloy", [
		["#forge:ingots/chromium", "#forge:dusts/chromium"],
		["#forge:ingots/vanadium", "#forge:dusts/vanadium"]
	])

	// 沉积催化合金
	thermal.smelter("64x cmi:deposition_catalytic_alloy", [
		["#forge:ingots/iron", "#forge:dusts/iron"],
		["#forge:ingots/nickel", "#forge:dusts/nickel"],
		["#forge:ingots/cobalt", "#forge:dusts/cobalt"]
	])

	// 粗钛混合物
	thermal.smelter("cmi:raw_titanium_mixture", [
		"#mekanism:dirty_dusts/titanium",
		"#forge:dusts/aluminum"
	])

	// 钛粉 & 粉碎铝
	thermal.smelter([
		"cmi:titanium_dust",
		"create:crushed_raw_aluminum"
	], [
		"cmi:raw_titanium_mixture"
	])

	// 钛合金
	thermal.smelter("cmi:titanium_alloy_ingot", [
		["#forge:dusts/titanium", "#forge:ingots/titanium"],
		["#forge:dusts/chromium", "#forge:ingots/chromium"]
	])

	// 钢
	cmi.electronic_blast_furnace()
		.outputItems("cmi:steel_ingot")
		.inputItems([
			"#forge:dusts/cast_iron",
			"#forge:dusts/lime"
		])
		.duration(20 * 3)
		.perTick((recipe) => {
			recipe.inputFE(10000 / (20 * 3))
		})

	// 生铁
	thermal.smelter("2x tconstruct:pig_iron_ingot", [
		["#forge:dusts/iron", "#forge:ingots/iron"],
		"thermal_extra:raw_meat_ingot"
	])

	thermal.smelter("2x tconstruct:pig_iron_ingot", [
		["#forge:dusts/iron", "#forge:ingots/iron"],
		"#forge:clay",
		"2x cmi:blood_slime_ball"
	]).id("thermal:compat/tconstruct/smelter_alloy_tconstruct_pigiron_ingot")
})