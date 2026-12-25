ServerEvents.recipes((event) => {
	let { kubejs, thermal_extra } = event.getRecipes()

	// 镶框压缩抽屉配对关系
	const FRAMED_COMPACTING_PAIRS = [
		["simple_compacting_drawer", "framed_simple_compacting_drawer"],
		["compacting_drawer", "compacting_framed_drawer"]
	]

	// 物品抽屉
	Drawers.WOODS.forEach((drawer) => {
		Drawers.TYPES.forEach((type) => {
			// 拼接物品 id
			let drawerId = `${drawer.id}_${type}`

			// 执行配方
			kubejs.shaped(drawerId, Drawers.PATTERNS[type], {
				W: `#minecraft:planks/${drawer.wood}`,
				P: "#forge:plates/andesite",
				M: Mechanisms.WOODEN.COM
			}).id(drawerId)
		})
	})

	// 流体抽屉
	Drawers.TYPES.forEach((type) => {
		let drawerId = `functionalstorage:fluid_${type}`

		kubejs.shaped(drawerId, Drawers.PATTERNS[type], {
			W: "#forge:plates/iron",
			P: "#forge:plates/industrial_iron",
			M: Mechanisms.COPPER.COM
		}).id(drawerId)
	})

	// 镶框抽屉
	Drawers.TYPES.forEach((type) => {
		let drawerId = `functionalstorage:framed_${type}`

		kubejs.shapeless(drawerId, [
			`#functionalstorage:drawers/${type}`,
			"#copycats:copycat_block"
		]).id(drawerId)
	})

	// 简易压缩抽屉
	kubejs.shaped("functionalstorage:simple_compacting_drawer", [
		"ABA",
		" C ",
		"ABA"
	], {
		A: "#forge:plates/stone",
		B: "tconstruct:pattern",
		C: Mechanisms.WOODEN.COM
	}).id("functionalstorage:simple_compacting_drawer")

	// 压缩抽屉
	kubejs.shaped("functionalstorage:compacting_drawer", [
		"ABA",
		"CDC",
		"ABA"
	], {
		A: "#forge:plates/stone",
		B: "tconstruct:pattern",
		C: Mechanisms.WOODEN.COM,
		D: Mechanisms.IRON.COM
	}).id("functionalstorage:compacting_drawer")

	// 镶框压缩抽屉
	FRAMED_COMPACTING_PAIRS.forEach(([base, framed]) => {
		let baseId = `functionalstorage:${base}`
		let framedId = `functionalstorage:${framed}`

		kubejs.shapeless(framedId, [
			baseId,
			"#copycats:copycat_block"
		]).id(framedId)
	})

	// 末影抽屉
	thermal_extra.component_assembly("functionalstorage:ender_drawer", [
		Fluid.of("tconstruct:molten_obsidian", 1000),
		"4x #forge:plates/enderium",
		"#functionalstorage:drawer/wood",
		Mechanisms.ENDER.COM,
		"2x ae2:quantum_entangled_singularity"
	]).id("functionalstorage:ender_drawer")
})
