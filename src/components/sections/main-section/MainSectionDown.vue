<script setup>
    import MainTitle from '@/components/MainTitle.vue';
    import MainButton from '@/components/UI/MainButton.vue';
    import { useNavigation } from '@/helpers/useNavigation';

    const { toMain, toAbout, toServices, toContacts } = useNavigation();
</script>

<template>
    <div class="main-section-down-section section_content_center">
        <div class="content_wrapper">
            <div class="main-section-down">
                <div class="main-section-down__title">
                    <main-title title="Web Services Developer" quote="{}"></main-title>
                    <p class="main-section-down__title-info">
                        Building modern, scalable, and user-friendly web applications for your
                        business.
                    </p>
                </div>
                <div class="main-section-down__buttons">
                    <div class="buttons-wrapper">
                        <main-button @click="toAbout" style="border-left: none; border-right: none" variant="primary"
                            >About me</main-button
                        >
                        <main-button @click="toServices" variant="primary">Services</main-button>
                    </div>
                    <main-button @click="toContacts" style="border-right: none; border-left: none" variant="secondary"
                        >Contact me</main-button
                    >
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .main-section-down-section {
        background-color: var(--main-bg-color);
    }

    .main-section-down {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding-top: rem(80px);
        border-left: var(--main-border);
        border-right: var(--main-border);

        @include media-sm {
            padding-top: rem(40px);
        }

        @include media-xs {
            padding-top: rem(20px);
        }

        &__title {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: rem(24px);
            margin-bottom: rem(80px);

            @include media-sm {
                margin-bottom: rem(40px);
                gap: rem(20px);
            }

            @include media-xs {
                margin-bottom: rem(20px);
                gap: rem(10px);
            }

            &-info {
                color: var(--second-text-color);
                @include adaptive-font(34, 16);
                text-align: center;
                font-weight: 400;
            }
        }

        &__buttons {
            // display: flex;
            // justify-content: space-between;
            // align-items: center;
            width: 100%;
            display: grid;
            grid-template-columns: 2fr 1fr;

            .buttons-wrapper {
                display: flex;
            }
        }
    }
</style>
