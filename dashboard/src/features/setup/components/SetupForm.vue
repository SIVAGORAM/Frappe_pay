<template>
	<div class="flex flex-col h-full bg-white relative">
		<!-- Toolbar -->
		<div class="flex justify-center gap-2 mb-6 mt-4">
			<Button variant="outline" @click="$emit('new')">
				<template #prefix><span class="text-green-600">+</span></template>
				New
			</Button>
			<Button variant="outline" @click="submit">
				<template #prefix><span class="text-blue-600">💾</span></template>
				Save
			</Button>
			<Button variant="outline" @click="$emit('cancel')">
				<template #prefix><span class="text-red-500">✕</span></template>
				Cancel
			</Button>
			<Button v-if="!isNew" variant="outline" @click="$emit('delete', formData.name)">
				<template #prefix><span class="text-red-500">🗑</span></template>
				Delete
			</Button>
			<Button variant="outline">
				<template #prefix><span class="text-green-600">⎘</span></template>
				Export
			</Button>
		</div>

		<!-- Content -->
		<div class="flex-1 overflow-auto px-6 py-4">
			<div class="max-w-[700px] mx-auto space-y-3">
				
				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Name</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<TextInput v-model="formData.name1" class="w-full" />
					</div>
				</div>

				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Description</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<TextInput v-model="formData.description" class="w-full" />
					</div>
				</div>

				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Active?</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<select v-model="formData.active_" class="w-full border border-[#ccc] rounded px-2 py-1 text-[13px]">
							<option value="Yes">Yes</option>
							<option value="No">No</option>
						</select>
					</div>
				</div>

				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Process Type</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<select v-model="formData.process_type" class="w-full border border-[#ccc] rounded px-2 py-1 text-[13px]">
							<option value="Auto">Auto</option>
							<option value="Biometric">Biometric</option>
						</select>
					</div>
				</div>

				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">T1 Code</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<TextInput v-model="formData.t1_code" class="w-full" />
					</div>
				</div>

				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Cost Category</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<TextInput v-model="formData.cost_category" class="w-full" />
					</div>
				</div>

				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Cost Center</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<TextInput v-model="formData.cost_center" class="w-full" />
					</div>
				</div>

				<div class="flex items-center">
					<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Group</div>
					<div class="w-[20px] text-center font-bold text-[#888]">:</div>
					<div class="flex-1">
						<TextInput v-model="formData.group" placeholder="Search or Type New Group" class="w-full" />
					</div>
				</div>

			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, watch } from "vue";
import { Button, TextInput } from "frappe-ui";

const props = defineProps({
	initialData: {
		type: Object,
		default: () => ({}),
	},
	isNew: {
		type: Boolean,
		default: false,
	},
});

const emit = defineEmits(["save", "new", "cancel", "delete"]);

const formData = ref({ ...props.initialData });

watch(
	() => props.initialData,
	(val) => {
		formData.value = { ...val };
	},
	{ deep: true }
);

const submit = () => {
	emit("save", formData.value);
};
</script>
