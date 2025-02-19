<script setup>
    import MainSection from '@/components/sections/main-section/MainSection.vue';
    import AboutSection from '@/components/sections/about-section/AboutSection.vue';
    import ServicesSection from '@/components/sections/services-section/ServicesSection.vue';
    import ContactsSection from '@/components/sections/contacts-section/ContactsSection.vue';
</script>

<template>
    <div class="main-page">
        <main-section id="main"></main-section>
        <about-section id="about"></about-section>
        <services-section id="services"></services-section>
        <contacts-section id="contacts"></contacts-section>
    </div>
</template>

<style lang="scss" scoped>
    @import '../assets/styles/index.scss';
</style>
