<script setup>
    import { reactive, ref } from 'vue';

    import MainInput from '@/components/UI/MainInput.vue';
    import MainTextarea from '@/components/UI/MainTextarea.vue';
    import MainButton from '@/components/UI/MainButton.vue';

    const emit = defineEmits(['openModal']);

    const formData = reactive({
        name: '',
        email: '',
        message: ''
    });

    const errors = reactive({
        name: '',
        email: '',
        message: ''
    });

    const isSubmitting = ref(false);

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateForm = () => {
        let isValid = true;

        if (!formData.name) {
            errors.name = 'Name required';
            isValid = false;
        } else {
            errors.name = '';
        }

        if (!formData.email) {
            errors.email = 'Email required';
            isValid = false;
        } else if (!validateEmail(formData.email)) {
            errors.email = 'Enter a correct email';
            isValid = false;
        } else {
            errors.email = '';
        }

        return isValid;
    };

    const handleSubmit = async () => {
        if (!validateForm()) {
            return;
        }

        try {
            isSubmitting.value = true;
            emit('openModal');

            formData.name = '';
            formData.email = '';
            formData.message = '';
        } catch (error) {
            console.error('Error when submitting form:', error);
        } finally {
            isSubmitting.value = false;
        }
    };
</script>

<template>
    <form @submit.prevent="handleSubmit" class="main-form">
        <div class="main-form__title-container">
            <p class="main-form__title-text"><slot name="title"></slot></p>
        </div>

        <div class="main-form__input-container">
            <MainInput
                class="main-form__input"
                v-model="formData.name"
                placeholder="name"
                type="text"
                :error="errors.name"
            />
            <span v-if="errors.name" class="main-form__error">{{ errors.name }}</span>
        </div>

        <div class="main-form__input-container">
            <MainInput
                class="main-form__input"
                v-model="formData.email"
                placeholder="email"
                type="email"
                :error="errors.email"
                style="border-top: none"
            />
            <span v-if="errors.email" class="main-form__error">{{ errors.email }}</span>
        </div>

        <div class="main-form__input-container">
            <MainTextarea
                class="main-form__textarea"
                v-model="formData.message"
                placeholder="message"
                :error="errors.message"
            />
            <span v-if="errors.message" class="main-form__error">{{ errors.message }}</span>
        </div>

        <MainButton
            class="main-form__button"
            type="submit"
            variant="secondary"
            :disabled="isSubmitting"
        >
            {{ isSubmitting ? 'Send...' : 'Contact me' }}
        </MainButton>
    </form>
</template>

<style lang="scss" scoped>
    @import '../assets/styles/index.scss';

    .main-form {
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        &__title-container {
            padding: rem(54px) rem(104px);
            display: flex;
            align-items: center;
            background-color: var(--main-bg-color);

            @include media-sm {
                padding: rem(20px);
            }
        }

        &__title-text {
            color: var(--second-text-color);
            @include adaptive-font(30, 14);
            font-weight: 400;
            line-height: rem(42px);

            @include media-sm {
                line-height: rem(22px);
            }
        }

        &__input-container {
            position: relative;
        }

        &__error {
            position: absolute;
            right: rem(40px);
            color: var(--error-color);
            @include adaptive-font(16, 12);
        }
    }
</style>
