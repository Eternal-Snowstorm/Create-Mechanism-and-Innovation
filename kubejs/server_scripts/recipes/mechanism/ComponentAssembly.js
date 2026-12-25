ServerEvents.recipes((event) => {
	let { thermal_extra } = event.getRecipes()

	/**
	 * 配方构建器
	 * @param {Object} mechanism
	 * @param {Internal.Ingredient[]|(Internal.InputFluid_|InputItem_)[]} ingredients
	 */
	function addMechanism(mechanism, ingredients) {
		/**
		 * 
		 * @param {ConcatArray<Internal.Ingredient>[]} part 
		 * @returns 
		 */
		function add(part) {
			return thermal_extra.component_assembly(
				mechanism.COM,
				ingredients.concat(part)
			)
		}

		return {
			basic: () => {
				return add(Mechanisms.PART.BASIC)
			},
			magic: () => {
				return add(Mechanisms.PART.MAGIC)
			},
			mecha: () => {
				return add(Mechanisms.PART.MECHA)
			},
			engin: () => {
				return add(Mechanisms.PART.ENGIN)
			},
			flux: () => {
				return add(Mechanisms.PART.FLUX)
			},
			general: () => {
				return add(Mechanisms.PART.GENERAL)
			},
			space: () => {
				return add(Mechanisms.PART.SPACE)
			},
			quantum: () => {
				return add(Mechanisms.PART.QUANTUM)
			},
			final: () => {
				return add(Mechanisms.PART.FINAL)
			}
		}
	}

	// 存储
	addMechanism(Mechanisms.WOODEN, [
		"#forge:rods/wooden",
		"#cmi:tree_barks",
		"#minecraft:logs",
		"#minecraft:planks"
	]).basic()

	// 热能
	addMechanism(Mechanisms.STONE, [
		"tconstruct:scorched_brick",
		"#forge:clay",
		"#forge:stone",
		"#forge:plates/stone"
	]).basic()

	// 流体
	addMechanism(Mechanisms.COPPER, [
		Fluid.of("minecraft:water", 1000),
		"#forge:glass",
		"thermal:cured_rubber",
		"#forge:plates/copper"
	]).mecha()

	// 磁力
	addMechanism(Mechanisms.IRON, [
		"#forge:nuggets/iron",
		"#vintageimprovements:springs/iron",
		"#forge:wires/iron",
		"#forge:plates/iron"
	]).basic()

	// 自然
	addMechanism(Mechanisms.NATURE, [
		"#minecraft:small_flowers",
		Fluid.of("minecraft:water", 1000),
		"#forge:seeds",
		"minecraft:dirt"
	]).magic()

	// 生铁
	addMechanism(Mechanisms.PIG_IRON, [
		Fluid.of("tconstruct:molten_pig_iron", 810),
		"#forge:rods/pig_iron",
		"#forge:plates/pig_iron"
	]).magic()

	// 秘药
	addMechanism(Mechanisms.POTION, [
		"minecraft:golden_apple",
		"minecraft:golden_carrot",
		"minecraft:glistering_melon_slice",
		"#forge:glass"
	]).magic()

	// 多彩
	addMechanism(Mechanisms.COLOR, [
		"#forge:dyes/red",
		"#forge:dyes/green",
		"#forge:dyes/blue",
		"#minecraft:planks"
	]).magic()

	// 附魔
	addMechanism(Mechanisms.ENCHANTED, [
		"create:experience_nugget",
		Fluid.of("create_enchantment_industry:experience", 50),
		"#forge:gems/lapis"
	]).magic()

	// 下界
	addMechanism(Mechanisms.NETHER, [
		"minecraft:magma_cream",
		Fluid.of("tconstruct:liquid_soul"),
		"#forge:nuggets/gold",
		"minecraft:nether_brick"
	]).magic()

	// 幽匿
	addMechanism(Mechanisms.SCULK, [
		"minecraft:echo_shard",
		"#forge:gems/charged_amethyst",
		"minecraft:sculk_catalyst"
	]).magic()

	// 末影
	addMechanism(Mechanisms.ENDER, [
		"#forge:ender_pearls",
		Fluid.of("thermal:ender", 250),
		"#forge:gems/sapphire",
		"cmi:ender_mechanism_basement"
	]).magic()

	// 动能
	addMechanism(Mechanisms.ANDESITE, [
		Fluid.of("cmi:molten_andesite_alloy", 90),
		"#create:incomplete_cogwheels",
		"#create:incomplete_large_cogwheels",
		"#forge:plates/andesite"
	]).mecha()

	// 铁路
	addMechanism(Mechanisms.RAILWAY, [
		Fluid.of("cmi:molten_industrial_iron", 90),
		"#create:incomplete_cogwheels",
		"#forge:plates/brass",
		"#forge:plates/dense_obsidian"
	]).mecha()

	// 线圈
	addMechanism(Mechanisms.COIL, [
		"cmi:motor_rotor",
		Fluid.of("immersiveengineering:redstone_acid"),
		"#forge:plates/electrum"
	]).engin()

	// 并行
	addMechanism(Mechanisms.GOLD, [
		"#forge:plates/gold",
		Mechanisms.GOLD.AUG,
		"#forge:nuggets/gold",
		"#forge:dusts/cinnabar",
		"#forge:plates/gold"
	]).flux()

	// 感光
	addMechanism(Mechanisms.PHOTO, [
		"#forge:prisms/polished_quartz",
		"cmi:resonant_tube",
		"#forge:prisms/pure_quartz",
		"#forge:dusts/amethyst",
		"#forge:gems/quartz"
	]).flux()

	// 热力
	addMechanism(Mechanisms.THERMAL, [
		"#forge:plates/invar",
		Mechanisms.THERMAL.AUG,
		"#forge:rods/nickel",
		"#forge:wires/copper"
	]).flux()

	// 强化
	addMechanism(Mechanisms.REINFORCED, [
		"#forge:plates/electrum",
		Mechanisms.REINFORCED.AUG,
		"#forge:rods/nickel",
		"#forge:wires/signalum"
	]).flux()

	// 线圈
	addMechanism(Mechanisms.COIL, [
		Fluid.of("immersiveengineering:redstone_acid", 200),
		"#forge:plates/iron",
		"cmi:motor_rotor",
		"#forge:plates/electrum"
	]).engin()

	// 钴质
	addMechanism(Mechanisms.COBALT, [
		Fluid.of("tconstruct:molten_cobalt", 90),
		"#forge:plates/cobalt",
		Mechanisms.COBALT.AUG,
		"#forge:dusts/gold"
	]).engin()

	// 精密
	addMechanism(Mechanisms.PRECISION, [
		"#forge:plates/brass",
		"create:electron_tube",
		"#create:incomplete_cogwheels",
		Fluid.of("tconstruct:molten_brass", 90)
	]).mecha()

	// 红石
	addMechanism(Mechanisms.REDSTONE, [
		"#forge:plates/lead",
		"2x #forge:dusts/redstone",
		"minecraft:redstone_torch"
	]).basic()

	// 智能
	addMechanism(Mechanisms.SMART, [
		Fluid.of("immersiveengineering:redstone_acid", 100),
		"#forge:plates/silver",
		Mechanisms.SMART.AUG,
		"ae2:fluix_crystal"
	]).engin()

	// 轻工
	addMechanism(Mechanisms.LIGHT, [
		Fluid.of("immersiveengineering:creosote", 100),
		"#forge:plates/industrial_iron",
		Mechanisms.LIGHT.AUG,
		"#forge:rods/constantan"
	]).engin()

	// 重工
	addMechanism(Mechanisms.HEAVY, [
		Fluid.of("thermal_extra:lubricant", 100),
		"#forge:plates/steel",
		Mechanisms.HEAVY.AUG,
		"#forge:rods/invar"
	]).engin()
})