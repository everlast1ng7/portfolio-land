<script setup>
    import PointsItem from './PointsItem.vue';

    defineProps({
        list: {
            type: Array,
            required: true
        },
        iconSize: {
            type: Number,
            default: 40
        }
    });
</script>

<template>
    <div class="points-list">
        <points-item v-for="item in list" :key="item.title" :item="item" :icon-size="iconSize"></points-item>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .points-list {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        @include media-sm {
            gap: rem(20px);
        }
    }
</style>
