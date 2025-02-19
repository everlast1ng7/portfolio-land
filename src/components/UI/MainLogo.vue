<script setup>
    import { computed } from 'vue';

    const props = defineProps({
        title: {
            type: String,
            required: true
        },
        quote: {
            type: String,
            default: '{}'
        }
    });

    const quotesArray = computed(() => props.quote?.split(''));
</script>

<template>
    <div class="main-logo">
        <span class="main-logo__quote">{{ quotesArray[0] }}</span>
        <p>{{ props.title }}</p>
        <span class="main-logo__quote">{{ quotesArray[1] }}</span>
    </div>
</template>

<style lang="scss" scoped>
    @import '@/assets/styles/index.scss';

    .main-logo {
        display: flex;
        align-items: center;

        @include adaptive-font(64, 22);
        font-weight: 800;
        text-align: center;
        color: var(--h1-color);

        &__quote {
            color: var(--brackets-color);
        }
    }
</style>
