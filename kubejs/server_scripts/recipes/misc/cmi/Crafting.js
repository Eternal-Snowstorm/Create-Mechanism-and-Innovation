ServerEvents.recipes((event) => {
	let { kubejs } = event.getRecipes()

	// 神秘的柚子
	kubejs.shaped("cmi:mystic_pomelo", [
		" A ",
		"ABA",
		" A "
	], {
		A: "minecraft:clock",
		B: "#cmi:torch"
	})
})