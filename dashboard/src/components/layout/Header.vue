<template>
	<div class="h-[60px] bg-[#008EC0] flex items-center justify-between px-4 shadow-sm">
		<!-- Left -->
		<div class="flex items-center text-white gap-3">
			<div class="font-bold text-lg">F</div>
			<span class="font-bold text-sm">Company Name</span>
			<span class="text-white/50">&gt;</span>
			<span class="text-sm">Payroll</span>
		</div>

		<!-- Center -->
		<div class="relative w-96">
			<input
				type="text"
				placeholder="Search or type a command (Ctrl + G)"
				class="w-full h-8 pl-9 rounded bg-white text-xs border-none focus:outline-none shadow-sm"
			/>
			<Search class="absolute left-2.5 top-2 text-gray-400 w-3.5 h-3.5" />
		</div>

		<!-- Right -->
		<div class="flex items-center text-white gap-4 text-sm">
			<Bell class="w-4 h-4 cursor-pointer" />
			<div class="flex items-center gap-1 cursor-pointer font-medium text-xs">Help</div>
			<div
				class="w-8 h-8 rounded-full bg-blue-100 text-[#008EC0] flex items-center justify-center font-bold text-xs cursor-pointer"
			>
				A
			</div>
		</div>
	</div>
</template>

<script setup>
import { Search, Bell } from "lucide-vue-next";
</script>
