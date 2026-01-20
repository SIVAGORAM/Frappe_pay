<template>
	<div
		class="h-[30px] bg-[#0077B5] flex items-center px-1 gap-1 text-[12px] text-white shadow-sm z-10 font-bold relative"
	>
		<div v-for="mod in modules" :key="mod" class="relative h-full">
			<div
				@click="handleModuleClick(mod)"
				class="flex items-center gap-1 cursor-pointer px-4 h-full transition-colors border-r border-white/30 last:border-r-0"
				:class="
					mod === 'Company' || activeDropdown === mod
						? 'bg-[#005a8e]'
						: 'hover:bg-[#005a8e]'
				"
			>
				{{ mod }} <span v-if="sitemap[mod]" class="text-[10px]">▼</span>
			</div>

			<!-- Dropdown -->
			<div
				v-if="activeDropdown === mod && sitemap[mod]"
				class="absolute top-full left-0 min-w-[200px] bg-white border border-gray-200 shadow-lg z-50 text-gray-800 font-normal"
			>
				<div
					v-for="(pages, section) in sitemap[mod]"
					:key="section"
					class="relative group"
					@mouseenter="activeSubDropdown = section"
				>
					<div
						class="px-4 py-2 hover:bg-[#008EC0] hover:text-white cursor-pointer border-b border-gray-100 last:border-0 flex justify-between items-center"
					>
						{{ section }}
						<span v-if="pages.length > 0">&gt;</span>
					</div>

					<!-- Submenu (Flyout) -->
					<div
						v-if="activeSubDropdown === section && pages.length > 0"
						class="absolute left-full top-0 min-w-[200px] bg-white border border-gray-200 shadow-lg z-50 text-gray-800"
					>
						<div
							v-for="page in pages"
							:key="page"
							class="px-4 py-2 hover:bg-[#008EC0] hover:text-white cursor-pointer border-b border-gray-100 last:border-0"
						>
							{{ page }}
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Quick Links -->
		<div class="flex-1 text-right gap-4 flex justify-end text-xs text-white/80 pr-4">
			<router-link to="/dashboard/company" class="hover:text-white">Company UI</router-link>
			<router-link to="/dashboard/setup" class="hover:text-white">Setup UI</router-link>
		</div>
	</div>
</template>

<script setup>
import { ref } from "vue";

const modules = [
	"My Page",
	"Company",
	"Customers",
	"Suppliers",
	"Inventory",
	"Maintenance",
	"Tasks",
	"HR Admin",
	"Payroll",
	"Financials",
];

const activeDropdown = ref(null);
const activeSubDropdown = ref(null);

const sitemap = {
	Company: {
		Administration: [
			"Company",
			"Stores",
			"Branch",
			"User Role",
			"Users",
			"User Permissions",
			"Preferences",
			"Transaction Prefereces",
			"Transaction Month Locks",
			"Email Engine",
			"Header Footers",
			"Import",
			"ExpenseJournals Import",
			"Reservation Import",
		],
		Financial: [],
		Inventory: [],
		Sales: [],
		Payroll: [],
		Property: [],
		"Fixed Assets": [],
		Maintenance: [],
	},
};

const handleModuleClick = (mod) => {
	if (sitemap[mod]) {
		activeDropdown.value = activeDropdown.value === mod ? null : mod;
		activeSubDropdown.value = null;
	} else {
		activeDropdown.value = null;
	}
};
</script>
