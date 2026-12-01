let $InteractionHand = Java.loadClass("net.minecraft.world.InteractionHand")
let $LootParams$Builder = Java.loadClass("net.minecraft.world.level.storage.loot.LootParams$Builder")
let $LootContextParams = Java.loadClass("net.minecraft.world.level.storage.loot.parameters.LootContextParams")
let $LootContextParamSets = Java.loadClass("net.minecraft.world.level.storage.loot.parameters.LootContextParamSets")
let $EntityType = Java.loadClass("net.minecraft.world.entity.EntityType")
let $ResourceLocation = Java.loadClass("net.minecraft.resources.ResourceLocation")
let $SoundEvent = Java.loadClass("net.minecraft.sounds.SoundEvent")
let $SoundSource = Java.loadClass("net.minecraft.sounds.SoundSource")

ItemEvents.rightClicked((event) => {
	// 主手右键随机构件时按对应战利品表抽取
	let { player, server, item, level, hand } = event
	let { x, y, z } = player

	let randomMechanisms = [
		"basic",
		"mechanical",
		"engineering",
		"flux",
		"magical",
		"quantum",
		"mekanism",
		"space",
		"random"
	]

	if (hand !== $InteractionHand.MAIN_HAND) {
		return
	}

	randomMechanisms.forEach((material) => {
		if (player.mainHandItem.id !== `cmi:${material}_random_mechanism`) {
			return
		}

		let lootTable = Cmi.loadResource(`gameplay/random_mechanisms/${material}`)
		let table = server.getLootData().getLootTable(lootTable)
		let params = new $LootParams$Builder(level)
			.withParameter($LootContextParams.ORIGIN, player.position())
			.withParameter($LootContextParams.THIS_ENTITY, player)
			.create($LootContextParamSets.CHEST)
		let drops = table.getRandomItems(params)

		for (let stack of drops) {
			let entity = level.createEntity($EntityType.ITEM)
			entity.setItem(stack)
			entity.setPos(x, y, z)
			entity.spawn()
		}

		player.swing()

		let sound = $SoundEvent.createVariableRangeEvent($ResourceLocation.tryParse("create:crafter_craft"))
		player.playNotifySound(sound, $SoundSource.VOICE, 2, 1)

		let r = Math.random()
		let g = Math.random()
		let b = Math.random()

		server.runCommandSilent(
			`particle minecraft:dust ${r} ${g} ${b} 1 ${x} ${y + 1.5} ${z} 0.5 0.5 0.5 0.1 30`
		)

		if (!player.isCreative()) {
			item.shrink(1)
		}
	})
})