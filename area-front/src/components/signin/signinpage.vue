<template>
    <signinBackground>
        <v-row justify="center" align="center" class="fill-height">
            <v-col cols="12" md="4">
                <signinForm/>
            </v-col>
        </v-row>
    </signinBackground>
</template>


<script>
import signinBackground from './backgroundsigninpage.vue';
import SigninForm from './formsigninpage.vue';
export default {
    name: 'SigninPage',
    components: {
        signinBackground,
        SigninForm,

    },
    methods: {

    },
}
</script>