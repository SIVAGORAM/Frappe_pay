<template>
	<div class="flex flex-col h-full bg-white relative">
		<!-- Toolbar -->
		<div class="flex-none px-6 py-4 border-b border-gray-100 flex justify-center gap-2">
			<Button variant="outline" @click="$emit('new')" :disabled="isNew">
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
		</div>

		<!-- Internal Tabs -->
		<div class="px-6 border-b border-gray-100">
			<div class="flex space-x-6">
				<button
					v-for="tab in tabs"
					:key="tab"
					@click="activeTab = tab"
					class="py-2 text-sm font-medium border-b-2 transition-colors"
					:class="
						activeTab === tab
							? 'border-[#008EC0] text-[#008EC0]'
							: 'border-transparent text-gray-500 hover:text-gray-700'
					"
				>
					{{ tab }}
				</button>
			</div>
		</div>

		<!-- Content -->
		<div class="flex-1 overflow-auto p-6">
			<div class="max-w-[800px] mx-auto space-y-4">
				
				<!-- Overview Tab -->
				<div v-if="activeTab === 'Overview'" class="space-y-3">
					<div class="flex items-center">
						<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Company Name</div>
						<div class="w-[20px] text-center font-bold text-[#888]">:</div>
						<div class="flex-1">
							<TextInput v-model="formData.company_name" class="w-full" />
						</div>
					</div>
					<div class="flex items-center">
						<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Description</div>
						<div class="w-[20px] text-center font-bold text-[#888]">:</div>
						<div class="flex-1">
							<TextInput v-model="formData.description" class="w-full" />
						</div>
					</div>
				</div>

				<!-- Address Tab -->
				<div v-if="activeTab === 'Address'" class="space-y-3">
					<div class="flex items-center">
						<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Location</div>
						<div class="w-[20px] text-center font-bold text-[#888]">:</div>
						<div class="flex-1">
							<TextInput v-model="formData.location" class="w-full" />
						</div>
					</div>
					<div class="flex items-center">
						<div class="w-[150px] text-left text-[13px] font-semibold text-[#444]">Address</div>
						<div class="w-[20px] text-center font-bold text-[#888]">:</div>
						<div class="flex-1">
							<textarea 
								v-model="formData.address"
								class="w-full border border-[#ccc] rounded p-2 text-[13px] focus:outline-none focus:border-[#66afe9]"
								rows="4"
							></textarea>
						</div>
					</div>
				</div>

				<!-- Settings Tab -->
				<div v-if="activeTab === 'Settings'" class="text-center text-gray-500 py-10">
					No additional settings configured.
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

const tabs = ["Overview", "Address", "Settings"];
const activeTab = ref("Overview");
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
