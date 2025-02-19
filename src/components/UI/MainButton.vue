<script setup>
    const emit = defineEmits(['click']);

    const props = defineProps({
        variant: {
            type: String,
            default: 'primary'
        },
        disabled: {
            type: Boolean,
            default: false
        }
    });
</script>

<template>
    <button
        @click="emit('click')"
        :class="['main-button', `main-button--${variant}`]"
        :disabled="disabled"
    >
        <slot></slot>
    </button>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .main-button {
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        max-width: 100%;
        width: 100%;
        max-height: 80px;
        height: 80px;
        border: var(--main-border);
        color: var(--main-button-color);
        text-transform: uppercase;
        font-weight: 800;
        @include adaptive-font(24, 10);
        transition: all 0.2s ease-in-out;
        padding: rem(10px);
        cursor: pointer;
        white-space: nowrap;

        @include media-md {
            height: 52px;
        }

        @include media-xs {
            height: 48px;
        }

        &--primary {
            background-color: var(--main-button-bg-primary);

            &:hover {
                background-color: var(--hover-button-bg-primary);
            }

            &:disabled {
                color: var(--disable-button-color-primary);
                pointer-events: none;
            }
        }

        &--secondary {
            background-color: var(--main-button-bg-secondary);

            &:hover {
                background-color: var(--hover-button-bg-secondary);
                color: var(--hover-button-color-secondary);
            }

            &:active {
                background-color: var(--active-button-bg-secondary);
                color: var(--active-button-color-secondary);
            }

            &:disabled {
                background-color: var(--disable-button-bg-secondary);
                color: var(--disable-button-color-secondary);
                pointer-events: none;
            }
        }
    }
</style>
