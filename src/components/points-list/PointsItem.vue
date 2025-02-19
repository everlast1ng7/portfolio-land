<script setup>
    defineProps({
        item: {
            type: Object,
            required: true
        },
        iconSize: {
            type: Number,
            default: 40
        }
    });
</script>

<template>
    <div class="points-item">
        <div class="points-item__title">
            <component :is="item.icon" :width="iconSize" :height="iconSize" />
            <p class="points-item__title-text">{{ item.title }}</p>
        </div>
        <div class="points-item__text">
            <p>{{ item.text }}</p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .points-item {
        display: flex;
        flex-direction: column;
        gap: rem(5px);

        &__title {
            display: flex;
            align-items: center;
            gap: rem(5px);

            &-text {
                @include adaptive-font(34, 16);
                color: var(--h4-color);
                font-weight: 800;
            }
        }

        &__text {
            @include adaptive-font(30, 14);
            color: var(--second-text-color);
            font-weight: 400;
        }
    }
</style>
