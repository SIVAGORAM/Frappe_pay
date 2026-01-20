<template>
	<div class="w-[300px] flex flex-col h-full border-r border-[#ccc] bg-white">
		<!-- Header Row -->
		<div
			class="flex justify-between items-center px-[10px] py-[5px] bg-[#e6ecf0] border-b border-[#ccc] h-[30px]"
		>
			<div class="text-[#333] text-[12px] font-bold">
				{{ title }} ({{ items.length }})
			</div>
			<div class="text-[11px] font-bold flex gap-1">
				<button
					@click="$emit('view-all')"
					class="text-[#008EC0] hover:underline flex items-center gap-1"
				>
					<span class="text-[10px]">≣</span> View All
				</button>
				<span class="text-gray-400">|</span>
				<button class="text-[#008EC0] hover:underline">Import</button>
			</div>
		</div>

		<!-- List Header Row -->
		<div
			class="bg-[#f7f7f7] px-[10px] py-[4px] border-b border-[#eee] text-[11px] font-bold text-[#008ec0]"
		>
			Name
		</div>

		<!-- List Items -->
		<div class="flex-1 overflow-y-auto bg-white">
			<div
				v-if="items.length === 0"
				class="p-4 text-center text-[12px] text-gray-400"
			>
				No data
			</div>
			<div v-else>
				<div
					v-for="item in items"
					:key="item.name"
					@click="$emit('item-click', item)"
					class="px-[10px] py-[4px] cursor-pointer text-[12px]"
					:class="
						selectedItem && selectedItem.name === item.name
							? 'bg-[#d9edf7]'
							: 'hover:bg-[#f0f0f0]'
					"
				>
					<span class="text-[#008EC0]">{{
						item[nameField] || item.name1 || item.name
					}}</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script setup>
defineProps({
	title: String,
	items: {
		type: Array,
		default: () => [],
	},
	selectedItem: Object,
	nameField: {
		type: String,
		default: "name",
	},
});

defineEmits(["item-click", "view-all"]);
</script>
