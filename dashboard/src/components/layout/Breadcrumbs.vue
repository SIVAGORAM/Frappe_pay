<template>
	<div class="flex items-center gap-2 text-[11px] px-[10px] py-1 bg-[#F4F4F4] text-[#8D99A6]">
		<div v-for="(item, index) in items" :key="index" class="flex items-center">
			<span :class="{ 'font-bold text-[#E2C044]': index === 0, 'text-[#36414C]': index > 0 }">
				{{ item }}
			</span>
			<span v-if="index < items.length - 1" class="mx-1">&gt;</span>
		</div>
	</div>
</template>

<script setup>
defineProps({
	items: {
		type: Array,
		default: () => [],
	},
});
</script>
