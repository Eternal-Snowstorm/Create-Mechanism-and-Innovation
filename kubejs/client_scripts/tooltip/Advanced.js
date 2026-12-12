let $FontHelper$Palette =
	Java.loadClass("net.createmod.catnip.lang.FontHelper$Palette")

let $Tag =
	Java.loadClass("net.minecraft.nbt.Tag")

ItemEvents.tooltip((event) => {
	// 制作组fumo
	addAdvancedTooltip("cmi:re_construction")
	addAdvancedTooltip("cmi:dkrkoo_weihe")
	addAdvancedTooltip("cmi:dropper_qwq")
	addAdvancedTooltip("cmi:117458866249")
	addAdvancedTooltip("cmi:random_mechanism")
	addAdvancedTooltip("cmi:eternalsnowstorm")
	addAdvancedTooltip("cmi:qi_month")
	addAdvancedTooltip("cmi:ein_nameuwu")
	addAdvancedTooltip("cmi:huanchenxiaohuli")
	addAdvancedTooltip("cmi:belalus")
	addAdvancedTooltip("cmi:fiber_optics")
	addAdvancedTooltip("cmi:ye_anqing")
	addAdvancedTooltip("cmi:sakura_star_cn")
	addAdvancedTooltip("cmi:qicaijie")
	addAdvancedTooltip("cmi:flash_yi")
	addAdvancedTooltip("cmi:keyxeldesu")
	addAdvancedTooltip("cmi:sergei")
	addAdvancedTooltip("cmi:lirx_owo")
	addAdvancedTooltip("cmi:delta")

	// 繁星核心
	addAdvancedTooltip("cmi:astral_core")

	// 冲击桩
	addAdvancedTooltip("cmi:impact_pile")

	/**
	 * 
	 * @param {Internal.Ingredient_} ingredient 
	 */
	function addAdvancedTooltip(ingredient) {
		event.addAdvanced(ingredient, (item, advanced, tooltip) => {
			let itemTooltipTranslateKey = `tooltip.${ingredient}`.replace(":", ".")
			tooltip.add(Component.translatable(itemTooltipTranslateKey))
		})
	}

	// 末影构件
	event.addAdvanced("cmi:ender_mechanism", (item, advanced, tooltip) => {
		if (item.hasNBT()) {
			let nbt = item.getNbt()

			let {x, y, z} = nbt

			let dimId = nbt.dim

			if (dimId) {
				// 转成翻译键
				let dimKey = "dimension." + dimId.replace(":", ".")
				let dim = Component.translatable(dimKey)
				let tranKey = Component.translatable(
					"tooltip.cmi.stored_location",
					dim,
					x,
					y,
					z
				).red()

				tooltip.add(tranKey)
			}
		}
	})

	event.addAdvanced("moreburners:electric_burner", (item, advanced, tooltip) => {
		tooltip.add(Component.translatable("tooltip.moreburners.electric_burner.1"))
		tooltip.add(Component.translatable("tooltip.moreburners.electric_burner.2"))
	})

	event.addAdvanced("cmi:reinforced_coke_oven", (item, advanced, tooltip) => {
		CmiLang.isShiftDown(tooltip)

		if (event.isShift()) {
			tooltip.add(Component.empty())

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.reinforced_coke_oven.1").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				0
			))

			tooltip.add(Component.empty())

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.reinforced_coke_oven.2").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				0
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.reinforced_coke_oven.3").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.reinforced_coke_oven.4").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.reinforced_coke_oven.5").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.add(Component.empty())
		}
	})

	event.addAdvanced("cmi:electronic_blast_furnace", (item, advanced, tooltip) => {
		CmiLang.isShiftDown(tooltip)

		if (event.isShift()) {
			tooltip.add(Component.empty())

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.-1").getString(),
				$FontHelper$Palette.STANDARD_CREATE
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.0").getString(),
				$FontHelper$Palette.STANDARD_CREATE
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.type.0").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.type.1").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.type.2").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.add(Component.empty())

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.1").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				0
			))

			tooltip.add(Component.empty())

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.2").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				0
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.3").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.4").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.addAll(TooltipHelper.cutStringTextComponent(
				Component.translatable("tooltip.electronic_blast_furnace.5").getString(),
				$FontHelper$Palette.STANDARD_CREATE.primary(),
				$FontHelper$Palette.STANDARD_CREATE.highlight(),
				1
			))

			tooltip.add(Component.empty())
		}
	})

	event.addAdvanced("create:rare_up_package", (item, advanced, tooltip) => {
		if (item.hasNBT()) {
			tooltip.add(Component.empty())

			/**
			 * {Items:{Items:[{Count:1b,Slot:0,id:"minecraft:stone"}],Size:9}}
			 */
			let nbt = item.getNbt()

			// 拿 Items 项
			getTag(nbt, "Items", "Compound", (
				/**
				 * {Items:[{Count:1b,Slot:0,id:"minecraft:stone"}],Size:9}
				 */
				itemsDefinieTag
			) => {
				getTag(itemsDefinieTag, "Items", "List", (
					/**
					 * [{Count:1b,Slot:0,id:"minecraft:stone"}]
					 * @type {Internal.ListTag}
					 */
					itemsList
				) => { 
					itemsList.forEach((
						/**
						 * {Count:1b,Slot:0,id:"minecraft:stone"}
						 * @type {Internal.CompoundTag}
						 */
						itemTag
					) => {
						getTag(itemTag, "id", "String", (
							/**
							 * "minecraft:stone"
							 * @type {string}
							 */
							itemId
						) => {
							getTag(itemTag, "Count", "Byte", (
								/**
								 * 1
								 * @type {number}
								 */
								itemCount
							) => {
								tooltip.add(
									Component.literal(`{${itemId}, 1}`)
										.append(Item.of(itemId, itemCount).getDisplayName())
										.append(Component.literal(` x${itemCount}`))
										.green()
								)
							})
						})
					})
				}, $Tag.TAG_COMPOUND)
			})

			tooltip.add(Component.empty())
		}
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