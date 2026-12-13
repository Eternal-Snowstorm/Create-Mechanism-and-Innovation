ServerEvents.recipes((event) => {
	let { create, thermal } = event.getRecipes()

	// // 并行升级 +1
	// create.mechanical_crafting("cmi:2_parallel_upgrade", [
	// 	" A ",
	// 	"BCB",
	// 	" D "
	// ], {
	// 	A: "#forge:gears/gold",
	// 	B: ["#forge:ingots/silver", "#forge:plates/silver"],
	// 	C: "thermal:rf_coil",
	// 	D: Mechanisms.COBALT.COM
	// })

	// 树脂
	thermal.crucible(Fluid.of("thermal:resin", 50), [
		"#cmi:tree_barks"
	])
})