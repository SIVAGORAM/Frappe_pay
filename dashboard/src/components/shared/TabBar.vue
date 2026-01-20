<template>
	<div
		class="flex items-center bg-[#008EC0] text-white text-[12px] font-bold px-1"
	>
		<div
			v-for="tab in tabs"
			:key="tab"
			class="px-3 py-1.5 cursor-pointer border-b-2"
			:class="
				activeTab === tab
					? 'bg-white text-[#008EC0] border-transparent'
					: 'border-transparent hover:bg-[#007aa6]'
			"
			@click="$emit('change', tab)"
		>
			{{ tab }}
		</div>
	</div>
</template>

<script setup>
defineProps({
	tabs: {
		type: Array,
		default: () => [],
	},
	activeTab: String,
});

defineEmits(["change"]);
</script>
