<script setup>
    import aboutMePhoto from '@/assets/img/MainPage/about-me-photo.webp';
    import aboutMePhotox2 from '@/assets/img/MainPage/about-me-photo@2x.webp';
    import aboutMePhotox3 from '@/assets/img/MainPage/about-me-photo@3x.webp';
    import MainTitle from '@/components/MainTitle.vue';
    import FadeInScroll from '@/components/Animation/FadeInScroll.vue';
    import MainButton from '@/components/UI/MainButton.vue';
    import { ref } from 'vue';
    import OpenPhotoModal from '@/components/UI/OpenPhotoModal.vue';
    import AboutMePhotoModal from '@/assets/img/MainPage/about-me-photo-modal.webp';
    import AboutMePhotoModalx2 from '@/assets/img/MainPage/about-me-photo-modal@2x.webp';
    import AboutMePhotoModalx3 from '@/assets/img/MainPage/about-me-photo-modal@3x.webp';
    import Logo from '@/components/UI/MainLogo.vue';
    import { useNavigation } from '@/helpers/useNavigation';
    import mobileImage from '@/assets/img/MainPage/main-section-bg-mobile.webp';
    import mobileImage2x from '@/assets/img/MainPage/main-section-bg-mobile@2x.webp';
    import mobileImage3x from '@/assets/img/MainPage/main-section-bg-mobile@3x.webp';

    const { toAbout, toServices, toContacts } = useNavigation();

    const isModalOpen = ref(false);

    const toggleModal = () => {
        isModalOpen.value = !isModalOpen.value;
    };
</script>

<template>
    <div class="about-section section_content_center section_height_mobile">
        <div class="content_wrapper">
            <div class="about">
                <open-photo-modal
                    :photo="AboutMePhotoModal"
                    :photo2x="AboutMePhotoModalx2"
                    :photo3x="AboutMePhotoModalx3"
                    class="modal-photo"
                    v-model="isModalOpen"
                ></open-photo-modal>
                <div class="about-info">
                    <div class="about-info__title">
                        <main-title title="About me" quote="<>"></main-title>
                    </div>
                    <div
                        :class="{ 'open_modal_button--active': isModalOpen }"
                        @click="toggleModal"
                        ref="modalButton"
                        class="open_modal_button"
                    >
                        {{ isModalOpen ? 'X' : 'Press to see my photo' }}
                    </div>
                    <div class="about-info__text">
                        <p>
                            My name is Arseniy, and I have been a web developer for over 3 years. I
                            specialize in building SPA applications, frontend and backend
                            development, as well as API integration. I use modern technologies such
                            as Vue.js, React, and Node.js, always striving to create high-quality
                            solutions that help my clients achieve their business goals.
                        </p>
                    </div>
                    <picture class="about-info__image">
                        <source
                            :srcset="mobileImage3x + ' 3x,' + mobileImage2x + ' 2x,' + mobileImage"
                            type="image/webp"
                        />
                        <img :src="mobileImage" alt="photo" />
                    </picture>
                    <div class="about-buttons">
                        <main-button
                            @click="toAbout"
                            variant="primary"
                            :disabled="true"
                            style="border-left: none; border-right: none"
                            >About me</main-button
                        >
                        <main-button
                            style="border-right: none"
                            @click="toServices"
                            variant="primary"
                            >Services</main-button
                        >
                        <main-button
                            @click="toContacts"
                            variant="secondary"
                            class="about-buttons__button--contact_button"
                            >Contact me</main-button
                        >
                    </div>
                </div>
                <div class="about-contacts">
                    <div class="about-contacts__socials">
                        <logo title="A-A" quote="<>"></logo>
                    </div>
                    <fade-in-scroll start="top 80%" :duration="3" class="about-contacts__picture">
                        <picture class="about-contacts__image">
                            <source
                                :srcset="
                                    aboutMePhotox3 + ' 3x,' + aboutMePhotox2 + ' 2x,' + aboutMePhoto
                                "
                                type="image/webp"
                            />
                            <img :src="aboutMePhoto" alt="photo" />
                        </picture>
                    </fade-in-scroll>
                    <main-button
                        @click="toContacts"
                        style="border-right: none; border-left: none"
                        class="about-contacts__button"
                        variant="secondary"
                        >Contact me</main-button
                    >
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../../assets/styles/index.scss';

    .open_modal_button {
        width: 100%;
        height: 50px;
        display: none;
        justify-content: center;
        align-items: center;
        text-align: center;
        cursor: pointer;
        outline: none;
        background-color: var(--open-modal-button-bg);
        color: var(--open-modal-button-color);
        font-size: rem(12px);
        font-weight: 800;
        text-transform: uppercase;
        transition: all 0.2s ease-in-out;
        border: var(--main-border);

        &--active {
            background-color: var(--close-modal-button-bg);
            color: var(--main-text-color);
            font-size: rem(18px);
        }

        @include media-lg {
            display: flex;
        }
    }

    .about-section {
        background-color: var(--main-bg-color);

        @include media-sm {
            .content_wrapper {
                height: 100%;
            }
        }
    }

    .about {
        display: grid;
        grid-template-columns: 2fr 1fr;
        position: relative;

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

        &-info {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: rem(10px);
            border-left: var(--main-border);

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

            &__text {
                padding: rem(80px);

                @include media-lg {
                    padding: rem(40px);
                }

                @include media-sm {
                    padding: rem(20px);
                    flex: 1;
                }

                p {
                    color: var(--main-text-color);
                    @include adaptive-font(30, 16);
                    font-weight: 400;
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

        &-contacts {
            display: flex;
            flex-direction: column;
            min-width: 0;
            border-right: var(--main-border);
            border-left: var(--main-border);

            @include media-lg {
                display: none;
            }

            &__socials {
                padding: rem(80px);
                display: flex;
                gap: rem(30px);
                align-items: center;
                justify-content: center;

                @include media-lg {
                    padding: rem(40px);
                }

                @include media-sm {
                    padding: rem(20px);
                }
            }

            &__picture {
                min-width: 0;
                overflow: hidden;
            }

            &__image {
                width: 100%;
                height: auto;

                img {
                    width: 100%;
                    height: auto;
                    display: block;
                    max-width: 100%;
                }
            }
        }

        &-buttons {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 100%;

            &__button {
                &--contact_button {
                    display: none;

                    @include media-lg {
                        display: block;
                    }
                }
            }
        }
    }
</style>
