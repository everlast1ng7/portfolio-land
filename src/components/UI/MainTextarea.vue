<script setup>
    import { computed } from 'vue';

    const props = defineProps({
        modelValue: {
            type: String,
            default: ''
        },
        placeholder: {
            type: String,
            default: ''
        }
    });

    const emit = defineEmits(['update:modelValue']);

    const textareaValue = computed({
        get: () => props.modelValue,
        set: (value) => emit('update:modelValue', value)
    });
</script>

<template>
    <textarea
        v-model="textareaValue"
        :placeholder="placeholder"
        rows="4"
        class="main-textarea"
    ></textarea>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .main-textarea {
        background-color: var(--input-bg-color);
        color: var(--input-color);
        width: 100%;
        height: 258px;
        padding: rem(32px) rem(105px);
        text-transform: uppercase;
        font-weight: 800;
        @include adaptive-font(22, 12);
        outline: none;
        border-right: 2px solid var(--main-border-color);
        border-left: 2px solid var(--main-border-color);
        border-bottom: none;
        border-top: none;
        resize: none;

        &::placeholder {
            color: var(--input-placeholder-color);
        }

        @include media-sm {
            height: 132px;
            padding: rem(20px);
        }

        @include media-xs {
            height: 120px;
        }
    }
</style>
