<template>
	<AppLayout>
		<div class="flex flex-col h-full w-full bg-white">
			<!-- Breadcrumbs -->
			<Breadcrumbs items="['F Company Name', 'Payroll']" />
			
			<!-- Top Section -->
			<div class="px-5 py-2">
				<div class="text-[10px] text-gray-500 flex gap-1">
					<span>Company</span> <span>&gt;</span> <span>Administration</span> <span>&gt;</span>
				</div>
				<h1 class="text-xl font-bold text-gray-800">Company</h1>
			</div>

			<!-- TabBar -->
			<TabBar 
				:tabs="['Company', 'Stores', 'Branch', 'User Role', 'Users', 'User Permissions', 'Preferences', 'Transaction Prefereces', 'Transaction Month Locks', 'Email Engine', 'Header Footers', 'Import']"
				activeTab="Company"
			/>

			<!-- Main Content Split -->
			<div class="flex flex-1 overflow-hidden relative border-t border-gray-200">
				<!-- Sidebar -->
				<Sidebar 
					title="Company" 
					:items="companies.data || []" 
					nameField="company_name"
					:selectedItem="currentCompany"
					@item-click="handleSidebarClick"
					@view-all="$router.push('/dashboard/company-list')"
				/>

				<!-- Detail Form -->
				<div class="flex-1 overflow-y-auto bg-white">
					<!-- Loading Overlay -->
					<div
						v-if="loading"
						class="absolute inset-0 flex items-center justify-center bg-white z-20 opacity-70"
					>
						Loading...
					</div>

					<CompanyForm 
						:initial-data="currentCompany"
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
import { ref, computed, watch } from "vue";
import AppLayout from "@/components/layout/AppLayout.vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import Breadcrumbs from "@/components/layout/Breadcrumbs.vue";
import TabBar from "@/components/shared/TabBar.vue";
import CompanyForm from "./components/CompanyForm.vue";
import { getCompanies, getCompany, saveCompany, deleteCompany } from "./services/api";

const isNew = ref(false);
const currentCompany = ref({});

// Resources
const companies = getCompanies();

const loading = computed(() => companies.loading);

// Actions
const openCreate = () => {
	currentCompany.value = {
		company_name: "",
		description: "",
		active: 1,
		process_type: "Auto",
		cost_category: "",
		cost_center: "",
		group: ""
	};
	isNew.value = true;
};

const handleSidebarClick = (item) => {
	loading.value = true;
	const resource = getCompany(item.name);
	resource.fetch().then((data) => {
		currentCompany.value = data;
		isNew.value = false;
		loading.value = false;
	});
};

const handleSave = async (doc) => {
	try {
		if (isNew.value) {
			doc.doctype = "Company";
		}
		await saveCompany(doc);
		companies.reload();
		// Show toast?
	} catch (e) {
		console.error(e);
		alert("Error saving company");
	}
};

const handleDelete = async (name) => {
	if (!confirm("Are you sure you want to delete this company?")) return;
	try {
		await deleteCompany(name);
		companies.reload();
		openCreate(); // Reset to new form
	} catch (e) {
		console.error(e);
		alert("Error deleting company");
	}
};

// Initial Load
companies.fetch();
</script>
