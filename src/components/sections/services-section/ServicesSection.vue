<script setup>
    import servicesBg from '@/assets/img/MainPage/services-bg.webp';
    import servicesBg2x from '@/assets/img/MainPage/services-bg@2x.webp';
    import servicesBg3x from '@/assets/img/MainPage/services-bg@3x.webp';
    import MainButton from '@/components/UI/MainButton.vue';
    import MainTitle from '@/components/MainTitle.vue';
    import PointsList from '@/components/points-list/PointsList.vue';
    import WebDevelopmentIcon from '@/components/icons/WebDevelopmentIcon.vue';
    import SpaIcon from '@/components/icons/SpaIcon.vue';
    import TechIcon from '@/components/icons/TechIcon.vue';
    import mobileImage from '@/assets/img/MainPage/main-section-bg-mobile.webp';
    import mobileImage2x from '@/assets/img/MainPage/main-section-bg-mobile@2x.webp';
    import mobileImage3x from '@/assets/img/MainPage/main-section-bg-mobile@3x.webp';

    import { useNavigation } from '@/helpers/useNavigation';

    const { toAbout, toServices, toContacts } = useNavigation();

    const list = [
        {
            title: 'Web Development',
            text: 'Creating responsive and modern websites that work seamlessly across all devices.',
            icon: WebDevelopmentIcon
        },
        {
            title: 'SPA Application Development',
            text: 'Developing single-page applications that provide a fast and interactive user experience.',
            icon: SpaIcon
        },
        {
            title: 'Technical Support',
            text: 'Ensuring the stable performance of your web application and regular updates.',
            icon: TechIcon
        }
    ];
</script>

<template>
    <div class="services-section section_content_center section_height_mobile">
        <div class="content_wrapper">
            <div class="services">
                <div class="services-bg">
                    <picture class="services-bg__image">
                        <source
                            :srcset="servicesBg3x + ' 3x,' + servicesBg2x + ' 2x,' + servicesBg"
                            type="image/webp"
                        />
                        <img :src="servicesBg" alt="photo" />
                    </picture>
                    <main-button
                        @click="toAbout"
                        style="border-left: none; border-right: none"
                        class="services-bg__button"
                        variant="primary"
                        :disabled="true"
                        >About me</main-button
                    >
                </div>
                <div class="services-info">
                    <div class="services-info__title">
                        <main-title title="Services" quote="()"></main-title>
                    </div>
                    <div class="services-info__points">
                        <points-list :list="list" :icon-size="40"></points-list>
                    </div>
                    <picture class="services-info__image">
                        <source
                            :srcset="mobileImage3x + ' 3x,' + mobileImage2x + ' 2x,' + mobileImage"
                            type="image/webp"
                        />
                        <img :src="mobileImage" alt="photo" />
                    </picture>
                    <div class="services-buttons">
                        <main-button
                            @click="toAbout"
                            class="services-buttons__button--about_button"
                            variant="primary"
                            :disabled="true"
                            >About me</main-button
                        >
                        <main-button style="border-left: none" @click="toServices" variant="primary" :disabled="true"
                            >Services</main-button
                        >
                        <main-button
                            @click="toContacts"
                            style="border-right: none; border-left: none"
                            variant="secondary"
                            >Contact me</main-button
                        >
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .services-section {
        background-color: var(--main-bg-color);

        @include media-sm {
            .content_wrapper {
                height: 100%;
            }
        }
    }

    .services {
        display: grid;
        grid-template-columns: 1fr 2fr;
        position: relative;
        border-left: var(--main-border);
        border-right: var(--main-border);

        @include media-lg {
            display: flex;
            flex-direction: column;
        }

        @include media-sm {
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        &-bg {
            display: flex;
            flex-direction: column;
            height: 100%;
            border-right: var(--main-border);

            @include media-lg {
                display: none;
            }

            &__image {
                flex: 1;
                min-height: 0;

                img {
                    display: block;
                    width: 100%;
                    height: 100%;
                }
            }

            &__button {
                width: 100%;
            }
        }

        &-info {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: rem(10px);

            @include media-lg {
                gap: rem(40px);
            }

            @include media-lg {
                align-items: center;
            }

            @include media-sm {
                gap: rem(20px);
                flex: 1;
                justify-content: space-between;
            }

            &__title {
                padding: rem(80px);

                @include media-lg {
                    padding: rem(40px);
                }

                @include media-sm {
                    padding: rem(20px);
                }
            }

            &__points {
                padding: rem(80px);

                @include media-lg {
                    padding: rem(40px);
                }

                @include media-sm {
                    padding: rem(20px);
                    flex: 1;
                }
            }

            &__image {
                display: none;
                width: 100%;
                max-height: 35vh;
                min-height: 200px;
                height: auto;
                overflow: hidden;

                @include media-sm {
                    display: block;
                    flex-shrink: 1;

                    @media(max-height: 850px) {
                        max-height: 20vh;
                    }

                    @media(max-height: 760px) {
                        display: none;
                    }
                }

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: center;
                }
            }
        }

        &-buttons {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;

            &__button {
                &--about_button {
                    display: none;

                    @include media-lg {
                        display: block;
                    }
                }
            }
        }
    }
</style>
