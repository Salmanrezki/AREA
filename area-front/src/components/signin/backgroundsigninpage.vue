<template>
    <v-container class="background">
        <slot></slot>
    </v-container>
</template>


<style>
.background {
    background-color: white;
}
</style>

<script>
export default {
    name: 'signinBackground',
}
</script>