<script setup>
    import { computed } from 'vue';

    const props = defineProps({
        modelValue: {
            type: [String, Number],
            default: ''
        },
        placeholder: {
            type: String,
            default: ''
        },
        type: {
            type: String,
            default: 'text'
        }
    });

    const emit = defineEmits(['update:modelValue']);

    const inputValue = computed({
        get: () => props.modelValue,
        set: (value) => emit('update:modelValue', value)
    });
</script>

<template>
    <input
        :type="type"
        :placeholder="placeholder"
        v-model="inputValue"
        class="main-input"
        :class="{ 'main-input--error': error }"
    />
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .main-input {
        background-color: var(--input-bg-color);
        color: var(--input-color);
        width: 100%;
        height: 80px;
        padding: rem(32px) rem(105px);
        text-transform: uppercase;
        font-weight: 800;
        @include adaptive-font(22, 12);
        outline: none;
        border: var(--main-border);

        & + .main-input {
            border-top: none;
        }

        &::placeholder {
            color: var(--input-placeholder-color);
        }

        &--error {
            border-color: var(--error-color);
        }

        @include media-sm {
            height: 52px;
            padding: rem(20px);
        }

        @include media-xs {
            height: 46px;
        }
    }
</style>
