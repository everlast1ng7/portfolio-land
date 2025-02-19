<script setup>
    const props = defineProps({
        modelValue: {
            type: Boolean,
            required: true
        },
        photo: {
            type: String,
            required: true
        },
        photo2x: {
            type: String,
            required: true
        },
        photo3x: {
            type: String,
            required: true
        }
    });

    const emit = defineEmits(['update:modelValue']);

    const closeModal = () => {
        emit('update:modelValue', false);
    };
</script>

<template>
    <div v-if="modelValue" class="modal-overlay" @click="closeModal">
        <picture class="modal" @click.stop>
            <source :srcset="photo3x + ' 3x,' + photo2x + ' 2x,' + photo" type="image/webp" />
            <img :src="photo" alt="photo" />
        </picture>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }

    .modal {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);

        img {
            display: block;
            width: 80vw;
        }
    }
</style>
