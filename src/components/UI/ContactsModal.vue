<script setup>
    import { ref, onMounted } from 'vue';
    import gsap from 'gsap';

    const emit = defineEmits(['closeModal']);
    const modalRef = ref(null);

    onMounted(() => {
        const tl = gsap.timeline();

        tl.from(modalRef.value, {
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
</script>

<template>
    <div class="modal-overlay" @click="$emit('closeModal')">
        <div class="modal" ref="modalRef" @click.stop>
            <div @click="$emit('closeModal')" class="modal-close">X</div>
            <p class="modal-title">Thank you!</p>
            <p class="modal-text">We will contact you!</p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .modal-close {
        position: absolute;
        top: rem(20px);
        right: rem(20px);
        @include adaptive-font(32, 16);
        color: var(--second-text-color);
        z-index: 10;
        cursor: pointer;
        font-weight: 800;
    }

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
        background-color: rgba(0, 0, 0, 0.5);
    }

    .modal {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 700px;
        height: 300px;
        background-color: var(--contact-modal-bg);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: rem(16px);
        padding: rem(20px);

        @include media-lg {
            width: 400px;
        }

        @include media-sm {
            width: 240px;
            height: 140px;
        }

        &-title {
            @include adaptive-font(64, 22);
            font-weight: 800;
            color: var(--second-text-color);
            text-align: center;
        }

        &-text {
            @include adaptive-font(40, 14);
            font-weight: 400;
            color: var(--second-text-color);
            text-align: center;
        }
    }
</style>
