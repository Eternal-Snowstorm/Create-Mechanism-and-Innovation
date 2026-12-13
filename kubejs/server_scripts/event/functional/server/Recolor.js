let $AEColor =
	Java.loadClass("appeng.api.util.AEColor")
let $IColorableBlockEntity =
	Java.loadClass("appeng.api.implementations.blockentities.IColorableBlockEntity")
let $BlockRecolorer =
	Java.loadClass("appeng.items.tools.powered.BlockRecolorer")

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

const RAILWAYS_LOCOMETAL_TYPES = [
	"brass_wrapped_locometal_boiler",
	"flat_slashed_locometal",
	"locometal_pillar",
	"riveted_locometal",
	"locometal_boiler",
	"slashed_locometal",
	"flat_riveted_locometal",
	"iron_wrapped_locometal",
	"hinged_locometal_door",
	"round_pane_locometal_window",
	"locometal_end_ladder",
	"copper_wrapped_locometal_smokebox",
	"sliding_locometal_door",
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
	"folding_locometal_door",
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

const DYE_COLOR_GROUP = CmiGlobal.DYE_COLOR_GROUP
const VALID_COLORS = $AEColor.VALID_COLORS

DYE_COLOR_GROUP.forEach((color) => {
	RAILWAYS_LOCOMETAL_TYPES.forEach((blockType) => {
		COLOR_BLOCKS[color][blockType] = `railways:${color}_${blockType}`
	})
})

BlockEvents.rightClicked((event) => {
	let { level, item, hand, block, facing, player } = event

	// 从 AE2 的 16 种有效颜色中随机选一种

	let color = VALID_COLORS.get(Math.floor(Math.random() * VALID_COLORS.size()))
	let colorString = DYE_COLOR_GROUP[Math.floor(Math.random() * VALID_COLORS.size())]
	let shouldEnd = false

	const MECHAN = Mechanisms.COLOR.COM.getId()

	// 判断物品
	if (item.getId() !== MECHAN || hand !== InteractionHand.MAIN_HAND) {
		return
	}

	// AE2 原生实体方块染色区域
	{
		/**
		 * 方块实体
		 */
		let blockEntity = block.getEntity()

		// 判断是否是可染色的方块实体
		if (blockEntity instanceof $IColorableBlockEntity) {
			blockEntity.recolourBlock(facing, color, player)
			event.cancel()
			shouldEnd = true
		}
	}

	if (shouldEnd) {
		return
	}

	// 自定义普通方块染色区域
	{
		let blockType
		let originalBlockId = block.getId()
		let recolouredBlockId = originalBlockId

		// 找到方块类型
		for (let mappedColor in COLOR_BLOCKS) {
			for (let mappedBlockType in COLOR_BLOCKS[mappedColor]) {
				if (COLOR_BLOCKS[mappedColor][mappedBlockType] === originalBlockId) {
					blockType = mappedBlockType
					break
				}
			}

			if (blockType) {
				let _recolouredBlockId = COLOR_BLOCKS[colorString][blockType]
				
				recolouredBlockId = _recolouredBlockId?
					_recolouredBlockId: originalBlockId

				break
			}
		}

		let properties = block.getProperties()
		let targetBlock = Block.getBlock(recolouredBlockId)

		if (targetBlock && targetBlock.getId() === recolouredBlockId) {
			
			level.setBlockAndUpdate(block.getPos(), targetBlock.defaultBlockState())
			
			if (recolouredBlockId === originalBlockId) {
				return
			} else {
				event.cancel()
				shouldEnd = true
			}
		}
	}

	if (shouldEnd) {
		return
	}

	// AE2 原生普通方块染色区域
	{
		/**
		 * 未染色前的方块
		 */
		let uncolouredBlock = Block.getBlock(block.getId())

		/**
		 * 染色后的方块
		 */
		let colouredBlock = $BlockRecolorer.recolor(uncolouredBlock, color)

		// 更新方块
		if (colouredBlock !== uncolouredBlock) {
			level.setBlockAndUpdate(block.getPos(), colouredBlock.defaultBlockState())
			event.cancel()
			return
		}
	}
})