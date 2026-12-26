// priority: 12

/**
 * @typedef {{
 *     event: Internal.MachineRightClickEvent,
 *     getEvent(): Internal.MachineRightClickEvent,
 *     copiedCustomData: Internal.CompoundTag,
 *     getCopiedCustomData(): Internal.CompoundTag,
 *     syncCustomData(): void,
 *     nextMode: 0|1,
 *     getNextMode(): 0|1
 * }} MBDModeChangeEvent MBD2 双模式切换回调参数
 * 
 * @callback MBDModeChangeHandler 处理机器模式切换后的逻辑
 * @param {Readonly<MBDModeChangeEvent>} $ 回调参数
 * @returns {void}
 */

const MBDCustomEvents = Object.freeze({
	/**
	 * 注册 MBD2 双模式右键切换事件
	 * @param {string} name 机器注册名, 可带或不带 cmi: 前缀
	 * @param {MBDModeChangeHandler} [handler] 模式切换后的处理函数, 可不写
	 * @returns {void}
	 */
	modeChangeEvent(name, handler) {
		// 如果有错直接退出
		if (handler !== undefined && typeof handler !== "function") {
			console.warn("Handler isn't a function!")
			return
		}

		// 处理过的 extra
		let trueName = name.startsWith("cmi:")
			? name
			: `${Cmi.MODID}:${name}`

		// 事件
		MBDMachineEvents.onRightClick(trueName, ($) => {
			let event = $.getEvent()
			let { machine, player, hand, heldItem } = event

			// 先判断手持物品
			if (!heldItem || heldItem.isEmpty() || hand !== InteractionHand.MAIN_HAND) {
				return
			}

			if (heldItem.getId() !== "cmi:programmed_circuit") {
				return
			}

			/**
			 * 机器 customData
			 * @type {Internal.CompoundTag}
			 */
			let copiedCustomData = machine.getCustomData().copy()

			// 读取当前 mode
			let currentMode = copiedCustomData.getByte("mode")

			// 判断下一个 mode 应该是什么
			let nextMode = currentMode === 0 ? 1 : 0

			// 写回数据
			copiedCustomData.putByte("mode", nextMode)

			// 设置给机器
			machine.setCustomData(copiedCustomData)

			// 客户端提示
			let message = Component.translatable("display.cmi.mode_change")
				.append(nextMode.toString())
			player.displayClientMessage(message, true)

			// handler 处理
			if (typeof handler === "undefined") {
				// 不传则返回
				return
			}

			// 传递的事件
			let newEvent = Object.freeze({
				event: event,
				getEvent: () => event,
				copiedCustomData: copiedCustomData,
				getCopiedCustomData: () => copiedCustomData,
				syncCustomData: () => {
					machine.setCustomData(copiedCustomData)
				},
				nextMode: nextMode,
				getNextMode: () => nextMode
			})

			// 执行
			handler(newEvent)
		})
	}
})