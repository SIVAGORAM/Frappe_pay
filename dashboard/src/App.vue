<template>
	<div class="bg-yellow-200 text-yellow-800 text-xs text-center p-1 font-mono">
		Vue Active. Current Route: {{ $route.path }}
	</div>
	<div v-if="error" class="bg-red-100 p-4 text-red-800">
		Error: {{ error }}
	</div>
	<router-view v-else v-slot="{ Component }">
		<component :is="Component" />
	</router-view>
</template>

<script setup>
import { ref, onErrorCaptured } from 'vue';

const error = ref(null);

onErrorCaptured((err) => {
	console.error('App Error:', err);
	error.value = err.message;
	return false;
});
</script>
