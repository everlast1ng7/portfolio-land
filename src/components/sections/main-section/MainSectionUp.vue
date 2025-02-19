<script setup>
    import MainLogo from '@/components/UI/MainLogo.vue';
    import MainImage from '@/assets/img/MainPage/main-section-bg.webp';
    import MainImagex2 from '@/assets/img/MainPage/main-section-bg@2x.webp';
    import MainImagex3 from '@/assets/img/MainPage/main-section-bg@3x.webp';
    import MainImageMobile from '@/assets/img/MainPage/main-section-bg-mobile.webp';
    import MainImageMobilex2 from '@/assets/img/MainPage/main-section-bg-mobile@2x.webp';
    import MainImageMobilex3 from '@/assets/img/MainPage/main-section-bg-mobile@3x.webp';
    import { getMediaQuery } from '@/consts/sizes';
    import FadeInScroll from '@/components/Animation/FadeInScroll.vue';
</script>

<template>
    <div class="main-section-up-section section_content_center">
        <div class="content_wrapper">
            <div class="main-section-up">
                <fade-in-scroll class="main-section-up__logo" start="top 80%" :duration="3">
                    <main-logo title="A-A" quote="{}"></main-logo>
                </fade-in-scroll>
                <div class="main-section-up__picture">
                    <picture class="main-section-up__image">
                        <source
                            :media="getMediaQuery('md')"
                            :srcset="
                                MainImageMobilex3 +
                                ' 3x,' +
                                MainImageMobilex2 +
                                ' 2x,' +
                                MainImageMobile
                            "
                            type="image/webp"
                        />
                        <source
                            :srcset="MainImagex3 + ' 3x,' + MainImagex2 + ' 2x,' + MainImage"
                            type="image/webp"
                        />
                        <img :src="MainImage" alt="bg" />
                    </picture>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .main-section-up-section {
        background-color: var(--main-bg-color);
        display: flex;

        @include media-sm {
            flex: 1;
        }

        .content_wrapper {
            @include media-sm {
                flex: 1;
                display: flex;
            }
        }
    }

    .main-section-up {
        display: grid;
        grid-template-columns: 1fr 2fr;
        border-bottom: var(--main-border);

        @include media-sm {
            flex: 1;
        }

        &__logo {
            display: flex;
            justify-content: center;
            align-items: center;
            border-right: var(--main-border);
            border-left: var(--main-border);
        }

        &__picture {
            width: 100%;
            border-right: var(--main-border);
        }

        &__image {
            width: 100%;

            img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: contain;

                @include media-sm {
                    object-fit: cover;
                }
            }
        }
    }
</style>
