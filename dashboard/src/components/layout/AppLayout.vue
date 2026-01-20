<template>
	<div class="min-h-screen flex flex-col font-sans text-gray-800 bg-white">
		<Header />
		<Navbar />

		<div class="flex-1 flex overflow-hidden relative">
			<slot></slot>
		</div>
	</div>
</template>

<script setup>
import Header from "./Header.vue";
import Navbar from "./Navbar.vue";
</script>
