let $AEColor =
	Java.loadClass("appeng.api.util.AEColor")
let $IColorableBlockEntity =
	Java.loadClass("appeng.api.implementations.blockentities.IColorableBlockEntity")
let $BlockRecolorer =
	Java.loadClass("appeng.items.tools.powered.BlockRecolorer")

// AE2 可用颜色	
const VALID_COLORS = $AEColor.VALID_COLORS	

// 染色查询表
const COLOR_BLOCKS = {
	black: {

	},
	blue: {

	},
	brown: {
		mushroom: "minecraft:brown_mushroom_block"
	},
	cyan: {

	},
	gray: {

	},
	green: {

	},
	light_blue: {

	},
	light_gray: {

	},
	lime: {

	},
	magenta: {

	},
	orange: {

	},
	pink: {

	},
	purple: {

	},
	red: {
		mushroom: "minecraft:red_mushroom_block"
	},
	white: {

	},
	yellow: {

	}
}

// 气鸣铁道批量加查询表
const RAILWAYS_LOCOMETAL_TYPES = [
	"brass_wrapped_locometal_boiler",
	"flat_slashed_locometal",
	"locometal_pillar",
	"riveted_locometal",
	"locometal_boiler",
	"slashed_locometal",
	"flat_riveted_locometal",
	"iron_wrapped_locometal",
	"round_pane_locometal_window",
	"locometal_end_ladder",
	"copper_wrapped_locometal_smokebox",
	"locometal_flywheel",
	"hazard_stripes_diagonal_on_black",
	"hazard_stripes_chevron_on_black",
	"brass_wrapped_locometal",
	"iron_wrapped_locometal_smokebox",
	"iron_wrapped_locometal_boiler",
	"locometal_smokebox",
	"locometal_rung_ladder",
	"copper_wrapped_locometal_boiler",
	"hazard_stripes_chevron_on_white",
	"wrapped_locometal_smokebox",
	"single_pane_locometal_window",
	"copper_wrapped_locometal",
	"two_pane_locometal_window",
	"four_pane_locometal_window",
	"locometal_trapdoor",
	"plated_locometal",
	"hazard_stripes_diagonal_on_white",
	"locometal_vent"
]

CmiGlobal.DYE_COLOR_GROUP.forEach((color) => {
	RAILWAYS_LOCOMETAL_TYPES.forEach((blockType) => {
		COLOR_BLOCKS[color][blockType] = `railways:${color}_${blockType}`
	})
})

// 事件本体
BlockEvents.rightClicked((event) => {
	let { level, item, hand, block, facing, player } = event

	// 从 AE2 的 16 种有效颜色中随机选一种
	let color = VALID_COLORS.get(Math.floor(Math.random() * VALID_COLORS.size()))

	// 构件id
	const MECHAN = Mechanisms.COLOR.COM.getId()

	// 判断物品
	if (item.getId() !== MECHAN || hand !== InteractionHand.MAIN_HAND) {
		return
	}

	// AE2 原生实体方块染色区域
	{
		// 方块实体
		let blockEntity = block.getEntity()

		// 判断是否是可染色的方块实体
		if (blockEntity instanceof $IColorableBlockEntity) {
			// 染色
			blockEntity.recolourBlock(facing, color, player)

			// 结束事件
			event.cancel()
			return
		}
	}

	// AE2 原生普通方块染色区域
	{
		// 未染色前的方块
		let uncolouredBlock = Block.getBlock(block.getId())

		// 染色后的方块
		let colouredBlock = $BlockRecolorer.recolor(uncolouredBlock, color)

		// 更新方块
		if (colouredBlock !== uncolouredBlock) {
			// Block States
			let oldState = block.getBlockState()
			let newState = colouredBlock.defaultBlockState()

			// 给旧state的值应用到新state上
			oldState.getValues().keySet().forEach((key) => {
				newState = newState.setValue(key, oldState.getValue(key))
			})

			// 更新方块
			level.setBlockAndUpdate(block.getPos(), newState)

			// 结束事件
			event.cancel()
			return
		}
	}

	// 自定义普通方块染色区域
	{
		// 原方块id
		let originalBlockId = block.getId()

		// 染色后的方块id
		let recolouredBlockId = originalBlockId

		// 找到方块类型及其id
		let blockType
		for (let mappedColor in COLOR_BLOCKS) {
			// 匹配类型
			for (let mappedBlockType in COLOR_BLOCKS[mappedColor]) {
				// 匹配成功跳出类型循环
				if (COLOR_BLOCKS[mappedColor][mappedBlockType] === originalBlockId) {
					blockType = mappedBlockType
					break
				}
			}

			// 匹配 id
			if (blockType) {
				/**
				 * 临时id, 可能为undefined
				 * @type {Special.Item | undefined}
				 */
				let _recolouredBlockId = COLOR_BLOCKS[String(color.registryPrefix)][blockType]

				// 确认染色后的方块id
				recolouredBlockId = _recolouredBlockId?
					_recolouredBlockId: originalBlockId

				// 完成匹配
				break
			}
		}

		// 如果没有对应的类型就结束
		if (!blockType) {
			return
		}

		// 如果替换前后id相同就结束
		if (recolouredBlockId === originalBlockId) {
			return
		}

		// 替换目标方块
		let targetBlock = Block.getBlock(recolouredBlockId)

		// 替换目标方块不存在或不匹配就结束
		if (!targetBlock || targetBlock.getId() !== recolouredBlockId) {
			return
		} 

		// Block States
		let oldState = block.getBlockState()
		let newState = targetBlock.defaultBlockState()

		// 给旧state的值应用到新state上
		oldState.getValues().keySet().forEach((key) => {
			if (newState.hasProperty(key)) {
				newState = newState.setValue(key, oldState.getValue(key))
			}
		})

		// 更新方块
		level.setBlockAndUpdate(block.getPos(), newState)

		// 结束事件
		event.cancel()
		return
	}
})