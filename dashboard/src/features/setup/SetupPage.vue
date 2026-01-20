<template>
	<AppLayout>
		<div class="flex flex-col h-full w-full bg-white">
			<!-- Breadcrumbs -->
			<Breadcrumbs items="['Company', 'Administration', 'Locations']" />
			
			<!-- TabBar -->
			<TabBar 
				:tabs="['Company', 'Stores', 'Branch', 'User Role', 'Users', 'User Permissions', 'Preferences', 'Transaction Prefereces', 'Transaction Month Locks', 'Email Engine', 'Header Footers', 'Import']"
				activeTab="Company"
			/>

			<!-- Main Content Split -->
			<div class="flex flex-1 overflow-hidden relative border-t border-gray-200">
				<!-- Sidebar -->
				<Sidebar 
					title="Location" 
					:items="locations.data || []" 
					nameField="name1"
					:selectedItem="currentLocation"
					@item-click="handleSidebarClick"
					@view-all="$router.push('/dashboard/setup-list')"
				/>

				<!-- Detail Form -->
				<div class="flex-1 overflow-y-auto bg-white">
					<div
						v-if="loading"
						class="absolute inset-0 flex items-center justify-center bg-white z-20 opacity-70"
					>
						Loading...
					</div>

					<SetupForm
						:initial-data="currentLocation"
						:is-new="isNew"
						@save="handleSave"
						@new="openCreate"
						@delete="handleDelete"
					/>
				</div>
			</div>
		</div>
	</AppLayout>
</template>

<script setup>
import { ref, computed } from "vue";
import AppLayout from "@/components/layout/AppLayout.vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import Breadcrumbs from "@/components/layout/Breadcrumbs.vue";
import TabBar from "@/components/shared/TabBar.vue";
import SetupForm from "./components/SetupForm.vue";
import { createResource } from "frappe-ui";

const isNew = ref(false);
const currentLocation = ref({});

// API Resources
// Using generic 'Setup' resource for now, needs actual Doctype name (likely 'Location' or custom)
// React code uses SetupAPI which hits 'payroll.api.setup...'
const locations = createResource({
	url: "payroll.api.setup.get_list", // Guessing API endpoint based on pattern
	cache: "Locations"
});

const loading = computed(() => locations.loading);

const openCreate = () => {
	currentLocation.value = {
		name1: "",
		description: "",
		active_: "Yes",
		process_type: "Auto",
		t1_code: "",
		cost_category: "",
		cost_center: "",
		group: ""
	};
	isNew.value = true;
};

const handleSidebarClick = (item) => {
	loading.value = true;
	// Mock fetch for now or use resource
	currentLocation.value = { ...item }; // In real app, fetch full doc
	isNew.value = false;
	loading.value = false;
};

const handleSave = async (doc) => {
	console.log("Saving", doc);
	alert("Save Logic Placeholder");
};

const handleDelete = async (name) => {
    if(!confirm("Are you sure?")) return;
	console.log("Deleting", name);
	alert("Delete Logic Placeholder");
};

// Initial Load
// locations.fetch();
</script>
