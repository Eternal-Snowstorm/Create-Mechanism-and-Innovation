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

	// 多方块建造工具
	kubejs.shapeless("mbd2:mbd_gadgets", [
		"2x create:empty_schematic",
		"2x minecraft:paper"
	]).id("mbd2:mbd_gadgets")
})