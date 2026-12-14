JEIEvents.hideItems((event) => {
	/**
	 * 设置命名空间优先级
	 * 越往前的命名空间优先级越高
	 */
	let namespacePriority = [
		"cmi",
		"vintageimprovements",
		"thermal",
		"thermalconstruct",
		"thermalendergy",
		"thermal_extra",
		"create",
		"createdeco",
		"ae2",
		"ad_astra",
		"createaddition",
		"immersiveengineering",
		"mekanism",
		"alexscaves",
		"tconstruct",
		"minecraft"
	]

	let materialTypes = [
		"ingot",
		"plate",
		"nugget",
		"storage_block",
		"gear",
		"dust",
		"rod",
		"wire"
	]
	let metals = []

	CmiMetal.getAll().forEach((metal) => {
		metals.push(metal)
	})
	let registeredItems = collectRegisteredMetalItems()

	materialTypes.forEach((type) => {
		metals.forEach((metal) => {
			let material = String(metal.getId())
			let tag = `#forge:${type}s/${material}`
			let result = findLowPriorityItems(registeredItems, type, material)
			if (result == null) {
				console.warn(`JEI hiding failed for #forge:${type}s/${material}`)
			} else {
				console.debug(`JEI hidden for #forge:${type}s/${material}`)
			}
			event.hide(result)
		})
	})

	metals.forEach((metal) => {
		let material = String(metal.getId())
		let tag = `#forge:raw_materials/${material}`
		let result = findLowPriorityItems(registeredItems, "raw_material", material)

		event.hide(result)
	})

	metals.forEach((metal) => {
		let material = String(metal.getId())
		let tag = `#forge:storage_blocks/raw_${material}`
		let result = findLowPriorityItems(
			registeredItems,
			"raw_storage_block",
			material
		)

		event.hide(result)
	})

	/**
	 * Forge 的物品注册表在首次服务器资源重载前已经可用
	 * 这里只收集参与金属优先级选择的命名空间, 避免扫描后续逻辑无关的物品
	 */
	function collectRegisteredMetalItems() {
		let allowedNamespaces = new Set(namespacePriority)
		let itemsByNamespace = {}

		namespacePriority.forEach((namespace) => {
			itemsByNamespace[namespace] = new Set()
		})

		ForgeRegistries.ITEMS.getKeys()
			.toArray()
			.forEach((key) => {
				let namespace = String(key.getNamespace())

				if (allowedNamespaces.has(namespace)) {
					itemsByNamespace[namespace].add(String(key.getPath()))
				}
			})

		return itemsByNamespace
	}

	/**
	 * 
	 * @param {Set<string>} itemsByNamespace 
	 * @param {string} type 
	 * @param {string} material 
	 * @returns 
	 */
	function findLowPriorityItems(itemsByNamespace, type, material) {
		let candidatePaths = getCandidatePaths(type, material)
		let lowPriorityItems = []

		for (let namespace of namespacePriority) {
			let registeredPaths = itemsByNamespace[namespace]

			if (registeredPaths === null) {
				continue
			}

			for (let path of candidatePaths) {
				if (!registeredPaths.has(path)) {
					lowPriorityItems.push(`${namespace}:${path}`)
				}
			}
		}

		return lowPriorityItems
	}

	/**
	 * 
	 * @param {string} type 
	 * @param {string} material 
	 * @returns 
	 */
	function getCandidatePaths(type, material) {
		switch (type) {
			case "ingot":
				return [
					`${material}_ingot`,
					`ingot_${material}`,
					material
				]
			case "plate":
				return [
					`${material}_plate`,
					`plate_${material}`,
					`${material}_sheet`,
					`sheet_${material}`
				]
			case "storage_block":
				return [
					`${material}_block`,
					`block_${material}`,
					`block_of_${material}`,
					`storage_${material}`
				]
			case "raw_material":
				return [
					`raw_${material}`,
					`${material}_raw`
				]
			case "raw_storage_block":
				return [
					`raw_${material}_block`,
					`${material}_raw_block`,
					`raw_block_${material}`,
					`block_raw_${material}`,
					`block_of_raw_${material}`
				]
			default:
				return [
					`${material}_${type}`,
					`${type}_${material}`
				]
		}
	}
})