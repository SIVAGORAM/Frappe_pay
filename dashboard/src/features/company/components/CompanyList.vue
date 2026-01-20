<template>
	<div class="flex flex-col h-full bg-white">
		<!-- Toolbar & Breadcrumbs -->
		<div class="p-6 pb-0">
			<!-- Breadcrumbs Mock -->
			<div class="flex items-center gap-2 text-xs text-gray-500 mb-4">
				<span>Company</span>
				<span>/</span>
				<span>Administration</span>
				<span>/</span>
				<span class="font-medium text-gray-900">Company Lists</span>
			</div>

			<div class="flex justify-between items-center mb-4">
				<h2 class="text-xl font-bold text-gray-700">Company List</h2>
				<div class="flex gap-2">
					<Button variant="solid" @click="$emit('create')">
						<template #prefix>
							<PlusIcon class="w-4 h-4" />
						</template>
						New Company
					</Button>
					<Button variant="subtle" @click="$emit('back')">
						<template #prefix>
							<ArrowLeftIcon class="w-4 h-4" />
						</template>
						Back to Form
					</Button>
				</div>
			</div>
		</div>

		<!-- Content -->
		<div class="px-6 pb-6 overflow-auto">
			<div v-if="companies.length === 0" class="text-center text-gray-500 py-10 border rounded shadow-sm">
				No records found
			</div>

			<div v-else class="border rounded shadow-sm overflow-hidden bg-white">
				<table class="min-w-full divide-y divide-gray-200 text-xs text-left">
					<thead class="bg-gray-50">
						<tr>
							<th class="px-6 py-3 font-medium text-gray-500 uppercase tracking-wider">Company Name</th>
							<th class="px-6 py-3 font-medium text-gray-500 uppercase tracking-wider">Location</th>
							<th class="px-6 py-3 font-medium text-gray-500 uppercase tracking-wider">Address</th>
							<th class="px-6 py-3 font-medium text-gray-500 uppercase tracking-wider">Description</th>
							<th class="px-6 py-3 text-right font-medium text-gray-500 uppercase tracking-wider">Actions</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-gray-200">
						<tr
							v-for="company in companies"
							:key="company.name"
							class="hover:bg-gray-50 cursor-pointer transition-colors"
							@click="$emit('edit', company.name)"
						>
							<td class="px-6 py-4 whitespace-nowrap font-medium text-[#008EC0]">
								{{ company.company_name }}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-gray-500">{{ company.location }}</td>
							<td class="px-6 py-4 whitespace-nowrap text-gray-500 truncate max-w-[200px]">{{ company.address }}</td>
							<td class="px-6 py-4 whitespace-nowrap text-gray-500 truncate max-w-[200px]">{{ company.description }}</td>
							<td class="px-6 py-4 whitespace-nowrap text-right">
								<button
									@click.stop="confirmDelete(company)"
									class="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
								>
									<TrashIcon class="w-3.5 h-3.5" />
								</button>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</div>
	</div>
</template>

<script setup>
import { Button } from "frappe-ui";
import { TrashIcon, PlusIcon, ArrowLeftIcon } from "lucide-vue-next";

defineProps({
	companies: {
		type: Array,
		default: () => [],
	},
});

const emit = defineEmits(["create", "edit", "delete", "back"]);

const confirmDelete = (company) => {
	if (confirm('Delete ' + company.company_name + '?')) {
		emit('delete', company.name);
	}
};
</script>
