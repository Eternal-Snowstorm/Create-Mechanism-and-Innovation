let $Tag =
	Java.loadClass("net.minecraft.nbt.Tag")

EntityEvents.spawned("create:package", (event) => {
	let { entity } = event
	let entityNbt = entity.saveWithoutId(NBT.compoundTag())

	// Box 标签
	getTag(entityNbt, "Box", "Compound", (boxTag) => {
		// id 标签
		getTag(boxTag, "id", "String", (packageId) => {
			// 判断是否为 create:rare_up_package
			if (packageId === "create:rare_up_package") {
				// 自定义名称
				entity.setCustomName(Component.translatable("entity.cmi.plant_bundle"))
			}
		})
	})

	/**
	 * @param {Internal.CompoundTag_} nbt 
	 * @param {string} name 
	 * @param {"Byte" | "Short" | "Int" | "Long" | "Float" | "Double" | "ByteArray" | "IntArray" | "LongArray" | "String" | "Boolean" | "Compound" | "List"} get
	 * @param {(tag: Internal.CompoundTag | boolean | number | string | number[] | Internal.ListTag) => void} operation 
	 * @param {number} [listType] 
	 * @return {boolean}
	 */
	function getTag(nbt, name, get, operation, listType) {
		if (nbt.contains(name)) {
			try {
				operation((get === "List")? (nbt.getList(name, listType || $Tag.TAG_COMPOUND)): (nbt[`get${get}`](name)))
				return true
			} catch (error) {
				console.warn("Operation error!")
				console.warn(error)
				return false
			}
		} else {
			console.warn(`No ${name} tag in a spawned package!`)
			return false
		}
	}
})